import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classNotes, itemInfo, itemInfoCount } from '../src/item-info-de.js';
import { itemName } from '../src/item-names.js';
import { itemNameDe } from '../src/item-names-de.js';

test('Eigenschaften aus der Gegenstandsliste: Stichproben', () => {
  assert.ok(itemInfoCount() >= 580);
  const bal = itemInfo('WA2S1H')!;
  assert.equal(bal.value, '3-10');
  assert.match(bal.properties, /Sagenkunde\+10/);
  assert.equal(bal.origin, 'bon');
  assert.equal(bal.price, '7.000');
  assert.equal(itemInfo('CHAN20')!.value, 'RK=-2');
  assert.equal(itemInfo('POTN08')!.properties, 'heilt bis zu 9 LP (auch als trüber Trank)');
  assert.equal(itemInfo('ISW1H05')!.value, '2-9', 'Variante mit vorangestelltem I');
  assert.equal(itemInfo('ZZZZ99'), undefined);
});

test('Klassenangabe der Liste wird aufgelöst', () => {
  assert.deepEqual(classNotes('Ma, Kl'), { classes: ['Magier', 'Kleriker'], remarks: [] });
  assert.deepEqual(classNotes('upi, Pa'), { classes: ['Paladin'], remarks: ['aufrüstbar'] });
  assert.deepEqual(classNotes('rpc'), { classes: [], remarks: ['nur für einen bestimmten Begleiter'] });
  assert.deepEqual(classNotes(''), { classes: [], remarks: [] });
});

test('Jeder Eintrag der Eigenschaftsliste gehört zu einem Gegenstand, den der Editor kennt', async () => {
  const { readFileSync } = await import('node:fs');
  const src = readFileSync('src/item-info-de.ts', 'utf8');
  const codes = [...src.matchAll(/^([A-Z0-9]+)\|/gm)].map((m) => m[1]!);
  assert.equal(new Set(codes).size, codes.length, 'keine doppelten Codes');
  assert.equal(codes.length, itemInfoCount());
  const unknown = codes.filter((c) => !itemName(c) && !itemNameDe(c));
  assert.deepEqual(unknown, []);
});
