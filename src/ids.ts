/**
 * ID-Tabellen der Infinity Engine mit deutschen Anzeigenamen.
 *
 * Zahlenwerte und Bezeichner stammen aus JSEE Keeper (bitumin/jseekeeper, build/bundle.js),
 * das sie wiederum aus den IDS-Dateien der Spiele übernimmt. Die deutschen Bezeichnungen sind
 * eigene Übersetzungen, das Spiel benutzt sie nicht.
 *
 * Nur die für Spielercharaktere sinnvollen Werte stehen hier. Monster-IDs (Klassen ab 101,
 * Rassen ab 101) sind ausgelassen, ein unbekannter Wert wird als "#Zahl" angezeigt.
 */

export const CLASS_IDS: Record<number, string> = {
  1: 'Magier',
  2: 'Kämpfer',
  3: 'Kleriker',
  4: 'Dieb',
  5: 'Barde',
  6: 'Paladin',
  7: 'Kämpfer/Magier',
  8: 'Kämpfer/Kleriker',
  9: 'Kämpfer/Dieb',
  10: 'Kämpfer/Magier/Dieb',
  11: 'Druide',
  12: 'Waldläufer',
  13: 'Magier/Dieb',
  14: 'Kleriker/Magier',
  15: 'Kleriker/Dieb',
  16: 'Kämpfer/Druide',
  17: 'Kämpfer/Magier/Kleriker',
  18: 'Kleriker/Waldläufer',
  19: 'Hexenmeister',
  20: 'Mönch',
  21: 'Schamane',
};

export const RACE_IDS: Record<number, string> = {
  1: 'Mensch',
  2: 'Elf',
  3: 'Halbelf',
  4: 'Zwerg',
  5: 'Halbling',
  6: 'Gnom',
  7: 'Halbork',
};

export const GENDER_IDS: Record<number, string> = {
  1: 'männlich',
  2: 'weiblich',
  3: 'anderes',
  4: 'keines',
  5: 'beides',
  6: 'beschworen',
  7: 'illusionär',
};

export const ALIGNMENT_IDS: Record<number, string> = {
  17: 'Rechtschaffen Gut',
  18: 'Rechtschaffen Neutral',
  19: 'Rechtschaffen Böse',
  33: 'Neutral Gut',
  34: 'Neutral',
  35: 'Neutral Böse',
  49: 'Chaotisch Gut',
  50: 'Chaotisch Neutral',
  51: 'Chaotisch Böse',
};

/**
 * Kits. Der Wert steht im CRE als u32 bei 0x244.
 * 0x40000000 (1073741824) ist "kein Kit" (TRUECLASS).
 */
import { CLASS_DB } from './class-db-data.js';

export const KIT_IDS: Record<number, string> = {
  0: 'Keines',
  1073741824: 'Kein Kit (Grundklasse)',
  1073807360: 'Berserker',
  1073872896: 'Waffenmeister (Wizard Slayer)',
  1073938432: 'Kensai',
  1074003968: 'Kavalier',
  1074069504: 'Inquisitor',
  1074135040: 'Untotenjäger',
  1074200576: 'Feralan',
  1074266112: 'Pirscher (Stalker)',
  1074331648: 'Tierbändiger',
  1074397184: 'Assassine',
  1074462720: 'Kopfgeldjäger',
  1074528256: 'Fechter (Swashbuckler)',
  1074593792: 'Klingentänzer (Blade)',
  1074659328: 'Narr (Jester)',
  1074724864: 'Skalde',
  1074790400: 'Totemdruide',
  1074855936: 'Gestaltwandler',
  1074921472: 'Tierfreund (Avenger)',
  1074987008: 'Priester von Talos',
  1075052544: 'Priester von Helm',
  1075118080: 'Priester von Lathander',
  1075838976: 'Schwarze Garde (Blackguard)',
  1075904512: 'Schattentänzer',
  1075970048: 'Zwergischer Verteidiger',
  1076035584: 'Drachenjünger',
  1076101120: 'Dunkelmond-Mönch',
  1076166656: 'Sonnenseele-Mönch',
  1076297728: 'Grizzlybär',
  1076363264: 'Priester von Tyr',
  4194304: 'Abjurer (Bannmagier)',
  8388608: 'Beschwörer',
  16777216: 'Seher (Diviner)',
  33554432: 'Verzauberer',
  67108864: 'Illusionist',
  134217728: 'Anrufer (Invoker)',
  268435456: 'Nekromant',
  536870912: 'Verwandler (Transmuter)',
  32768: 'Wildmagier',
  16384: 'Barbar',
  2147483648: 'Wildmagier',
};
/** Die deutschen Kit-Namen des Spiels haben Vorrang vor der Liste oben. */
for (const k of CLASS_DB.kits) KIT_IDS[k[1]] = k[2];

