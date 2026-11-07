import { test } from 'node:test';
import assert from 'node:assert/strict';
import { effectHpBonus as equipmentHpBonus, effectSlotMax as effectiveSlotMax } from '../src/item-effects.js';
import { SPELL_TYPE } from '../src/spells.js';
import type { RawEffect } from '../src/chr.js';

const eff = (type: number, np1: number, np2: number, flags = 0): RawEffect => ({ type, np1, np2, flags });

test('equipmentHpBonus: Opcode 18, Typ 0 (Helm von Balduran, +5)', () => {
  assert.equal(equipmentHpBonus([eff(18, 5, 0)]), 5);
});

test('equipmentHpBonus: mehrere additive Effekte addieren sich, andere Opcodes werden ignoriert', () => {
  assert.equal(equipmentHpBonus([eff(18, 5, 0), eff(18, 10, 3), eff(20, 99, 0)]), 15);
});

test('equipmentHpBonus: Typ 6 (nicht kumulativ) zählt nur den größten Wert, nicht die Summe', () => {
  assert.equal(equipmentHpBonus([eff(18, 4, 6), eff(18, 8, 6), eff(18, 3, 6)]), 8);
});

test('equipmentHpBonus: ohne Effekte kein Bonus', () => {
  assert.equal(equipmentHpBonus([]), 0);
});

test('effectiveSlotMax: Ring des Zauberwissens (BG1) verdoppelt Grad 1, Grad 2 bleibt Grundwert', () => {
  const effects = [eff(42, 1, 0)]; // Parameter1=1 (Grad 1), Parameter2=0 (Verdopplungsmodus)
  assert.equal(effectiveSlotMax(4, effects, SPELL_TYPE.WIZARD, 0), 8); // Grad 1: 4 -> 8
  assert.equal(effectiveSlotMax(3, effects, SPELL_TYPE.WIZARD, 1), 3); // Grad 2: unverändert
});

test('effectiveSlotMax: Bitmasken-Modus addiert feste Plätze an bestimmten Graden (Ring des Ring der Erkenntnis o. Ä.)', () => {
  const effects = [eff(42, 1, 0b1)]; // Bit0 gesetzt = Grad 1, +1 Platz
  assert.equal(effectiveSlotMax(4, effects, SPELL_TYPE.WIZARD, 0), 5);
  assert.equal(effectiveSlotMax(3, effects, SPELL_TYPE.WIZARD, 1), 3);
});

test('effectiveSlotMax: Bit9 verdoppelt nur den angegebenen Grad, nicht die darunter liegenden', () => {
  const effects = [eff(42, 3, 0x200)]; // Bit9 gesetzt, Parameter1=3 (Grad 3)
  assert.equal(effectiveSlotMax(2, effects, SPELL_TYPE.WIZARD, 2), 4); // Grad 3 verdoppelt
  assert.equal(effectiveSlotMax(4, effects, SPELL_TYPE.WIZARD, 0), 4); // Grad 1 unverändert
});

test('effectiveSlotMax: Priester-Opcode 62 unabhängig vom Magier-Opcode 42', () => {
  const effects = [eff(62, 1, 0)];
  assert.equal(effectiveSlotMax(4, effects, SPELL_TYPE.PRIEST, 0), 8);
  assert.equal(effectiveSlotMax(4, effects, SPELL_TYPE.WIZARD, 0), 4); // gilt nicht für Magier
});

test('effectiveSlotMax: angeborene Fähigkeiten kennen keinen Zauberplatz-Bonus', () => {
  assert.equal(effectiveSlotMax(0, [eff(42, 1, 0)], SPELL_TYPE.INNATE, 0), 0);
});

test('effectiveSlotMax: ohne passende Effekte bleibt der Grundwert', () => {
  assert.equal(effectiveSlotMax(4, [], SPELL_TYPE.WIZARD, 0), 4);
});
