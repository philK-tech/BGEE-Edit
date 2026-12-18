import { h, openSheet } from './dom.js';
import { icon, pickIcon } from './icons.js';
import { S, changed, hooks, type ViewChar } from './state.js';
import { card, idSelect, note, stars, stepper, toggle } from './widgets.js';
import type { CreField } from '../schema.js';
import type { ChrFile } from '../chr.js';
import {
  ALIGNMENT_IDS, CLASS_IDS, GENDER_IDS, KIT_IDS, LEGACY_PROFICIENCIES, PROFICIENCY_IDS, RACE_IDS,
  alignmentIdName, classIdName, classPartCount, genderIdName, kitIdName, proficiencyIdName, raceIdName,
} from '../ids.js';
import type { GameFile } from '../game.js';
import { ABILITY_NAMES, CLASS_RULES, DUAL_CLASS_TABLE, MULTI_CLASS_BY_RACE, NO_DUAL_CLASS, NO_KIT, checkRules, kitsForClass, requirementText, type Ability, type Edition } from '../rules.js';
import { legacyWeaponIconKey, weaponIconKey } from '../level1.js';
import { equipmentHpBonus } from '../item-effects.js';
import { equipment, type Equipment } from '../equipment.js';
import { exclusiveNote } from '../item-usage.js';
import { rollBonusPool, ABILITY_BASE } from '../dice.js';
import { nextLevelXp, raceMax } from '../progression.js';
import { PART_CLASSES, applyChoice, choiceOf, partClass, profLimit, resolveChoice, type ClassChoice } from '../class-edit.js';
import { dexAcAdjust } from '../equipment.js';
import { figureCard } from './figure-sprites.js';
import { effectsCard } from './advanced.js';

const DEATH_LABEL = { stone: 'versteinert', frozen: 'gefroren', exploded: 'explodiert', burned: 'verbrannt', acid: 'zersetzt', dead: 'tot' } as const;
const key = (v: ViewChar, what: string) => `${v.title}: ${what}`;
/** Im Original-Baldur's-Gate (GAM V1.1) gibt es keine Kits außer den Magierschulen. */
const edition = (): Edition => (S.legacy ? 'classic' : 'ee');

// UI-Zustand fürs Attribute-Verteilen, nicht Teil der Speicherdatei, gilt je nach Ansicht bis zum nächsten Umschalten.
let pointBuyMode = false;
/** Entwurf der freien Klassenwahl je Charakter, bis „Klassen übernehmen“ gedrückt wird. */
const drafts = new WeakMap<ChrFile, ClassChoice>();
/** Schalter für Kombinationen ohne Klassennummer im Spiel (Waldläufer/Dieb): Ersatzklasse statt Fehlermeldung. */
let experiment = false;
/** Schalter „Alle Kombinationen erlauben“ (Klassen, Kits, Dual-Class ohne Regelprüfung). Wird im Browser gemerkt. */
const FREE_KEY = 'bgee.freeCombos';
let freeCombos = (() => {
  try {
    return localStorage.getItem(FREE_KEY) === '1';
  } catch {
    return false;
  }
})();
const setFreeCombos = (on: boolean) => {
  freeCombos = on;
  try {
    localStorage.setItem(FREE_KEY, on ? '1' : '0');
  } catch {
    /* ohne Speicher gilt der Schalter nur bis zum Neuladen */
  }
};
/** Stufen auf 1 setzen und die Erfahrung behalten: Das Spiel bietet dann den Aufstieg Stufe für Stufe an, Boni und Zauberplätze werden neu vergeben. */
function resetLevels(v: ViewChar): void {
  const cre = v.cre;
  const n = cre.isDualClass ? 2 : Math.min(3, Math.max(1, classPartCount(cre.get('class'))));
  const before = cre.levels.join('/');
  for (let i = 0; i < 3; i++) cre.setLevel(i as 0 | 1 | 2, i < n ? 1 : 0);
  if (cre.levels.join('/') !== before) changed(key(v, 'Stufen'), key(v, 'Stufen'), before, cre.levels.join('/'));
}
/** Punktetopf je Charakter (Sockel plus erwürfelte Punkte). Fehlt ein Eintrag, gilt die aktuelle Summe. */
const pointBudgets = new WeakMap<ChrFile, number>();
/** Charaktere, für die in dieser Sitzung gewürfelt wurde: dann gilt der Sockel als Untergrenze. */
const rolled = new WeakSet<ChrFile>();
const abilitySum = (c: ChrFile) => c.strength + c.dexterity + c.constitution + c.intelligence + c.wisdom + c.charisma;

// ------------------------------------------------------------------ Übersicht

