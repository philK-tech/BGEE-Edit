import { PARTY_MAX, type GameCharacter, type GameFile } from './game.js';
import { ChrFile } from './chr.js';
import { equipmentHpBonus } from './item-effects.js';
import { overviewCard, partyItemsCard, openDiagnostics } from './ui/party-views.js';
import { reputationInfo } from './progression.js';
import { readFileAsArrayBuffer } from './browser.js';
import { EDITION_ICON, EDITION_NAME, gameEdition } from './edition.js';
import { areaList, areaName, knownSpot } from './area-names.js';
import { VERSION } from './version.js';
import { $, clear, h, openSheet, toast } from './ui/dom.js';
import { classEmoji, hasCustomIcons, icon, pickIcon } from './ui/icons.js';
import { S, closeFile, outputName, portraitKey, recentFiles, saveBlob, undo, currentChar, describe, download, downloadGamOnly, hooks, openBuffer, openFiles, setFolderName, share, titleOf, viewChars, changed, type TabId, type ViewChar } from './ui/state.js';
import { card, note, stepper } from './ui/widgets.js';
import { inventoryPanel } from './ui/inventory.js';
import { overviewTab, profsTab, statsTab } from './ui/tabs.js';
import { spellsTab } from './ui/spells.js';
import { globalsCard } from './ui/advanced.js';

/** Reiter: Kennung, Beschriftung, neues Symbol (falls vorhanden), bisheriges Symbol als Ersatz. */
const TABS: [TabId, string, string, string][] = [
  ['overview', 'Übersicht', 'tab_overview', 'str'],
  ['items', 'Inventar', 'tab_items', 'bag'],
  ['profs', 'Fertigkeiten', 'tab_profs', 'sword'],
  ['spells', 'Zauber', 'tab_spells', 'mage'],
  ['stats', 'Werte', 'tab_stats', 'settings'],
];

// ------------------------------------------------------------------ Datei öffnen

async function openFile(file: File): Promise<void> {
  try {
    const buf = await readFileAsArrayBuffer(file);
    openBuffer(buf, file.name);
    toast('');
    renderAll();
  } catch (e) {
    toast(`Fehler beim Öffnen: ${(e as Error).message}`, 'error');
  }
}

/** Ordner oder mehrere Dateien: {path, file}. path enthält bei Ordnerauswahl den Ordnernamen. */
async function openMany(items: { path: string; file: File }[]): Promise<void> {
  try {
    const files = [];
    for (const it of items) files.push({ path: it.path, data: new Uint8Array(await readFileAsArrayBuffer(it.file)) });
    openFiles(files);
    toast('');
    renderAll();
  } catch (e) {
    toast(`Fehler beim Öffnen: ${(e as Error).message}`, 'error');
  }
}

/** Eine Auswahl aus dem Dateidialog: eine Datei wie bisher, mehrere oder ein Ordner als Spielstand-Ordner. */
function handlePicked(list: FileList | null): void {
  const files = list ? Array.from(list) : [];
  if (!files.length) return;
  if (files.length === 1 && !(files[0]!.webkitRelativePath || '').includes('/')) void openFile(files[0]!);
  else void openMany(files.map((f) => ({ path: f.webkitRelativePath || f.name, file: f })));
}

interface FsEntry {
  isFile: boolean;
  isDirectory: boolean;
  name: string;
  file?: (ok: (f: File) => void, fail: (e: unknown) => void) => void;
  createReader?: () => { readEntries: (ok: (e: FsEntry[]) => void, fail: (e: unknown) => void) => void };
}

/** Ordner per Drag and Drop (Desktop): alle Dateien darunter einsammeln. */
async function walk(entry: FsEntry, prefix: string): Promise<{ path: string; file: File }[]> {
  if (entry.isFile && entry.file) {
    const file = await new Promise<File>((ok, fail) => entry.file!(ok, fail));
    return [{ path: `${prefix}${entry.name}`, file }];
  }
  if (!entry.isDirectory || !entry.createReader) return [];
  const reader = entry.createReader();
  const out: { path: string; file: File }[] = [];
  for (;;) {
    const batch = await new Promise<FsEntry[]>((ok, fail) => reader.readEntries(ok, fail));
    if (!batch.length) break;
    for (const child of batch) out.push(...(await walk(child, `${prefix}${entry.name}/`)));
  }
  return out;
}

