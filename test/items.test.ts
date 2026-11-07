import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { itemName, knownItemCount } from '../src/item-names.js';
import { GameFile } from '../src/game.js';
import { ChrFile } from '../src/chr.js';
import { openArchive } from '../src/archive.js';

const load = (name: string): ArrayBuffer => {
  const b = readFileSync(`test/fixtures/${name}`);
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};

test('Stichproben aus der Liste', () => {
  assert.equal(itemName('STAF01'), 'Quarterstaff');
  assert.equal(itemName('staf01'), 'Quarterstaff'); // Groß-/Kleinschreibung egal
  assert.equal(itemName('SW1H13'), "Xan's Moonblade");
  assert.equal(itemName('POTN08'), 'Potion of Healing');
  assert.equal(itemName('IAX1H01'), 'Battle Axe'); // in der Quelle aufgeführt
  assert.equal(itemName('ISHLD02'), 'Small Shield +1'); // "I"-Variante ohne eigenen Eintrag
  assert.equal(itemName('BAG03D'), 'Scroll Case'); // Mustererkennung
  assert.match(itemName('BLUN11')!, / \/ /); // Konflikt BG1/BG2 sichtbar gemacht
  assert.equal(itemName('GIBTESNICHT'), undefined);
  assert.ok(knownItemCount() > 900);
});

test('Abdeckung: mindestens 90 % der Codes in echten Spielständen sind benannt', () => {
  const codes = new Set<string>();
  const addGame = (buf: ArrayBuffer) => {
    for (const c of GameFile.parse(buf).characters) for (const it of c.cre.getInventory()) if (it) codes.add(it.resref);
  };
  for (const f of ['bg1-classic.gam', 'bg2-classic.gam', 'ee.gam']) addGame(load(f));
  for (const f of ['ipad-prolog.zip', 'ipad-kapitel1.zip']) {
    const a = openArchive(load(f));
    addGame(a.entries.get(a.gamName)!.slice().buffer as ArrayBuffer);
  }
  for (const it of ChrFile.parse(load('autochar.chr')).getInventory()) if (it) codes.add(it.resref);
  const missing = [...codes].filter((c) => !itemName(c));
  const ratio = 1 - missing.length / codes.size;
  assert.ok(ratio >= 0.9, `nur ${(ratio * 100).toFixed(0)} % benannt, fehlend: ${missing.join(' ')}`);
});