export function overviewTab(v: ViewChar): HTMLElement {
  const cre = v.cre;
  const parts = cre.isDualClass ? 2 : Math.min(3, Math.max(1, classPartCount(cre.get('class'))));
  if (freeCombos) pointBuyMode = false;
  if (pointBuyMode && !pointBudgets.has(cre)) pointBudgets.set(cre, abilitySum(cre));
  const budget = pointBudgets.get(cre) ?? abilitySum(cre);
  /** Kurzer Hinweis unter dem Attribut: Wirkung wie im Charakterbogen des Spiels, dazu die Rassengrenze. */
  const attrHint = (ab: 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha', val: number): string | undefined => {
    const bits: string[] = [];
    if (ab === 'str') {
      const m = strMods(val, cre.strengthBonus);
      bits.push(`Treffer ${signed(m.hit)}, Schaden ${signed(m.dmg)}`);
    }
    if (ab === 'dex') bits.push(`RK ${signed(dexAcAdjust(val))}, Fernkampf ${signed(dexMissile(val))}`);
    const max = raceMax(cre.get('race'), ab);
    if (val > max) bits.push(`über ${max}, der Grenze der Rasse`);
    return bits.length ? bits.join(' · ') : undefined;
  };
  const attr = (label: string, ic: string, get: () => number, set: (n: number) => void) =>
    stepper({
      label: key(v, label),
      hint: attrHint(ic as 'str', get()),
      get,
      set,
      // Beim Verteilen: nicht über den Topf hinaus, nach dem Würfeln nicht unter den Sockel.
      min: freeCombos ? 1 : pointBuyMode && rolled.has(cre) ? ABILITY_BASE : 2,
      max: pointBuyMode ? Math.max(get(), Math.min(25, get() + budget - abilitySum(cre))) : 25,
      icon: ic,
      compact: true,
      onAfter: hooks.view,
    });

  const nameField = v.gc
    ? v.gc.name
      ? textField('Name', v.gc.name, 20, (val) => {
          const L = S.loaded;
          if (L?.kind === 'save') L.game.setPlayerName(v.gc!, val);
          changed(`name:${v.id}`, 'Name des Spielercharakters', v.gc!.name, val);
          hooks.view();
        })
      : null
    : textField('Name', cre.name, 31, (val) => {
        const before = cre.name;
        cre.name = val;
        changed('name', 'Name', before, val);
        hooks.view();
      });

  const levels = Array.from({ length: parts }, (_, i) =>
    stepper({
      label: key(v, parts > 1 ? `Stufe ${(cre.isDualClass ? [PART_CLASSES.find((p) => p.dualBit === cre.dualFrom)?.name ?? 'vorher', classIdName(cre.get('class'))] : classIdName(cre.get('class')).split('/'))[i] ?? `Klasse ${i + 1}`}` : 'Stufe'),
      get: () => cre.levels[i]!,
      set: (n) => cre.setLevel(i as 0 | 1 | 2, n),
      min: 0,
      max: 255,
      compact: true,
      onAfter: hooks.head,
    }),
  );

  return h(
    'div',
    { class: 'panel-body' },
    nameField ? card('Name', nameField) : null,
    figureCard(cre),
    card(
      'Stufe und Erfahrung',
      h('div', { class: 'grid2' }, ...levels),
      stepper({
        label: key(v, 'Erfahrungspunkte'),
        get: () => cre.experience,
        set: (n) => (cre.experience = n),
        min: 0,
        max: 0xffffffff,
        icon: pickIcon('tab_xp', 'xp'),
        presets: [{ label: '+1000', to: (c) => c + 1000 }, { label: '+10 000', to: (c) => c + 10000 }, { label: '+100 000', to: (c) => c + 100000 }],
        onAfter: hooks.view,
      }),
      (() => {
        const need = cre.isDualClass ? null : nextLevelXp(cre.get('class'), cre.levels);
        if (need === null) return null;
        if (cre.experience >= need) return note('Genug Erfahrung für die nächste Stufe, das Spiel bietet den Aufstieg beim Laden an.');
        return h(
          'div',
          { class: 'xpnext' },
          h('span', { class: 'note' }, `Nächste Stufe bei ${need.toLocaleString('de-DE')} EP`),
          h('button', {
            type: 'button',
            class: 'btn small',
            onclick: () => {
              const before = cre.experience;
              cre.experience = need;
              changed(key(v, 'Erfahrungspunkte'), key(v, 'Erfahrungspunkte'), before, need);
              hooks.view();
            },
          }, 'Auf nächste Stufe'),
        );
      })(),
      note('Stufe direkt zu ändern ändert nur die Zahl. Über die Erfahrung steigt der Charakter im Spiel richtig auf.'),
    ),
    card(
      'Trefferpunkte',
      h(
        'div',
        { class: 'grid2' },
        stepper({ label: key(v, 'Max. Trefferpunkte'), get: () => cre.hpBase, set: (n) => (cre.hpBase = n), min: 0, max: 65535, icon: 'hp', compact: true, onAfter: hooks.head }),
      ),
      equipmentHpBonus(cre) > 0
        ? note(`+${equipmentHpBonus(cre)} durch Ausrüstung, zusammen ${cre.hpBase + equipmentHpBonus(cre)}.`)
        : null,
      note(
        cre.deathKind
          ? `Zustand: ${DEATH_LABEL[cre.deathKind]}. Die Ausgabedatei belebt beim Speichern automatisch wieder und heilt voll. Bei Versteinerten geht das Inventar im Spiel erst danach.`
          : `Aktuell ${cre.hpCurrent}. Beim Speichern wird voll geheilt.`,
      ),
    ),
    card(
      'Attribute',
      freeCombos ? null : h(
        'div',
        { class: 'row-title' },
        h('button', {
          type: 'button',
          class: 'btn small',
          onclick: () => {
            pointBuyMode = !pointBuyMode;
            hooks.view();
          },
        }, pointBuyMode ? 'Einzeln einstellen' : 'Punkte verteilen'),
        pointBuyMode
          ? h('button', {
              type: 'button',
              class: 'btn small',
              onclick: () => {
                cre.strength = ABILITY_BASE;
                cre.dexterity = ABILITY_BASE;
                cre.constitution = ABILITY_BASE;
                cre.intelligence = ABILITY_BASE;
                cre.wisdom = ABILITY_BASE;
                cre.charisma = ABILITY_BASE;
                const total = ABILITY_BASE * 6 + rollBonusPool();
                pointBudgets.set(cre, total);
                rolled.add(cre);
                changed(key(v, 'Attribute'), key(v, 'Attribute'), 'geändert', `gewürfelt (${total} Punkte)`);
                hooks.view();
              },
            }, icon('star_full'), 'Würfeln')
          : null,
      ),
      pointBuyMode ? h('p', { class: 'note points' }, `Punkte: ${budget}`) : null,
      h(
        'div',
        { class: 'attrs' },
        attr('Stärke', 'str', () => cre.strength, (n) => (cre.strength = n)),
        attr('Geschick', 'dex', () => cre.dexterity, (n) => (cre.dexterity = n)),
        attr('Konstitution', 'con', () => cre.constitution, (n) => (cre.constitution = n)),
        attr('Intelligenz', 'int', () => cre.intelligence, (n) => (cre.intelligence = n)),
        attr('Weisheit', 'wis', () => cre.wisdom, (n) => (cre.wisdom = n)),
        attr('Charisma', 'cha', () => cre.charisma, (n) => (cre.charisma = n)),
      ),
      stepper({ label: key(v, 'Stärke-Bonus (18/xx)'), get: () => cre.strengthBonus, set: (n) => (cre.strengthBonus = n), min: 0, max: 100, hint: 'Wirkt nur bei Stärke 18', compact: true }),
    ),
  );
}

