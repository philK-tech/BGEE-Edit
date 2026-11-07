import { h, openSheet, toast, type SheetHandle } from './dom.js';
import { CATEGORIES, categoryHas, icon, itemIcon, itemIconKey } from './icons.js';
import { S as APP, changed } from './state.js';
import { note, stepper, toggle } from './widgets.js';
import { ITEM_SLOT } from '../schema.js';
import { SLOT_LABELS } from '../labels.js';
import { germanOnlyItems, itemLabel, itemName, uniqueItems } from '../item-names.js';
import { describeItem } from '../item-describe.js';
import { availabilityNote, itemAvailability } from '../item-games.js';
import { exclusiveConflicts, exclusiveNote, isExclusive, restriction, usageReason } from '../item-usage.js';
import { allowedSlots, BACKPACK_RANGE, defaultQuantity } from '../item-slots.js';
import type { ChrFile, InventoryItem } from '../chr.js';

const S = ITEM_SLOT;
const BACKPACK = Array.from({ length: 16 }, (_, i) => S.INVENTORY_FIRST + i);

/** Ausrüstung liegt direkt auf der Figur (wie im Diablo-Inventar). Die Lage der Plätze steht im CSS (.doll .sN). */
const DOLL_SLOTS = [S.HEAD, S.NECK, S.BACK, S.BODY, S.QUICK_WEAPON1, S.SHIELD, S.FINGER1, S.WAIST, S.FINGER2, S.HANDS, S.FEET, S.QUIVER1, S.QUIVER2, S.QUIVER3];
const HOTBAR = [S.QUICK_WEAPON2, S.QUICK_WEAPON3, S.QUICK_WEAPON4, S.QUICK_SLOT1, S.QUICK_SLOT2, S.QUICK_SLOT3];

const SLOT_ICON = (slot: number): string => {
  if (slot === S.HEAD) return 'helmet';
  if (slot === S.NECK) return 'amulet';
  if (slot === S.BACK) return 'cloak';
  if (slot === S.BODY) return 'armor';
  if (slot === S.HANDS) return 'gloves';
  if (slot === S.SHIELD) return 'shield';
  if (slot === S.FINGER1 || slot === S.FINGER2) return 'ring';
  if (slot === S.WAIST) return 'belt';
  if (slot === S.FEET) return 'boots';
  if (slot >= S.QUICK_WEAPON1 && slot <= S.QUICK_WEAPON4) return 'sword';
  if (slot >= S.QUIVER1 && slot <= S.QUIVER3) return 'quiver';
  if (slot >= S.QUICK_SLOT1 && slot <= S.QUICK_SLOT3) return 'potion';
  return 'bag';
};

export const slotLabel = (slot: number): string => SLOT_LABELS[slot] ?? `Platz ${slot}`;
/** Kleines Wappen für Gegenstände, die es nur in einem Spiel gibt. */
const warnOf = (resref: string): string => availabilityNote(itemAvailability(resref, APP.gameKind), APP.gameKind);
/** Ausrüstungsplätze, bei denen das Spiel die Klasse prüft: Rüstung, Waffen, Umhang (nicht Munition oder Rucksack). */
const isEquipSlot = (slot: number): boolean => slot <= 12 || slot === 17;
const nameOf = (it: InventoryItem | null): string => (it ? itemLabel(it.resref).name : 'leer');
/** Kachel- und Trefferzeilen-Symbol: Form nach englischem Namen, Anreicherungsstufe nach dem angezeigten (deutschen) Namen. */
const iconFor = (resref: string, extra = ''): HTMLElement => itemIcon(resref, itemName(resref), extra, itemLabel(resref).name);

