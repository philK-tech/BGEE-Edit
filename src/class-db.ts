/**
 * Zugriff auf die Klassen-, Kit- und Regeltabellen aus den Spieldateien (src/class-db-data.ts).
 * Die Tabellen von BG:EE und BG2:EE stimmen überein, darum gibt es nur einen Satz.
 */
import { CLASS_DB } from './class-db-data.js';

type Req = { races?: string; align?: string; mins?: readonly number[]; dual?: string; dualFrom?: readonly number[]; dualTo?: readonly number[]; weap?: string; xp?: readonly number[] };
const REQ = CLASS_DB.req as unknown as Record<string, Req>;

export interface DbKit {
  row: string;
  /** Wert im Charakter (Kit-Feld). */
  id: number;
  name: string;
  /** Einzelklasse (Klassen-ID 1 bis 21). */
  cls: number;
  clab: string;
}
export const DB_KITS: readonly DbKit[] = CLASS_DB.kits.map((k) => ({ row: k[0], id: k[1], name: k[2], cls: k[3], clab: k[4] }));
export const dbKit = (id: number): DbKit | undefined => DB_KITS.find((k) => k.id === id);
/** Klassenname der Tabellen (FIGHTER_MAGE) zu einer Klassen-ID, oder undefined. */
export const dbClassRow = (classId: number): string | undefined => (CLASS_DB.classes as Record<string, string>)[String(classId)];
export const dbReq = (row: string | undefined): Req | undefined => (row ? REQ[row.toUpperCase()] : undefined);

/** Größte Zahl an Waffensternen, die die Klasse (und das Kit, falls es eine eigene Spalte hat) für diese Fertigkeit erlaubt. */
export function dbProfMax(classId: number, kitId: number, profId: number): number | undefined {
  const row = (CLASS_DB.prof as unknown as Record<string, Record<string, number>>)[String(profId)];
  if (!row) return undefined;
  const kit = dbKit(kitId);
  const col = (kit && row[kit.row.toUpperCase()] !== undefined ? kit.row : dbClassRow(classId))?.toUpperCase();
  return col !== undefined ? row[col] : undefined;
}

const BASE_CLAB: Record<number, string> = { 2: 'CLABFI01', 3: 'CLABPR01', 4: 'CLABTH01', 5: 'CLABBA01', 6: 'CLABPA01', 11: 'CLABDR01', 12: 'CLABRN01', 19: 'CLABSO01', 20: 'CLABMO01', 21: 'CLABSH01' };
const CLAB = CLASS_DB.clab as unknown as Record<string, readonly string[]>;

/** Zauberkennungen (SPCL…), die Klassen und Kit als Fähigkeit vergeben. */
export function clabGrants(parts: readonly number[], kitId: number): Set<string> {
  const out = new Set<string>();
  for (const p of parts) for (const g of CLAB[BASE_CLAB[p] ?? ''] ?? []) out.add(g);
  for (const g of CLAB[dbKit(kitId)?.clab ?? ''] ?? []) out.add(g);
  return out;
}

/** Alle Zauberkennungen, die irgendeine Klassenfähigkeits-Tabelle vergibt. */
export const allClabGrants = (): Set<string> => new Set(Object.values(CLAB).flat());
