/**
 * Anzeigenamen für ID-Werte. Die Zuordnung folgt den Standard-IDS-Dateien der Infinity Engine
 * (RACE.IDS, CLASS.IDS, ALIGNMENT.IDS). Unbekannte IDs werden als "#Zahl" angezeigt.
 * Bei modifizierten Spielen können die Werte abweichen.
 */
export const RACE: Record<number, string> = {
  1: 'Mensch', 2: 'Elf', 3: 'Halbelf', 4: 'Zwerg', 5: 'Halbling', 6: 'Gnom', 7: 'Halbork',
};

export const CLASS: Record<number, string> = {
  1: 'Magier', 2: 'Kämpfer', 3: 'Kleriker', 4: 'Dieb', 5: 'Barde', 6: 'Paladin',
  7: 'Kämpfer/Magier', 8: 'Kämpfer/Kleriker', 9: 'Kämpfer/Dieb', 10: 'Kämpfer/Magier/Dieb',
  11: 'Druide', 12: 'Waldläufer', 13: 'Magier/Dieb', 14: 'Kleriker/Magier', 15: 'Kleriker/Dieb',
  16: 'Kämpfer/Druide', 17: 'Kämpfer/Magier/Kleriker', 18: 'Kleriker/Waldläufer', 19: 'Zauberer',
};

export const className = (id: number): string => CLASS[id] ?? `Klasse #${id}`;

export const SLOT_LABELS = [
  'Kopf', 'Rüstung', 'Schild', 'Handschuhe', 'Ring 1', 'Ring 2', 'Amulett', 'Gürtel', 'Stiefel',
  'Waffe 1', 'Waffe 2', 'Waffe 3', 'Waffe 4', 'Köcher 1', 'Köcher 2', 'Köcher 3', 'Unbenutzt', 'Umhang',
  'Schnellplatz 1', 'Schnellplatz 2', 'Schnellplatz 3',
  ...Array.from({ length: 16 }, (_, i) => `Rucksack ${i + 1}`),
  'Reserve',
];