/** Inventar als Ausrüstungspuppe plus Rucksack. Antippen öffnet ein Blatt zum Bearbeiten oder Hinzufügen. */
export function inventoryPanel(cre: ChrFile, owner: string): HTMLElement {
  /** Grund, warum diese Figur den Gegenstand nicht benutzen darf (Klasse, Rasse, Gesinnung), sonst null. */
  const whyNot = (code: string): string | null => {
    const r = restriction(code, { classId: cre.get('class'), race: cre.get('race'), alignment: cre.get('alignment') });
    return r ? usageReason(r) : null;
  };
  const root = h('div', { class: 'inv-panel' });
  let moving: number | null = null;

  const log = (slot: number, from: string, to: string) => changed(`inv:${owner}:${slot}`, `${owner}: ${slotLabel(slot)}`, from, to);

  const validTargets = (fromSlot: number): number[] => {
    const inv = cre.getInventory();
    const it = inv[fromSlot];
    return it ? allowedSlots(it.resref).filter((i) => !inv[i]) : [];
  };

  const tile = (slot: number): HTMLElement => {
    const inv = cre.getInventory();
    const it = inv[slot] ?? null;
    const isTarget = moving !== null && !it && validTargets(moving).includes(slot);
    // Leere Rucksackplätze bleiben schlicht (nur die Nummer), damit die belegten hervorstechen.
    const quietEmpty = !it && BACKPACK_RANGE.includes(slot);
    const cls = ['tile', `s${slot}`, it ? 'full' : 'empty', quietEmpty ? 'bp' : '', isTarget ? 'target' : '', moving === slot ? 'from' : ''].filter(Boolean).join(' ');
    const label = it ? nameOf(it) : quietEmpty ? String(BACKPACK_RANGE.indexOf(slot) + 1) : slotLabel(slot);
    const clash = it && isExclusive(it.resref) && exclusiveConflicts(inv.slice(0, 18).map((x) => x?.resref)).length > 0;
    const t = h(
      'button',
      { type: 'button', class: cls, 'aria-label': `${slotLabel(slot)}: ${it ? nameOf(it) : 'leer'}`, onclick: () => onTile(slot) },
      it ? iconFor(it.resref) : quietEmpty ? null : icon(SLOT_ICON(slot), 'ghost'),
      it && it.qty1 > 1 ? h('span', { class: 'qty' }, `×${it.qty1}`) : null,
      it && (warnOf(it.resref) || (slot < 18 && ((isEquipSlot(slot) && whyNot(it.resref)) || clash))) ? h('span', { class: 'warnmark', title: warnOf(it.resref) || (isEquipSlot(slot) && whyNot(it.resref) ? whyNot(it.resref)! : exclusiveNote) }, '⚠') : null,
      h('span', { class: 'tname' }, label),
    );
    return t;
  };

  const onTile = (slot: number) => {
    if (moving !== null) {
      if (slot === moving) {
        moving = null;
        return draw();
      }
      if (!validTargets(moving).includes(slot)) return toast('Dieser Gegenstand passt nicht in den Platz oder er ist belegt.', 'error');
      const inv = cre.getInventory();
      const item = inv[moving]!;
      const from = moving;
      cre.putItem(slot, item);
      cre.putItem(from, null);
      log(from, nameOf(item), 'leer');
      log(slot, 'leer', nameOf(item));
      moving = null;
      toast(`${nameOf(item)} nach ${slotLabel(slot)} verschoben.`, 'ok');
      return draw();
    }
    if (cre.getInventory()[slot]) openItem(slot);
    else openAdd(slot);
  };

  // ---------------------------------------------------------- vorhandener Gegenstand
  const openItem = (slot: number) => {
    const first = cre.getInventory()[slot]!;
    const name = nameOf(first);
    const stack = defaultQuantity(first.resref) === 1;
    let handle: SheetHandle | null = null;
    const current = () => cre.getInventory()[slot]!;

    const body = h(
      'div',
      { class: 'sheet-body' },
      h('div', { class: 'itemhead' }, iconFor(first.resref, 'big'), h('div', {}, h('div', { class: 'iname' }, name), itemLabel(first.resref).en ? h('small', { class: 'ien' }, itemLabel(first.resref).en) : null, h('code', {}, first.resref))),
      effectsBlock(first.resref),
      warnOf(first.resref) ? h('p', { class: 'note warn' }, '⚠ ', warnOf(first.resref)) : null,
      isEquipSlot(slot) && whyNot(first.resref) ? h('p', { class: 'note warn' }, '⚠ ', whyNot(first.resref)!) : null,
      slot < 18 && isExclusive(first.resref) && exclusiveConflicts(cre.getInventory().slice(0, 18).map((x) => x?.resref)).length > 0 ? h('p', { class: 'note warn' }, '⚠ ', exclusiveNote) : null,
      stepper({
        label: `${owner}: ${name} (${stack ? 'Menge' : 'Ladungen'})`,
        get: () => current().qty1,
        set: (v) => cre.putItem(slot, { ...current(), qty1: v }),
        min: 0,
        max: 65535,
        presets: stack ? [{ label: '+10', to: (c) => c + 10 }, { label: '+50', to: (c) => c + 50 }, { label: '99', to: () => 99 }] : undefined,
        onAfter: draw,
      }),
      toggle('Identifiziert', (current().flags & 1) !== 0, (on) => {
        const before = current().flags & 1 ? 'ja' : 'nein';
        cre.putItem(slot, { ...current(), flags: on ? current().flags | 1 : current().flags & ~1 });
        changed(`ident:${owner}:${slot}`, `${owner}: ${name} identifiziert`, before, on ? 'ja' : 'nein');
      }),
      h(
        'div',
        { class: 'btnrow' },
        validTargets(slot).length
          ? h('button', { type: 'button', class: 'btn', onclick: () => { handle?.close(); moving = slot; draw(); } }, 'Verschieben …')
          : null,
        h(
          'button',
          {
            type: 'button',
            class: 'btn danger',
            onclick: () => {
              cre.putItem(slot, null);
              log(slot, name, 'leer');
              handle?.close();
              draw();
            },
          },
          'Entfernen',
        ),
      ),
    );
    handle = openSheet(name, `${slotLabel(slot)} · ${owner}`, body, draw);
  };

  // ---------------------------------------------------------- freier Platz
  const openAdd = (slot: number) => {
    let handle: SheetHandle | null = null;
    let cat: readonly string[] | null = null;
    let showOther = false;
    const search = h('input', { type: 'search', placeholder: 'Name oder Code suchen …', autocomplete: 'off', autocapitalize: 'off', 'aria-label': 'Gegenstand suchen' });
    const results = h('div', { class: 'results', role: 'list' });
    const count = h('div', { class: 'note' });
    const chips = h('div', { class: 'chips' });

    const add = (resref: string) => {
      const q = Math.max(1, defaultQuantity(resref));
      const item: InventoryItem = { resref, expiry: 0, qty1: defaultQuantity(resref) ? q : 0, qty2: 0, qty3: 0, flags: 1 };
      cre.putItem(slot, item);
      log(slot, 'leer', nameOf(item));
      handle?.close();
      toast(`${nameOf(item)} hinzugefügt.`, 'ok');
      draw();
    };

    const refresh = () => {
      const q = search.value.trim().toLowerCase();
      const fits = (code: string) => showOther || ['yes', 'unknown'].includes(itemAvailability(code, APP.gameKind));
      // Je Eintrag: Code, englischer Name (für Symbolwahl und Kategorie), angezeigter Name (deutsch, sonst englisch).
      const all = [...uniqueItems(), ...germanOnlyItems()]
        .map(([code, en]) => ({ code, en, label: itemLabel(code) }))
        .filter(({ code, en }) => allowedSlots(code).includes(slot) && fits(code) && categoryHas(cat, itemIconKey(code, en)));
      const matched = q ? all.filter((e) => e.label.name.toLowerCase().includes(q) || e.en.toLowerCase().includes(q) || e.code.toLowerCase().includes(q)) : all;
      matched.sort((a, b) => Number(b.label.name.toLowerCase().startsWith(q)) - Number(a.label.name.toLowerCase().startsWith(q)) || a.label.name.localeCompare(b.label.name, 'de'));
      results.textContent = '';
      for (const { code, en, label } of matched.slice(0, 40)) {
        results.append(
          h('button', { type: 'button', class: 'result', role: 'listitem', onclick: () => add(code) }, itemIcon(code, en, '', label.name), h('span', { class: 'rname' }, label.name, label.en ? h('small', {}, label.en) : null, warnOf(code) ? h('small', {}, '⚠ nicht in diesem Spiel') : whyNot(code) ? h('small', {}, '⚠ nicht für diese Figur') : null), h('code', {}, code)),
        );
      }
      count.textContent = matched.length === 0 ? 'Nichts gefunden. Unten kannst du einen eigenen Code eingeben.' : matched.length > 40 ? `40 von ${matched.length} Treffern. Weiter eingrenzen mit der Suche oder einer Kategorie.` : `${matched.length} Treffer`;
    };

    const drawChips = () => {
      chips.textContent = '';
      chips.append(h('button', { type: 'button', class: `chip${showOther ? ' on' : ''}`, onclick: () => { showOther = !showOther; drawChips(); refresh(); } }, APP.gameKind === 'BG2' ? 'Auch BG1-Gegenstände' : 'Auch BG2-Gegenstände'));
      for (const [label, keys] of CATEGORIES) {
        chips.append(h('button', { type: 'button', class: `chip${cat === keys ? ' on' : ''}`, onclick: () => { cat = keys; drawChips(); refresh(); } }, label));
      }
    };

    const custom = h('input', { type: 'text', placeholder: 'z. B. SW1H01', maxlength: 8, autocomplete: 'off', autocapitalize: 'characters', 'aria-label': 'Eigener Code' });
    const unknownOk = h('input', { type: 'checkbox' });
    const customBox = h(
      'details',
      { class: 'custom' },
      h('summary', {}, 'Eigenen Code eingeben'),
      note('Für Mod-Gegenstände oder Neuheiten der Enhanced Edition, die nicht in der Liste stehen. Ein falscher Code kann das Spiel beim Laden stören.'),
      custom,
      h('label', { class: 'check' }, unknownOk, 'Unbekannte Codes erlauben'),
      h('button', { type: 'button', class: 'btn', onclick: () => {
        const code = custom.value.trim().toUpperCase();
        if (!/^[A-Z0-9_]{3,8}$/.test(code)) return toast('Ein Code hat 3 bis 8 Buchstaben oder Ziffern.', 'error');
        if (!itemName(code) && !unknownOk.checked) return toast(`Code ${code} steht nicht in der Liste. Zum Hinzufügen „Unbekannte Codes erlauben“ ankreuzen.`, 'error');
        if (!allowedSlots(code).includes(slot)) return toast(`${code} passt nicht in diesen Platz.`, 'error');
        add(code);
      } }, 'Hinzufügen'),
    );

    search.addEventListener('input', refresh);
    drawChips();
    refresh();
    const body = h('div', { class: 'sheet-body' }, search, chips, count, results, customBox);
    handle = openSheet('Gegenstand hinzufügen', `${slotLabel(slot)} · ${owner}`, body);
    setTimeout(() => search.focus({ preventScroll: true }), 50);
  };

  // ---------------------------------------------------------- Zeichnen
  const section = (title: string, ...children: HTMLElement[]) => h('section', { class: 'card' }, h('h3', {}, title), ...children);

  const draw = () => {
    root.textContent = '';
    const inv = cre.getInventory();
    const used = inv.filter((x, i) => x && i <= S.INVENTORY_LAST).length;
    if (moving !== null) {
      const it = inv[moving];
      root.append(h('div', { class: 'banner' }, h('span', {}, `Wähle den Zielplatz für ${nameOf(it ?? null)} (grün markiert).`), h('button', { type: 'button', class: 'btn small', onclick: () => { moving = null; draw(); } }, 'Abbrechen')));
    }
    root.append(
      section(
        'Ausrüstung',
        (() => {
          const stage = h('div', { class: 'doll' });
          stage.append(...DOLL_SLOTS.map(tile));
          return stage;
        })(),
        h('div', { class: 'row-title' }, 'Zweitwaffen und Schnellplätze'),
        h('div', { class: 'hotbar' }, ...HOTBAR.map(tile)),
      ),
      section(`Rucksack (${BACKPACK.filter((i) => inv[i]).length} von 16)`, h('div', { class: 'tiles4 bpgrid' }, ...BACKPACK.map(tile))),
      note(`${used} Gegenstände insgesamt. Tippe auf einen Platz, um zu bearbeiten oder etwas hinzuzufügen.`),
    );
  };

  draw();
  return root;
}


/** Werte eines Gegenstands für das Detailblatt. */
/** Boni und Effekte eines Gegenstands als eine Liste (Zahlen und Sondereffekte zusammen). */
function effectsBlock(resref: string): HTMLElement | null {
  const lines = describeItem(resref);
  if (!lines.length) return null;
  return h('ul', { class: 'itemstats' }, ...lines.map((l) => h('li', {}, l)));
}
