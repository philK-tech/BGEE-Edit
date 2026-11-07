import { test } from 'node:test';
import assert from 'node:assert/strict';
import { eeAddable, eeItemCount, eeItemName } from '../src/item-names-ee.js';
import { itemLabel, itemName, uniqueItems } from '../src/item-names.js';

test('Namen aus der Codeliste der Enhanced Editions', () => {
  assert.ok(eeItemCount() > 1500);
  assert.equal(itemName('BDSW1H01'), 'Crimson Dawn +2');
  assert.equal(eeItemName('BDBELT02'), 'Belt of the Skillful Blade');
  assert.equal(itemName('SCRL8I'), 'Scroll: Cacofiend');
  assert.equal(itemName('IBDSW1H01'), 'Crimson Dawn +2', 'Variante mit vorangestelltem I');
  // Bereits bekannte Namen bleiben unberührt
  assert.equal(itemName('POTN08'), 'Potion of Healing');
});

test('Technische Einträge, Sätze und Dateinamen sind nicht übernommen', () => {
  for (const code of ['ABISRED1', 'ACIDBL', 'BDDCOR01', 'SGRASP21', 'SPRNGB01']) assert.equal(eeItemName(code), undefined, code);
});

test('Auswahlliste: ausrüstbare Gegenstände ja, Briefe, Schlüssel und Körper nein', () => {
  const add = new Map(eeAddable());
  assert.ok(add.has('BDSW1H01'), 'Schwert');
  assert.ok(add.has('BDHELM12'), 'Helm');
  assert.ok(add.has('SCRL8I'), 'Schriftrolle mit Zauber');
  for (const code of ['BDKEY01', 'BDBOOK01', 'MISC54', 'BDMISC42', 'SCRL2K']) assert.ok(!add.has(code), code);
  assert.ok(!eeAddable().some(([, n]) => /Key$|Letter|Body$/.test(n)), 'keine Schlüssel, Briefe oder Körper');
  const all = uniqueItems();
  for (const code of ['BAG02', 'BAG03', 'BAG04', 'BAG06', 'TOME01']) assert.ok(all.some(([c]) => c === code), `${code} in der Auswahl`);
  assert.equal(itemLabel('BAG02').name, 'Edelsteinbeutel');
  assert.ok(all.length > 1400, `${all.length} Gegenstände in der Auswahl`);
});

test('Deutsche Namen für neue Gegenstände: Schriftrollen und "<Grundname> +N"', () => {
  assert.equal(itemLabel('SCRL8I').name, 'Schriftrolle: Caco-Scheusal');
  assert.equal(itemLabel('BDSW2H02').name, 'Schwert der Trollenthauptung +1');
  assert.equal(itemLabel('BDSW2HGH').name, 'Zweihänder +1');
  assert.equal(itemLabel('BDSW1HEL').name, 'Langschwert +1');
});

test('Symbole für Gegenstände mit Spielvorsilbe (BD, OH ...) folgen der Art', async () => {
  const { itemIconKey } = await import('../src/ui/icons.js');
  assert.equal(itemIconKey('BDSW1H01', 'Crimson Dawn +2'), 'sword');
  assert.equal(itemIconKey('BDHELM02', 'Quality Helmet'), 'helmet');
  assert.equal(itemIconKey('BDBELT02', 'Belt of the Skillful Blade').startsWith('belt'), true, 'Gürtel trotz "Blade" im Namen');
  assert.equal(itemIconKey('BDAMUL01', 'Amulet of Whispers').startsWith('amulet'), true);
});

test('Jeder ausrüstbare Gegenstand der Enhanced-Edition-Liste hat einen deutschen Namen', async () => {
  const { itemNameDe, itemNameDeByEnglish } = await import('../src/item-names-de.js');
  const missing = eeAddable().filter(([code, name]) => !itemNameDe(code) && !itemNameDeByEnglish(name));
  assert.deepEqual(missing.map(([c, n]) => `${c}=${n}`), []);
  assert.equal(itemLabel('BDSW1H01').name, 'Purpurmorgen +2');
  assert.equal(itemLabel('BDAMUL01').name, 'Amulett des Flüsterns');
  assert.equal(itemLabel('SCRL6P').name, 'Schriftrolle: Geringerer Kettenzauber');
});

test('Jeder Name der Enhanced-Edition-Liste hat einen deutschen Namen (Bücher, Briefe, Schlüssel, Questgegenstände)', async () => {
  const { readFileSync } = await import('node:fs');
  const { itemNameDe, itemNameDeByEnglish } = await import('../src/item-names-de.js');
  const raw = readFileSync('src/item-names-ee.ts', 'utf8');
  const codes = [...raw.matchAll(/^([A-Z0-9-]+)\|(.*)$/gm)].map((m) => [m[1]!, m[2]!] as const);
  const missing = codes.filter(([code, name]) => !itemNameDe(code) && !itemNameDeByEnglish(name));
  assert.deepEqual(missing.map(([c, n]) => `${c}=${n}`), []);
  assert.equal(itemLabel('BDKEY01').name, 'Schlüssel zum Trollpferch');
  assert.equal(itemLabel('BOOK19').name, 'Geschichte des Schattentals I');
  assert.equal(itemLabel('MISC2K').name, 'Kompass-Schutzstein');
  assert.equal(itemLabel('BDBOOK04').name, 'Die Neun Höllen');
});