function textField(label: string, value: string, max: number, onCommit: (v: string) => void): HTMLElement {
  const input = h('input', { type: 'text', value, maxlength: max, autocomplete: 'off', autocapitalize: 'off', 'aria-label': label });
  input.addEventListener('change', () => onCommit(input.value));
  return h('label', { class: 'field' }, h('span', { class: 'flabel' }, label), input, h('small', {}, `Höchstens ${max} Zeichen`));
}

// ------------------------------------------------------------------ Fertigkeiten

export function profsTab(v: ViewChar): HTMLElement {
  const cre = v.cre;
  if (S.legacy) {
    const rows = LEGACY_PROFICIENCIES.map(([field, label]) => {
      const f = field as CreField;
      const start = cre.getLegacyProficiency(f);
      return profRow(label, [{ label: 'Sterne', value: start, onChange: (n) => {
        const before = cre.getLegacyProficiency(f);
        cre.setLegacyProficiency(f, n);
        changed(key(v, `Fertigkeit ${label}`), key(v, `Fertigkeit ${label}`), before, n);
      } }], legacyWeaponIconKey(field));
    });
    return h('div', { class: 'panel-body' }, card('Waffenfertigkeiten', note('Klassisches BG1: Die Werte stehen im Charakterkopf, 0 bis 5 Sterne.'), ...rows));
  }

  const dual = cre.isDualClass;
  const state = new Map<number, { first: number; second: number }>();
  for (const id of Object.keys(PROFICIENCY_IDS).map(Number)) state.set(id, { first: 0, second: 0 });
  for (const p of cre.getProficiencies()) state.set(p.id, { first: p.first, second: p.second });
  const flush = () => cre.setProficiencies([...state].map(([id, s]) => ({ id, first: s.first, second: s.second })));
  const line = (id: number) => {
    const s = state.get(id)!;
    const label = proficiencyIdName(id);
    const upd = (which: 'first' | 'second') => (n: number) => {
      const before = `${s.first}${dual ? `/${s.second}` : ''}`;
      s[which] = n;
      flush();
      changed(key(v, `Fertigkeit ${label}`), key(v, `Fertigkeit ${label}`), before, `${s.first}${dual ? `/${s.second}` : ''}`);
    };
    return profRow(label, dual
      ? [{ label: '1. Klasse', value: s.first, onChange: upd('first') }, { label: '2. Klasse', value: s.second, onChange: upd('second') }]
      : [{ label: 'Sterne', value: s.first, onChange: upd('first') }], weaponIconKey(id), profLimit(cre.get('class'), dual, id, cre.get('kit')));
  };
  const ids = [...state.keys()].sort((a, b) => proficiencyIdName(a).localeCompare(proficiencyIdName(b)));
  const usedIds = ids.filter((id) => state.get(id)!.first || state.get(id)!.second);
  const freeIds = ids.filter((id) => !usedIds.includes(id));
  return h(
    'div',
    { class: 'panel-body' },
    card(`Belegt (${usedIds.length})`, ...(usedIds.length ? usedIds.map(line) : [note('Noch keine Waffenfertigkeit belegt.')])),
    card('Weitere Fertigkeiten', ...freeIds.map(line)),
    note(`0 bis 5 Sterne. Tippe auf einen Stern, um den Wert zu setzen, auf den höchsten Stern erneut, um zu senken.${dual ? ' Dieser Charakter hat die Klasse gewechselt, darum gibt es zwei Werte.' : ''} Blasse Sterne liegen über der üblichen Grenze der Klasse.`),
  );
}

