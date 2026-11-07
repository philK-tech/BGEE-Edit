import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GameFile } from '../src/game.js';
import { openArchive, saveArchive, isZip } from '../src/archive.js';

const load = (name: string): ArrayBuffer => {
  const b = readFileSync(`test/fixtures/${name}`);
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};

test('EE-Spielstand (Steam-Cloud) ist ein ZIP mit BALDUR.gam', () => {
  const raw = load('ee-steam.cloud');
  assert.ok(isZip(new Uint8Array(raw)));
  const a = openArchive(raw);
  assert.equal(a.gamName, 'BALDUR.gam');
  assert.ok(a.entries.has('BALDUR.SAV'));
  assert.equal(a.entries.size, 9);
});

test('EE-GAM: 6 + 36 Charaktere, alle CRE-Größen konsistent, negative HP lesbar', () => {
  const g = GameFile.parse(load('ee.gam'));
  assert.equal(g.version, 'V2.0');
  assert.equal(g.characters.length, 42);
  assert.equal(g.characters.filter((c) => c.inParty).length, 6);
  assert.equal(g.gold, 185029);
  assert.equal(g.reputation, 20);
  const pc = g.characters[0]!;
  assert.equal(pc.name, 'Xan');
  assert.deepEqual([pc.cre.strength, pc.cre.dexterity], [19, 20]);
  assert.equal(pc.cre.hpCurrent, -32); // i16, nicht 65504
  assert.equal(pc.cre.hpBase, 51);
  assert.deepEqual(pc.cre.levels, [7, 8, 1]);
  assert.equal(pc.cre.getInventory().filter(Boolean).length, 24);
  assert.equal(pc.cre.getEffects().length, 40);
});

test('EE-GAM: unverändert byteidentisch, Änderung berührt nur erwartete Bytes', () => {
  const orig = load('ee.gam');
  const g = GameFile.parse(orig);
  assert.deepEqual(new Uint8Array(g.toArrayBuffer()), new Uint8Array(orig));
  g.gold = 500000;
  g.characters[1]!.cre.strength = 25;
  g.characters[0]!.cre.hpCurrent = 51;
  const out = new Uint8Array(g.toArrayBuffer());
  const o = new Uint8Array(orig);
  let n = 0;
  for (let i = 0; i < o.length; i++) if (o[i] !== out[i]) n++;
  assert.ok(n > 0 && n <= 8, `geänderte Bytes: ${n}`);
  const back = GameFile.parse(out.buffer);
  assert.equal(back.gold, 500000);
  assert.equal(back.characters[1]!.cre.strength, 25);
  assert.equal(back.characters[0]!.cre.hpCurrent, 51);
});

test('Archiv: neu packen erhält alle anderen Einträge byteidentisch und ist wieder lesbar', () => {
  const a = openArchive(load('ee-steam.cloud'));
  const g = GameFile.parse(a.entries.get(a.gamName)!.slice().buffer);
  g.gold = 777;
  const packed = saveArchive(a, g.toArrayBuffer());
  const b = openArchive(packed);
  assert.deepEqual([...b.entries.keys()], [...a.entries.keys()]);
  for (const [name, data] of a.entries) {
    if (name === a.gamName) continue;
    assert.deepEqual(b.entries.get(name), data, name);
  }
  assert.equal(GameFile.parse(b.entries.get(b.gamName)!.slice().buffer).gold, 777);
});

test('iPad-BG1EE: ZIP mit Ordner und __MACOSX-Müll wird korrekt gelesen', () => {
  const a = openArchive(load('ipad-prolog.zip'));
  assert.equal(a.gamName, '000000007-Prolog Start/BALDUR.gam'); // nicht die ._-Datei aus __MACOSX
  const g = GameFile.parse(a.entries.get(a.gamName)!.slice().buffer);
  assert.equal(g.version, 'V2.0');
  assert.equal(g.characters.filter((c) => c.inParty).length, 1);
  assert.equal(g.characters.length, 37);
  const pc = g.characters[0]!;
  assert.equal(pc.name, 'Sophia');
  assert.deepEqual([pc.cre.strength, pc.cre.get('class'), pc.cre.levels[0]], [18, 6, 1]);
  assert.equal(g.gold, 120);
  // NPCs tragen ihren Skriptnamen im CRE
  const names = g.characters.map((c) => c.cre.name.toLowerCase());
  for (const n of ['imoen', 'minsc', 'xan', 'jaheira', 'khalid', 'dynaheir']) assert.ok(names.includes(n), n);
});

test('iPad Kapitel 1: Imoen ist jetzt in der Gruppe, Gold gestiegen', () => {
  const a = openArchive(load('ipad-kapitel1.zip'));
  const g = GameFile.parse(a.entries.get(a.gamName)!.slice().buffer);
  const party = g.characters.filter((c) => c.inParty);
  assert.equal(party.length, 2);
  assert.equal(g.gold, 213);
  assert.equal(party.find((c) => c.partyPosition === 1)!.cre.name.toLowerCase(), 'imoen');
});

test('iPad-Archiv neu packen: Ordnerstruktur und alle anderen Einträge unverändert', () => {
  const a = openArchive(load('ipad-kapitel1.zip'));
  const g = GameFile.parse(a.entries.get(a.gamName)!.slice().buffer);
  g.characters[0]!.cre.strength = 25;
  const b = openArchive(saveArchive(a, g.toArrayBuffer()));
  assert.deepEqual([...b.entries.keys()], [...a.entries.keys()]);
  for (const [name, data] of a.entries) if (name !== a.gamName) assert.deepEqual(b.entries.get(name), data, name);
  assert.equal(GameFile.parse(b.entries.get(b.gamName)!.slice().buffer).characters[0]!.cre.strength, 25);
});
