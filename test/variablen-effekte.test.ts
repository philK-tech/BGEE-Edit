// Spielvariablen und Effektliste (3.7.0) an den beiden Steam-Spielständen aus test/spielstaende/.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GameFile } from '../src/game.js';
import { openArchive } from '../src/archive.js';
import { effectName, fromEquippedItem, PROFICIENCY_OPCODE } from '../src/effect-names.js';

const gam = (datei: string): ArrayBuffer => {
  const b = readFileSync(`test/spielstaende/${datei}`);
  const a = openArchive(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer);
  return a.entries.get(a.gamName)!.slice().buffer as ArrayBuffer;
};

for (const datei of ['nashkell-3.cloud', 'kapitel-7-start.cloud']) {
  test(`${datei}: Variablen lesen, ändern, Größe bleibt`, () => {
    const roh = gam(datei);
    const g = GameFile.parse(roh);
    const vars = g.getGlobals();
    assert.equal(vars.length, g.globalsCount);
    assert.ok(vars.length > 50);
    assert.ok(vars.every((v, i) => v.index === i && v.name.length > 0));
    const kapitel = vars.find((v) => v.name.toUpperCase() === 'CHAPTER');
    assert.ok(kapitel, 'CHAPTER fehlt');
    assert.equal(kapitel.value, g.getGlobal('CHAPTER'));

    g.setGlobalAt(kapitel.index, 4);
    const neu = new Uint8Array(g.toArrayBuffer());
    assert.equal(neu.length, roh.byteLength);
    const wieder = GameFile.parse(neu.buffer);
    assert.equal(wieder.getGlobal('CHAPTER'), 4);
    // Alle anderen Variablen bleiben gleich.
    assert.deepEqual(wieder.getGlobals().filter((v) => v.index !== kapitel.index), vars.filter((v) => v.index !== kapitel.index));
    assert.throws(() => g.setGlobalAt(vars.length, 1), RangeError);
  });

  test(`${datei}: Effekt entfernen, Rest bleibt, Datei bleibt lesbar`, () => {
    const g = GameFile.parse(gam(datei));
    const ch = g.characters.find((c) => c.inParty && c.cre.listEffects().some((e) => e.opcode !== PROFICIENCY_OPCODE && !fromEquippedItem(e.timing)));
    assert.ok(ch, 'kein Charakter mit entfernbarem Effekt');
    const vorher = ch.cre.listEffects();
    const weg = vorher.find((e) => e.opcode !== PROFICIENCY_OPCODE && !fromEquippedItem(e.timing))!;
    assert.ok(effectName(weg.opcode).length > 0);
    const profs = ch.cre.getProficiencies();
    assert.equal(ch.cre.removeEffects([weg.index, -1, 9999]), 1);

    const wieder = GameFile.parse(g.toArrayBuffer());
    const nachher = wieder.characters[g.characters.indexOf(ch)]!.cre;
    const ohneIndex = (l: typeof vorher) => l.map(({ index: _i, ...r }) => r);
    assert.deepEqual(ohneIndex(nachher.listEffects()), ohneIndex(vorher.filter((e) => e.index !== weg.index)));
    assert.deepEqual(nachher.getProficiencies(), profs);
    assert.deepEqual(nachher.getInventory(), ch.cre.getInventory());
  });
}
