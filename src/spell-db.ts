import { SPELL_DB_RAW } from './spell-db-data.js';

let table: Map<string, string> | null = null;

/** Deutscher Name eines Zaubers (oder einer Fähigkeit) nach den Spieldateien; undefined, wenn sie ihn nicht nennen. */
export function dbSpellName(resref: string): string | undefined {
  if (!table) {
    table = new Map();
    for (const line of SPELL_DB_RAW.split('\n')) {
      const f = line.split('\t');
      if (f.length >= 2) table.set(f[0]!.toUpperCase(), f[1]!);
    }
  }
  return table.get(resref.trim().toUpperCase());
}

