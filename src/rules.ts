/**
 * Klassen, Kits (Unterklassen) und ihre Voraussetzungen.
 *
 * Quellen: die Klassenübersicht des Spiels (Attributsmindestwerte, Rassen, Gesinnungen), das Handbuch von
 * Baldur's Gate: Enhanced Edition (Gesinnungen und Kits), der BG:EE-Leitfaden von Haeravon (Tabelle der Klassen je Rasse), das Handbuch von Baldur's Gate II (Mehrfachklassen je
 * Rasse, Spezialisten-Tabelle), das deutsche Handbuch des ersten Spiels (Rassen und Gesinnungen im Original)
 * sowie die Kit-Werte aus JSEE Keeper.
 *
 * Maßgeblich sind die 2DA-Dateien von BG(2)EE (abclasrq, clsrcreq, mgsrcreq, alignmnt, dualclas, kitlist) aus dem
 * IESDP. Was Handbücher und Leitfäden sagen, stimmt damit fast überall überein.
 *
 * Das Spiel akzeptiert auch Werte, die gegen diese Regeln verstoßen. Der Editor gibt deshalb nur Hinweise.
 */

import { CLASS_IDS } from './ids.js';
import { DB_KITS, dbClassRow, dbReq, type DbKit } from './class-db.js';

export type Ability = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';
export const ABILITY_NAMES: Record<Ability, string> = { str: 'Stärke', dex: 'Geschick', con: 'Konstitution', int: 'Intelligenz', wis: 'Weisheit', cha: 'Charisma' };

/** classic = Original-Baldur's-Gate (dort gibt es außer Magierschulen keine Kits), ee = Enhanced Edition und BG2. */
export type Edition = 'classic' | 'ee';

// Rassen-IDs
const HUMAN = 1, ELF = 2, HALF_ELF = 3, DWARF = 4, HALFLING = 5, GNOME = 6, HALF_ORC = 7;
const ALL_RACES = [HUMAN, ELF, HALF_ELF, DWARF, HALFLING, GNOME, HALF_ORC];
// Gesinnungen
const LG = 17, LN = 18, LE = 19, NG = 33, TN = 34, NE = 35, CG = 49, CN = 50, CE = 51;
export const ALL_ALIGN = [LG, LN, LE, NG, TN, NE, CG, CN, CE];
const not = (list: number[], ...out: number[]) => list.filter((x) => !out.includes(x));

export interface Rule {
  races?: number[];
  align?: number[];
  mins?: Partial<Record<Ability, number>>;
}

export interface KitRule extends Rule {
  id: number;
  name: string;
  /** Kit gibt es erst in der Enhanced Edition. */
  eeOnly?: boolean;
  /** Kurzkürzel der Gegenschule (Magierschulen). */
  opposition?: string[];
  /** Zusatzangaben aus dem BG2-Handbuch, die vom Rest abweichen. Nur zur Anzeige. */
  manual?: string;
}

export interface ClassRule extends Rule {
  id: number;
  name: string;
  kits: KitRule[];
  /** Freitext zur Klasse. */
  note?: string;
  /** Rassen im Original-Baldur's-Gate, falls abweichend. */
  classicRaces?: number[];
  /** Mehrfachklasse: bekommt kein Kit (außer Illusionist bei Gnomen). */
  multi?: boolean;
}

export const NO_KIT = 0x40000000;

