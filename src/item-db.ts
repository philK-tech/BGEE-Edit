import { ITEM_DB_RAW } from './item-db-data.js';

export interface DbItem {
  code: string;
  /** Spiele, in denen es den Gegenstand gibt: 1 = BG:EE, 2 = BG2:EE, 12 = beide. */
  games: string;
  /** ITM-Typ (1 Amulett, 2 Rüstung, 3 Gürtel ... 36 Behälter, 37 Buch). */
  type: number;
  /** Offizieller deutscher Name, "+N" hinten. */
  name: string;
  enchant: number;
  stack: number;
  /** Sperrfelder: welche Gesinnungen, Klassen und Rassen den Gegenstand nicht benutzen dürfen (Bitfeld des Spiels). */
  usability: number;
  flags: number;
  /** Wirkungen beim Tragen: Opcode, Wert 1, Wert 2. */
  fx: [number, number, number][];
  /** Erste Angriffsfähigkeit, falls vorhanden. */
  attack?: { type: number; sides: number; dice: number; bonus: number; thac0: number; damageType: number };
  /** Zauberfähigkeiten: Ladungen (0 = unbegrenzt) und Aufladeart. */
  uses: { charges: number; depletion: number; flags: number; spell: string }[];
  /** Mindestwerte. */
  req: { level: number; str: number; int: number; dex: number; wis: number; con: number; cha: number };
  /** Kit-Sperren (vier Bytes des Spiels). */
  kits: number[];
}

let table: Map<string, DbItem[]> | null = null;
let currentGame: 'BG1' | 'BG2' | 'unknown' = 'unknown';

/** Ist ein Spiel geladen (BG1 oder BG2)? */
export const currentDbGame = (): boolean => currentGame !== 'unknown';

/** Das geladene Spiel: bei Gegenständen mit verschiedenen Fassungen in BG1 und BG2 gilt dann die passende. */
export function setDbGame(g: 'BG1' | 'BG2' | 'unknown'): void {
  currentGame = g;
}

function load(): Map<string, DbItem[]> {
  if (table) return table;
  table = new Map();
  for (const line of ITEM_DB_RAW.split('\n')) {
    const f = line.split('\t');
    if (f.length < 13) continue;
    const r = (f[11] ?? '').split(',').map(Number);
    const a = (f[9] ?? '').split('/').map(Number);
    const it: DbItem = {
      code: f[0]!, games: f[1]!, type: Number(f[2]), name: f[3]!, enchant: Number(f[4]), stack: Number(f[5]), usability: Number(f[6]), flags: Number(f[7]),
      fx: (f[8] ?? '').split(';').filter(Boolean).map((e) => e.split(':').map(Number) as [number, number, number]),
      attack: a.length === 6 ? { type: a[0]!, sides: a[1]!, dice: a[2]!, bonus: a[3]!, thac0: a[4]!, damageType: a[5]! } : undefined,
      uses: (f[10] ?? '').split(';').filter(Boolean).map((e) => { const [c, d, fl, sp] = e.split('/'); return { charges: Number(c), depletion: Number(d), flags: Number(fl), spell: sp ?? '' }; }),
      req: { level: r[0] ?? 0, str: r[1] ?? 0, int: r[2] ?? 0, dex: r[3] ?? 0, wis: r[4] ?? 0, con: r[5] ?? 0, cha: r[6] ?? 0 },
      kits: (f[12] ?? '').split(',').map(Number),
    };
    const list = table.get(it.code);
    if (list) list.push(it);
    else table.set(it.code, [it]);
  }
  return table;
}

/** Alle Fassungen eines Codes (BG1 und BG2 können sich unterscheiden). */
export function dbRows(resref: string): DbItem[] {
  return load().get(resref.trim().toUpperCase()) ?? [];
}

/** Eintrag zu einem Code; bei verschiedenen Fassungen gewinnt die des angegebenen Spiels. */
export function dbItem(resref: string, game: 'BG1' | 'BG2' | 'unknown' = currentGame): DbItem | undefined {
  const list = dbRows(resref);
  if (!list.length) return undefined;
  const want = game === 'BG1' ? '1' : game === 'BG2' ? '2' : '';
  return list.find((e) => want && e.games.includes(want)) ?? list[list.length - 1];
}

/** Alle Gegenstände, je Code eine Fassung (für die Auswahlliste). */
export function dbItems(): DbItem[] {
  return [...load().values()].map((l) => l[l.length - 1]!);
}

/** In welchen Spielen der Code vorkommt; undefined, wenn die Datenbank ihn nicht kennt. */
export function dbGames(resref: string): { bg1: boolean; bg2: boolean } | undefined {
  const rows = dbRows(resref);
  if (!rows.length) return undefined;
  return { bg1: rows.some((r) => r.games.includes('1')), bg2: rows.some((r) => r.games.includes('2')) };
}

/** ITM-Typ → Inventarplätze (Gruppen wie in item-slots.ts). */
export type DbSlotGroup = 'neck' | 'body' | 'waist' | 'feet' | 'quiver' | 'hands' | 'head' | 'quick' | 'finger' | 'shield' | 'weapon' | 'back' | 'none';

export const SLOT_GROUP_BY_TYPE: Record<number, DbSlotGroup> = {
  1: 'neck', 2: 'body', 3: 'waist', 4: 'feet', 5: 'quiver', 6: 'hands', 7: 'head', 9: 'quick', 10: 'finger', 11: 'quick',
  12: 'shield', 14: 'quiver', 15: 'weapon', 16: 'weapon', 17: 'weapon', 18: 'weapon', 19: 'weapon', 20: 'weapon', 21: 'weapon',
  22: 'weapon', 23: 'weapon', 24: 'weapon', 25: 'weapon', 26: 'weapon', 27: 'weapon', 28: 'weapon', 29: 'weapon', 30: 'weapon',
  31: 'quiver', 32: 'back', 35: 'quick', 41: 'weapon',
};

export const dbCount = (): number => load().size;
