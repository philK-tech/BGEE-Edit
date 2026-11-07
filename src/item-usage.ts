/**
 * Welche Klassen, Rassen und Gesinnungen einen Gegenstand nicht benutzen dürfen: nach den Sperrfeldern aus den Spieldateien (item-db.ts); die Tabelle unten gilt nur noch für Codes, die dort fehlen. Das Spiel legt solche Gegenstände beim Stufenaufstieg ab
 * (im Test: Jaheira, Kämpferin/Druidin, ließ Diebesrüstung und Diebesstiefel fallen). Zum Nachschlagen:
 *
 * - Die Angaben "Not Usable By" aus Haeravons Gegenstandsbeschreibungen (GameFAQs, BG:EE und BG2). Sie decken nur
 *   die Gegenstände ab, die er beschreibt, rund 120 der Liste. Einfache Rüstungen und Waffen fehlen.
 * - Beobachtungen aus dem Spiel (OBSERVED): Gegenstand und Klassen-ID, bei denen das Spiel ihn abgelegt hat.
 *
 * Mehrfachklassen dürfen den Gegenstand nur benutzen, wenn keine ihrer Klassen ausgeschlossen ist.
 */
import { dbItem } from './item-db.js';

export type ClassGroup = 'Mage' | 'Druid' | 'Thief' | 'Cleric' | 'Bard' | 'Monk' | 'Fighter' | 'Paladin' | 'Ranger';

