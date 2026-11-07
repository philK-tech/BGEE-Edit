import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GameFile } from '../src/game.js';
import { equipment, dexAcAdjust, slotsWithEquipment } from '../src/equipment.js';
import { describeStats, itemStats } from '../src/item-stats.js';
import { effectiveSlotMax, equipmentHpBonus } from '../src/item-effects.js';
import { SPELL_TYPE } from '../src/spells.js';

// Spielstand aus dem Test im Spiel (BG1:EE): Xan trägt Helm von Balduran, Ring des Zauberwissens, Amulett der
// Metamagie und Robe des guten Erzmagiers; Imoen ebenfalls den Ring des Zauberwissens.
const load = () => {
  const b = readFileSync('test/fixtures/new-party.gam');
  return GameFile.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer);
};
const byName = (g: GameFile, n: string) => g.characters.find((c) => c.inParty && (c.name || c.cre.name).toLowerCase() === n)!;

test('Tabellenwerte: Helm von Balduran, Ring des Zauberwissens, Ritterrüstung', () => {
  assert.deepEqual({ ...itemStats('HELM07'), origin: undefined }, { ac: 1, thac0: 1, save: 1, hp: 5, origin: undefined });
  assert.deepEqual(itemStats('RING08')?.wizard, { 1: 'x2' });
  assert.equal(itemStats('PLAT04')?.acSet, 1);
  assert.equal(itemStats('AMUL16')?.wizard?.[2], '+1');
});

test('Regeln: Verzauberung aus dem Namen, Grundschaden je Waffenart, Schutzringe', () => {
  const kondar = itemStats('SW1H03')!; // Tabelle: +1/+1, Grundschaden Bastardschwert
  assert.equal(kondar.die, '2d4');
  assert.equal(kondar.thac0, 1);
  const ring = itemStats('RING07')!; // Ring of Protection +2, Werte aus den Spieldateien
  assert.equal(ring.origin, 'db');
  assert.equal(ring.ac, 2);
  assert.equal(ring.save, 2);
  assert.match(describeStats(itemStats('HELM07')!).join(' · '), /Trefferpunkte \+5/);
});

test('Xan: Helm gibt +5 Trefferpunkte, wie im Spiel (54 bei 49 gespeichert)', () => {
  const xan = byName(load(), 'xan');
  assert.equal(xan.cre.hpBase, 49);
  assert.equal(xan.cre.hpCurrent, 54);
  assert.equal(equipmentHpBonus(xan.cre), 5);
});

test('Xan und Imoen: Ring verdoppelt Grad 1 (4 gespeichert, 8 memoriert), Amulett gibt Xan +1 auf Grad 2', () => {
  const g = load();
  for (const n of ['xan', 'imoen']) {
    const c = byName(g, n).cre;
    const lv1 = c.getSpellBook().slots.find((s) => s.type === SPELL_TYPE.WIZARD && s.level === 0)!;
    assert.equal(lv1.max, 4, n);
    assert.equal(effectiveSlotMax(lv1.max, c, SPELL_TYPE.WIZARD, 0), 8, n);
    const mem = c.getSpellBook().memorized.filter((m) => m.type === SPELL_TYPE.WIZARD && m.level === 0).reduce((s, m) => s + m.times, 0);
    assert.equal(mem, 8, n);
  }
  const xan = byName(g, 'xan').cre;
  assert.equal(effectiveSlotMax(3, xan, SPELL_TYPE.WIZARD, 1), 4);
});

test('Speichern behält die 8 Zauber des Grads 1 und kappt nur, was über den Plätzen liegt', () => {
  const xan = byName(load(), 'xan').cre;
  xan.prepareForSave();
  const b = xan.getSpellBook();
  const sum = (lv: number) => b.memorized.filter((m) => m.type === SPELL_TYPE.WIZARD && m.level === lv).reduce((s, m) => s + m.times, 0);
  assert.equal(sum(0), 8, 'Grad 1 mit Ring');
  assert.equal(sum(2), 2, 'Grad 3: im Spiel 4 memoriert, aber nur 2 Plätze');
  assert.equal(xan.hpCurrent, 54, 'geheilt bis zum Wert mit Helm');
});

test('Ausrüstung von Xan zusammengerechnet', () => {
  const eq = equipment(byName(load(), 'xan').cre);
  assert.equal(eq.armorAc, 5); // Robe des guten Erzmagiers
  assert.ok(eq.acBonus >= 3); // Helm +1, Schutzring +2
  assert.equal(eq.hpBonus, 5);
  assert.ok(eq.weapons.some((w) => w.resref === 'SW1H03'));
});

test('Geschick und Zauberplatz-Rechnung', () => {
  assert.equal(dexAcAdjust(10), 0);
  assert.equal(dexAcAdjust(16), -2);
  assert.equal(dexAcAdjust(18), -4);
  assert.equal(slotsWithEquipment(4, ['x2']), 8);
  assert.equal(slotsWithEquipment(3, ['+1']), 4);
  assert.equal(slotsWithEquipment(4, undefined), 4);
});
