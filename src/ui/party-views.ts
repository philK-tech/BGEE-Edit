import { h, openSheet, toast } from './dom.js';
import { CATEGORIES, categoryHas, itemIcon, itemIconKey } from './icons.js';
import { titleOf, describe } from './state.js';
import { card, note } from './widgets.js';
import type { GameFile, GameCharacter } from '../game.js';
import { equipment } from '../equipment.js';
import { equipmentHpBonus } from '../item-effects.js';
import { itemLabel, itemName } from '../item-names.js';
import { itemNameDe, itemNameDeByEnglish } from '../item-names-de.js';
import { spellLabel } from '../spells.js';
import { VERSION } from '../version.js';
import { itemAvailability } from '../item-games.js';
import { unusableFor } from '../item-usage.js';

const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '±0');
const partyOf = (g: GameFile): GameCharacter[] => g.characters.filter((c) => c.inParty).sort((a, b) => a.partyPosition - b.partyPosition);

/**
 * Alle Mitglieder nebeneinander: Stufe, Trefferpunkte, ungefähre Rüstungsklasse mit Ausrüstung, ETW0 und Attribute.
 * Ein Tipp auf eine Zeile öffnet den Charakter.
 */
export function overviewCard(g: GameFile, onPick: (c: GameCharacter) => void): HTMLElement {
  const rows = partyOf(g).map((c) => {
    const cre = c.cre;
    const eq = equipment(cre);
    const max = cre.hpBase + equipmentHpBonus(cre);
    const low = cre.hpCurrent < max;
    return h(
      'tr',
      { class: 'ovrow', tabindex: '0', role: 'button', 'aria-label': `${titleOf(c)} öffnen`, onclick: () => onPick(c), onkeydown: (e: Event) => { const k = (e as KeyboardEvent).key; if (k === 'Enter' || k === ' ') onPick(c); } },
      h('th', { scope: 'row' }, titleOf(c), h('small', {}, describe(cre))),
      h('td', { class: low ? 'low' : '' }, `${cre.hpCurrent}/${max}`),
      h('td', {}, String(eq.ac)),
      h('td', {}, String(cre.thac0)),
      h('td', {}, String(cre.strength)),
      h('td', {}, String(cre.dexterity)),
      h('td', {}, String(cre.constitution)),
      h('td', {}, String(cre.intelligence)),
      h('td', {}, String(cre.wisdom)),
      h('td', {}, String(cre.charisma)),
      h('td', {}, cre.experience.toLocaleString('de-DE')),
    );
  });
  const head = ['TP', 'RK', 'ETW0', 'ST', 'GE', 'KO', 'IN', 'WE', 'CH', 'EP'];
  return card(
    'Gruppenübersicht',
    h(
      'div',
      { class: 'ovwrap' },
      h('table', { class: 'ovtable' }, h('thead', {}, h('tr', {}, h('th', {}, 'Name'), ...head.map((t) => h('th', {}, t)))), h('tbody', {}, ...rows)),
    ),
    note('RK ist eine Näherung mit Ausrüstung und Geschick, ohne Zauber.'),
  );
}

interface Entry {
  resref: string;
  label: { name: string; en?: string };
  holders: { c: GameCharacter; count: number }[];
  total: number;
}

function collect(g: GameFile): Entry[] {
  const map = new Map<string, Entry>();
  for (const c of partyOf(g)) {
    for (const it of c.cre.getInventory()) {
      if (!it) continue;
      const key = it.resref.toUpperCase();
      const e = map.get(key) ?? { resref: it.resref, label: itemLabel(it.resref), holders: [], total: 0 };
      const n = Math.max(1, it.qty1 || 1);
      const h1 = e.holders.find((x) => x.c === c);
      if (h1) h1.count += n;
      else e.holders.push({ c, count: n });
      e.total += n;
      map.set(key, e);
    }
  }
  return [...map.values()];
}

/** Durchsuchbare Liste aller Gegenstände in den Inventaren der Gruppe, mit Träger. Ein Tipp öffnet dessen Inventar. */
export function partyItemsCard(g: GameFile, onPick: (c: GameCharacter) => void): HTMLElement {
  const entries = collect(g);
  let cat: readonly string[] | null = null;
  const results = h('div', { class: 'pitems', role: 'list' });
  const input = h('input', { type: 'search', class: 'search', placeholder: 'Gegenstand suchen (deutsch oder englisch) …', 'aria-label': 'Gegenstände der Gruppe durchsuchen' });
  const chips = h('div', { class: 'chips', role: 'tablist', 'aria-label': 'Kategorie' });
  const count = h('p', { class: 'note' });
  const more = h('button', { type: 'button', class: 'btn small', hidden: true }, 'Mehr anzeigen');
  const PAGE = 12;
  let shown = PAGE;

  const render = () => {
    const q = input.value.trim().toLowerCase();
    const list = entries
      .filter((e) => categoryHas(cat, itemIconKey(e.resref, itemName(e.resref))))
      .filter((e) => !q || e.label.name.toLowerCase().includes(q) || (e.label.en ?? '').toLowerCase().includes(q) || (itemName(e.resref) ?? '').toLowerCase().includes(q) || e.resref.toLowerCase().includes(q))
      .sort((a, b) => a.label.name.localeCompare(b.label.name, 'de'));
    results.textContent = '';
    for (const e of list.slice(0, shown)) {
      const who = e.holders.map((x) => `${titleOf(x.c)}${x.count > 1 ? ` ×${x.count}` : ''}`).join(', ');
      results.append(
        h(
          'button',
          { type: 'button', class: 'result', role: 'listitem', onclick: () => onPick(e.holders[0]!.c) },
          itemIcon(e.resref, itemName(e.resref), '', e.label.name),
          h('span', { class: 'rname' }, e.label.name, h('small', {}, who)),
          h('code', {}, e.total > 1 ? `×${e.total}` : ''),
        ),
      );
    }
    count.textContent = list.length ? `${list.length} Gegenstand${list.length === 1 ? '' : 'e'}` : 'Nichts gefunden.';
    (more as HTMLButtonElement).hidden = list.length <= shown;
  };
  more.addEventListener('click', () => {
    shown += 30;
    render();
  });
  const drawChips = () => {
    chips.textContent = '';
    for (const [name, keys] of CATEGORIES) {
      const on = keys === cat;
      chips.append(h('button', { type: 'button', role: 'tab', class: `chip${on ? ' on' : ''}`, 'aria-selected': on, onclick: () => { cat = keys; shown = PAGE; drawChips(); render(); } }, name));
    }
  };
  input.addEventListener('input', () => {
    shown = PAGE;
    render();
  });
  drawChips();
  render();
  return card('Gegenstände der Gruppe', input, chips, count, results, more);
}