function profRow(label: string, cols: { label: string; value: number; onChange: (n: number) => void }[], iconKey?: string, limit = 5): HTMLElement {
  return h(
    'div',
    { class: 'profrow' },
    h('div', { class: 'profname' }, iconKey ? icon(iconKey) : null, label),
    h('div', { class: 'pcols' }, ...cols.map((c) => h('div', { class: 'pcol' }, cols.length > 1 ? h('small', {}, c.label) : null, stars(`${label} ${c.label}`, c.value, 5, c.onChange, limit)))),
  );
}

// ------------------------------------------------------------------ Werte

const bounded = (v: ViewChar, cre: ChrFile, label: string, field: CreField, min: number, max: number, hint?: string) =>
  stepper({ label: key(v, label), get: () => cre.get(field), set: (n) => cre.setBounded(field, n, min, max), min, max, hint, compact: true });

export function statsTab(v: ViewChar, game: GameFile | null): HTMLElement {
  const cre = v.cre;
  const pick = (label: string, field: CreField, table: Record<number, string>, nameOf: (id: number) => string) =>
    idSelect(label, cre.get(field), table, nameOf, (id) => {
      const before = nameOf(cre.get(field));
      cre.setRaw(field, id);
      changed(key(v, label), key(v, label), before, nameOf(id));
      hooks.view();
    });
  const abilities = (): Record<Ability, number> => ({ str: cre.strength, dex: cre.dexterity, con: cre.constitution, int: cre.intelligence, wis: cre.wisdom, cha: cre.charisma });

  const kitLabelNow = () => kitIdName(cre.get('kit'));
  const pickClass = (): HTMLElement =>
    idSelect('Klasse', cre.get('class'), CLASS_IDS, classIdName, (id) => {
      const before0 = cre.get('class');
      const before = classIdName(before0);
      const kitBefore = kitLabelNow();
      cre.setRaw('class', id);
      changed(key(v, 'Klasse'), key(v, 'Klasse'), before, classIdName(id));
      // Ein Kit einer anderen Klasse passt nicht mehr: zurück auf "Grundklasse".
      const fits = kitsForClass(id, edition()).some((k) => k.id === cre.get('kit'));
      if (!freeCombos && !fits && cre.get('kit') !== NO_KIT && cre.get('kit') !== 0) {
        cre.setRaw('kit', NO_KIT);
        changed(key(v, 'Kit'), key(v, 'Kit'), kitBefore, kitIdName(NO_KIT));
      }
      if (id !== before0) resetLevels(v);
      hooks.view();
    });

  const pickKit = (): HTMLElement => {
    const classId = cre.get('class');
    const current = cre.get('kit');
    const kits = freeCombos ? Object.keys(KIT_IDS).map(Number).filter((id) => id !== 0 && id !== NO_KIT).sort((a, b) => KIT_IDS[a]!.localeCompare(KIT_IDS[b]!, 'de')).map((id) => ({ id, name: KIT_IDS[id]! })) : kitsForClass(classId, edition());
    const sel = h('select', { 'aria-label': 'Kit' });
    const add = (id: number, label: string) => sel.append(h('option', { value: id, ...(id === current ? { selected: true } : {}) }, label));
    add(NO_KIT, 'Kein Kit (Grundklasse)');
    for (const k of kits) add(k.id, k.name);
    if (current !== NO_KIT && !kits.some((k) => k.id === current)) add(current, current === 0 ? 'Keines' : `${kitIdName(current)} (nicht in der Liste)`);
    sel.addEventListener('change', () => {
      const before = kitLabelNow();
      const oldKit = cre.get('kit');
      cre.setRaw('kit', Number(sel.value));
      changed(key(v, 'Kit'), key(v, 'Kit'), before, kitLabelNow());
      if (cre.get('kit') !== oldKit) resetLevels(v);
      hooks.view();
    });
    return h('label', { class: 'field' }, h('span', { class: 'flabel' }, 'Kit (Unterklasse)'), sel);
  };

  /** Freie Klassenwahl: bis zu drei Klassen mit je einem Kit, erst „Übernehmen“ schreibt in den Charakter. */
  const classEditor = (): HTMLElement => {
    let c = drafts.get(cre);
    if (!c) {
      c = choiceOf(cre);
      drafts.set(cre, c);
    }
    const draft: ClassChoice = c;
    const res = resolveChoice(draft, experiment);
    const slotCount = draft.mode === 'dual' ? 2 : 3;
    const slot = (i: number): HTMLElement => {
      const cls = draft.cls[i]!;
      const sel = h('select', { 'aria-label': `Klasse ${i + 1}` });
      if (i > 0 || draft.mode === 'dual') sel.append(h('option', { value: 0, ...(!cls ? { selected: true } : {}) }, '– keine –'));
      for (const p of PART_CLASSES) {
        if (draft.mode === 'dual' && i === 0 && !p.dualBit) continue;
        sel.append(h('option', { value: p.id, ...(p.id === cls ? { selected: true } : {}) }, p.name));
      }
      sel.addEventListener('change', () => {
        draft.cls[i] = Number(sel.value);
        draft.kit[i] = NO_KIT;
        hooks.view();
      });
      const kits = cls ? kitsForClass(cls, edition()) : [];
      const ksel = h('select', { 'aria-label': `Kit ${i + 1}`, ...(!cls || (draft.mode === 'dual' && i === 0) ? { disabled: true } : {}) });
      ksel.append(h('option', { value: NO_KIT }, 'Kein Kit (Grundklasse)'));
      for (const k of kits) ksel.append(h('option', { value: k.id, ...(k.id === draft.kit[i] ? { selected: true } : {}) }, k.name));
      ksel.addEventListener('change', () => {
        draft.kit[i] = Number(ksel.value);
        hooks.view();
      });
      return h(
        'div',
        { class: 'grid2' },
        h('label', { class: 'field' }, h('span', { class: 'flabel' }, draft.mode === 'dual' ? (i === 0 ? 'Vorherige Klasse' : 'Aktuelle Klasse') : `Klasse ${i + 1}`), sel),
        h('label', { class: 'field' }, h('span', { class: 'flabel' }, draft.mode === 'dual' && i === 0 ? 'Kit (bei Dual-Class nicht speicherbar)' : `Kit ${i + 1}`), ksel),
      );
    };
    const modeSel = h('select', { 'aria-label': 'Art der Klassenkombination' });
    modeSel.append(h('option', { value: 'multi', ...(draft.mode === 'multi' ? { selected: true } : {}) }, 'Mehrfachklasse (bis zu drei Klassen)'), h('option', { value: 'dual', ...(draft.mode === 'dual' ? { selected: true } : {}) }, 'Dual-Class (Klassenwechsel)'));
    modeSel.addEventListener('change', () => {
      const m = modeSel.value as 'multi' | 'dual';
      draft.mode = m;
      if (m === 'dual') {
        draft.cls = [partClass(draft.cls[0])?.dualBit ? draft.cls[0] : 0, draft.cls[1] || 0, 0];
        draft.kit = [NO_KIT, draft.kit[1] ?? NO_KIT, NO_KIT];
      }
      hooks.view();
    });
    return h(
      'div',
      { class: 'classedit' },
      h('label', { class: 'field' }, h('span', { class: 'flabel' }, 'Art'), modeSel),
      ...Array.from({ length: slotCount }, (_, i) => slot(i)),
      toggle('Experiment: unbekannte Kombination mit Ersatzklasse speichern', experiment, (on) => {
        experiment = on;
        hooks.view();
      }),
      !res.ok ? h('p', { class: 'note warn' }, '⚠ ', res.problem!) : res.note ? h('p', { class: 'note' }, res.note) : null,
      h(
        'button',
        {
          type: 'button',
          class: 'btn',
          ...(res.ok ? {} : { disabled: true }),
          onclick: () => {
            if (!res.ok) return;
            const before = `${classIdName(cre.get('class'))}${cre.isDualClass ? ' (Dual-Class)' : ''}, Stufen ${cre.levels.join('/')}`;
            const rep = applyChoice(cre, res);
            drafts.delete(cre);
            changed(key(v, 'Klassen'), key(v, 'Klassen'), before, `${classIdName(cre.get('class'))}${cre.isDualClass ? ' (Dual-Class)' : ''}, Stufen ${cre.levels.join('/')}${rep.removed.length ? `, entfernt: ${rep.removed.join(', ')}` : ''}`);
            hooks.view();
          },
        },
        'Klassen übernehmen',
      ),
      note('Übernehmen setzt alle Stufen auf 1 und behält die Erfahrung, damit das Spiel Stufe für Stufe aufsteigen lässt. Entfernt werden Zauber und Zauberplätze der Art, die keine der Klassen beherrscht, Diebesfertigkeiten ohne Dieb, Barde oder Mönch und Waffensterne über der Grenze der Klasse. Stufe und Erfahrung stellst du danach oben ein, die Erfahrung gilt für den ganzen Charakter.'),
    );
  };

  const rulesBox = (): HTMLElement => {
    if (freeCombos) return h('div', { class: 'rules' }, h('p', { class: 'note' }, 'Regelprüfung ist aus: Klassen, Kits und Dual-Class lassen sich frei kombinieren.'));
    const req = requirementText(cre.get('class'), cre.get('kit'), RACE_IDS, ALIGNMENT_IDS);
    const issues = checkRules({ classId: cre.get('class'), kitId: cre.get('kit'), race: cre.get('race'), alignment: cre.get('alignment'), abilities: abilities(), raceNames: RACE_IDS, alignNames: ALIGNMENT_IDS, edition: edition() });
    return h(
      'div',
      { class: 'rules' },
      req.length ? h('ul', { class: 'reqs' }, ...req.map((r) => h('li', {}, r))) : null,
      issues.length ? h('ul', { class: 'issues' }, ...issues.map((i) => h('li', {}, '⚠ ', i.text))) : req.length ? h('p', { class: 'note ok' }, '✓ Voraussetzungen erfüllt.') : null,
      h('button', { type: 'button', class: 'btn small', onclick: openRules }, 'Klassenregeln nachschlagen'),
    );
  };

  const st = game && v.gc ? game.getStats(v.gc) : null;
  return h(
    'div',
    { class: 'panel-body' },
    card(
      'Kampfwerte',
      h(
        'div',
        { class: 'grid2' },
        stepper({ label: key(v, 'Rüstungsklasse'), get: () => cre.armorClass, set: (n) => (cre.armorClass = n), min: -30, max: 30, hint: 'Niedriger ist besser', compact: true, icon: 'ac' }),
        stepper({ label: key(v, 'ETW0'), get: () => cre.thac0, set: (n) => (cre.thac0 = n), min: -100, max: 100, hint: 'Niedriger ist besser', compact: true, icon: 'thac0' }),
      ),
      note('Gespeichert sind die Grundwerte ohne Ausrüstung. Was die Gegenstände dazugeben, steht unten.'),
    ),
    equipmentCard(cre),
    card(
      'Rettungswürfe',
      h(
        'div',
        { class: 'grid2' },
        bounded(v, cre, 'Tod', 'saveDeath', 1, 20),
        bounded(v, cre, 'Zauberstäbe', 'saveWands', 1, 20),
        bounded(v, cre, 'Verwandlung', 'savePoly', 1, 20),
        bounded(v, cre, 'Odem', 'saveBreath', 1, 20),
        bounded(v, cre, 'Zauber', 'saveSpells', 1, 20),
      ),
      note('Niedriger ist besser.'),
    ),
    card(
      'Diebesfertigkeiten',
      h(
        'div',
        { class: 'grid2' },
        bounded(v, cre, 'Schlösser öffnen', 'openLocks', 0, 255),
        bounded(v, cre, 'Leise bewegen', 'moveSilently', 0, 255),
        bounded(v, cre, 'Fallen finden', 'findTraps', 0, 255),
        bounded(v, cre, 'Taschendiebstahl', 'pickPockets', 0, 255),
        bounded(v, cre, 'Verstecken', 'hideInShadows', 0, 255),
        bounded(v, cre, 'Fallen stellen', 'setTraps', 0, 255),
        bounded(v, cre, 'Wissen (Lore)', 'lore', 0, 255),
      ),
    ),
    card(
      'Resistenzen (%)',
      h(
        'div',
        { class: 'grid2' },
        bounded(v, cre, 'Feuer', 'resFire', 0, 255),
        bounded(v, cre, 'Kälte', 'resCold', 0, 255),
        bounded(v, cre, 'Elektrizität', 'resElectricity', 0, 255),
        bounded(v, cre, 'Säure', 'resAcid', 0, 255),
        bounded(v, cre, 'Magie', 'resMagic', 0, 255),
        bounded(v, cre, 'Hieb', 'resSlashing', 0, 255),
        bounded(v, cre, 'Wucht', 'resCrushing', 0, 255),
        bounded(v, cre, 'Stich', 'resPiercing', 0, 255),
        bounded(v, cre, 'Geschosse', 'resMissile', 0, 255),
      ),
    ),
    card(
      'Identität',
      toggle('Alle Kombinationen erlauben', freeCombos, (on) => {
        setFreeCombos(on);
        if (on) pointBuyMode = false;
        drafts.delete(cre);
        hooks.view();
      }),
      freeCombos ? classEditor() : note('Bei Klasse oder Kit setzt der Editor die Stufen auf 1 und behält die Erfahrung. Das Spiel bietet den Aufstieg beim Laden Stufe für Stufe an.'),
      h(
        'div',
        { class: 'grid2' },
        freeCombos ? null : pickClass(),
        pick('Rasse', 'race', RACE_IDS, raceIdName),
        freeCombos ? null : pickKit(),
        pick('Gesinnung', 'alignment', ALIGNMENT_IDS, alignmentIdName),
        pick('Geschlecht', 'gender', GENDER_IDS, genderIdName),
      ),
      rulesBox(),
    ),
    effectsCard(v),
    st && (st.killsTotal || st.hoursInParty)
      ? card('Statistik', h('p', { class: 'note' }, `${st.killsTotal} Gegner besiegt (${st.killsXpTotal} EP insgesamt), ${st.killsChapter} im aktuellen Kapitel, ${st.hoursInParty.toFixed(0)} Stunden in der Gruppe.`))
      : null,
  );
}

