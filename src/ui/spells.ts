import { h, openSheet, toast, type SheetHandle } from './dom.js';
import { icon, spellIcon } from './icons.js';
import { changed, hooks, type ViewChar } from './state.js';
import { card, note, stepper } from './widgets.js';
import type { SpellBook } from '../chr.js';
import { SPELL_TYPE, spellCatalog, spellLabel, spellLevelOf, spellTypeOf } from '../spells.js';
import { spellSchool } from '../spell-names-de.js';
import { spellName } from '../spell-names.js';
import { STAR_TEXT, spellStars, starString, type SpellGroup, type Stars } from '../spell-ratings.js';
import { S } from './state.js';
import { SCHOOL_NAMES, oppositionSchools } from '../rules.js';
import { spellIconKey } from '../spell-icons.js';
import { effectiveSlotMax } from '../item-effects.js';

const CLASS_SORCERER = 19;
const TYPE_TITLE: Record<number, string> = { [SPELL_TYPE.WIZARD]: 'Magier', [SPELL_TYPE.PRIEST]: 'Priester und Druiden' };
const TYPE_ICON: Record<number, string> = { [SPELL_TYPE.WIZARD]: 'mage', [SPELL_TYPE.PRIEST]: 'priest' };

const sameSlot = (type: number, level: number) => (x: { type: number; level: number }) => x.type === type && x.level === level;

/**
 * Zauber bearbeiten: bekannte Zauber hinzufügen und entfernen, Zauberplätze und Memorierung ändern.
 * Der Editor prüft nicht, ob eine Klasse einen Zauber überhaupt wirken darf.
 */
/** Gewählter Grad je Charakter und Zaubertyp (null = alle), wie die Reiter im Zauberbuch des Spiels. */
const shownLevel = new Map<string, number | null>();