/**
 * Waffenfertigkeiten. Der Zahlenwert ist die Stat-ID im Effekt (Typ 0xE9, Feld np2).
 * Gültig für BG2 und die Enhanced Editions. BG1 (klassisch) nutzt stattdessen die
 * Legacy-Bytes ab CRE-Offset 0x6E.
 */
export const PROFICIENCY_IDS: Record<number, string> = {
  89: 'Bastardschwert',
  90: 'Langschwert',
  91: 'Kurzschwert',
  92: 'Axt',
  93: 'Zweihandschwert',
  94: 'Katana',
  95: 'Scimitar / Wakizashi / Ninja-to',
  96: 'Dolch',
  97: 'Kriegshammer',
  98: 'Speer',
  99: 'Hellebarde',
  100: 'Streitkolben / Morgenstern',
  101: 'Keule (Mace)',
  102: 'Kampfstab',
  103: 'Armbrust',
  104: 'Langbogen',
  105: 'Kurzbogen',
  106: 'Wurfpfeil',
  107: 'Schleuder',
  108: 'Totschläger',
  111: 'Zweihandwaffen-Stil',
  112: 'Schwert und Schild',
  113: 'Einzelwaffen-Stil',
  114: 'Zwei Waffen',
  115: 'Keule (Club)',
};

/** Legacy-Waffenfertigkeiten im CRE-Kopf (nur klassisches BG1). Feldname → Anzeigename. */
export const LEGACY_PROFICIENCIES: [string, string][] = [
  ['profLargeSwords', 'Große Schwerter'],
  ['profSmallSwords', 'Kleine Schwerter'],
  ['profBows', 'Bögen'],
  ['profSpears', 'Speere'],
  ['profAxes', 'Äxte'],
  ['profMissiles', 'Wurfwaffen'],
  ['profGreatSwords', 'Zweihandschwerter'],
  ['profDaggers', 'Dolche'],
  ['profHalberds', 'Hellebarden'],
  ['profMaces', 'Streitkolben'],
  ['profFlails', 'Flegel'],
  ['profHammers', 'Hämmer'],
  ['profClubs', 'Keulen'],
  ['profQuarterstaffs', 'Kampfstäbe'],
  ['profCrossbows', 'Armbrüste'],
];

const look = (table: Record<number, string>, id: number, prefix: string): string => table[id] ?? `${prefix} #${id}`;

export const classIdName = (id: number): string => look(CLASS_IDS, id, 'Klasse');
export const raceIdName = (id: number): string => look(RACE_IDS, id, 'Rasse');
export const genderIdName = (id: number): string => look(GENDER_IDS, id, 'Geschlecht');
export const alignmentIdName = (id: number): string => look(ALIGNMENT_IDS, id, 'Gesinnung');
export const kitIdName = (id: number): string => KIT_IDS[id] ?? `Kit #${id} (0x${id.toString(16)})`;
export const proficiencyIdName = (id: number): string => look(PROFICIENCY_IDS, id, 'Fertigkeit');

/** Anzahl der Klassenteile für die Stufenanzeige (Kämpfer/Magier = 2). */
export const classPartCount = (id: number): number => (CLASS_IDS[id] ? CLASS_IDS[id]!.split('/').length : 1);