function openRules(): void {
  const sections = CLASS_RULES.map((c) => {
    const req = requirementText(c.id, NO_KIT, RACE_IDS, ALIGNMENT_IDS);
    return h(
      'section',
      { class: 'rule' },
      h('h4', {}, c.name),
      req.length ? h('p', { class: 'note' }, req.join(' · ')) : null,
      c.kits.length
        ? h(
            'ul',
            { class: 'reqs' },
            ...c.kits.map((k) => {
              const extra = [...requirementText(c.id, k.id, RACE_IDS, ALIGNMENT_IDS), k.manual ?? '', k.eeOnly ? 'erst in der Enhanced Edition' : ''].filter(Boolean).join(' · ');
              return h('li', {}, k.name, extra ? h('small', {}, ` · ${extra}`) : null);
            }),
          )
        : null,
      c.note ? h('p', { class: 'note' }, c.note) : null,
    );
  });
  const multi = h('section', { class: 'rule' }, h('h4', {}, 'Mehrfachklassen je Rasse (BG2-Handbuch)'), h('ul', { class: 'reqs' }, ...MULTI_CLASS_BY_RACE.map(([r, l]) => h('li', {}, r, h('small', {}, ` · ${l}`)))), h('p', { class: 'note' }, 'Mehrfachklassen haben kein Kit. Einzige Ausnahme sind Gnome als Illusionist. Menschen können nicht mehrklassig sein.'));
  const dual = h('section', { class: 'rule' }, h('h4', {}, 'Dual-Klassen (nur Menschen)'), h('p', { class: 'note' }, `Der Wert der ersten Klasse ist 15, der der zweiten 17. Kein Wechsel möglich für ${NO_DUAL_CLASS} Das Kit der ersten Klasse bleibt, ein neues Kit gibt es nicht.`), h('ul', { class: 'reqs' }, ...DUAL_CLASS_TABLE.map(([a, b]) => h('li', {}, a, h('small', {}, ` · ${b}`)))));
  openSheet(
    'Klassen und Kits',
    'Voraussetzungen laut Handbüchern. Das Spiel nimmt auch abweichende Werte an, der Editor gibt nur Hinweise.',
    h('div', { class: 'sheet-body' }, ...sections, multi, dual, h('p', { class: 'note' }, 'Im Original-Baldur\'s-Gate gibt es außer den Magierschulen keine Kits. Kämpfer, Paladine, Barden und alle anderen Kits kamen mit der Enhanced Edition. Waldläufer sind im Original nur Menschen und Halbelfen. Diebe dürfen nie rechtschaffen gut sein, Barden müssen zumindest zum Teil neutral sein.')),
  );
}


