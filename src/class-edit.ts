/**
 * Klassen frei zusammenstellen: bis zu drei Klassen je Charakter, jeweils mit Kit.
 *
 * Der Spielstand kann nur Klassen-IDs speichern, die das Spiel kennt (Einzelklassen und die Mehrfachklassen aus
 * CLASS.IDS). Dazu kommt bei Dual-Class eine Markierung der vorherigen Klasse. Andere Kombinationen (zum Beispiel
 * Hexenmeister/Paladin) gibt es im Format nicht, `classIdFor` liefert dafür null.
 */
import { CLASS_IDS, classIdName } from './ids.js';
import { clabGrants, dbProfMax } from './class-db.js';
import { NO_KIT, kitsForClass, type Edition } from './rules.js';
import { SPELL_TYPE } from './spells.js';
import type { ChrFile } from './chr.js';

/** Einzelklassen mit ihrem Flagbit bei Dual-Class (0 = als vorherige Klasse nicht speicherbar) und ihren Fähigkeiten. */
export interface PartClass {
  id: number;
  name: string;
  dualBit: number;
  arcane?: boolean;
  divine?: boolean;
  thief?: boolean;
  warrior?: boolean;
}
export const PART_CLASSES: PartClass[] = [
  { id: 2, name: 'Kämpfer', dualBit: 0x08, warrior: true },
  { id: 1, name: 'Magier', dualBit: 0x10, arcane: true },
  { id: 3, name: 'Kleriker', dualBit: 0x20, divine: true },
  { id: 4, name: 'Dieb', dualBit: 0x40, thief: true },
  { id: 5, name: 'Barde', dualBit: 0, arcane: true, thief: true },
  { id: 6, name: 'Paladin', dualBit: 0, divine: true, warrior: true },
  { id: 11, name: 'Druide', dualBit: 0x80, divine: true },
  { id: 12, name: 'Waldläufer', dualBit: 0x100, divine: true, warrior: true },
  { id: 19, name: 'Hexenmeister', dualBit: 0, arcane: true },
  { id: 20, name: 'Mönch', dualBit: 0, thief: true },
  { id: 21, name: 'Schamane', dualBit: 0, divine: true },
];
export const partClass = (id: number): PartClass | undefined => PART_CLASSES.find((p) => p.id === id);
const idByName = (name: string): number | undefined => PART_CLASSES.find((p) => p.name === name)?.id;

/** Einzelklassen einer Klassen-ID in der Reihenfolge der Stufenfelder (Kämpfer/Magier = Kämpfer, dann Magier). */
export function partsOf(classId: number): number[] {
  return (CLASS_IDS[classId] ?? '').split('/').map(idByName).filter((x): x is number => x !== undefined);
}

/** Klassen-ID für diese Einzelklassen (Reihenfolge egal), oder null, wenn das Spiel die Kombination nicht kennt. */
export function classIdFor(parts: readonly number[]): number | null {
  const want = [...new Set(parts)].sort((a, b) => a - b).join(',');
  if (!want) return null;
  for (const id of Object.keys(CLASS_IDS).map(Number)) {
    if (partsOf(id).sort((a, b) => a - b).join(',') === want && partsOf(id).length === new Set(parts).size) return id;
  }
  return null;
}

/** Kits, die zu einer Einzelklasse passen (ohne den Eintrag „kein Kit“). */
export const kitsOfPart = (partId: number, edition: Edition) => kitsForClass(partId, edition);

/** Übliche Höchstzahl an Sternen je Waffe für die Klasse(n). */
export function profLimit(classId: number, dual: boolean, id: number, kitId: number = NO_KIT): number {
  const db = dbProfMax(classId, kitId, id);
  if (db !== undefined && !dual) return db;
  const parts = partsOf(classId).map(partClass);
  const warrior = parts.some((p) => p?.warrior);
  if (id >= 111 && id <= 114) return warrior ? 3 : 1; // Kampfstile
  if (dual || (parts.length === 1 && parts[0]?.name === 'Kämpfer')) return 5;
  return warrior ? 2 : 1;
}

