/** Sammelstelle für die öffentliche API, damit Tests und App aus einer Datei importieren können. */
export { ChrFile, ChrFormatError } from './chr.js';
export type { InventoryItem, KnownSpell, MemorizedSpell, RawEffect, EffectEntry, ParseOptions } from './chr.js';
export { GameFile } from './game.js';
export type { GameCharacter, GameKind, GlobalVar } from './game.js';
export { openArchive, saveArchive, isZip } from './archive.js';
export { ITEM_SLOT, NUM_ITEM_SLOTS } from './schema.js';
export { itemName } from './item-names.js';
export { spellName } from './spell-names.js';
export { areaName } from './area-names.js';