// Die Regeln stammen aus den Spieltabellen (class-db-data.ts: CLSRCREQ, ALIGNMNT, ABCLASRQ, KITLIST).
const RACE_ORDER = [HUMAN, ELF, HALF_ELF, DWARF, HALFLING, GNOME, HALF_ORC];
const ALIGN_ORDER = [LG, LN, LE, NG, TN, NE, CG, CN, CE];
const ABILITY_ORDER: Ability[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const bits = <T,>(s: string | undefined, order: T[]): T[] | undefined => (s ? order.filter((_, i) => s[i] === '1') : undefined);
const ruleOf = (row: string): Rule => {
  const r = dbReq(row);
  const races = bits(r?.races, RACE_ORDER);
  const align = bits(r?.align, ALIGN_ORDER);
  const mins: Partial<Record<Ability, number>> = {};
  (r?.mins ?? []).forEach((m, i) => {
    if (m > 0) mins[ABILITY_ORDER[i]!] = m;
  });
  return {
    ...(races && races.length < RACE_ORDER.length ? { races } : {}),
    ...(align && align.length < ALIGN_ORDER.length ? { align } : {}),
    ...(Object.keys(mins).length ? { mins } : {}),
  };
};
/** Gegenschulen der Magierkits (Kürzel der deutschen Zauberliste). */
const OPPOSITION: Record<string, string[]> = {
  ABJURER: ['Verän'], CONJURER: ['Erken'], DIVINER: ['Besch'], ENCHANTER: ['Hervo'], ILLUSIONIST: ['Nekro'], INVOKER: ['Bezau'], NECROMANCER: ['Illus'], TRANSMUTER: ['Bann'],
};
/** Kits, die es im Original-Baldur's-Gate nicht gab (nur zur Anzeige). */
const EE_ONLY = new Set(['BARBARIAN', 'BLACKGUARD', 'SHADOWDANCER', 'DWARVEN_DEFENDER', 'DRAGON_DISCIPLE', 'DARK_MOON', 'SUN_SOUL', 'OHTYR', 'OHTEMPUS']);
const kitRule = (k: DbKit): KitRule => ({
  id: k.id,
  name: k.name,
  ...ruleOf(k.row),
  ...(OPPOSITION[k.row] ? { opposition: OPPOSITION[k.row]! } : {}),
  ...(EE_ONLY.has(k.row.toUpperCase()) ? { eeOnly: true } : {}),
});

export const CLASS_RULES: ClassRule[] = Object.keys(CLASS_IDS)
  .map(Number)
  .filter((id) => dbClassRow(id))
  .sort((a, b) => a - b)
  .map((id) => {
    const row = dbClassRow(id)!;
    const multi = row.includes('_');
    const rule = ruleOf(row);
    const kits = multi
      ? // Mehrfachklassen haben kein Kit, nur Gnome mit Magierteil dürfen Illusionist sein.
        rule.races?.includes(GNOME) && row.includes('MAGE') ? DB_KITS.filter((k) => k.row === 'ILLUSIONIST').map(kitRule) : []
      : DB_KITS.filter((k) => k.cls === id).map(kitRule);
    return {
      id,
      name: CLASS_IDS[id]!,
      ...rule,
      ...(multi ? { multi: true } : {}),
      kits,
      ...(id === 1 ? { note: 'Gnome sind immer Illusionisten.' } : {}),
      // Im Original-Baldur's-Gate (nicht Enhanced Edition) durften nur Menschen und Halbelfen Waldläufer sein.
      ...(id === 12 ? { classicRaces: [HUMAN, HALF_ELF] } : {}),
    } as ClassRule;
  });

export const classRule = (id: number): ClassRule | undefined => CLASS_RULES.find((c) => c.id === id);

/**
 * Kits, die zur Klasse passen. Im Original-Baldur's-Gate gibt es nur die Magierschulen, in der
 * Enhanced Edition und in BG2 alle Kits, deren Wert hier bekannt ist.
 */
export function kitsForClass(classId: number, edition: Edition = 'ee'): KitRule[] {
  const rule = classRule(classId);
  if (!rule) return [];
  if (edition === 'classic') return classId === 1 ? rule.kits.filter((k) => k.id !== 32768) : [];
  return rule.kits;
}

export interface RuleIssue {
  text: string;
}

const list = (ids: number[], names: Record<number, string>): string => ids.map((i) => names[i] ?? `#${i}`).join(', ');

export interface CheckInput {
  classId: number;
  kitId: number;
  race: number;
  alignment: number;
  abilities: Record<Ability, number>;
  raceNames: Record<number, string>;
  alignNames: Record<number, string>;
  edition?: Edition;
}

/** Prüft Rasse, Gesinnung, Attribute und Kit gegen die Regeln. Nur Hinweise, der Editor sperrt nichts. */
export function checkRules(x: CheckInput): RuleIssue[] {
  const issues: RuleIssue[] = [];
  const cr = classRule(x.classId);
  if (!cr) return issues;
  const kit = cr.kits.find((k) => k.id === x.kitId);
  const races = x.edition === 'classic' && cr.classicRaces ? cr.classicRaces : cr.races;
  // Ein Kit, das die Rasse ausdrücklich erlaubt (Gnom als Illusionist), hebt die Rassenregel der Klasse auf.
  if (races && !races.includes(x.race) && !kit?.races?.includes(x.race)) issues.push({ text: `${cr.name}: nur ${list(races, x.raceNames)}.` });
  if (cr.align && !cr.align.includes(x.alignment)) issues.push({ text: `${cr.name}: Gesinnung muss ${list(cr.align, x.alignNames)} sein.` });
  if (kit) {
    if (kit.races && !kit.races.includes(x.race)) issues.push({ text: `${kit.name}: nur ${list(kit.races, x.raceNames)}.` });
    if (kit.align && !kit.align.includes(x.alignment)) issues.push({ text: `${kit.name}: Gesinnung muss ${list(kit.align, x.alignNames)} sein.` });
  }
  const mins = { ...cr.mins, ...(kit?.mins ?? {}) };
  for (const [ab, min] of Object.entries(mins) as [Ability, number][]) {
    if (x.abilities[ab] < min) issues.push({ text: `${ABILITY_NAMES[ab]} ${x.abilities[ab]}, gefordert sind ${min}.` });
  }
  if (x.race === GNOME && [1, 7, 13, 14].includes(x.classId) && x.kitId !== 67108864) issues.push({ text: `${cr.name}: Gnome sind immer Illusionisten.` });
  if (cr.multi && x.kitId !== NO_KIT && x.kitId !== 0 && !kit) issues.push({ text: `${cr.name}: Mehrfachklassen haben kein Kit (außer Illusionist bei Gnomen).` });
  if (x.edition === 'classic' && x.kitId !== NO_KIT && x.kitId !== 0 && x.classId !== 1) issues.push({ text: 'Im Original-Baldur\'s-Gate gibt es außer den Magierschulen keine Kits.' });
  return issues;
}

/** Kurzfassung der Voraussetzungen für die Anzeige. */
export function requirementText(classId: number, kitId: number, raceNames: Record<number, string>, alignNames: Record<number, string>): string[] {
  const cr = classRule(classId);
  if (!cr) return [];
  const kit = cr.kits.find((k) => k.id === kitId);
  const out: string[] = [];
  const mins = { ...cr.mins, ...(kit?.mins ?? {}) };
  const minText = Object.entries(mins).map(([a, m]) => `${ABILITY_NAMES[a as Ability]} ${m}`).join(', ');
  if (minText) out.push(`Mindestwerte: ${minText}`);
  const races = kit?.races ?? cr.races;
  if (races && races.length < ALL_RACES.length) out.push(`Rassen: ${list(races, raceNames)}`);
  const align = kit?.align ?? cr.align;
  if (align && align.length < ALL_ALIGN.length) out.push(`Gesinnung: ${list(align, alignNames)}`);
  if (kit?.opposition?.length) out.push(`Gegenschule: ${kit.opposition.map((s) => SCHOOL_NAMES[s] ?? s).join(', ')}`);
  return out;
}

/** Magierschulen: Kürzel aus der deutschen Zauberliste. */
export const SCHOOL_NAMES: Record<string, string> = {
  Illus: 'Illusion',
  Verän: 'Veränderung',
  Nekro: 'Nekromantie',
  Hervo: 'Hervorrufung',
  Bezau: 'Bezauberung',
  Erken: 'Erkenntnis',
  Besch: 'Beschwörung',
  Bann: 'Bannmagie',
};

/** Gegenschulen der Kit-Auswahl, leer bei Kits ohne Gegenschule. */
export function oppositionSchools(classId: number, kitId: number): string[] {
  if (classId !== 1 && classId !== 7 && classId !== 13 && classId !== 14) return [];
  return classRule(classId)?.kits.find((k) => k.id === kitId)?.opposition ?? classRule(1)?.kits.find((k) => k.id === kitId)?.opposition ?? [];
}

/** Klassen, die im Enhanced-Edition-Handbuch nicht zur Dual-Klasse wechseln dürfen. */
export const NO_DUAL_CLASS = 'Barden, Paladine, Hexenmeister, Mönche und Barbaren (Wildmagier ebenso). Im Original-BG2 galt das für Paladine, Waldläufer und Druiden.';

/** Ziel- und Ausgangsklassen der Dual-Class in der Reihenfolge der Spalten von DUALCLAS.2DA. */
const DUAL_ORDER = ['FIGHTER', 'CLERIC', 'MAGE', 'THIEF', 'DRUID', 'RANGER'];
const ROW_NAME: Record<string, string> = { FIGHTER: 'Kämpfer', CLERIC: 'Kleriker', MAGE: 'Magier', THIEF: 'Dieb', DRUID: 'Druide', RANGER: 'Waldläufer' };
const minsText = (m: readonly number[] | undefined): string => (m ?? []).map((v, i) => (v > 0 ? `${ABILITY_NAMES[ABILITY_ORDER[i]!]} ${v}` : '')).filter(Boolean).join(', ');

/** Dual-Klassen (nur Menschen): Klasse davor → danach, Mindestwerte (alte Klasse 15, neue Klasse 17), aus DUALCLAS, ABDCSCRQ und ABDCDSRQ. */
export const DUAL_CLASS_TABLE: [string, string][] = DUAL_ORDER.flatMap((from) =>
  DUAL_ORDER.filter((_, i) => dbReq(from)?.dual?.[i] === '1').map((to): [string, string] => [
    `${ROW_NAME[from]} → ${ROW_NAME[to]}`,
    [minsText(dbReq(from)?.dualFrom), minsText(dbReq(to)?.dualTo)].filter(Boolean).join(', '),
  ]),
);

/** Mehrfachklassen je Rasse, aus CLSRCREQ. */
export const MULTI_CLASS_BY_RACE: [string, string][] = [[DWARF, 'Zwerg'], [ELF, 'Elf'], [GNOME, 'Gnom'], [HALFLING, 'Halbling'], [HALF_ELF, 'Halbelf'], [HALF_ORC, 'Halbork']].flatMap(([race, name]) => {
  const list = CLASS_RULES.filter((c) => c.multi && c.races?.includes(race as number)).map((c) => c.name);
  return list.length ? [[name as string, list.join(', ')] as [string, string]] : [];
});