const RAW = `
SW1H35 Druid,Cleric,Mage
LEAT20 Mage
SW1H34 Druid,Cleric,Mage,Thief
AMUL21 Thief,Fighter
SW1H60 Druid,Cleric,Mage
SW1H61 Druid,Cleric,Mage
PLAT06 Bard,Druid,Mage,Thief
SW1H27 Druid,Cleric,Mage
BLUN20 Druid,Mage,Thief
CHAN18 Bard,Druid,Mage,Thief
PALPLAT Bard,Druid,Mage,Thief
LEAT18 Mage
CHAN17 Bard,Druid,Mage,Thief
WAAXE Druid,Cleric,Mage,Thief
AX1H14 Druid,Cleric,Mage,Thief
AX1H13 Druid,Cleric,Mage,Thief
AX1H12 Druid,Cleric,Mage,Thief
HALB06 Druid,Cleric,Mage,Thief
MISCBC Druid,Cleric,Mage
SW1H40 Druid,Cleric,Mage
SW1H39 Druid,Cleric,Mage,Thief
CHAN16 Druid,Mage
PLAT20 Bard,Druid,Mage,Thief
DAGG14 Cleric
NPBOW Druid,Cleric,Mage
BRAC04 Druid,Mage,Cleric
BLUN24 Mage
BLUN22 Mage
BLUN26 Mage
CHAN11 Druid,Mage,Thief
DART08 Cleric
DAGG21 Cleric
DAGG22 Cleric
CLOLTH Druid,Mage
BOW20 Druid,Cleric,Mage
BOW21 Druid,Cleric,Mage
CHAN09 Druid,Mage,Thief
SHLD31 Bard,Druid,Mage,Thief
SW1H31 Druid,Cleric,Mage
PLAT11 Bard,Druid,Mage,Thief
HELM21 Mage,Bard,Thief
SHLD21 Bard,Druid,Mage,Thief
HALB04 Druid,Cleric,Mage,Thief
HALB05 Druid,Cleric,Mage,Thief
SW1H32 Druid,Cleric,Mage
DWCHAN02 Mage,Druid
DWXBOW01 Druid,Cleric,Mage,Thief
DWCHAN01 Druid,Mage
DWHALB01 Druid,Cleric,Mage,Thief
DWSPER01 Cleric,Mage,Thief
DWSW1H01 Cleric,Mage,Thief
DWSHLD01 Bard,Druid,Mage,Thief
CHAN12 Druid,Mage
BOW12 Druid,Cleric,Mage,Thief
NPSW05 Druid,Cleric,Mage
SW1H62 Druid,Cleric,Mage,Thief
BRAC21 Thief,Mage
XBOW08 Druid,Cleric,Mage,Thief
PLAT13 Bard,Druid,Mage
HALB09 Monk,Druid,Cleric,Mage,Thief
HAMM07 Druid,Mage,Thief
AX1H08 Druid,Cleric,Mage,Thief
BOW10 Druid,Cleric,Mage,Thief,Bard
XBOW03 Druid,Cleric,Mage,Thief
XBOW14 Druid,Cleric,Mage,Thief
HELM16 Mage,Bard,Thief
HELM06 Mage,Bard,Thief
HELM03 Mage,Bard,Thief
CHAN10 Druid,Mage,Thief
LEAT09 Mage
SHLD07 Bard,Druid,Mage,Thief
LEAT03 Mage
XBOW06 Druid,Cleric,Mage
SW2H14 Druid,Cleric,Mage,Thief
BLUN12 Druid,Mage,Thief
SW1H45 Druid,Cleric,Mage
BOW13 Druid,Cleric,Mage,Thief
BLUN19 Druid,Mage,Thief
SW1H36 Druid,Cleric,Mage
XBOW10 Druid,Cleric,Mage
DAGG13 Cleric
WA2PLAT Bard,Druid,Mage,Thief
SW2H21 Druid,Cleric,Mage,Thief
SW1H33 Druid,Cleric,Mage
HALB10 Monk,Druid,Cleric,Mage,Thief
PLAT18 Bard,Mage,Thief
SHLD24 Bard,Druid,Mage,Thief
AX1H09 Druid,Cleric,Mage,Thief
BOW09 Druid,Cleric,Mage,Thief,Bard
RODS05 Mage
COMPON05 Monk,Mage,Thief,Bard
HAMM10 Druid,Mage,Thief
SHLD27 Bard,Druid,Mage,Thief
CHALSHLD Bard,Druid,Mage,Thief
LEAT19 Mage
WA2SHIEL Bard,Druid,Mage,Thief
SHLD26 Bard,Druid,Mage,Thief
SHLD32 Bard,Druid,Mage,Thief
PLAT22 Bard,Druid,Mage,Thief
SW2H15 Druid,Cleric,Mage,Thief
LEAT13 Mage
HELM17 Mage,Bard,Thief
BLUN18 Druid,Mage,Thief
WASPEAR Cleric,Mage,Thief
SPER07 Cleric,Mage,Thief
SPER10 Cleric,Mage,Thief
SW1H68 Cleric,Mage
STAF06 Monk
STAF09 Monk
STAF10 Thief,Fighter,Mage
BOW11 Druid,Cleric,Mage,Thief,Bard
LEAT23 Mage,Monk
NPSW01 Druid,Cleric,Thief
SW2H16 Druid,Cleric,Mage,Thief,Monk
PLAT17 Bard,Druid,Mage,Thief
BOW15 Druid,Cleric,Mage
BOW22 Druid,Cleric,Mage,Thief
SW2H09 Druid,Cleric,Mage,Thief
CHAN20 Mage
SW1H66 Druid,Cleric,Mage
`;

/** Klassen-ID des Spiels → beteiligte Grundklassen. */
const CLASS_GROUPS: Record<number, ClassGroup[]> = {
  1: ['Mage'], 2: ['Fighter'], 3: ['Cleric'], 4: ['Thief'], 5: ['Bard'], 6: ['Paladin'],
  7: ['Fighter', 'Mage'], 8: ['Fighter', 'Cleric'], 9: ['Fighter', 'Thief'], 10: ['Fighter', 'Mage', 'Thief'],
  11: ['Druid'], 12: ['Ranger'], 13: ['Mage', 'Thief'], 14: ['Cleric', 'Mage'], 15: ['Cleric', 'Thief'],
  16: ['Fighter', 'Druid'], 17: ['Fighter', 'Mage', 'Cleric'], 18: ['Cleric', 'Ranger'], 19: ['Mage'], 20: ['Monk'],
};

