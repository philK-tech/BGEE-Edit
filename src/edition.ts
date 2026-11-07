import type { GameFile } from './game.js';

/** Welche der vier Ausgaben ein Spielstand ist: Baldur's Gate, Siege of Dragonspear, Baldur's Gate II, Thron des Bhaal. */
export type GameEdition = 'bg1' | 'sod' | 'bg2' | 'tob' | 'unknown';

export const EDITION_NAME: Record<GameEdition, string> = {
  bg1: 'Baldur’s Gate: Enhanced Edition',
  sod: 'Siege of Dragonspear',
  bg2: 'Baldur’s Gate II: Schatten von Amn',
  tob: 'Baldur’s Gate II: Thron des Bhaal',
  unknown: 'unbekannt',
};

/** Schlüssel des Symbols in assets/icons. */
export const EDITION_ICON: Record<GameEdition, string> = { bg1: 'game_bg1', sod: 'game_bg1', bg2: 'game_bg2', tob: 'game_bg2', unknown: 'game_bg1' };

/**
 * Unterscheidet die Ausgaben. Siege of Dragonspear spielt in Gebieten mit BD im Code (BD0000 ...), der Thron des Bhaal
 * beginnt mit Kapitel 8 von BG2. Klassische Spielstände zählen als Baldur's Gate bzw. Baldur's Gate II.
 */
export function gameEdition(game: GameFile): GameEdition {
  const kind = game.detectGame();
  if (kind === 'BG1') {
    return /^BD/i.test(game.currentArea) || /^BD/i.test(game.masterArea) ? 'sod' : 'bg1';
  }
  if (kind === 'BG2') return (game.getGlobal('CHAPTER') ?? 0) >= 8 ? 'tob' : 'bg2';
  return 'unknown';
}
