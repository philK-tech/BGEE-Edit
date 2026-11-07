import type { ChrFile, RawEffect } from './chr.js';
import { SPELL_TYPE } from './spells.js';
import { equipment, slotsWithEquipment } from './equipment.js';

/**
 * Boni aus Ausrüstung und dauerhaften Effekten für Trefferpunkte und Zauberplätze.
 *
 * Hauptquelle sind die getragenen Gegenstände (item-stats.ts, equipment.ts). Das Spiel speichert deren Wirkung
 * nicht im Spielstand, es rechnet sie beim Laden aus den Gegenstandsdateien neu: Im Test hatte Xan mit dem Helm
 * von Balduran 54 von 49 Trefferpunkten, und mit dem Ring des Zauberwissens 8 memorierte Zauber des Grads 1 bei
 * 4 gespeicherten Plätzen.
 *
 * Zusätzlich zählen dauerhafte Effekte in der Effektliste des Charakters (Opcode 18, 42, 62 nach IESDP,
 * iesdp.bgforge.net), etwa aus Zaubern oder Skripten. Gegenstandseffekte stehen dort nach bisheriger Beobachtung
 * nicht.
 */

const OPCODE_MAX_HP = 18;
const OPCODE_WIZARD_SLOTS = 42;
const OPCODE_PRIEST_SLOTS = 62;

/**
 * Weisheits-Bonuszauber für Kleriker und Druiden (MXSPLWIS.2DA, iesdp.bgforge.net/files/2da/2da_tob/mxsplxxx.htm).
 * Das ist die Tabelle, die das Spiel selbst benutzt (nicht die im Handbuch korrigierte Fassung, siehe
 * beamdog-Forum): ohne sie wurden bislang priesterliche Grade fälschlich als "zu viel memoriert" gekappt,
 * wenn nur die Ausrüstung, aber nicht die Weisheit eingerechnet war (z. B. Jaheira oder Yeslick mit WIS 19/20).
 * Zeile = Weisheit 13 bis 25, Spalten = Zaubergrad 1 bis 7.
 */
const MXSPLWIS: Record<number, number[]> = {
  13: [1, 0, 0, 0, 0, 0, 0],
  14: [2, 0, 0, 0, 0, 0, 0],
  15: [2, 1, 0, 0, 0, 0, 0],
  16: [2, 2, 0, 0, 0, 0, 0],
  17: [2, 2, 1, 0, 0, 0, 0],
  18: [2, 2, 1, 1, 0, 0, 0],
  19: [3, 2, 1, 2, 0, 0, 0],
  20: [3, 3, 1, 3, 0, 0, 0],
  21: [3, 3, 2, 3, 1, 0, 0],
  22: [3, 3, 2, 4, 2, 0, 0],
  23: [3, 3, 2, 4, 4, 0, 0],
  24: [3, 3, 2, 4, 4, 2, 0],
  25: [3, 3, 2, 4, 4, 3, 1],
};

/** Bonuszauber durch Weisheit für einen Zaubergrad (0-basiert, Grad 1 bis 7). Unter WIS 13: keine. */
function wisdomBonusSpells(wisdom: number, level0: number): number {
  if (level0 < 0 || level0 > 6) return 0;
  if (wisdom < 13) return 0;
  const row = MXSPLWIS[Math.min(25, wisdom)];
  return row?.[level0] ?? 0;
}

export function effectHpBonus(effects: RawEffect[]): number {
  let additive = 0;
  let nonCumulative = 0;
  for (const e of effects) {
    if (e.type !== OPCODE_MAX_HP) continue;
    if (e.np2 === 0 || e.np2 === 3) additive += e.np1;
    else if (e.np2 === 6) nonCumulative = Math.max(nonCumulative, e.np1);
  }
  return additive + nonCumulative;
}

export function effectSlotMax(baseMax: number, effects: RawEffect[], type: number, level0: number): number {
  const opcode = type === SPELL_TYPE.WIZARD ? OPCODE_WIZARD_SLOTS : type === SPELL_TYPE.PRIEST ? OPCODE_PRIEST_SLOTS : null;
  if (opcode === null) return baseMax;
  const level1 = level0 + 1;
  let added = 0;
  let doubleUpTo = 0;
  let doubleExact = false;
  for (const e of effects) {
    if (e.type !== opcode) continue;
    if (e.np2 === 0) doubleUpTo = Math.max(doubleUpTo, e.np1);
    else if (e.np2 & 0x200) {
      if (e.np1 === level1) doubleExact = true;
    } else {
      for (let bit = 0; bit < 9; bit++) if (e.np2 & (1 << bit) && bit + 1 === level1) added += e.np1;
    }
  }
  return (level1 <= doubleUpTo || doubleExact ? baseMax * 2 : baseMax) + added;
}

/** Zusätzliche maximale Trefferpunkte durch Ausrüstung und Effekte. */
export function equipmentHpBonus(cre: ChrFile): number {
  return equipment(cre).hpBonus + effectHpBonus(cre.getEffects());
}

/** Effektive Zauberplätze eines Grads (0-basiert): gespeicherter Grundwert mit Ausrüstung, Effekten und (bei
 *  Klerikern und Druiden) dem Weisheits-Bonus. Das Spiel speichert keinen dieser Zuschläge im Grundwert,
 *  es rechnet sie beim Laden jedes Mal neu. */
export function effectiveSlotMax(baseMax: number, cre: ChrFile, type: number, level0: number): number {
  const eq = equipment(cre);
  const mods = type === SPELL_TYPE.WIZARD ? eq.wizard[level0 + 1] : type === SPELL_TYPE.PRIEST ? eq.priest[level0 + 1] : undefined;
  const wisdomBonus = type === SPELL_TYPE.PRIEST ? wisdomBonusSpells(cre.wisdom, level0) : 0;
  return effectSlotMax(slotsWithEquipment(baseMax, mods), cre.getEffects(), type, level0) + wisdomBonus;
}