// ------------------------------------------------------------------ Ausrüstung

/** Trefferwurf- und Schadensbonus durch Stärke (AD&D, wie STRMOD.2DA/STRMODEX.2DA in BG). */
export function strMods(str: number, pct: number): { hit: number; dmg: number } {
  if (str === 18 && pct > 0) {
    if (pct === 100) return { hit: 3, dmg: 6 };
    if (pct >= 91) return { hit: 2, dmg: 5 };
    if (pct >= 76) return { hit: 2, dmg: 4 };
    if (pct >= 51) return { hit: 2, dmg: 3 };
    return { hit: 1, dmg: 3 };
  }
  const t: Record<number, [number, number]> = {
    1: [-5, -4], 2: [-3, -2], 3: [-3, -1], 4: [-2, -1], 5: [-2, -1], 6: [-1, 0], 7: [-1, 0], 16: [0, 1], 17: [1, 1], 18: [1, 2],
    19: [3, 7], 20: [3, 8], 21: [4, 9], 22: [4, 10], 23: [5, 11], 24: [6, 12], 25: [7, 14],
  };
  const [hit, dmg] = t[str] ?? [0, 0];
  return { hit, dmg };
}

/** Trefferwurfbonus für Fernkampf durch Geschick (AD&D, wie DEXMOD.2DA). */
export function dexMissile(dex: number): number {
  if (dex <= 3) return -3;
  if (dex <= 5) return dex - 6;
  if (dex <= 15) return 0;
  if (dex <= 16) return 1;
  if (dex <= 18) return 2;
  if (dex <= 20) return 3;
  if (dex <= 23) return 4;
  return 5;
}