/** Vom Spiel abgelegt: Gegenstand → Klassen-IDs. */
const OBSERVED: Record<string, number[]> = { LEAT08: [16], BOOT02: [16] };

let table: Map<string, ClassGroup[]> | null = null;

function load(): Map<string, ClassGroup[]> {
  if (table) return table;
  table = new Map();
  for (const line of RAW.split('\n')) {
    const sp = line.indexOf(' ');
    if (sp > 0) table.set(line.slice(0, sp), line.slice(sp + 1).split(',') as ClassGroup[]);
  }
  return table;
}

export const classGroups = (classId: number): ClassGroup[] => CLASS_GROUPS[classId] ?? [];

/**
 * Sperrbits im Feld "Verwendbarkeit" der Gegenstandsdatei (Bit 0 = niedrigstes Bit): 0 chaotisch, 1 böse, 2 gut, 3 neutral (Gut/Böse),
 * 4 rechtschaffen, 5 neutral (Gesetz),
 * 6 Barde, 7 Kleriker, 8 Kleriker/Magier, 9 Kleriker/Dieb, 10 Kleriker/Waldläufer, 11 Kämpfer, 12 Kämpfer/Druide,
 * 13 Kämpfer/Magier, 14 Kämpfer/Kleriker, 15 Kämpfer/Magier/Kleriker, 16 Kämpfer/Magier/Dieb, 17 Kämpfer/Dieb, 18 Magier,
 * 19 Magier/Dieb, 20 Paladin, 21 Waldläufer, 22 Dieb, 23 Elf, 24 Zwerg, 25 Halbelf, 26 Halbling, 27 Mensch, 28 Gnom,
 * 29 Mönch, 30 Druide, 31 Halbork. Bestätigt an Beobachtungen: Jaheira (Kämpferin/Druidin) legte Diebesrüstung und
 * Diebesstiefel ab, den Ankheg-Panzer darf sie tragen.
 */
const CLASS_BIT: Record<number, number> = {
  1: 18, 2: 11, 3: 7, 4: 22, 5: 6, 6: 20, 7: 13, 8: 14, 9: 17, 10: 16, 11: 30, 12: 21, 13: 19, 14: 8, 15: 9, 16: 12, 17: 15, 18: 10, 19: 18, 20: 29,
};
const RACE_BIT: Record<number, number> = { 1: 27, 2: 23, 3: 25, 4: 24, 5: 26, 6: 28, 7: 31 };

export type Restriction = 'Klasse' | 'Rasse' | 'Gesinnung';

/** Wer den Gegenstand tragen soll: Klassen-ID, Rassen-ID und Gesinnung (Byte der Figur). */
export interface Wearer { classId: number; race?: number; alignment?: number }

/** Wodurch der Träger den Gegenstand nicht benutzen darf, nach den Spieldateien; null, wenn nichts dagegen spricht oder der Gegenstand unbekannt ist. */
export function restriction(resref: string, who: Wearer): Restriction | null {
  const it = dbItem(resref);
  if (!it) return legacyUnusable(resref, who.classId) ? 'Klasse' : null;
  const banned = (bit: number | undefined): boolean => bit !== undefined && ((it.usability >>> bit) & 1) === 1;
  if (banned(CLASS_BIT[who.classId])) return 'Klasse';
  if (who.race !== undefined && banned(RACE_BIT[who.race])) return 'Rasse';
  if (who.alignment !== undefined && who.alignment > 0) {
    const law = who.alignment >> 4, good = who.alignment & 15;
    if ((law === 3 && banned(0)) || (good === 3 && banned(1)) || (good === 1 && banned(2)) || (good === 2 && banned(3)) || (law === 1 && banned(4)) || (law === 2 && banned(5))) return 'Gesinnung';
  }
  return null;
}

