/**
 * Feldtabellen für CHR-Header und CRE-Block (BG:EE / BG2:EE, CHR V2.0 / V2.1, CRE V1.0).
 *
 * Quelle: #pragma pack(1)-Structs INF_CHR und INF_CRE aus EEKeeper (InfChr.h, InfCreature.h).
 * Alle Mehrbyte-Werte sind little-endian.
 * CRE-Offsets sind relativ zum Beginn des CRE-Blocks (im .chr: dataStart, in der Praxis 100).
 */

export type FieldType = 'u8' | 'i8' | 'u16' | 'i16' | 'u32' | 'i32' | 'str' | 'bytes';

export interface Field {
  readonly off: number;
  readonly type: FieldType;
  /** Nur für 'str' und 'bytes': Länge in Bytes. */
  readonly len?: number;
}

const f = (off: number, type: FieldType, len?: number): Field => ({ off, type, len });

/** Größen der Strukturen in Bytes. */
export const SIZE = {
  CHR_HEADER: 100, // 0x64
  CRE_HEADER: 724, // 0x2D4
  KNOWN_SPELL: 12, // resref[8] + level u16 + type u16
  MEM_INFO: 16, // level, num1, num2, type (je u16) + index u32 + count u32
  MEM_SPELL: 12, // resref[8] + memorized u32
  ITEM_SLOTS: 80, // 38 * u16 + 4 Bytes Rest
  ITEM: 20,
  EFFECT_V2: 264, // eingebettete EFF-V2-Struktur (chEffStructure == 1)
} as const;

export const NUM_ITEM_SLOTS = 38;

/** CHR-Header (absolute Offsets ab Dateianfang). */
export const CHR = {
  signature: f(0x00, 'str', 4), // "CHR "
  version: f(0x04, 'str', 4), // "V2.0" oder "V2.1"
  name: f(0x08, 'str', 32), // Charaktername (nullterminiert)
  dataStart: f(0x28, 'u32'), // Start des CRE-Blocks, EEKeeper schreibt immer 100
  dataLen: f(0x2c, 'u32'), // Länge des CRE-Blocks
  quickSlots: f(0x30, 'bytes', 0x34), // Schnellwaffen/-zauber/-items, von EEKeeper als opak behandelt
} as const;