export interface ClassChoice {
  mode: 'multi' | 'dual';
  /** Einzelklassen-IDs in Reihenfolge der Plätze (0 = leer). Bei Dual-Class: [vorherige, aktuelle]. */
  cls: [number, number, number];
  /** Kit je Platz (NO_KIT = Grundklasse). */
  kit: [number, number, number];
}

/** Aktuelle Klassen des Charakters als Auswahl. */
export function choiceOf(cre: ChrFile): ClassChoice {
  const classId = cre.get('class');
  const kit = cre.get('kit');
  if (cre.isDualClass) {
    const from = PART_CLASSES.find((p) => p.dualBit === cre.dualFrom)?.id ?? 0;
    return { mode: 'dual', cls: [from, partsOf(classId)[0] ?? 0, 0], kit: [NO_KIT, kit, NO_KIT] };
  }
  const parts = partsOf(classId);
  const cls: [number, number, number] = [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0];
  // Das Kit gehört zu der Klasse, deren Liste es enthält.
  const kits: [number, number, number] = [NO_KIT, NO_KIT, NO_KIT];
  cls.forEach((c, i) => {
    if (c && kitsForClass(c, 'ee').some((k) => k.id === kit)) kits[i] = kit;
  });
  return { mode: 'multi', cls, kit: kits };
}

export interface Resolved {
  ok: boolean;
  /** Fehlertext, wenn nicht ok. */
  problem?: string;
  classId: number;
  kit: number;
  /** Flagbit der vorherigen Klasse (Dual-Class), sonst 0. */
  dualBit: number;
  /** Klassen im Spiel (für Beschränkungen). */
  parts: number[];
  /** Hinweis, wenn mehrere Kits gewählt wurden. */
  note?: string;
}

/** Prüft die Auswahl und übersetzt sie in Klassen-ID, Kit und Dual-Markierung. */
export function resolveChoice(c: ClassChoice, experiment = false): Resolved {
  const fail = (problem: string): Resolved => ({ ok: false, problem, classId: 0, kit: NO_KIT, dualBit: 0, parts: [] });
  if (c.mode === 'dual') {
    const [from, to] = c.cls;
    if (!from || !to) return fail('Wähle die vorherige und die aktuelle Klasse.');
    if (from === to) return fail('Die beiden Klassen müssen verschieden sein.');
    const bit = partClass(from)?.dualBit ?? 0;
    if (!bit) return fail(`${partClass(from)?.name ?? 'Diese Klasse'} lässt sich im Spielstand nicht als vorherige Klasse speichern (möglich: Kämpfer, Magier, Kleriker, Dieb, Druide, Waldläufer).`);
    return { ok: true, classId: to, kit: c.kit[1], dualBit: bit, parts: [from, to] };
  }
  const used = c.cls.map((x, i) => ({ x, i })).filter((e) => e.x);
  if (!used.length) return fail('Wähle mindestens eine Klasse.');
  const ids = used.map((e) => e.x);
  if (new Set(ids).size !== ids.length) return fail('Jede Klasse nur einmal.');
  let classId = classIdFor(ids);
  let substituted = false;
  if (classId === null && experiment) {
    // Ersatz: jede Klasse durch die Klasse ersetzen, deren Werte ihr am nächsten kommen. Das Kit trägt den Rest.
    const sub = [...new Set(ids.map((i) => SUBSTITUTE[i] ?? i))];
    classId = classIdFor(sub);
    substituted = classId !== null;
  }
  if (classId === null) return fail(`${ids.map((i) => partClass(i)?.name).join('/')} gibt es im Spielstand nicht. Das Spiel kennt nur diese Mehrfachklassen: ${Object.keys(CLASS_IDS).map(Number).filter((i) => partsOf(i).length > 1).map(classIdName).join(', ')}.`);
  const withKit = used.filter((e) => c.kit[e.i] !== NO_KIT && c.kit[e.i] !== 0);
  const kit = withKit.length ? c.kit[withKit[0]!.i]! : NO_KIT;
  const notes = [
    withKit.length > 1 ? 'Der Spielstand hat nur ein Kit-Feld. Gespeichert wird das Kit der ersten Klasse mit Kit.' : '',
    substituted ? `Experiment: Gespeichert wird ${classIdName(classId)} mit dem gewählten Kit. Fähigkeiten, die nur die Klasse selbst vergibt, fehlen.` : '',
  ].filter(Boolean);
  return { ok: true, classId, kit, dualBit: 0, parts: ids, ...(notes.length ? { note: notes.join(' ') } : {}) };
}

