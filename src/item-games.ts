/**
 * Welche Gegenstände es in welchem Spiel gibt. Die Item-Liste des Editors mischt BG1 und BG2. Ein Gegenstand, den es
 * im geladenen Spiel nicht gibt, wird beim nächsten Laden vom Spiel aus dem Inventar entfernt (das Spiel bleibt dabei
 * heil). Der Editor blendet solche Gegenstände deshalb beim Hinzufügen aus.
 *
 * Grundlage, in dieser Reihenfolge:
 *  1. Aus dem Spiel bestätigt: kommt in einem echten Spielstand des Spiels vor (SEEN) oder wurde vom Spiel nach dem
 *     Laden entfernt (MISSING_BG1).
 *  2. Aus den Spieldateien: die Liste des Baldur's Gate Wiki, welche Codes es nur in BG1:EE oder nur in BG2:EE gibt
 *     (item-game-list.ts). Sie ersetzt die frühere Schätzung nach Haeravons Listen, die mehrere Fehler hatte.
 */
import { dbGames } from './item-db.js';
import { onlyInGame } from './item-game-list.js';

export type Availability = 'yes' | 'no' | 'unlikely' | 'unknown';

const words = (s: string): string[] => s.split(/\s+/).filter(Boolean);

const SEEN_BG1 = new Set(words(`
AMUL01 AMUL11 AMUL14 AMUL15 AMUL16 AMUL21 AMUL25 AROW01 AROW05 AROW06 AROW07 AROW08 AROW09 AROW10 AROW11 AX1H01 BAG02 BAG03 BELT02 BELT03 BELT04 BLUN01 BLUN02 BLUN04 BLUN11 BOLT01 BOOT01 BOOT02 BOOT03 BOOT04 BOOT05 BOW01 BOW02 BOW03 BOW05 BOW06 BOW07 BOW08 BRAC03 BRAC04 BRAC05 BRAC06 BRAC07 BRAC09 BRAC10 BULL01 BULL02 BULL03 CHAN01 CHAN04 CLCK01 CLCK02 CLCK03 CLCK04 CLCK05 CLCK06 CLCK13 CLCK14 CLCK15 CLCK16 DAGG01 DAGG05 DAGG06 DAGG09 DART01 HALB01 HALB02 HALB03 HAMM01 HELM01 HELM04 HELM05 HELM07 HELM08 HELM11 HELM12 HELM14 IAROW01 IAX1H01 IBLUN04 IBOW03 ICHAN01 IDART01 IHAMM01 IHELM01 IHELM10 ILEAT04 IPLAT01 IPOTN08 ISHLD02 ISHLD03 ISW1H07 LEAT01 LEAT04 LEAT08 MAGE05 MIHP1 MISC17 MISC84 MISC88 MISC89 MISC98 MONHP1 NEBELT01 PLAT01 PLAT02 PLAT04 PLAT05 PLAT06 POTN04 POTN05 POTN06 POTN07 POTN08 POTN09 POTN10 POTN11 POTN12 POTN14 POTN17 POTN18 POTN20 POTN21 POTN23 POTN26 POTN28 POTN29 POTN37 POTN39 POTN43 POTN46 RING02 RING03 RING05 RING06 RING07 RING08 RING20 RING21 RING22 RSBOOT SCRL06 SCRL07 SCRL08 SCRL09 SCRL1H SCRL1O SCRL5Y SCRL67 SCRL76 SCRL82 SCRL84 SCRLPET SHLD01 SHLD03 SHLD06 SHLD07 SHLD08 SHLD19 SLNG01 SLNG02 SLNG03 SLNG11 STAF01 STAFN1 SW1H01 SW1H03 SW1H04 SW1H06 SW1H07 SW1H09 SW1H10 SW1H13 SW1H18 SW1H20 SW1H23 SW1H24 SW1H34 SW1H48 SW2H01 SW2H06 SW2HD1 TTSWORD5 TTSWORD6 TTWAND WAND02 WAND04 WAND05 WAND06 WAND10 WAND12 XBOW01 XBOW04
`));
const SEEN_BG2 = new Set(words(`
AMUL01 AMUL15 AMUL16 AMUL21 AMUL22 AMUL24 AROW04 AROW05 AROW08 AROW10 AROW11 AX1H04 BAG02 BAG02B BAG03D BELT06 BELT09 BELT10 BLUN04 BLUN12 BOLT01 BOLT03 BOLT04 BOLT06 BOOT01 BOOT02 BOOT04 BOOT05 BOW02 BOW09 BOW12 BOW14 BOW15 BOW18 BRAC04 BRAC06 BRAC07 BRAC09 BRAC17 BRAC20 BULL01 BULL03 CHAN04 CHAN17 CLCK01 CLCK06 CLCK14 CLCK20 CLCK27 DAGG01 EDWINKEY HELM01 HELM03 HELM04 HELM06 HELM07 HELM20 HELM21 IMOENHP1 KORAX01 LEAT04 LEAT07 LEAT19 MISC3E MISC3H MISC3I MISC3P MISC47 MISC6W MISC84 MISC89 MONHP1 NPARM NPCHAN NPCLCK NPMISC1 NPMISC2 NPPLAT NPRING01 NPSHLD NPSTAF NPSW03 NPSW05 NPSW06 PLAT06 PLAT15 PLAT18 POTN05 POTN08 POTN10 POTN11 POTN17 POTN20 POTN24 POTN29 POTN36 POTN39 POTN43 POTN52 RESTORE RING02 RING05 RING07 RING08 RING29 RING30 RING33 RING36 RING39 RING40 RODS03 SCRL04 SCRL5J SCRL5M SCRL68 SCRL75 SCRL7H SCRL8L SHLD01 SHLD25 SLNG01 SLNG05 SLNG07 STAF01 STAF06 STAF11 STAF13 STAF15 SW1H23 SW1H26 SW1H27 SW1H31 SW1H32 SW1H36 SW1H51 SW1H55 SW2H01 SW2H10 SW2H14 SW2H16 WAND02 WAND04 WAND13 XBOW04 XBOW12
`));
/** Nach dem Laden in BG1:EE vom Spiel entfernt (aus dem Test mit einem echten Spielstand). */
const MISSING_BG1 = new Set(['HELM21', 'CHAN18', 'CLCK27']);