// ------------------------------------------------------------------ Diagnose

/** Text für das Diagnose-Blatt: Version, Datei und alles, was der Editor nicht kennt (Gegenstände, Zauber). */
export function diagnosticsText(g: GameFile, fileName: string, edition: string, game: 'BG1' | 'BG2' | 'unknown' = 'unknown'): string {
  const lines: string[] = [];
  lines.push(`BG:EE Editor ${VERSION}`);
  lines.push(`Datei: ${fileName}`);
  lines.push(`Spiel (erkannt): ${edition}`);
  lines.push(`Charaktere: ${g.characters.length}, Gruppe: ${g.partySize}, Gebiet: ${g.currentArea}`);
  lines.push(`Aufbau der Datei: ${g.canChangeParty ? 'wie erwartet' : 'weicht ab, Gruppe und Gegenstände nur eingeschränkt änderbar'}`);

  const unknownItems = new Map<string, Set<string>>();
  const notForClass = new Set<string>();
  const notForGame = new Set<string>();
  const unknownSpells = new Map<string, Set<string>>();
  const unknownAbilities = new Map<string, Set<string>>();
  for (const c of g.characters) {
    const who = titleOf(c);
    for (const it of c.cre.getInventory()) {
      if (!it) continue;
      const code = it.resref.toUpperCase();
      const en = itemName(code);
      if (!en && !itemNameDe(code) && !/^I?HELM/.test(code)) {
        (unknownItems.get(code) ?? unknownItems.set(code, new Set()).get(code)!).add(who);
      }
      if (c.inParty && unusableFor(code, c.cre.get('class'), { race: c.cre.get('race'), alignment: c.cre.get('alignment') })) notForClass.add(`${itemLabel(code).name} (${who})`);
      const av = itemAvailability(code, game);
      if (av === 'no') notForGame.add(`${itemLabel(code).name} (${who})`);
    }
    const book = c.cre.getSpellBook();
    for (const k of [...book.known, ...book.memorized]) {
      const l = spellLabel(k.resref);
      if (l.name !== k.resref) continue;
      const target = /^SP(WI|PR)/.test(k.resref.toUpperCase()) ? unknownSpells : unknownAbilities;
      (target.get(k.resref) ?? target.set(k.resref, new Set()).get(k.resref)!).add(who);
    }
  }
  const fmt = (m: Map<string, Set<string>>) => [...m].sort().map(([code, who]) => `  ${code}: ${[...who].slice(0, 4).join(', ')}${who.size > 4 ? ` +${who.size - 4}` : ''}`);
  lines.push('');
  lines.push(`Gegenstände ohne Namen: ${unknownItems.size}`);
  lines.push(...fmt(unknownItems));
  lines.push(`Zauber ohne Namen: ${unknownSpells.size}`);
  lines.push(...fmt(unknownSpells));
  lines.push(`Fähigkeiten ohne Namen (angeboren, Klasse): ${unknownAbilities.size}`);
  lines.push(...fmt(unknownAbilities));
  lines.push('');
  lines.push(`Für die Klasse nicht erlaubte Gegenstände in der Gruppe: ${notForClass.size}`);
  lines.push(...[...notForClass].sort().slice(0, 20).map((s) => `  ${s}`));
  lines.push(`Gegenstände, die es in diesem Spiel nicht gibt: ${notForGame.size}`);
  lines.push(...[...notForGame].sort().slice(0, 20).map((s) => `  ${s}`));
  return lines.join('\n');
}

export function openDiagnostics(g: GameFile, fileName: string, edition: string, game: 'BG1' | 'BG2' | 'unknown'): void {
  const text = diagnosticsText(g, fileName, edition, game);
  const pre = h('pre', { class: 'diag' }, text);
  openSheet(
    'Diagnose',
    'Kopieren und mir schicken, wenn etwas fehlt oder falsch heißt',
    h(
      'div',
      { class: 'sheet-body' },
      pre,
      h(
        'button',
        {
          type: 'button',
          class: 'btn primary',
          onclick: async () => {
            try {
              await navigator.clipboard.writeText(text);
              toast('Kopiert.', 'ok');
            } catch {
              // Zwischenablage nicht erlaubt: Text markieren, damit man von Hand kopieren kann.
              const r = document.createRange();
              r.selectNodeContents(pre);
              const sel = window.getSelection();
              sel?.removeAllRanges();
              sel?.addRange(r);
              toast('Text markiert, bitte von Hand kopieren.', 'info');
            }
          },
        },
        'In die Zwischenablage kopieren',
      ),
    ),
  );
}