const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '±0');

function equipmentCard(cre: ChrFile): HTMLElement {
  const eq: Equipment = equipment(cre);
  const sm = strMods(eq.str, eq.strBonus);
  const rows: HTMLElement[] = [];
  const acParts = [
    eq.armorAc !== eq.naturalAc ? `Rüstung ${eq.armorAc}` : `ohne Rüstung ${eq.naturalAc}`,
    eq.acBonus ? `Gegenstände ${signed(-eq.acBonus)}` : '',
    eq.dexAdjust ? `Geschick ${signed(eq.dexAdjust)}` : '',
  ].filter(Boolean).join(', ');
  rows.push(h('dt', {}, 'Rüstungsklasse'), h('dd', {}, h('b', {}, String(eq.ac)), ` (${acParts})`));
  for (const w of eq.weapons) {
    const hit = w.thac0 + (w.missile ? dexMissile(eq.dex) : sm.hit);
    const dmg = w.dmg + (w.missile ? 0 : sm.dmg);
    const where = w.slot === 2 ? 'Zweithand' : `Waffe ${w.slot - 8}`;
    rows.push(
      h('dt', {}, `${where}: ${w.name}`),
      h('dd', {}, h('b', {}, `ETW0 ${cre.thac0 - hit}`), ` (${signed(-hit)})`, w.die ? ` · Schaden ${w.die.replace('d', 'W')}${dmg ? (dmg > 0 ? '+' : '') + dmg : ''}` : dmg ? ` · Schaden ${signed(dmg)}` : '', w.missile ? ' · Schaden der Munition kommt hinzu' : ''),
    );
  }
  if (eq.saveBonus) rows.push(h('dt', {}, 'Rettungswürfe'), h('dd', {}, `${signed(-eq.saveBonus)} auf alle (niedriger ist besser)`));
  if (eq.hpBonus) rows.push(h('dt', {}, 'Trefferpunkte'), h('dd', {}, `${signed(eq.hpBonus)}, zusammen ${cre.hpBase + eq.hpBonus}`));
  if (eq.mr) rows.push(h('dt', {}, 'Magieresistenz'), h('dd', {}, `${eq.mr} %`));
  if (eq.dex !== cre.dexterity) rows.push(h('dt', {}, 'Geschick'), h('dd', {}, `${eq.dex} (gespeichert ${cre.dexterity})`));
  const storedStr = cre.strength === 18 && cre.strengthBonus ? `18/${String(cre.strengthBonus).padStart(2, '0')}` : String(cre.strength);
  const effStr = eq.str === 18 && eq.strBonus ? `18/${eq.strBonus === 100 ? '00' : String(eq.strBonus).padStart(2, '0')}` : String(eq.str);
  if (effStr !== storedStr) rows.push(h('dt', {}, 'Stärke'), h('dd', {}, `${effStr} (gespeichert ${storedStr})`));
  const resText = Object.entries(eq.res).filter(([, v]) => v).map(([k, v]) => `${k} ${v} %`).join(', ');
  if (resText) rows.push(h('dt', {}, 'Widerstände'), h('dd', {}, resText));
  if (eq.imm.length) rows.push(h('dt', {}, 'Immun gegen'), h('dd', {}, eq.imm.map((i) => `${i.what}`).join(', ')));
  const attrRows: [string, number, number][] = [['Konstitution', eq.attrs.con, cre.constitution], ['Intelligenz', eq.attrs.int, cre.intelligence], ['Weisheit', eq.attrs.wis, cre.wisdom], ['Charisma', eq.attrs.cha, cre.charisma]];
  for (const [label, eff, stored] of attrRows) if (eff !== stored) rows.push(h('dt', {}, label), h('dd', {}, `${eff} (gespeichert ${stored})`));
  if (eq.hpPct) rows.push(h('dt', {}, 'Trefferpunkte in Prozent'), h('dd', {}, `${signed(eq.hpPct)} %`));
  if (eq.attackBonus) rows.push(h('dt', {}, 'Angriffe pro Runde'), h('dd', {}, signed(eq.attackBonus)));
  if (eq.speed) rows.push(h('dt', {}, 'Bewegungstempo'), h('dd', {}, signed(eq.speed)));
  for (const r of eq.regen) rows.push(h('dt', {}, 'Regeneration'), h('dd', {}, `${r.text} (${r.from})`));
  const skillText = Object.entries(eq.skills).filter(([, v]) => v).map(([k, v]) => `${k} ${signed(v)} %`).join(', ');
  if (skillText) rows.push(h('dt', {}, 'Fertigkeiten'), h('dd', {}, skillText));
  for (const u of eq.uses) rows.push(h('dt', {}, u.from), h('dd', {}, u.text));
  const items = eq.worn.map((w) =>
    h(
      'li',
      {},
      h('b', {}, w.name),
      w.excluded ? ' (wirkt nicht: siehe unten)' : w.lines.length ? `: ${w.lines.join(', ')}` : '',
    ),
  );
  const hasExcluded = eq.worn.some((w) => w.excluded);
  return card(
    'Mit Ausrüstung',
    h('dl', { class: 'facts' }, ...rows),
    note('Näherung aus Gegenstandswerten, Stärke und Geschick, Widerstände und Immunitäten nach der Gegenstandsliste. Waffenfertigkeiten, Kit, Zauber und Tränke sind nicht eingerechnet.'),
    hasExcluded ? note(exclusiveNote) : null,
    items.length ? h('ul', { class: 'eq-list' }, ...items) : note('Nichts ausgerüstet.'),
  );
}