export function itemAvailability(resref: string, game: 'BG1' | 'BG2' | 'unknown'): Availability {
  const key = resref.trim().toUpperCase();
  // Die Datenbank aus den Spieldateien ist die genaueste Quelle: sie weiß, in welchem Spiel der Code wirklich vorkommt.
  const db = dbGames(key);
  if (db && game !== 'unknown') {
    if (game === 'BG1' && MISSING_BG1.has(key)) return 'no';
    return (game === 'BG1' ? db.bg1 : db.bg2) ? 'yes' : 'no';
  }
  const only = onlyInGame(key);
  if (game === 'BG1') {
    if (MISSING_BG1.has(key) || only === 'bg2') return 'no';
    return SEEN_BG1.has(key) || only === 'bg1' ? 'yes' : 'unknown';
  }
  if (game === 'BG2') {
    if (only === 'bg1') return 'no';
    return SEEN_BG2.has(key) || only === 'bg2' ? 'yes' : 'unknown';
  }
  return 'unknown';
}

/** Kurztext für die Oberfläche, leer wenn nichts zu warnen ist. */
export function availabilityNote(a: Availability, game: 'BG1' | 'BG2' | 'unknown'): string {
  const g = game === 'BG2' ? 'BG2' : 'BG1';
  if (a === 'no') return `Gibt es in ${g} nicht. Das Spiel entfernt den Gegenstand beim Laden.`;
  if (a === 'unlikely') return `Gibt es vermutlich nur im anderen Spiel. In ${g} entfernt das Spiel ihn womöglich beim Laden.`;
  return '';
}
