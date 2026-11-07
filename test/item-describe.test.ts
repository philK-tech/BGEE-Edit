import { test } from 'node:test';
import assert from 'node:assert/strict';
import { describeItem } from '../src/item-describe.js';

test('Beschreibung der Boni und Effekte: Zahlen und Sondereffekte in einer Liste', () => {
  // Waffe: Schaden aus Würfel und Verzauberung, Spanne aus der Liste, Sondereffekte lesbar
  assert.deepEqual(describeItem('SW1H31'), ['ETW0 +2', 'Schaden 1W8+2 (3–10)', 'Sonnenstrahl (1×/Tag)', 'Zählt als +4 Waffe gegen böse Wesen', '2fach Schaden gegen Untote']);
  // Helm: Widerstände mit gleichem Wert zusammengefasst
  assert.deepEqual(describeItem('HELM04'), ['Rettungswürfe +1', 'Widerstand Kälte, Feuer, Elektrizität +20 %']);
  // Ring mit vielen Wirkungen
  assert.deepEqual(describeItem('RING39'), ['RK +2', 'Rettungswürfe +2', 'Magieresistenz 10 %', 'Immun: Krankheit, Gift', 'Regeneration 3 LP je Sekunde', 'Unsichtbarkeit (1×/Tag)', 'Verbesserte Hast (3×/Tag)']);
  // Attribute
  assert.deepEqual(describeItem('BELT07'), ['Stärke 20']);
  // Trank: Dauer und Wirkung
  assert.deepEqual(describeItem('POTN36'), ['Wirkdauer 3 Std', 'Öffnen +40 %', 'Diebstahl +40 %']);
  assert.ok(describeItem('POTN08')[0]!.startsWith('Heilt bis zu 9 Trefferpunkte'));
  // verflucht erscheint als Wirkung
  assert.ok(describeItem('SW2H03').includes('verflucht'));
  assert.ok(describeItem('BRAC11').includes('Zauberchance 25 %'));
});

test('Keine Quellen-, Preis- oder Herkunftsangaben in der Beschreibung', () => {
  for (const code of ['SW1H31', 'RING39', 'HELM04', 'WA2S1H', 'AMUL21', 'POTN36', 'BOOT01']) {
    const text = describeItem(code).join(' | ');
    assert.ok(!/Gold|Preis|Verkaufs|Herkunft|Liste|Thron des Bhaal|Baldur’s Gate II|Lilura/i.test(text), `${code}: ${text}`);
  }
});

test('Nichts Bekanntes: leere Beschreibung', () => {
  assert.deepEqual(describeItem('ZZZZ99'), []);
});
