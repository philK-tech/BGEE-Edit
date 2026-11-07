import { dbRows, SLOT_GROUP_BY_TYPE, type DbSlotGroup } from './item-db.js';
import { ITEM_SLOT } from './schema.js';

/**
 * Welche Inventarplätze passen zu einem Gegenstand?
 *
 * EEKeeper liest dafür die Item-Datei (ITM) aus den Spieldaten. Diese liegen im Browser nicht vor.
 * Deshalb leitet dieser Ersatz die Gruppe aus dem Präfix des Codes ab (AMUL = Amulett, RING = Ring ...).
 * Unbekannte Präfixe passen nur in den Rucksack. Das ist eine Heuristik und keine Prüfung
 * gegen die echten Item-Daten.
 */
const S = ITEM_SLOT;
const BACKPACK = Array.from({ length: S.INVENTORY_LAST - S.INVENTORY_FIRST + 1 }, (_, i) => S.INVENTORY_FIRST + i);
const QUICK_ITEMS = [S.QUICK_SLOT1, S.QUICK_SLOT2, S.QUICK_SLOT3];
const WEAPONS = [S.QUICK_WEAPON1, S.QUICK_WEAPON2, S.QUICK_WEAPON3, S.QUICK_WEAPON4];
const QUIVERS = [S.QUIVER1, S.QUIVER2, S.QUIVER3];

const BY_PREFIX: Record<string, readonly number[]> = {
  AMUL: [S.NECK],
  BELT: [S.WAIST],
  BOOT: [S.FEET],
  BRAC: [S.HANDS],
  CLCK: [S.BACK, S.BODY], // Umhänge und Roben
  HELM: [S.HEAD],
  RING: [S.FINGER1, S.FINGER2],
  SHLD: [S.SHIELD],
  CHAN: [S.BODY],
  LEAT: [S.BODY],
  PLAT: [S.BODY],
  SW1H: WEAPONS,
  SW2H: WEAPONS,
  AX1H: WEAPONS,
  BLUN: WEAPONS,
  HAMM: WEAPONS,
  HALB: WEAPONS,
  SPER: WEAPONS,
  DAGG: WEAPONS,
  STAF: WEAPONS,
  XBOW: WEAPONS,
  SLNG: WEAPONS,
  DART: WEAPONS,
  BOW0: WEAPONS,
  BOW1: WEAPONS,
  BOW2: WEAPONS,
  AROW: QUIVERS,
  BOLT: QUIVERS,
  BULL: QUIVERS,
  POTN: QUICK_ITEMS,
  SCRL: QUICK_ITEMS,
  WAND: QUICK_ITEMS,
};

const STACKABLE = new Set(['POTN', 'AROW', 'BOLT', 'BULL', 'DART', 'SCRL']);

function prefixOf(resref: string): string {
  const key = resref.trim().toUpperCase();
  return key.length > 4 && key.startsWith('I') && key !== 'IMOENHP1' ? key.slice(1, 5) : key.slice(0, 4);
}

const BY_GROUP: Record<DbSlotGroup, readonly number[]> = {
  neck: [S.NECK], body: [S.BODY], waist: [S.WAIST], feet: [S.FEET], quiver: QUIVERS, hands: [S.HANDS], head: [S.HEAD],
  quick: QUICK_ITEMS, finger: [S.FINGER1, S.FINGER2], shield: [S.SHIELD], weapon: WEAPONS, back: [S.BACK], none: [],
};

/**
 * Plätze, in die der Gegenstand passt. Der Rucksack passt immer. Wo die Datenbank aus den Spieldateien den Gegenstand
 * kennt, entscheidet seine Art (ITM-Typ). Sonst gilt die Schätzung nach dem Präfix des Codes.
 */
export function allowedSlots(resref: string): number[] {
  const rows = dbRows(resref);
  if (rows.length) {
    const slots = new Set<number>();
    for (const r of rows) for (const i of BY_GROUP[SLOT_GROUP_BY_TYPE[r.type] ?? 'none']) slots.add(i);
    return [...slots, ...BACKPACK];
  }
  return [...(BY_PREFIX[prefixOf(resref)] ?? []), ...BACKPACK];
}

/** Sinnvolle Startmenge: Stapelware beginnt bei 1, alles andere bei 0 (wie in echten Spielständen). */
export function defaultQuantity(resref: string): number {
  const rows = dbRows(resref);
  if (rows.length) return rows.some((r) => r.stack > 1) ? 1 : 0;
  return STACKABLE.has(prefixOf(resref)) ? 1 : 0;
}

export const BACKPACK_RANGE: readonly number[] = BACKPACK;
