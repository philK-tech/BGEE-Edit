import { dbItem } from './item-db.js';
import { dbSpellName } from './spell-db.js';
import type { Ability } from './item-props.js';
import type { ItemStats } from './item-stats.js';

/**
 * Werte eines Gegenstands aus den Spieldateien (ITM): die Wirkungen beim Tragen und die erste Angriffsfähigkeit.
 * Das sind die echten Zahlen des Spiels. Sie ersetzen, wo vorhanden, die Schätzung nach Namen und die Angaben der
 * Gegenstandsliste. Sonderwirkungen, die sich nicht in Zahlen fassen lassen, liefert weiterhin die Liste.
 *
 * Vorzeichen wie in ItemStats: Boni sind positiv, wenn sie besser sind (der Wert des Spiels für Rüstungsklasse und
 * Rettungswürfe ist als Bonus gespeichert).
 */
const ATTR_OPS: Record<number, Ability> = { 6: 'cha', 10: 'con', 15: 'dex', 19: 'int', 44: 'str', 49: 'wis' };
const RES_OPS: Record<number, string> = { 27: 'Säure', 28: 'Kälte', 29: 'Elektrizität', 30: 'Feuer', 31: 'Magieschaden', 86: 'Klinge', 87: 'Wucht', 88: 'Stich', 89: 'Geschosse' };
const AC_KINDS: [number, string][] = [[1, 'Wuchtwaffen'], [2, 'Geschosse'], [4, 'Stichwaffen'], [8, 'Hiebwaffen']];
/** Wirkung, gegen die ein Gegenstand immun macht (Opcode des Spiels) → Wort. */
const IMMUNE: Record<number, string> = {
  5: 'Bezauberung', 24: 'Furcht', 216: 'Energieverlust', 25: 'Gift', 39: 'Schlaf', 40: 'Verlangsamung', 45: 'Betäubung', 74: 'Blindheit', 78: 'Krankheit',
  80: 'Taubheit', 109: 'Lähmung', 128: 'Verwirrung', 134: 'Versteinerung', 38: 'Stille', 13: 'Tod', 154: 'Festhalten', 175: 'Festhalten',
};

export function dbStats(resref: string, game?: 'BG1' | 'BG2' | 'unknown'): Partial<ItemStats> | null {
  const it = dbItem(resref, game);
  if (!it) return null;
  const s: Partial<ItemStats> = {};
  const attrSet: Partial<Record<Ability, number>> = {};
  const attrAdd: Partial<Record<Ability, number>> = {};
  const saves: number[] = [];
  let strBonus = 0, thac0 = 0, dmgBonus = 0;
  for (const [op, p1, p2] of it.fx) {
    if (op === 0) {
      if (p2 & 16) s.acSet = p1;
      else if (p2 === 0) s.ac = (s.ac ?? 0) + p1;
      else {
        const vs = AC_KINDS.filter(([bit]) => p2 & bit).map(([, n]) => n);
        if (vs.length && p1) (s.acVs ??= ''), (s.acVs = [s.acVs, `RK ${p1 > 0 ? '+' : '−'}${Math.abs(p1)} gegen ${vs.join(', ')}`].filter(Boolean).join('; '));
      }
    } else if (op in ATTR_OPS) {
      if (p2 === 1) attrSet[ATTR_OPS[op]!] = p1;
      else if (p2 === 0 && p1) attrAdd[ATTR_OPS[op]!] = (attrAdd[ATTR_OPS[op]!] ?? 0) + p1;
    } else if (op === 97 && it.fx.some((e) => e[0] === 44 && e[2] === 1)) strBonus = p1;
    else if (op === 18) {
      // 0/3 = Trefferpunkte erhöhen, 2/5 = Prozentwert der bisherigen Trefferpunkte (110 = +10 %); 3 bis 5 heilen nicht mit.
      if ((p2 === 0 || p2 === 3) && p1) s.hp = (s.hp ?? 0) + p1;
      else if ((p2 === 2 || p2 === 5) && p1 !== 100) s.hpPct = (s.hpPct ?? 0) + p1 - 100;
    } else if (op in RES_OPS) {
      if (p2 === 0 && p1) (s.res ??= {})[RES_OPS[op]!] = ((s.res ?? {})[RES_OPS[op]!] ?? 0) + p1;
    } else if (op >= 33 && op <= 37) {
      if (p2 === 0) saves.push(p1);
    } else if (op === 54) {
      if (p1 && p2 === 0) thac0 = p1;
    } else if (op === 167) {
      if (p1 && p2 === 0) s.thac0Missile = p1;
    } else if (op === 73) {
      if (p1 && p2 === 0) dmgBonus = p1;
    } else if (op === 42 || op === 62) {
      // Zauberplätze: Wert 1 = Anzahl
      // Wert 2 ist ein Bitfeld der Grade (1 = Grad 1, 2 = Grad 2, 4 = Grad 3 ...).
      if (p1 > 0) for (let lv = 1; lv <= 9; lv++) if (p2 & (1 << (lv - 1))) ((op === 42 ? (s.wizard ??= {}) : (s.priest ??= {})) as Record<number, string>)[lv] = `+${p1}`;
    } else if (op === 166) {
      if (p2 === 0 && p1) s.mr = p1;
    } else if (op === 101) {
      const w = p2 === 24 ? ['Furcht', 'Panik'] : IMMUNE[p2] ? [IMMUNE[p2]!] : [];
      for (const x of w) if (!(s.imm ??= []).includes(x)) s.imm.push(x);
    }
  }
  if (saves.length === 5 && saves.every((v) => v === saves[0]) && saves[0]) s.save = saves[0];
  const { str, dex, ...otherSet } = attrSet;
  if (str !== undefined) s.strSet = str + strBonus / 1000;
  if (dex !== undefined) s.dexSet = dex;
  if (Object.keys(otherSet).length) s.attrSet = otherSet;
  const { dex: aDex, con, cha, ...otherAdd } = attrAdd;
  if (aDex !== undefined) s.dex = aDex;
  if (con !== undefined) s.con = con;
  if (cha !== undefined) s.cha = cha;
  if (Object.keys(otherAdd).length) s.attrAdd = otherAdd;
  if (thac0 && !it.attack?.thac0) s.thac0 = thac0;
  if (dmgBonus && !it.attack?.bonus) s.dmg = dmgBonus;
  // Waffen: Treffer- und Schadensbonus und Grundschaden der ersten Angriffsfähigkeit
  const a = it.attack;
  if (a) {
    if (a.thac0) s.thac0 = a.thac0;
    if (a.bonus) s.dmg = a.bonus;
    if (a.dice > 0 && a.sides > 0) s.die = `${a.dice}d${a.sides}`;
  }
  // Zauberfähigkeiten: "Feuerball (1×/Tag)" bei täglicher Aufladung, sonst "(N Ladungen)"; ohne Begrenzung nur der Name.
  const uses: string[] = [];
  for (const u of it.uses) {
    const name = u.spell ? dbSpellName(u.spell) : undefined;
    if (!name) continue;
    const text = u.flags & 0x800 ? `${name} (${u.charges || 1}×/Tag)` : u.charges > 1 ? `${name} (${u.charges} Ladungen)` : u.charges === 1 && u.depletion !== 0 ? `${name} (1 Ladung)` : name;
    if (!uses.includes(text)) uses.push(text);
  }
  if (uses.length) s.uses = uses;
  return s;
}
