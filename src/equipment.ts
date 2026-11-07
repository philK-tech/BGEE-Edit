import type { ChrFile } from './chr.js';
import { ITEM_SLOT as S } from './schema.js';
import { itemLabel } from './item-names.js';
import { itemStats, type ItemStats } from './item-stats.js';
import { describeItem } from './item-describe.js';
import { isExclusive } from './item-usage.js';

/** Plätze, deren Gegenstände dauerhaft wirken (ohne Waffen, Köcher und Schnellplätze). */
export const WORN_SLOTS = [S.HEAD, S.BODY, S.SHIELD, S.HANDS, S.FINGER1, S.FINGER2, S.NECK, S.WAIST, S.FEET, S.BACK] as const;
const WEAPON_SLOTS = [S.QUICK_WEAPON1, S.QUICK_WEAPON2, S.QUICK_WEAPON3, S.QUICK_WEAPON4] as const;
const isWeaponCode = (code: string) => /^(SW1H|SW2H|DAGG|AX1H|BLUN|HAMM|HALB|SPER|STAF|DART|SLNG|BOW|XBOW|MISC75)/.test(code);
const isMissileLauncher = (code: string) => /^(BOW|XBOW|SLNG|DART)/.test(code);

/** Rüstungsklassen-Anpassung durch Geschick (AD&D, wie DEXMOD.2DA in BG). */
export function dexAcAdjust(dex: number): number {
  if (dex <= 3) return 4;
  if (dex <= 6) return 7 - dex; // 4 → 3, 5 → 2, 6 → 1
  if (dex <= 14) return 0;
  if (dex <= 18) return -(dex - 14); // 15 → -1 … 18 → -4
  if (dex <= 20) return -4;
  if (dex <= 23) return -5;
  return -6;
}

export interface WeaponLine {
  slot: number;
  resref: string;
  name: string;
  thac0: number;
  dmg: number;
  die?: string;
  missile: boolean;
}

export interface Equipment {
  /** Grund-RK ohne Ausrüstung (im CRE gespeichert, meist 10). */
  naturalAc: number;
  /** Grund-RK durch Rüstung, Robe oder Armschienen. */
  armorAc: number;
  acBonus: number;
  dexAdjust: number;
  /** Ungefähre Rüstungsklasse mit Ausrüstung und Geschick, ohne Zauber und Kit-Boni. */
  ac: number;
  thac0Bonus: number;
  dmgBonus: number;
  saveBonus: number;
  hpBonus: number;
  mr: number;
  dex: number;
  str: number;
  strBonus: number;
  wizard: Record<number, string[]>;
  priest: Record<number, string[]>;
  /** Widerstände in Prozent je Schadensart, Summe aller getragenen Gegenstände (begrenzt auf −100 bis 100). */
  res: Record<string, number>;
  /** Immunitäten mit dem Gegenstand, der sie gibt. */
  imm: { what: string; from: string }[];
  /** Tagesfähigkeiten je Gegenstand. */
  uses: { from: string; text: string }[];
  attackBonus: number;
  speed: number;
  regen: { from: string; text: string }[];
  skills: Record<string, number>;
  hpPct: number;
  /** Konstitution, Intelligenz, Weisheit, Charisma mit Ausrüstung (Stärke und Geschick stehen in str und dex). */
  attrs: { con: number; int: number; wis: number; cha: number };
  weapons: WeaponLine[];
  /** Je getragenem Gegenstand die beschriebenen Werte. */
  worn: { slot: number; resref: string; name: string; lines: string[]; excluded: boolean }[];
}

const push = (rec: Record<number, string[]>, src?: Record<number, string>) => {
  for (const [lv, mod] of Object.entries(src ?? {})) (rec[Number(lv)] ??= []).push(mod);
};

