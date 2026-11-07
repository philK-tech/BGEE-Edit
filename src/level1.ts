/** Symbole für Waffenfertigkeiten (aktuelle Fertigkeiten und die Legacy-Felder des klassischen BG1). */
/** Symbol für eine Waffenfertigkeit, für die Fertigkeiten-Anzeige. Fast alle Waffensymbole gibt es schon. */
export function weaponIconKey(id: number): string {
  const map: Record<number, string> = {
    89: 'bastard', 90: 'sword', 91: 'shortsword', 92: 'axe', 93: 'greatsword', 94: 'katana',
    95: 'scimitar', 96: 'dagger', 97: 'hammer', 98: 'spear', 99: 'halberd', 100: 'flail',
    101: 'mace', 102: 'staff', 103: 'crossbow', 104: 'bow', 105: 'shortbow', 106: 'dart',
    107: 'sling', 115: 'club', 111: 'greatsword', 112: 'shield',
  };
  return map[id] ?? 'sword';
}

/** Dasselbe für die 15 Legacy-Fertigkeiten aus dem klassischen BG1-Charakterkopf. */
export function legacyWeaponIconKey(field: string): string {
  const map: Record<string, string> = {
    profLargeSwords: 'sword', profSmallSwords: 'shortsword', profBows: 'bow', profSpears: 'spear',
    profAxes: 'axe', profMissiles: 'dart', profGreatSwords: 'greatsword', profDaggers: 'dagger',
    profHalberds: 'halberd', profMaces: 'mace', profFlails: 'flail', profHammers: 'hammer',
    profClubs: 'club', profQuarterstaffs: 'staff', profCrossbows: 'crossbow',
  };
  return map[field] ?? 'sword';
}
