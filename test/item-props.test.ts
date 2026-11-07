import { test } from 'node:test';
import assert from 'node:assert/strict';
import { itemInfo } from '../src/item-info-de.js';
import { parseProps } from '../src/item-props.js';
import { itemStats, describeStats } from '../src/item-stats.js';

const P = (code: string) => parseProps(itemInfo(code)!);

test('Eigenschaftstexte werden zu Zahlen: Widerstände, Immunitäten, RK, Rettungswürfe', () => {
  assert.deepEqual(P('HELM04'), { save: 1, res: { Kälte: 20, Feuer: 20, Elektrizität: 20 } });
  assert.deepEqual(P('BELT10').res, { Geschosse: 25, Magieschaden: 50 });
  assert.equal(P('AMUL19').mr, 5);
  assert.equal(P('RING39').regen, '3 LP je Sekunde');
  assert.deepEqual(P('RING39').imm, ['Krankheit', 'Gift']);
  assert.equal(P('RING39').ac, 2);
  assert.equal(P('RING39').save, 2);
  assert.deepEqual(P('RING09').imm, ['Bewegungseinschränkungen']);
  assert.deepEqual(P('SHLD25').imm, ['Bezauberung', 'Verwirrung', 'Beherrschung', 'Personen festhalten']);
  assert.equal(P('CLCK20').ac, 1);
  assert.deepEqual(P('CLCK20').acVs, ['RK −5 gegen Geschosse']);
  assert.deepEqual(P('PLAT13').res, { Feuer: 15, Säure: 15 });
});

test('Attribute, Trefferpunkte, Zauberplätze, Fertigkeiten, Tagesfähigkeiten', () => {
  assert.equal(P('BELT11').attrSet?.str, 22);
  assert.equal(P('BRAC06').attrSet?.str, 18.1, 'Stärke 18/00');
  assert.equal(P('BRAC07').attrSet?.dex, 18);
  assert.equal(P('RING30').attrSet?.cha, 18);
  assert.equal(P('CLCK07').attrAdd?.cha, 2);
  assert.equal(P('LEAT16').attrAdd?.cha, -1, '"aber Charisma-1"');
  assert.equal(P('WA2AMU').hp, 5);
  assert.equal(P('HELM20').hpPct, 10);
  assert.deepEqual(P('RING08').wizard, { 5: '+1', 6: '+1', 7: '+1' });
  assert.deepEqual(P('BRAC25').wizard, { 2: '+1', 3: '+1', 4: '+1' }, '"2., 3. und 4. Grades"');
  assert.deepEqual(P('RING22').priest, { 1: '+1', 2: '+1', 3: '+1', 4: '+1' }, 'Kleriker und Druiden, Klammer am Ende');
  assert.deepEqual(P('HELM28').wizard, { 7: '+1', 8: '+1' });
  assert.deepEqual(P('BOOT02').skills, { Verbergen: 15, Leise: 20 });
  assert.deepEqual(P('RING30').uses, ['Personen bezaubern (1×/Tag)']);
  assert.equal(P('BRAC04').thac0Missile, 2);
  assert.equal(P('BRAC10').thac0, 1);
  assert.equal(P('BRAC10').dmg, 2);
});

test('itemStats: Liste füllt Lücken, Regel und Tabelle behalten den Vorrang', () => {
  // Von Hand geprüfte BG1-Tabelle bleibt unverändert
  assert.equal(itemStats('HELM07')!.origin, 'db'); // Spieldateien gehen vor
  // Regel: Schutzring +1 liefert RK 1 und Rettungswürfe 1, die Liste zählt es nicht doppelt
  const ring = itemStats('RING06')!;
  assert.equal(ring.ac, 1);
  assert.equal(ring.save, 1);
  // Nur die Liste kennt Gürtel der Steinriesenstärke
  const belt = itemStats('BELT07')!;
  assert.equal(belt.strSet, 20);
  assert.ok(describeStats(belt).includes('Stärke 20') || describeStats(belt).some((l) => /Stärke/.test(l)));
  // Grund-RK der Liste gewinnt vor der Schätzung aus dem Namen (Ork'sche Lederrüstung +3: RK 4)
  assert.equal(itemStats('LEAT16')!.acSet, 4);
  // Waffen werden nicht verändert (Wirkung nur beim Führen)
  assert.equal(itemStats('SW1H31')!.origin, 'db');
  assert.equal(itemStats('SW1H31')!.res, undefined);
});