async function handleDrop(dt: DataTransfer | null): Promise<void> {
  if (!dt) return;
  const entries: FsEntry[] = [];
  for (const item of Array.from(dt.items ?? [])) {
    const e = (item as unknown as { webkitGetAsEntry?: () => FsEntry | null }).webkitGetAsEntry?.();
    if (e) entries.push(e);
  }
  if (entries.some((e) => e.isDirectory)) {
    const all: { path: string; file: File }[] = [];
    for (const e of entries) all.push(...(await walk(e, '')));
    return void (await openMany(all));
  }
  handlePicked(dt.files);
}

// ------------------------------------------------------------------ Startseite

function startScreen(): HTMLElement {
  const help = (title: string, ...lines: (string | HTMLElement)[]) =>
    h('details', { class: 'help' }, h('summary', {}, title), ...lines.map((l) => (typeof l === 'string' ? h('p', {}, l) : l)));
  return h(
    'div',
    { class: 'start' },
    h(
      'section',
      { class: 'hero' },
      h('h2', {}, 'Charaktere und Spielstände bearbeiten'),
      h('p', {}, 'Für Baldur’s Gate: Enhanced Edition und Baldur’s Gate II: Enhanced Edition. Alles läuft in deinem Browser, nichts wird hochgeladen.'),
      h('label', { class: 'btn primary big', for: 'dir' }, icon('open'), 'Ordner auswählen'),
      h('p', { class: 'muted small' }, 'Wähle den Ordner eines Spielstands (BALDUR.GAM, BALDUR.SAV, Bilder). Ordnerauswahl gibt es in Safari am Mac und auf iPad oder iPhone ab Version 18.4. Am Computer geht auch Ziehen und Ablegen.'),
    ),
    recentFiles().length
      ? h(
          'section',
          { class: 'card' },
          h('h3', {}, 'Zuletzt bearbeitet'),
          h('ul', { class: 'recent' }, ...recentFiles().map((r) => h('li', {}, h('span', {}, r.name), h('small', {}, new Date(r.at).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' }))))),
          h('p', { class: 'note' }, 'Zum Weiterbearbeiten den Ordner erneut auswählen.'),
        )
      : null,
    h(
      'section',
      { class: 'card' },
      h('h3', {}, 'So speicherst du'),
      h('p', { class: 'note' }, 'Es entsteht eine ZIP mit einem neuen Ordner „…-bearbeitet“. Alle Dateien sind darin, die unveränderten ebenfalls. In der Dateien-App antippen, dann liegt der Ordner da, und du verschiebst ihn zu deinen Spielständen. Das Original bleibt unberührt.'),
    ),
    h(
      'section',
      { class: 'card' },
      h('h3', {}, 'Wo liegen meine Spielstände?'),
      help(
        'iPad und iPhone',
        'Liegt der Spielstand als Ordner in der Dateien-App, lässt er sich hier direkt auswählen.',
      ),
      help(
        'Windows, Mac, Linux',
        'Windows: Dokumente\\Baldur’s Gate - Enhanced Edition\\save\\',
        'Mac: ~/Dokumente/Baldur’s Gate - Enhanced Edition/save/ (Mac App Store: im Ordner ~/Library/Containers/com.beamdog.baldursgateenhancededition/Data/Documents/…)',
        'Linux: ~/.local/share/Baldur’s Gate - Enhanced Edition/save/',
        'Für BG2 heißt der Ordner „Baldur’s Gate II - Enhanced Edition“. Jeder Spielstand ist ein Ordner mit BALDUR.GAM und BALDUR.SAV.',
      ),
      help('Steam Cloud', 'Unter store.steampowered.com/account/remotestorage lassen sich Spielstände als .cloud-Datei herunterladen. Das ist ein ZIP, entpacke es zu einem Ordner und öffne den hier.'),
    ),
    h(
      'section',
      { class: 'card warn' },
      h('h3', {}, icon('warning'), 'Vorher sichern'),
      h('p', {}, 'Nutzung auf eigene Gefahr. Die bearbeitete Datei bekommt den Zusatz „-bearbeitet“ und überschreibt das Original nicht. Trotzdem: eine Kopie des Spielstands aufheben.'),
    ),
    h(
      'section',
      { class: 'card credits' },
      h('h3', {}, 'Grundlagen und Dank'),
      h('p', { class: 'note' }, 'Shadow Keeper © 2000 Aaron O’Neil. Alle Rechte vorbehalten. Die Dateistrukturen dieses Editors stammen aus EEKeeper, einer Weiterentwicklung von Shadow Keeper, und sind nach TypeScript übertragen. Weitere Grundlagen: IESDP (Gibberlings3) für Dateiformate und Regeln, JSEE Keeper für ID-Tabellen und den Statistikblock, Haeravon (GameFAQs) für Zauberbewertungen und Hinweise zu Gegenständen.'),
      h('p', { class: 'note' }, 'Inoffizieller Editor, nicht von Beamdog oder Wizards of the Coast. Baldur’s Gate ist eine Marke von Wizards of the Coast.'),
    ),
  );
}

// ------------------------------------------------------------------ Arbeitsbereich

const partyBar = h('nav', { class: 'party', 'aria-label': 'Gruppe' });
const charHead = h('section', { class: 'charhead' });
const tabBar = h('nav', { class: 'tabs', role: 'tablist' });
const panel = h('div', { class: 'panel', role: 'tabpanel' });

/** Vorschaubild des Spielstands. Lädt es nicht, verschwindet der Kasten. */
function shotBox(url: string): HTMLElement {
  const img = h('img', { src: url, alt: 'Vorschaubild des Spielstands' });
  const box = h('div', { class: 'shot' }, img);
  img.addEventListener('error', () => box.remove());
  return box;
}

/** Maximale Trefferpunkte mit Ausrüstungsbonus, so wie das Spiel sie anzeigt. */
const hpMax = (cre: ViewChar['cre']): number => cre.hpBase + equipmentHpBonus(cre);

function hpBar(cre: ViewChar['cre']): HTMLElement {
  const max = Math.max(1, hpMax(cre));
  const pct = Math.max(0, Math.min(100, Math.round((cre.hpCurrent / max) * 100)));
  return h('span', { class: `hpbar${cre.hpCurrent <= 0 ? ' dead' : ''}` }, h('span', { style: `width:${pct}%` }));
}

function avatar(v: ViewChar): HTMLElement {
  const url = v.gc ? S.portraitByChar.get(portraitKey(v.gc)) : undefined;
  const crest = () => icon(`class_${v.cre.get('class')}`, '', classEmoji(v.cre.get('class')));
  if (!url) return h('span', { class: 'avatar' }, crest());
  // Lässt sich das Porträt nicht darstellen, erscheint stattdessen das Klassenwappen.
  const img = h('img', { src: url, alt: '' });
  const box = h('span', { class: 'avatar' }, img);
  img.addEventListener('error', () => box.replaceChildren(crest()));
  return box;
}

function renderParty(): void {
  const keep = partyBar.scrollLeft;
  clear(partyBar);
  const L = S.loaded;
  if (!L) return;
  const chars = viewChars();
  if (L.kind === 'save') {
    partyBar.append(
      h('button', { type: 'button', class: `pchip game${S.sel === -1 ? ' on' : ''}`, onclick: () => select(-1) }, h('span', { class: 'avatar' }, icon(EDITION_ICON[gameEdition(L.game)], 'emblem', '⚔️')), h('span', { class: 'pname' }, 'Spielstand'), h('span', { class: 'psub' }, `${L.game.gold} Gold`)),
    );
  }
  chars.forEach((v, i) => {
    partyBar.append(
      h(
        'button',
        { type: 'button', class: `pchip${S.sel === i ? ' on' : ''}${v.cre.hpCurrent <= 0 ? ' dead' : ''}`, onclick: () => select(i), 'aria-label': `${v.title}, ${v.sub}` },
        avatar(v),
        h('span', { class: 'pname' }, v.title),
        h('span', { class: 'psub' }, v.sub.replace(/^.* (?=Stufe)/, '')),
        hpBar(v.cre),
      ),
    );
  });
  partyBar.scrollLeft = keep;
}

function renderHead(): void {
  clear(charHead);
  const v = currentChar();
  if (!v) return;
  const dead = v.cre.hpCurrent <= 0;
  charHead.classList.toggle('dead', dead);
  charHead.append(
    h('div', { class: 'ch-top' }, avatar(v), h('div', { class: 'ch-text' }, h('h2', {}, v.title, dead ? h('span', { class: 'badge dead' }, 'tot') : null), h('div', { class: 'muted' }, v.sub))),
    h('div', { class: 'ch-hp' }, icon(pickIcon('tab_hp', 'hp')), hpBar(v.cre), h('span', {}, `${v.cre.hpCurrent} / ${hpMax(v.cre)}`)),
  );
}

function renderTabs(): void {
  clear(tabBar);
  if (S.sel === -1) return;
  for (const [id, label, ic, fallback] of TABS) {
    tabBar.append(h('button', { type: 'button', role: 'tab', 'aria-selected': S.tab === id, class: `tab${S.tab === id ? ' on' : ''}`, onclick: () => { S.tab = id; renderTabs(); renderPanel(); } }, icon(pickIcon(ic, fallback)), h('span', {}, label)));
  }
}

function gamePanel(): HTMLElement {
  const L = S.loaded;
  if (!L || L.kind !== 'save') return h('div');
  const g = L.game;
  const edition = gameEdition(g);
  const gameName = EDITION_NAME[edition];
  return h(
    'div',
    { class: 'panel-body' },
    S.shot ? shotBox(S.shot) : null,
    card(
      'Gruppe',
      stepper({
        label: 'Gruppengold',
        get: () => g.gold,
        set: (n) => (g.gold = n),
        min: 0,
        max: 0xffffffff,
        icon: pickIcon('tab_gold', 'gold_pile'),
        presets: [{ label: '+1000', to: (c) => c + 1000 }, { label: '+10 000', to: (c) => c + 10000 }, { label: '+100 000', to: (c) => c + 100000 }],
        onAfter: renderParty,
      }),
      stepper({ label: 'Ruf der Gruppe', get: () => g.reputation, set: (n) => (g.reputation = n), min: 1, max: 20, icon: pickIcon('tab_reputation', 'star_full'), hint: `${reputationInfo(g.reputation).label}: ${reputationInfo(g.reputation).effect}`, onAfter: hooks.view }),
    ),
    overviewCard(g, openMember),
    partyCard(g),
    partyItemsCard(g, (c) => openMember(c, 'items')),
    placeCard(g),
    globalsCard(g),
    card(
      'Über diesen Spielstand',
      h(
        'dl',
        { class: 'facts' },
        h('dt', {}, 'Datei'), h('dd', {}, L.fileName),
        h('dt', {}, 'Spiel (erkannt)'), h('dd', { class: 'gamename' }, icon(EDITION_ICON[edition], 'emblem', '⚔️'), gameName),
        h('dt', {}, 'Format'), h('dd', {}, `GAME ${g.version}`),
        h('dt', {}, 'Gebiet'), h('dd', {}, areaName(g.currentArea, S.gameKind) ? `${areaName(g.currentArea, S.gameKind)} (${g.currentArea})` : g.currentArea),
        h('dt', {}, 'Spielzeit'), h('dd', {}, g.hoursPlayed < 24 ? `ca. ${g.hoursPlayed.toFixed(0)} Stunden im Spiel` : `ca. ${(g.hoursPlayed / 24).toFixed(0)} Tage im Spiel`),
        h('dt', {}, 'Charaktere'), h('dd', {}, `${g.characters.length} (${g.characters.filter((c) => c.inParty).length} in der Gruppe)`),
        h('dt', {}, 'Variablen, Journal'), h('dd', {}, `${g.globalsCount}, ${g.journalCount} Einträge`),
      ),
    ),
    note('Tippe oben auf einen Charakter, um Werte, Inventar und Fertigkeiten zu bearbeiten.'),
  );
}


/** Mitglieder anzeigen, entfernen, aus einer .chr-Datei oder aus den Gefährten des Spiels neu aufnehmen. */
function partyCard(g: GameFile): HTMLElement {
  const party = g.characters.filter((c) => c.inParty).sort((a, b) => a.partyPosition - b.partyPosition);
  const names = () => g.characters.filter((c) => c.inParty).sort((a, b) => a.partyPosition - b.partyPosition).map(titleOf).join(', ');
  const before = names();
  const leader = party[0];
  // Neue Mitglieder erscheinen beim Anführer, leicht versetzt, damit sie nicht übereinander stehen.
  const spotFor = (pos: number) => {
    const base = leader ? g.placeOf(leader) : { x: 0, y: 0 };
    return { area: g.currentArea, x: Math.min(65535, base.x + 45 * pos), y: Math.min(65535, base.y + 35 * (pos % 2)) };
  };
  const done = (msg: string) => {
    changed('gruppe:mitglieder', 'Gruppenmitglieder', before, names());
    toast(msg, 'ok');
    hooks.view();
  };
  const guard = (fn: () => void) => {
    if (!g.canChangeParty) return toast('Diese Datei ist anders aufgebaut, die Gruppe lässt sich hier nicht ändern.', 'error');
    try {
      fn();
    } catch (e) {
      toast((e as Error).message, 'error');
    }
  };

  const rows = party.map((c) =>
    h(
      'li',
      { class: 'member' },
      h('span', { class: 'mname' }, titleOf(c), h('small', {}, describe(c.cre))),
      h('button', {
        type: 'button',
        class: 'btn small ghost',
        'aria-label': `${titleOf(c)} als .chr-Datei sichern`,
        onclick: () => guard(() => { saveBlob(new Blob([g.exportChr(c)], { type: 'application/octet-stream' }), `${(titleOf(c) || 'Charakter').replace(/[^\p{L}\p{N}_-]+/gu, '_')}.chr`); toast('.chr-Datei gespeichert.', 'ok'); }),
      }, '.chr'),
      c.partyPosition === 0
        ? h('span', { class: 'muted small' }, 'Anführer')
        : h('button', { type: 'button', class: 'btn small danger', 'aria-label': `${titleOf(c)} aus der Gruppe nehmen`, onclick: () => guard(() => { g.removeFromParty(c); done(`${titleOf(c)} ist nicht mehr in der Gruppe.`); }) }, 'Entfernen'),
    ),
  );

  const parts: (HTMLElement | null)[] = [h('ul', { class: 'members' }, ...rows)];
  if (party.length >= PARTY_MAX) {
    parts.push(note(`Die Gruppe ist voll (${PARTY_MAX}).`));
  } else {
    // Kein accept=".chr": iOS kennt die Endung nicht und graut solche Dateien sonst in der Auswahl aus.
    const fileIn = h('input', { type: 'file', multiple: true, class: 'vh', 'aria-label': '.chr-Dateien hinzufügen' });
    fileIn.addEventListener('change', async () => {
      const files = Array.from(fileIn.files ?? []);
      fileIn.value = '';
      let added = 0;
      for (const file of files) {
        if (g.freePartyPosition() === null) {
          toast(`Die Gruppe ist voll, „${file.name}“ wurde nicht aufgenommen.`, 'error');
          break;
        }
        try {
          const chr = ChrFile.parse(await readFileAsArrayBuffer(file));
          if (!g.canChangeParty) throw new Error('Diese Datei ist anders aufgebaut, die Gruppe lässt sich hier nicht ändern.');
          if (chr.name && g.characters.some((c) => c.inParty && titleOf(c) === chr.name)) toast(`„${chr.name}“ ist schon in der Gruppe, jetzt doppelt.`, 'info');
          g.addCharacter(chr, spotFor(g.freePartyPosition()!));
          added++;
        } catch (e) {
          toast(`${file.name}: ${(e as Error).message}`, 'error');
        }
      }
      if (added) done(added === 1 ? 'Charakter aufgenommen.' : `${added} Charaktere aufgenommen.`);
    });
    parts.push(h('div', { class: 'addrow' }, h('label', { class: 'btn' }, 'Aus .chr-Datei hinzufügen', fileIn)));

    const outsiders = g.outsiders().sort((a, b) => titleOf(a).localeCompare(titleOf(b), 'de'));
    if (outsiders.length) {
      const sel = h('select', { 'aria-label': 'Gefährte des Spiels' }, ...outsiders.map((c) => h('option', { value: String(c.index) }, `${titleOf(c)} (${describe(c.cre)})`)));
      parts.push(
        h(
          'div',
          { class: 'addrow' },
          sel,
          h('button', { type: 'button', class: 'btn', onclick: () => guard(() => { const c = outsiders.find((o) => String(o.index) === sel.value); if (!c) return; g.joinParty(c, spotFor(g.freePartyPosition()!)); done(`${titleOf(c)} ist jetzt in der Gruppe.`); }) }, 'Aufnehmen'),
        ),
      );
    }
    parts.push(note('Neue Mitglieder erscheinen am Standort der Gruppe.'));
  }
  return card('Gruppenmitglieder', ...parts);
}

/** Gruppe in ein anderes Gebiet setzen. Gebiet und Koordinaten kommen in den Spielstand, das Spiel stellt die Figuren dorthin. */
function placeCard(g: GameFile): HTMLElement {
  const party = g.characters.filter((c) => c.inParty).sort((a, b) => a.partyPosition - b.partyPosition);
  const leader = party[0];
  const now = leader ? g.placeOf(leader) : { area: g.currentArea, x: 0, y: 0 };
  const areas = areaList(S.gameKind);
  const sel = h('select', { 'aria-label': 'Gebiet' }, ...areas.map(([code, name]) => h('option', { value: code, ...(code === g.currentArea ? { selected: true } : {}) }, `${name} (${code})`)));
  if (!areas.some(([code]) => code === g.currentArea)) sel.prepend(h('option', { value: g.currentArea, selected: true }, `Aktuell (${g.currentArea})`));
  const xIn = h('input', { type: 'number', inputmode: 'numeric', value: String(now.x), 'aria-label': 'x' });
  const yIn = h('input', { type: 'number', inputmode: 'numeric', value: String(now.y), 'aria-label': 'y' });
  const hint = h('p', { class: 'note' });
  // Der Hinweis muss immer zu dem passen, was gerade in den Feldern steht, nicht zur bloßen Auswahl:
  // beim ersten Anzeigen stehen dort die tatsächlichen aktuellen Koordinaten, nicht die bewährte Stelle.
  const showHint = (kind: 'spot' | 'current' | 'unknown', spot?: readonly [number, number]) => {
    hint.textContent =
      kind === 'spot' && spot
        ? `Bewährt: x ${spot[0]}, y ${spot[1]}. Dort standen Figuren und konnten laufen.`
        : kind === 'current'
          ? 'Das ist der aktuelle Ort der Gruppe, die Koordinaten sind sicher.'
          : 'Für dieses Gebiet ist keine begehbare Stelle bekannt. Liegen die Koordinaten in einem Haus oder einer Wand, steckt die Gruppe fest.';
  };
  sel.addEventListener('change', () => {
    const spot = knownSpot(sel.value);
    if (spot) { xIn.value = String(spot[0]); yIn.value = String(spot[1]); showHint('spot', spot); }
    else if (sel.value === g.currentArea) { xIn.value = String(now.x); yIn.value = String(now.y); showHint('current'); }
    else showHint('unknown');
  });
  showHint('current');
  return card(
    'Ort der Gruppe',
    h('p', { class: 'note' }, `Jetzt: ${areaName(g.currentArea, S.gameKind) ?? g.currentArea}`),
    h('label', { class: 'field' }, h('span', { class: 'flabel' }, 'Gebiet'), sel),
    h('div', { class: 'grid2' }, h('label', { class: 'field' }, h('span', { class: 'flabel' }, 'x'), xIn), h('label', { class: 'field' }, h('span', { class: 'flabel' }, 'y'), yIn)),
    hint,
    h('button', {
      type: 'button',
      class: 'btn',
      onclick: () => {
        const x = Number(xIn.value), y = Number(yIn.value);
        if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0 || x > 65535 || y > 65535) return toast('Koordinaten von 0 bis 65535 eingeben.', 'error');
        // Jede Figur bekommt einen leicht versetzten Punkt, damit sie nicht exakt übereinander stehen.
        // Nahe des Kartenrands würde das über 65535 laufen und dort still umschlagen (u16 im Spielstand).
        const clampCoord = (n: number) => Math.min(65535, n);
        const before = g.currentArea;
        party.forEach((c, i) => g.placeInParty(c, c.partyPosition, { area: sel.value, x: clampCoord(x + 45 * i), y: clampCoord(y + 35 * (i % 2)) }));
        g.setAreas(sel.value);
        changed('gruppe:ort', 'Ort der Gruppe', before, sel.value);
        toast('Gruppe versetzt. Die Änderung wirkt nach dem Speichern und Laden im Spiel.', 'ok');
        hooks.view();
      },
    }, 'Gruppe dorthin setzen'),
  );
}

function renderPanel(): void {
  clear(panel);
  const L = S.loaded;
  if (!L) return;
  if (S.sel === -1) return void panel.append(gamePanel());
  const v = currentChar();
  if (!v) return;
  const game = L.kind === 'save' ? L.game : null;
  switch (S.tab) {
    case 'overview': return void panel.append(overviewTab(v));
    case 'items': return void panel.append(inventoryPanel(v.cre, v.title));
    case 'profs': return void panel.append(profsTab(v));
    case 'spells': return void panel.append(spellsTab(v));
    case 'stats': return void panel.append(statsTab(v, game));
  }
}

/** Öffnet ein Gruppenmitglied (optional direkt in einem Reiter), z. B. aus der Übersicht oder der Gegenstandsliste. */
function openMember(c: GameCharacter, tab: TabId = 'overview'): void {
  const i = viewChars().findIndex((v) => v.gc === c);
  if (i < 0) return;
  S.tab = tab;
  select(i);
}

function select(i: number): void {
  S.sel = i;
  renderParty();
  renderHead();
  renderTabs();
  renderPanel();
  window.scrollTo({ top: 0 });
}

// ------------------------------------------------------------------ Fußleiste

const changeBtn = h('button', { type: 'button', class: 'btn ghost', onclick: openChanges });
const saveBtn = h('button', { type: 'button', class: 'btn primary', onclick: () => download() }, icon('save'), 'Speichern');
const moreBtn = h('button', { type: 'button', class: 'iconbtn', 'aria-label': 'Weitere Aktionen', onclick: openMore }, '⋯');
const undoBtn = h('button', {
  type: 'button',
  class: 'iconbtn',
  'aria-label': 'Letzte Änderung zurücknehmen',
  title: 'Letzte Änderung zurücknehmen',
  onclick: () => {
    if (undo()) {
      toast('Letzte Änderung zurückgenommen.', 'ok');
      renderAll();
    }
  },
}, ...(pickIcon('tab_undo', '') ? [icon('tab_undo')] : ['↶']));

function renderChrome(): void {
  const n = S.changes.size;
  changeBtn.textContent = !n ? 'Keine Änderungen' : S.saved ? '✓ Gespeichert' : `${n} Änderung${n === 1 ? '' : 'en'}`;
  changeBtn.classList.toggle('has', n > 0 && !S.saved);
  (saveBtn as HTMLButtonElement).disabled = !S.loaded;
  (undoBtn as HTMLButtonElement).disabled = S.history.length < 2;
  $('footer').hidden = !S.loaded;
  document.body.classList.toggle('with-footer', !!S.loaded);
}

function openChanges(): void {
  const rows = [...S.changes.values()];
  const body = h(
    'div',
    { class: 'sheet-body' },
    rows.length
      ? h('ul', { class: 'changes' }, ...rows.map((c) => h('li', {}, h('span', { class: 'clabel' }, c.label), h('span', { class: 'cval' }, `${c.from} → ${c.to}`))))
      : note('Noch nichts geändert.'),
    note('Beim Speichern automatisch für die Gruppe: voll heilen, Zauber neu memorieren, Gift, Verlangsamung und Betäubung entfernen.'),
    rows.length ? h('button', { type: 'button', class: 'btn danger', onclick: () => { discard(); } }, 'Alle Änderungen verwerfen') : null,
  );
  const handle = openSheet('Änderungen', S.loaded ? `Gespeichert wird als ${outputName()}` : '', body);
  function discard() {
    if (!S.loaded || !S.reload) return;
    if (!window.confirm('Alle Änderungen verwerfen und die Datei neu laden?')) return;
    handle.close();
    const sel = S.sel;
    const tab = S.tab;
    S.reload();
    S.sel = Math.min(sel, viewChars().length - 1);
    S.tab = tab;
    renderAll();
    toast('Änderungen verworfen.', 'ok');
  }
}

function renameFolder(): void {
  const input = h('input', { type: 'text', value: S.folderName ?? '', maxlength: 120, autocomplete: 'off', autocapitalize: 'off', 'aria-label': 'Name des neuen Ordners' });
  let handle: ReturnType<typeof openSheet> | null = null;
  const apply = () => {
    setFolderName(input.value);
    handle?.close();
    toast(`Der Ordner heißt jetzt „${S.folderName}“.`, 'ok');
  };
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') apply();
  });
  handle = openSheet(
    'Name des neuen Ordners',
    'So heißt der Ordner in der ZIP. Das Spiel liest Spielstände aus Ordnern wie „000000007-Prolog Start“. Der Zusatz „-bearbeitet“ stört das Spiel nicht.',
    h('div', { class: 'sheet-body' }, input, h('button', { type: 'button', class: 'btn primary', onclick: apply }, 'Übernehmen')),
  );
}

function openMore(): void {
  const L = S.loaded;
  if (!L) return;
  let handle: ReturnType<typeof openSheet> | null = null;
  const act = (label: string, sub: string, fn: () => void) =>
    h('button', { type: 'button', class: 'action', onclick: () => { handle?.close(); fn(); } }, h('span', { class: 'alabel' }, label), h('small', {}, sub));
  const canShare = typeof navigator.canShare === 'function';
  handle = openSheet(
    'Weitere Aktionen',
    '',
    h(
      'div',
      { class: 'sheet-body' },
      S.folderName ? act('Ordnernamen ändern', `Aktuell: ${S.folderName}`, renameFolder) : null,
      L.kind === 'save' && L.archive ? act('Nur BALDUR.gam speichern', 'Die bearbeitete Datei unter dem Originalnamen, zum Ersetzen im Spielstand-Ordner.', downloadGamOnly) : null,
      L.kind === 'save' ? act('Diagnose', 'Was der Editor in diesem Spielstand nicht kennt, zum Kopieren.', () => openDiagnostics(L.game, L.fileName, EDITION_NAME[gameEdition(L.game)], L.game.detectGame())) : null,
      canShare ? act('Teilen oder in Dateien sichern', 'Öffnet das Teilen-Menü des Geräts.', share) : null,
      act('Andere Datei öffnen', 'Schließt die aktuelle Datei. Nicht gespeicherte Änderungen gehen verloren.', () => {
        if (S.changes.size && !window.confirm('Es gibt ungespeicherte Änderungen. Trotzdem schließen?')) return;
        closeFile();
        renderAll();
      }),
    ),
  );
}

// ------------------------------------------------------------------ Gesamtdarstellung

const view = h('div', { id: 'view' });

function renderAll(): void {
  clear(view);
  if (!S.loaded) {
    view.append(startScreen());
    $('filechip').textContent = '';
    ($('filechip') as HTMLElement).hidden = true;
    view.classList.remove('editing');
  } else {
    ($('filechip') as HTMLElement).hidden = false;
    $('filechip').textContent = S.loaded.fileName;
    view.append(partyBar, charHead, tabBar, panel);
    view.classList.add('editing');
    renderParty();
    renderHead();
    renderTabs();
    renderPanel();
  }
  renderChrome();
}

function init(): void {
  $('ver').textContent = `v${VERSION}`;
  document.title = `BG:EE Editor v${VERSION}`;
  $('nojs').hidden = true;
  $('main').append(view);
  const footer = $('footer');
  clear(footer);
  footer.append(h('div', { class: 'footer-in' }, changeBtn, undoBtn, moreBtn, saveBtn));
  hooks.chrome = renderChrome;
  hooks.head = () => {
    renderParty();
    renderHead();
  };
  hooks.view = () => {
    renderParty();
    renderHead();
    renderPanel();
  };

  for (const id of ['file', 'dir']) {
    $<HTMLInputElement>(id).addEventListener('change', (e) => {
      const input = e.target as HTMLInputElement;
      handlePicked(input.files);
      input.value = '';
    });
  }
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    void handleDrop(e.dataTransfer);
  });
  window.addEventListener('beforeunload', (e) => {
    if (S.changes.size && !S.saved) e.preventDefault();
  });
  window.addEventListener('error', (e) => toast(`Unerwarteter Fehler: ${e.message}`, 'error'));
  window.addEventListener('unhandledrejection', (e) => toast(`Unerwarteter Fehler: ${String((e.reason as Error)?.message ?? e.reason)}`, 'error'));
  if (hasCustomIcons()) document.body.classList.add('custom-icons');
  // Offline-Betrieb für die installierte App; nur über http(s), nicht bei einer lokal geöffneten Datei.
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
  renderAll();
}

// changed wird von den Bausteinen importiert, hier nur damit Bundler es behält
void changed;

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
