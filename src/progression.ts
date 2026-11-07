/**
 * Kleine Regeltabellen nur für Anzeigen und Hinweise: Erfahrungsschwellen je Klasse (AD&D 2e, so auch in
 * XPLEVEL.2DA der Enhanced Editions), Einstufung des Rufs und Obergrenzen der Attribute je Rasse.
 * Gesperrt wird damit nichts, das Spiel rechnet beim Laden selbst.
 */
import { CLASS_IDS, RACE_IDS } from './ids.js';
import { dbClassRow, dbReq } from './class-db.js';

/** Erfahrung für Stufe 2, 3, … (Index 0 = Stufe 2). */
const XP: Record<string, number[]> = {
  Kämpfer: [2000, 4000, 8000, 16000, 32000, 64000, 125000, 250000, 500000, 750000, 1000000, 1250000, 1500000, 1750000, 2000000, 2250000, 2500000, 2750000, 3000000],
  Paladin: [2250, 4500, 9000, 18000, 36000, 75000, 150000, 300000, 600000, 900000, 1200000, 1500000, 1800000, 2100000, 2400000, 2700000, 3000000, 3300000, 3600000],
  Kleriker: [1500, 3000, 6000, 13000, 27500, 55000, 110000, 225000, 450000, 675000, 900000, 1125000, 1350000, 1575000, 1800000, 2025000, 2250000, 2475000, 2700000],
  Druide: [2000, 4000, 7500, 12500, 20000, 35000, 60000, 90000, 125000, 200000, 300000, 750000, 1500000, 3000000, 3450000, 3900000, 4350000, 4800000, 5250000],
  Magier: [2500, 5000, 10000, 20000, 40000, 60000, 90000, 135000, 250000, 375000, 750000, 1125000, 1500000, 1875000, 2250000, 2625000, 3000000, 3375000, 3750000],
  Dieb: [1250, 2500, 5000, 10000, 20000, 40000, 70000, 110000, 160000, 220000, 440000, 660000, 880000, 1100000, 1320000, 1540000, 1760000, 1980000, 2200000],
};
XP['Waldläufer'] = XP['Paladin']!;
XP['Barde'] = XP['Dieb']!;
XP['Hexenmeister'] = XP['Magier']!;
XP['Illusionist'] = XP['Magier']!;

/** Erfahrung, die für die nächste Stufe nötig ist, oder null (unbekannte Klasse, Höchststufe der Tabelle). */
export function nextLevelXp(classId: number, levels: readonly number[]): number | null {
  const parts = (CLASS_IDS[classId] ?? '').split('/');
  let best: number | null = null;
  for (let i = 0; i < parts.length; i++) {
    const level = levels[i] ?? 1;
    // Erst die Tabelle des Spiels (XPLEVEL.2DA), sonst die Liste oben.
    const single = Object.keys(CLASS_IDS).map(Number).find((id) => CLASS_IDS[id] === parts[i]);
    const dbXp = single ? dbReq(dbClassRow(single))?.xp : undefined;
    const table = XP[parts[i]!];
    if (!dbXp && !table) return null;
    const need = dbXp ? (dbXp[level] || undefined) : table![level - 1];
    if (need === undefined) continue;
    best = best === null ? need : Math.min(best, need);
  }
  return best;
}

/** Einstufung des Rufs der Gruppe (1 bis 20) mit der Wirkung, die man im Spiel spürt. */
export function reputationInfo(rep: number): { label: string; effect: string } {
  if (rep <= 2) return { label: 'Verhasst', effect: 'Die Flammende Faust jagt die Gruppe, gute Gefährten gehen.' };
  if (rep <= 5) return { label: 'Übel beleumundet', effect: 'Höhere Preise, gute Gefährten murren.' };
  if (rep <= 8) return { label: 'Zwielichtig', effect: 'Leicht höhere Preise.' };
  if (rep <= 12) return { label: 'Unauffällig', effect: 'Normale Preise.' };
  if (rep <= 15) return { label: 'Geachtet', effect: 'Etwas günstigere Preise.' };
  if (rep <= 18) return { label: 'Verehrt', effect: 'Günstigere Preise, böse Gefährten murren.' };
  return { label: 'Held', effect: 'Beste Preise, böse Gefährten gehen.' };
}

/** Höchstwerte der Attribute je Rasse (ohne Stärkebonus). */
const RACE_MAX: Record<string, Partial<Record<'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha', number>>> = {
  Elf: { dex: 19, con: 17 },
  Zwerg: { con: 19, cha: 17, dex: 17 },
  Halbling: { dex: 19, str: 17 },
  Gnom: { int: 19, wis: 17 },
  Halbork: { str: 19, con: 19, int: 17, cha: 17 },
};

/** Obergrenze eines Attributs für eine Rasse (18, falls nichts Abweichendes bekannt). */
export function raceMax(raceId: number, ability: 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha'): number {
  return RACE_MAX[RACE_IDS[raceId] ?? '']?.[ability] ?? 18;
}