export function equipment(cre: ChrFile): Equipment {
  const inv = cre.getInventory();
  const naturalAc = cre.armorClass;
  let armorAc = naturalAc;
  let acBonus = 0, thac0Bonus = 0, thac0Missile = 0, dmgBonus = 0, saveBonus = 0, hpBonus = 0, mr = 0, dexPlus = 0;
  let dexSet = 0, strSet = 0;
  const res: Record<string, number> = {};
  const imm: Equipment['imm'] = [];
  const uses: Equipment['uses'] = [];
  const regen: Equipment['regen'] = [];
  const skills: Record<string, number> = {};
  let attackBonus = 0, speed = 0, hpPct = 0;
  const attrSet: Record<string, number> = {};
  const attrAdd: Record<string, number> = { con: 0, int: 0, wis: 0, cha: 0 };
  const wizard: Record<number, string[]> = {};
  const priest: Record<number, string[]> = {};
  const worn: Equipment['worn'] = [];
  // Magische Rüstungen, Umhänge, Ringe und Amulette des Schutzes wirken laut itemexcl.2da nicht
  // zusammen (siehe item-usage.ts): nur der erste getragene davon (in WORN_SLOTS-Reihenfolge) zählt.
  let exclusiveCounted = false;

  for (const slot of WORN_SLOTS) {
    const it = inv[slot];
    if (!it) continue;
    const code = it.resref.trim().toUpperCase();
    const st = itemStats(code);
    const exclusive = isExclusive(code);
    const excludedByClash = exclusive && exclusiveCounted;
    if (exclusive) exclusiveCounted = true;
    worn.push({ slot, resref: code, name: itemLabel(code).name, lines: describeItem(code), excluded: excludedByClash });
    // Eine Waffe in der Schildhand wirkt nicht wie ein Schild.
    if (!st || excludedByClash || (slot === S.SHIELD && isWeaponCode(code))) continue;
    if (st.acSet !== undefined) armorAc = Math.min(armorAc, st.acSet);
    acBonus += st.ac ?? 0;
    thac0Bonus += st.thac0 ?? 0;
    thac0Missile += st.thac0Missile ?? 0;
    dmgBonus += st.dmg ?? 0;
    saveBonus += st.save ?? 0;
    hpBonus += st.hp ?? 0;
    mr += st.mr ?? 0;
    dexPlus += st.dex ?? 0;
    dexSet = Math.max(dexSet, st.dexSet ?? 0);
    strSet = Math.max(strSet, st.strSet ?? 0);
    push(wizard, st.wizard);
    push(priest, st.priest);
    const label = itemLabel(code).name;
    for (const [k, v] of Object.entries(st.res ?? {})) res[k] = (res[k] ?? 0) + v;
    for (const w of st.imm ?? []) if (!imm.some((i) => i.what === w)) imm.push({ what: w, from: label });
    for (const u of st.uses ?? []) uses.push({ from: label, text: u });
    if (st.regen) regen.push({ from: label, text: st.regen });
    for (const [k, v] of Object.entries(st.skills ?? {})) skills[k] = (skills[k] ?? 0) + v;
    attackBonus += st.attackBonus ?? 0;
    speed += st.speed ?? 0;
    hpPct += st.hpPct ?? 0;
    for (const [k, v] of Object.entries(st.attrSet ?? {})) attrSet[k] = Math.max(attrSet[k] ?? 0, v);
    for (const [k, v] of Object.entries(st.attrAdd ?? {})) attrAdd[k] = (attrAdd[k] ?? 0) + v;
    attrAdd.con! += st.con ?? 0;
    attrAdd.cha! += st.cha ?? 0;
  }
  for (const k of Object.keys(res)) res[k] = Math.max(-100, Math.min(100, res[k]!));
  const attr = (base: number, key: 'con' | 'int' | 'wis' | 'cha') => Math.min(25, Math.max(base, attrSet[key] ?? 0) + (attrAdd[key] ?? 0));
  const attrs = { con: attr(cre.constitution, 'con'), int: attr(cre.intelligence, 'int'), wis: attr(cre.wisdom, 'wis'), cha: attr(cre.charisma, 'cha') };

  const dex = Math.min(25, Math.max(cre.dexterity, dexSet) + dexPlus);
  const storedStr = cre.strength === 18 ? 18 + cre.strengthBonus / 1000 : cre.strength;
  const effStr = Math.max(storedStr, strSet);
  const str = Math.floor(effStr);
  const strBonus = str === 18 ? Math.round((effStr - 18) * 1000) : 0;
  const dexAdjust = dexAcAdjust(dex);

  const weapons: WeaponLine[] = [];
  const weaponSlots = [...WEAPON_SLOTS, S.SHIELD];
  for (const slot of weaponSlots) {
    const it = inv[slot];
    if (!it) continue;
    const code = it.resref.trim().toUpperCase();
    if (!isWeaponCode(code)) continue;
    const st: ItemStats | null = itemStats(code);
    const missile = isMissileLauncher(code);
    weapons.push({
      slot,
      resref: code,
      name: itemLabel(code).name,
      thac0: (st?.thac0 ?? 0) + thac0Bonus + (missile ? thac0Missile : 0),
      dmg: (st?.dmg ?? 0) + (missile ? 0 : dmgBonus),
      die: st?.die,
      missile,
    });
  }

  return {
    naturalAc, armorAc, acBonus, dexAdjust,
    ac: armorAc - acBonus + dexAdjust,
    thac0Bonus, dmgBonus, saveBonus, hpBonus, mr, dex, str, strBonus, wizard, priest, weapons, worn,
    res, imm, uses, attackBonus, speed, regen, skills, hpPct, attrs,
  };
}

/** Zauberplätze eines Grads (0-basiert) mit Ausrüstung: Verdopplung vor Zuschlägen. */
export function slotsWithEquipment(baseMax: number, mods: string[] | undefined): number {
  if (!mods?.length) return baseMax;
  let n = baseMax;
  if (mods.includes('x2')) n *= 2;
  for (const m of mods) if (m.startsWith('+')) n += Number(m.slice(1));
  return n;
}