/** CRE-Header (Offsets relativ zum CRE-Beginn). */
export const CRE = {
  signature: f(0x000, 'str', 4), // "CRE "
  version: f(0x004, 'str', 4), // "V1.0"
  longNameStrRef: f(0x008, 'u32'), // 0xFFFFFFFF = kein StrRef
  shortNameStrRef: f(0x00c, 'u32'),
  flags: f(0x010, 'u32'),
  expForKilling: f(0x014, 'u32'),
  exp: f(0x018, 'u32'),
  gold: f(0x01c, 'u32'),
  stateFlags: f(0x020, 'u32'),
  hpCurrent: f(0x024, 'i16'), // vorzeichenbehaftet: tote Charaktere haben negative HP (z. B. -32)
  hpBase: f(0x026, 'u16'),
  animationId: f(0x028, 'u16'),
  colorMetal: f(0x02c, 'u8'),
  colorMinor: f(0x02d, 'u8'),
  colorMajor: f(0x02e, 'u8'),
  colorSkin: f(0x02f, 'u8'),
  colorLeather: f(0x030, 'u8'),
  colorArmor: f(0x031, 'u8'),
  colorHair: f(0x032, 'u8'),
  effStructure: f(0x033, 'u8'), // 0 = EFF V1, 1 = EFF V2
  portraitSmall: f(0x034, 'str', 8),
  portraitLarge: f(0x03c, 'str', 8),
  reputation: f(0x044, 'u8'), // 10-faches des Spielwerts
  hideInShadows: f(0x045, 'u8'),
  ac1: f(0x046, 'i16'),
  ac2: f(0x048, 'i16'),
  acModCrushing: f(0x04a, 'i16'),
  acModMissile: f(0x04c, 'i16'),
  acModPiercing: f(0x04e, 'i16'),
  acModSlashing: f(0x050, 'i16'),
  thac0: f(0x052, 'i8'),
  attacks: f(0x053, 'u8'),
  saveDeath: f(0x054, 'u8'),
  saveWands: f(0x055, 'u8'),
  savePoly: f(0x056, 'u8'),
  saveBreath: f(0x057, 'u8'),
  saveSpells: f(0x058, 'u8'),
  resFire: f(0x059, 'u8'),
  resCold: f(0x05a, 'u8'),
  resElectricity: f(0x05b, 'u8'),
  resAcid: f(0x05c, 'u8'),
  resMagic: f(0x05d, 'u8'),
  resMagicFire: f(0x05e, 'u8'),
  resMagicCold: f(0x05f, 'u8'),
  resSlashing: f(0x060, 'u8'),
  resCrushing: f(0x061, 'u8'),
  resPiercing: f(0x062, 'u8'),
  resMissile: f(0x063, 'u8'),
  detectIllusions: f(0x064, 'u8'),
  setTraps: f(0x065, 'u8'),
  lore: f(0x066, 'u8'),
  openLocks: f(0x067, 'u8'),
  moveSilently: f(0x068, 'u8'),
  findTraps: f(0x069, 'u8'),
  pickPockets: f(0x06a, 'u8'),
  fatigue: f(0x06b, 'u8'),
  intoxication: f(0x06c, 'u8'),
  luck: f(0x06d, 'u8'),
  // 15 Legacy-Waffenfertigkeiten, je 2x 3 Bit (Low = 1. Klasse, High = 1. Klasse bei Dual-Class).
  // Laut EEKeeper-Kommentar in BG2 obsolet; dort liegen die Werte als Effekte (Typ 0xE9).
  profLargeSwords: f(0x06e, 'u8'),
  profSmallSwords: f(0x06f, 'u8'),
  profBows: f(0x070, 'u8'),
  profSpears: f(0x071, 'u8'),
  profAxes: f(0x072, 'u8'),
  profMissiles: f(0x073, 'u8'),
  profGreatSwords: f(0x074, 'u8'),
  profDaggers: f(0x075, 'u8'),
  profHalberds: f(0x076, 'u8'),
  profMaces: f(0x077, 'u8'),
  profFlails: f(0x078, 'u8'),
  profHammers: f(0x079, 'u8'),
  profClubs: f(0x07a, 'u8'),
  profQuarterstaffs: f(0x07b, 'u8'),
  profCrossbows: f(0x07c, 'u8'),
  tracking: f(0x083, 'u8'),
  strRefs: f(0x0a4, 'bytes', 400), // 100 StrRefs (Soundset), je u32
  levelFirst: f(0x234, 'u8'),
  levelSecond: f(0x235, 'u8'),
  levelThird: f(0x236, 'u8'),
  sex: f(0x237, 'u8'),
  str: f(0x238, 'u8'),
  strBonus: f(0x239, 'u8'), // "18/xx", nur relevant bei STR 18
  int: f(0x23a, 'u8'),
  wis: f(0x23b, 'u8'),
  dex: f(0x23c, 'u8'),
  con: f(0x23d, 'u8'),
  cha: f(0x23e, 'u8'),
  morale: f(0x23f, 'u8'),
  moraleBreak: f(0x240, 'u8'),
  racialEnemy: f(0x241, 'u8'),
  moraleRecovery: f(0x242, 'u16'),
  kit: f(0x244, 'u32'),
  scriptOverride: f(0x248, 'str', 8),
  scriptClass: f(0x250, 'str', 8),
  scriptRace: f(0x258, 'str', 8),
  scriptGeneral: f(0x260, 'str', 8),
  scriptDefault: f(0x268, 'str', 8),
  enemyAlly: f(0x270, 'u8'),
  general: f(0x271, 'u8'),
  race: f(0x272, 'u8'),
  class: f(0x273, 'u8'),
  specific: f(0x274, 'u8'),
  gender: f(0x275, 'u8'),
  alignment: f(0x27b, 'u8'), // 0x11 LG ... 0x33 CE (Hi-Nibble: Gesetz, Lo-Nibble: Gut/Böse)
  name: f(0x280, 'str', 32), // im .chr meist leer, der Name steht dann im CHR-Header
  knownSpellsOffset: f(0x2a0, 'u32'),
  knownSpellsCount: f(0x2a4, 'u32'),
  memInfoOffset: f(0x2a8, 'u32'),
  memInfoCount: f(0x2ac, 'u32'),
  memSpellsOffset: f(0x2b0, 'u32'),
  memSpellsCount: f(0x2b4, 'u32'),
  itemSlotsOffset: f(0x2b8, 'u32'),
  itemsOffset: f(0x2bc, 'u32'),
  itemsCount: f(0x2c0, 'u32'),
  effectsOffset: f(0x2c4, 'u32'),
  effectsCount: f(0x2c8, 'u32'),
  dialog: f(0x2cc, 'str', 8),
} as const;

export type CreField = keyof typeof CRE;

/** Indizes der 38 Inventarplätze (INF_ITEMPOS_* in EEKeeper). */
export const ITEM_SLOT = {
  HEAD: 0,
  BODY: 1,
  SHIELD: 2,
  HANDS: 3,
  FINGER1: 4,
  FINGER2: 5,
  NECK: 6,
  WAIST: 7,
  FEET: 8,
  QUICK_WEAPON1: 9,
  QUICK_WEAPON2: 10,
  QUICK_WEAPON3: 11,
  QUICK_WEAPON4: 12,
  QUIVER1: 13,
  QUIVER2: 14,
  QUIVER3: 15,
  UNUSED: 16,
  BACK: 17,
  QUICK_SLOT1: 18,
  QUICK_SLOT2: 19,
  QUICK_SLOT3: 20,
  INVENTORY_FIRST: 21, // 21..36, 16 Plätze
  INVENTORY_LAST: 36,
} as const;

/** Wertebereiche, die EEKeeper beim Schreiben erzwingt (defines.h, InfCreature.cpp). */
export const LIMITS = {
  attribute: [2, 25],
  strBonus: [0, 100],
  save: [1, 20],
  thac0: [-100, 100],
  level: [0, 255],
  reputationGame: [0, 20], // Anzeigewert, gespeichert wird x10
  proficiency: [0, 7],
  byte: [0, 255],
} as const;

export const ALIGNMENT = {
  0x11: 'Rechtschaffen Gut',
  0x12: 'Rechtschaffen Neutral',
  0x13: 'Rechtschaffen Böse',
  0x21: 'Neutral Gut',
  0x22: 'Neutral',
  0x23: 'Neutral Böse',
  0x31: 'Chaotisch Gut',
  0x32: 'Chaotisch Neutral',
  0x33: 'Chaotisch Böse',
} as const;
