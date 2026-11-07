import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ChrFile } from '../src/chr.js';
import { applyChoice, classIdFor, partsOf, resolveChoice, profLimit } from '../src/class-edit.js';
import { CLASS_RULES, DUAL_CLASS_TABLE, MULTI_CLASS_BY_RACE, NO_KIT } from '../src/rules.js';
import { nextLevelXp } from '../src/progression.js';

const load = (): ChrFile => {
  const b = readFileSync('test/fixtures/autochar.chr');
  return ChrFile.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer);
};

test('Klassen-ID aus Einzelklassen und zurück', () => {
  assert.equal(classIdFor([2, 4]), 9); // Kämpfer/Dieb
  assert.equal(classIdFor([4, 2]), 9);
  assert.equal(classIdFor([2, 1, 4]), 10);
  assert.equal(classIdFor([6]), 6);
  assert.equal(classIdFor([19, 6]), null); // Hexenmeister/Paladin gibt es nicht
  assert.deepEqual(partsOf(17), [2, 1, 3]);
});

test('Auswahl prüfen: Mehrfachklasse mit Kit und Dual-Class', () => {
  const ok = resolveChoice({ mode: 'multi', cls: [2, 4, 0], kit: [NO_KIT, NO_KIT, NO_KIT] });
  assert.equal(ok.ok, true);
  assert.equal(ok.classId, 9);
  const bad = resolveChoice({ mode: 'multi', cls: [19, 6, 0], kit: [NO_KIT, NO_KIT, NO_KIT] });
  assert.equal(bad.ok, false);
  const dual = resolveChoice({ mode: 'dual', cls: [2, 4, 0], kit: [NO_KIT, NO_KIT, NO_KIT] });
  assert.equal(dual.ok, true);
  assert.equal(dual.classId, 4);
  assert.equal(dual.dualBit, 0x08);
  assert.equal(resolveChoice({ mode: 'dual', cls: [6, 4, 0], kit: [NO_KIT, NO_KIT, NO_KIT] }).ok, false);
  const kits = resolveChoice({ mode: 'multi', cls: [2, 4, 0], kit: [1073807360, 1074397184, NO_KIT] });
  assert.equal(kits.kit, 1073807360);
  assert.ok(kits.note);
});

test('Übernehmen setzt Stufen auf 1, behält Erfahrung und entfernt Fremdes', () => {
  const c = load();
  c.setRaw('class', 1); // Magier
  c.experience = 50000;
  c.setLevel(0, 9);
  c.setRaw('openLocks', 40);
  const xp = c.experience;
  const r = resolveChoice({ mode: 'multi', cls: [2, 4, 0], kit: [NO_KIT, NO_KIT, NO_KIT] });
  applyChoice(c, r);
  assert.equal(c.get('class'), 9);
  assert.deepEqual(c.levels, [1, 1, 0]);
  assert.equal(c.experience, xp);
  assert.equal(c.getSpellBook().known.filter((k) => k.type === 1).length, 0);
  assert.equal(c.get('openLocks'), 40); // Dieb behält seine Fertigkeiten
  const back = ChrFile.parse(c.toArrayBuffer());
  assert.equal(back.get('class'), 9);
  applyChoice(c, resolveChoice({ mode: 'multi', cls: [2, 0, 0], kit: [NO_KIT, NO_KIT, NO_KIT] }));
  assert.equal(c.get('openLocks'), 0);
});

test('Waffengrenze nach Klasse', () => {
  assert.equal(profLimit(2, false, 90), 5);
  assert.equal(profLimit(1, false, 90), 0); // Magier dürfen kein Langschwert
  assert.equal(profLimit(1, false, 96), 1); // aber einen Dolch mit einem Stern
  assert.equal(profLimit(2, false, 90, 1073938432), 5); // Kensai
});

test('Klassenfähigkeiten des alten Kits fallen weg, die der neuen Klasse bleiben', () => {
  const c = load();
  c.setRaw('class', 2);
  c.setRaw('kit', 1073807360); // Berserker
  const book = c.getSpellBook();
  book.known.push({ resref: 'SPCL321', level: 1, type: 2 }); // Berserker-Wut
  book.known.push({ resref: 'SPCL999', level: 1, type: 2 }); // unbekannte Fähigkeit bleibt
  c.setSpellBook(book);
  applyChoice(c, resolveChoice({ mode: 'multi', cls: [2, 0, 0], kit: [NO_KIT, NO_KIT, NO_KIT] }));
  const innate = c.getSpellBook().known.filter((k) => k.type === 2).map((k) => k.resref);
  assert.ok(!innate.includes('SPCL321'));
  assert.ok(innate.includes('SPCL999'));
});

test('Regeln kommen aus den Spieltabellen', () => {
  const mage = CLASS_RULES.find((c) => c.id === 1)!;
  assert.deepEqual(mage.races, [1, 2, 3, 6]);
  assert.deepEqual(mage.mins, { int: 9 });
  assert.equal(mage.kits.length, 9);
  assert.ok(CLASS_RULES.find((c) => c.id === 21)); // Schamane
  assert.ok(MULTI_CLASS_BY_RACE.some(([r, t]) => r === 'Zwerg' && t.includes('Kämpfer/Kleriker')));
  assert.ok(DUAL_CLASS_TABLE.some(([a, t]) => a === 'Kämpfer → Kleriker' && t === 'Stärke 15, Weisheit 17'));
  // Erfahrungstabelle des Spiels stimmt mit der des Editors überein
  assert.equal(nextLevelXp(2, [1, 0, 0]), 2000);
});

test('Experiment: Waldläufer mit Kit Bogenschütze und Dieb wird als Kämpfer/Dieb mit dem Kit gespeichert', () => {
  const ch = { mode: 'multi' as const, cls: [12, 4, 0] as [number, number, number], kit: [1074200576, NO_KIT, NO_KIT] as [number, number, number] };
  assert.equal(resolveChoice(ch).ok, false);
  const r = resolveChoice(ch, true);
  assert.equal(r.ok, true);
  assert.equal(r.classId, 9);
  assert.equal(r.kit, 1074200576);
  const c = load();
  applyChoice(c, r);
  assert.equal(c.get('class'), 9);
  assert.equal(c.get('kit'), 1074200576);
  assert.deepEqual(c.levels, [1, 1, 0]);
});