/** true, wenn der Träger den Gegenstand wegen Klasse, Rasse oder Gesinnung nicht benutzen darf. */
export function unusableFor(resref: string, classId: number, who?: { race?: number; alignment?: number }): boolean {
  return restriction(resref, { classId, ...who }) !== null;
}

/** Aus der Leitfaden-Tabelle, für Gegenstände, die die Spieldateien nicht kennen. */
function legacyUnusable(resref: string, classId: number): boolean {
  const key = resref.trim().toUpperCase();
  if (OBSERVED[key]?.includes(classId)) return true;
  const banned = load().get(key);
  if (!banned) return false;
  // Mehrfachklassen dürfen alles tragen, was mindestens eine ihrer Klassen benutzen darf. Gesperrt ist es erst, wenn alle
  // ihre Klassen ausgeschlossen sind.
  const groups = classGroups(classId);
  return groups.length > 0 && groups.every((g) => banned.includes(g));
}

/** Hinweis mit Grund, z. B. "Diese Klasse darf den Gegenstand nicht benutzen ...". */
export const usageReason = (r: Restriction): string => `${r === 'Klasse' ? 'Diese Klasse' : r === 'Rasse' ? 'Diese Rasse' : 'Diese Gesinnung'} darf den Gegenstand nicht benutzen. Das Spiel legt ihn beim Stufenaufstieg ab.`;

/**
 * Gegenstände, die nicht zusammen wirken (itemexcl.2da aus BG(2)EE): magische Rüstungen, Umhänge, Ringe und Amulette
 * des Schutzes. Trägt jemand mehrere davon, zählt nur einer.
 */
const EXCLUSIVE = new Set(`
AMUL14 BDAMUL24 BDAMUL25 BDCHAN01 BDCHAN02 BDCHAN04 BDCHAN05 BDCHAN06 BDCHANCA BDLEAT01 BDLEAT02 BDLEAT03 BDLEAT04 BDLEAT06 BDLEAT07 BDLEAT08 BDPLAT01 BDPLAT03 BDRING06 BDRING07 BRUENPLA CHAN02 CHAN03 CHAN05 CHAN06 CHAN07 CHAN08 CHAN09 CHAN10 CHAN11 CHAN13 CHAN14 CHAN15 CHAN16 CHAN17 CHAN18 CHAN19 CHAN20 CHAN21 CLCK01 CLCK02 CLCK31 DWCHAN01 DWCHAN02 DWPLAT01 LEAT02 LEAT03 LEAT05 LEAT06 LEAT07 LEAT08 LEAT09 LEAT11 LEAT12 LEAT13 LEAT14 LEAT15 LEAT16 LEAT17 LEAT18 LEAT19 LEAT20 LEAT21 LEAT23 LEAT24 LEAT25 NPCHAN NPPLAT OHCHAN50 OHDARMOR OHLEAT50 OHLEAT51 OHLEAT52 OHNAMUL2 OHPLAT50 PLAT02 PLAT05 PLAT08 PLAT10 PLAT11 PLAT12 PLAT13 PLAT14 PLAT15 PLAT16 PLAT17 PLAT18 PLAT19 PLAT20 PLAT21 PLAT22 PLAT23 PLAT24 RING06 RING07 RING25 RING41 WA2PLAT
`.split(/\s+/).filter(Boolean));

export const isExclusive = (resref: string): boolean => EXCLUSIVE.has(resref.trim().toUpperCase());

/** Codes der getragenen Gegenstände, die sich gegenseitig ausschließen. Leer, wenn höchstens einer davon getragen wird. */
export function exclusiveConflicts(equipped: readonly (string | null | undefined)[]): string[] {
  const hits = equipped.filter((r): r is string => !!r && isExclusive(r));
  return hits.length > 1 ? hits : [];
}

export const exclusiveNote = 'Magische Rüstungen, Umhänge, Ringe und Amulette des Schutzes wirken nicht zusammen. Es zählt nur einer davon.';