export function spellsTab(v: ViewChar): HTMLElement {
  const cre = v.cre;
  const owner = v.title;
  const sorcerer = cre.get('class') === CLASS_SORCERER;
  // Spezialisten dürfen Zauber ihrer Gegenschule laut Regeln nicht lernen. Das Spiel nimmt sie trotzdem an.
  const opposition = oppositionSchools(cre.get('class'), cre.get('kit'));
  const oppositionOf = (resref: string): string | undefined => {
    const sc = spellSchool(resref);
    return sc && opposition.includes(sc) ? sc : undefined;
  };
  // Sterne nach Haeravon. Druiden haben eine eigene Bewertungsgruppe, alle anderen Priester die der Kleriker.
  const isDruid = cre.get('class') === 11 || cre.get('class') === 16;
  const starsOf = (resref: string): Stars | undefined => {
    const en = spellName(resref);
    if (!en) return undefined;
    const t = spellTypeOf(resref);
    const group: SpellGroup = t === SPELL_TYPE.WIZARD ? 'A' : isDruid ? 'D' : 'C';
    return spellStars(en, group, S.gameKind);
  };
  const starBadge = (resref: string): HTMLElement | null => {
    const st = starsOf(resref);
    return st ? h('span', { class: `starRating s${st}`, title: STAR_TEXT[st], 'aria-label': `${st} von 3 Sternen: ${STAR_TEXT[st]}` }, starString(st)) : null;
  };
  const schoolNote = (resref: string, en?: string): string => [SCHOOL_NAMES[spellSchool(resref) ?? ''], en].filter(Boolean).join(' · ');

  const edit = (fn: (b: SpellBook) => void): void => {
    const b = cre.getSpellBook();
    fn(b);
    cre.setSpellBook(b);
  };
  const slotMax = (b: SpellBook, type: number, level: number) => b.slots.find(sameSlot(type, level))?.max ?? 0;
  /** Effektive Zauberplätze: gespeicherte Basis plus Bonus durch ausgerüstete Gegenstände (siehe item-effects.ts). */
  const effectiveMax = (b: SpellBook, type: number, level: number) => effectiveSlotMax(slotMax(b, type, level), cre, type, level);

  const book = cre.getSpellBook();
  const root = h('div', { class: 'panel-body' });

  const usedTotal = book.memorized.reduce((n, g) => n + g.times, 0);
  root.append(
    card(
      'Zauberbuch',
      h('p', { class: 'note' }, `${book.known.filter((k) => k.type !== SPELL_TYPE.INNATE).length} Zauber bekannt, ${usedTotal} memoriert.${sorcerer ? ' Als Hexenmeister werden Zauber automatisch mit allen Plätzen memoriert.' : ' Beim Speichern sind alle memorierten Zauber wieder einsatzbereit.'}`),
    ),
  );

  // --------------------------------------------------------------- je Typ
  for (const type of [SPELL_TYPE.WIZARD, SPELL_TYPE.PRIEST]) {
    const known = book.known.filter((k) => k.type === type);
    const levels = new Set<number>(known.map((k) => k.level));
    for (const s of book.slots) if (s.type === type && s.max > 0) levels.add(s.level);
    for (const g of book.memorized) if (g.type === type) levels.add(g.level);
    if (!levels.size && !known.length) continue;

    const parts: HTMLElement[] = [];
    const sortedLevels = [...levels].sort((a, b) => a - b);
    const filterKey = `${owner}:${type}`;
    const chosen = shownLevel.get(filterKey) ?? null;
    if (sortedLevels.length > 1) {
      const pick = (lv: number | null) => () => {
        shownLevel.set(filterKey, lv);
        hooks.view();
      };
      parts.push(
        h(
          'div',
          { class: 'chips gradtabs', role: 'tablist', 'aria-label': `${TYPE_TITLE[type]}: Grad` },
          h('button', { type: 'button', role: 'tab', class: `chip${chosen === null ? ' on' : ''}`, 'aria-selected': chosen === null, onclick: pick(null) }, 'Alle'),
          ...sortedLevels.map((lv) => h('button', { type: 'button', role: 'tab', class: `chip${chosen === lv ? ' on' : ''}`, 'aria-selected': chosen === lv, onclick: pick(lv) }, `Grad ${lv + 1}`)),
        ),
      );
    }
    for (const level of sortedLevels) {
      if (chosen !== null && level !== chosen) continue;
      const spells = known.filter((k) => k.level === level).sort((a, b) => spellLabel(a.resref).name.localeCompare(spellLabel(b.resref).name, 'de'));
      const header = h('div', { class: 'row-title' }, `Grad ${level + 1}`);
      const slotsCtl = stepper({
        label: `${owner}: Grad ${level + 1} Zauberplätze (${TYPE_TITLE[type]})`,
        display: 'Zauberplätze',
        get: () => slotMax(cre.getSpellBook(), type, level),
        set: (n) =>
          edit((b) => {
            let slot = b.slots.find(sameSlot(type, level));
            if (!slot) {
              slot = { type, level, max: 0, max2: 0 };
              b.slots.push(slot);
            }
            slot.max = n;
            slot.max2 = n;
            if (sorcerer) {
              for (const g of b.memorized.filter(sameSlot(type, level))) {
                g.times = n;
                g.ready = Math.min(g.ready, n);
              }
            }
          }),
        min: 0,
        max: 99,
        compact: true,
        hint: 'Plätze für diesen Grad',
        onAfter: hooks.view,
      });
      const memGroups = () => cre.getSpellBook().memorized.filter(sameSlot(type, level)).sort((a, b) => spellLabel(a.resref).name.localeCompare(spellLabel(b.resref).name, 'de'));
      /** Setzt, wie oft ein Zauber memoriert ist. Kappt die Summe je Grad auf die effektiven Zauberplätze (Basis plus Ausrüstungsbonus) und gibt den tatsächlich gesetzten Wert zurück. */
      const setMemorized = (resref: string, n: number): number => {
        let clamped = 0;
        let capped = false;
        edit((b) => {
          let g = b.memorized.find((x) => x.type === type && x.level === level && x.resref === resref);
          const cap = effectiveMax(b, type, level);
          const othersTotal = b.memorized.filter(sameSlot(type, level)).reduce((s, x) => s + (x === g ? 0 : x.times), 0);
          const allowed = Math.max(0, cap - othersTotal);
          clamped = Math.max(0, Math.min(n, allowed, 20));
          capped = n > allowed;
          if (!g) {
            if (clamped <= 0) return;
            g = { resref, type, level, times: 0, ready: 0 };
            b.memorized.push(g);
          }
          const diff = clamped - g.times;
          g.times = clamped;
          g.ready = diff > 0 ? g.ready + diff : Math.min(g.ready, clamped);
          if (clamped === 0) b.memorized = b.memorized.filter((x) => x !== g);
        });
        if (capped) toast(`Keine Zauberplätze mehr frei (Grad ${level + 1}).`, 'info');
        return clamped;
      };
      const memBar = h(
        'div',
        { class: 'mem-tray' },
        h(
          'div',
          { class: 'row-title' },
          `Eingeprägt: ${memGroups().reduce((s, g) => s + g.times, 0)}/${effectiveMax(cre.getSpellBook(), type, level)}`,
          effectiveMax(cre.getSpellBook(), type, level) > slotMax(cre.getSpellBook(), type, level)
            ? ` (${slotMax(cre.getSpellBook(), type, level)} Grundwert, Rest durch Ausrüstung)`
            : '',
          (() => {
            const over = memGroups().reduce((s, g) => s + g.times, 0) - effectiveMax(cre.getSpellBook(), type, level);
            return over > 0 ? h('span', { class: 'over' }, ` · ${over} zu viel, wird beim Speichern gekürzt`) : null;
          })(),
        ),
        h(
          'div',
          { class: 'mem-bar' },
          ...memGroups().flatMap((g) => {
            const l = spellLabel(g.resref);
            return Array.from({ length: g.times }, (_, i) => {
              const usedUp = i >= g.ready;
              return h(
                'button',
                {
                  type: 'button',
                  class: `mem-slot${usedUp ? ' used' : ''}`,
                  title: usedUp ? `${l.name} (verbraucht)` : l.name,
                  'aria-label': `${owner}: einmal weniger ${l.name} memorieren`,
                  onclick: () => {
                    const before = g.times;
                    const after = setMemorized(g.resref, g.times - 1);
                    changed(`memorized:${owner}:${type}:${level}:${g.resref}`, `${owner}: ${l.name} memoriert`, before, after);
                    hooks.view();
                  },
                },
                spellIcon(spellIconKey(l.en ?? l.name, TYPE_ICON[type]!)),
              );
            });
          }),
          ...Array.from({ length: Math.max(0, effectiveMax(cre.getSpellBook(), type, level) - memGroups().reduce((s, g) => s + g.times, 0)) }, () =>
            h('span', { class: 'mem-slot empty', title: 'Freier Zauberplatz', 'aria-hidden': 'true' }),
          ),
          !effectiveMax(cre.getSpellBook(), type, level) ? h('span', { class: 'muted small' }, 'Keine Zauberplätze für diesen Grad.') : null,
        ),
      );
      const rows = spells.map((k) => {
        const l = spellLabel(k.resref);
        const grp = () => cre.getSpellBook().memorized.find((g) => g.type === type && g.level === level && g.resref === k.resref);
        const mem = sorcerer
          ? null
          : stepper({
              label: `${owner}: ${l.name} memoriert`,
              get: () => grp()?.times ?? 0,
              set: (n) => void setMemorized(k.resref, n),
              min: 0,
              max: 20,
              compact: true,
              onAfter: hooks.view,
            });
        return h(
          'div',
          { class: 'spellrow' },
          h(
            'div',
            { class: 'sname-row' },
            // Antippen des Symbols memoriert den Zauber einmal mehr, wie im Zauberbuch des Spiels.
            sorcerer
              ? spellIcon(spellIconKey(l.en ?? l.name, TYPE_ICON[type]!))
              : h('button', {
                  type: 'button',
                  class: 'spellicon',
                  'aria-label': `${l.name} einmal mehr memorieren`,
                  onclick: () => {
                    const before = grp()?.times ?? 0;
                    const after = setMemorized(k.resref, before + 1);
                    changed(`memorized:${owner}:${type}:${level}:${k.resref}`, `${owner}: ${l.name} memoriert`, before, after);
                    hooks.view();
                  },
                }, spellIcon(spellIconKey(l.en ?? l.name, TYPE_ICON[type]!))),
            h('div', { class: 'sname' }, h('span', {}, starBadge(k.resref), starBadge(k.resref) ? ' ' : '', l.name, oppositionOf(k.resref) ? h('span', { class: 'badge dead' }, 'Gegenschule') : null), schoolNote(k.resref, l.en) ? h('small', {}, schoolNote(k.resref, l.en)) : null)),
          mem,
          h(
            'button',
            {
              type: 'button',
              class: 'iconbtn del',
              'aria-label': `${l.name} entfernen`,
              onclick: () => {
                edit((b) => {
                  b.known = b.known.filter((x) => !(x.resref === k.resref && x.type === type));
                  b.memorized = b.memorized.filter((g) => !(g.resref === k.resref && g.type === type));
                });
                changed(`spell:${owner}:${k.resref}`, `${owner}: Zauber ${l.name}`, 'bekannt', 'entfernt');
                hooks.view();
              },
            },
            '🗑',
          ),
        );
      });
      parts.push(h('div', { class: 'spell-group' }, header, slotsCtl, memBar, h('div', { class: 'row-title' }, 'Verfügbar'), ...(rows.length ? rows : [note('Keine bekannten Zauber in diesem Grad.')])));
    }
    root.append(
      card(
        `${TYPE_TITLE[type]} (${known.length})`,
        ...parts,
        h('button', { type: 'button', class: 'btn', onclick: () => openAdd(type) }, icon(TYPE_ICON[type]!), 'Zauber hinzufügen …'),
      ),
    );
  }

  // --------------------------------------------------------------- angeboren
  const innate = book.known.filter((k) => k.type === SPELL_TYPE.INNATE);
  if (innate.length) {
    root.append(
      card(
        `Angeborene Fähigkeiten (${innate.length})`,
        h('ul', { class: 'spell-list' }, ...innate.map((k) => h('li', {}, icon('innate'), h('span', {}, spellLabel(k.resref).name)))),
        note('Angeborene Fähigkeiten lassen sich hier nur ansehen.'),
      ),
    );
  }
  if (!book.known.length && !book.slots.some((s) => s.max > 0)) {
    root.append(note('Dieser Charakter hat kein Zauberbuch. Über „Zauber hinzufügen“ lässt sich eines anlegen, ob die Klasse damit etwas anfangen kann, prüft der Editor nicht.'));
    root.append(
      card(
        'Zauber hinzufügen',
        h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: () => openAdd(SPELL_TYPE.WIZARD) }, icon('mage'), 'Magierzauber'), h('button', { type: 'button', class: 'btn', onclick: () => openAdd(SPELL_TYPE.PRIEST) }, icon('priest'), 'Priesterzauber')),
      ),
    );
  }
  root.append(note('Was eine Klasse zaubern darf und wie viele Plätze ihr zustehen, rechnet der Editor nicht nach. Die deutschen Namen gibt es nur für Magierzauber.'));

  // --------------------------------------------------------------- Hinzufügen
  function openAdd(type: number): void {
    const all = spellCatalog(type);
    const knownNow = new Set(cre.getSpellBook().known.filter((k) => k.type === type).map((k) => k.resref));
    let handle: SheetHandle | null = null;
    let levelFilter: number | null = null;
    let bestFirst = false;
    let onlyTop = false;
    const search = h('input', { type: 'search', placeholder: 'Name suchen (deutsch oder englisch) …', autocomplete: 'off', autocapitalize: 'off', 'aria-label': 'Zauber suchen' });
    const results = h('div', { class: 'results', role: 'list' });
    const count = h('div', { class: 'note' });
    const chips = h('div', { class: 'chips' });
    const levelsInType = [...new Set(all.map((s) => s.level))].sort((a, b) => a - b);

    const drawChips = () => {
      chips.textContent = '';
      chips.append(h('button', { type: 'button', class: `chip${levelFilter === null ? ' on' : ''}`, onclick: () => { levelFilter = null; drawChips(); refresh(); } }, 'Alle'));
      chips.append(h('button', { type: 'button', class: `chip${bestFirst ? ' on' : ''}`, onclick: () => { bestFirst = !bestFirst; drawChips(); refresh(); } }, 'Beste zuerst'));
      chips.append(h('button', { type: 'button', class: `chip${onlyTop ? ' on' : ''}`, onclick: () => { onlyTop = !onlyTop; drawChips(); refresh(); } }, '★★★'));
      for (const lv of levelsInType) chips.append(h('button', { type: 'button', class: `chip${levelFilter === lv ? ' on' : ''}`, onclick: () => { levelFilter = lv; drawChips(); refresh(); } }, `Grad ${lv + 1}`));
    };

    const add = (resref: string) => {
      const level = spellLevelOf(resref) ?? 0;
      const l = spellLabel(resref);
      edit((b) => {
        if (!b.known.some((k) => k.resref === resref && k.type === type)) b.known.push({ resref, level, type });
        if (shownLevel.get(`${owner}:${type}`) != null) shownLevel.set(`${owner}:${type}`, level);
        if (sorcerer) {
          const max = slotMax(b, type, level);
          if (max > 0 && !b.memorized.some((g) => g.resref === resref && g.type === type && g.level === level)) b.memorized.push({ resref, type, level, times: max, ready: max });
        }
      });
      changed(`spell:${owner}:${resref}`, `${owner}: Zauber ${l.name}`, 'nicht bekannt', 'bekannt');
      handle?.close();
      const opp = oppositionOf(resref);
      toast(opp ? `${l.name} hinzugefügt. Achtung: ${SCHOOL_NAMES[opp]} ist die Gegenschule dieses Kits. Nach den Regeln dürfte er den Zauber nicht lernen.` : `${l.name} hinzugefügt.`, opp ? 'info' : 'ok');
      hooks.view();
    };

    const refresh = () => {
      const q = search.value.trim().toLowerCase();
      let list = all.filter((s) => (levelFilter === null || s.level === levelFilter) && (!onlyTop || starsOf(s.resref) === 3) && (!q || s.name.toLowerCase().includes(q) || (s.en ?? '').toLowerCase().includes(q) || s.resref.toLowerCase().includes(q)));
      if (bestFirst) list = [...list].sort((a, b) => (starsOf(b.resref) ?? 0) - (starsOf(a.resref) ?? 0) || a.level - b.level || a.name.localeCompare(b.name, 'de'));
      results.textContent = '';
      for (const s of list.slice(0, 60)) {
        const has = knownNow.has(s.resref);
        results.append(
          h(
            'button',
            { type: 'button', class: 'result', role: 'listitem', ...(has ? { disabled: true } : {}), onclick: () => add(s.resref) },
            spellIcon(spellIconKey(s.en ?? s.name, TYPE_ICON[type]!)),
            h('span', { class: 'rname' }, starBadge(s.resref), starBadge(s.resref) ? ' ' : '', s.name, h('small', {}, `Grad ${s.level + 1}${schoolNote(s.resref, s.en) ? ` · ${schoolNote(s.resref, s.en)}` : ''}${oppositionOf(s.resref) ? ' · Gegenschule' : ''}${has ? ' · schon bekannt' : ''}`)),
            h('code', {}, s.resref),
          ),
        );
      }
      count.textContent = !list.length ? 'Nichts gefunden.' : list.length > 60 ? `60 von ${list.length} Treffern. Weiter eingrenzen.` : `${list.length} Treffer`;
    };

    search.addEventListener('input', refresh);
    drawChips();
    refresh();
    handle = openSheet(`${TYPE_TITLE[type]}: Zauber hinzufügen`, owner, h('div', { class: 'sheet-body' }, search, chips, count, results));
    setTimeout(() => search.focus({ preventScroll: true }), 50);
  }

  void spellTypeOf;
  return root;
}