/** Ersatzklassen für das Experiment (Waldläufer und Paladin zählen als Kämpfer, Hexenmeister als Magier, Druide als Kleriker, Barde und Mönch als Dieb). */
const SUBSTITUTE: Record<number, number> = { 12: 2, 6: 2, 19: 1, 11: 3, 5: 4, 20: 4, 21: 3 };

const THIEF_FIELDS = ['openLocks', 'findTraps', 'pickPockets', 'moveSilently', 'hideInShadows', 'setTraps'] as const;

export interface ApplyReport {
  removed: string[];
}

/**
 * Setzt Klassen, Kit und Dual-Markierung, alle Stufen auf 1 (die Erfahrung bleibt) und entfernt, was die neuen
 * Klassen nicht haben: Zauber und Zauberplätze der Art, die keine der Klassen beherrscht, Diebesfertigkeiten ohne
 * Dieb, Barde oder Mönch, Waffensterne über der Grenze der Klasse.
 */
export function applyChoice(cre: ChrFile, r: Resolved): ApplyReport {
  const removed: string[] = [];
  // Klassenfähigkeiten der bisherigen Klassen und Kits, die die neuen nicht vergeben, fallen weg.
  const oldParts = cre.isDualClass ? [PART_CLASSES.find((p) => p.dualBit === cre.dualFrom)?.id ?? 0, ...partsOf(cre.get('class'))] : partsOf(cre.get('class'));
  const keepGrants = clabGrants(r.parts, r.kit);
  const dropGrants = new Set([...clabGrants(oldParts, cre.get('kit'))].filter((g) => !keepGrants.has(g)));
  cre.setRaw('class', r.classId);
  cre.setRaw('kit', r.kit);
  cre.setDualFrom(r.dualBit);
  const n = r.dualBit ? 2 : Math.min(3, Math.max(1, partsOf(r.classId).length || r.parts.length));
  for (let i = 0; i < 3; i++) cre.setLevel(i as 0 | 1 | 2, i < n ? 1 : 0);

  const parts = r.parts.map(partClass);
  const arcane = parts.some((p) => p?.arcane);
  const divine = parts.some((p) => p?.divine);
  const thief = parts.some((p) => p?.thief);
  const book = cre.getSpellBook();
  const keep = (type: number) => (type === SPELL_TYPE.WIZARD ? arcane : type === SPELL_TYPE.PRIEST ? divine : true);
  const gone = (resref: string, type: number) => type === SPELL_TYPE.INNATE && dropGrants.has(resref.trim().toUpperCase());
  const nKnown = book.known.filter((k) => !keep(k.type)).length;
  const nInnate = book.known.filter((k) => gone(k.resref, k.type)).length;
  if (nKnown || nInnate || book.slots.some((s) => !keep(s.type) && s.max > 0) || book.memorized.some((m) => !keep(m.type) || gone(m.resref, m.type))) {
    cre.setSpellBook({
      known: book.known.filter((k) => keep(k.type) && !gone(k.resref, k.type)),
      slots: book.slots.filter((s) => keep(s.type)),
      memorized: book.memorized.filter((m) => keep(m.type) && !gone(m.resref, m.type)),
    });
    if (nKnown) removed.push(`${nKnown} Zauber`);
    if (nInnate) removed.push(`${nInnate} Klassenfähigkeiten`);
  }
  if (!thief) {
    const had = THIEF_FIELDS.some((f) => cre.get(f) > 0);
    for (const f of THIEF_FIELDS) cre.setRaw(f, 0);
    if (had) removed.push('Diebesfertigkeiten');
  }
  const profs = cre.getProficiencies();
  let clamped = 0;
  const next = profs.map((p) => {
    const lim = profLimit(r.classId, !!r.dualBit, p.id, r.kit);
    if (p.first > lim || p.second > lim) clamped++;
    return { id: p.id, first: Math.min(p.first, lim), second: Math.min(p.second, lim) };
  });
  if (clamped) {
    cre.setProficiencies(next);
    removed.push(`Waffensterne bei ${clamped} Waffen`);
  }
  return { removed };
}
