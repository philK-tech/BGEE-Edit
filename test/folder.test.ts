import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { archiveFromFiles, cleanFolderName, isJunk, openArchive, saveArchive } from '../src/archive.js';
import { GameFile } from '../src/game.js';

const load = (name: string): ArrayBuffer => {
  const b = readFileSync(`test/fixtures/${name}`);
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};
const gamOf = (a: ReturnType<typeof openArchive>) => GameFile.parse(a.entries.get(a.gamName)!.slice().buffer as ArrayBuffer);

test('ZIP mit Ordner (iPad): Ordner wird umbenannt, alle Dateien kommen mit, Mac-Müll entfällt', () => {
  const a = openArchive(load('ipad-kapitel1.zip'));
  assert.equal(a.dir, '000000008-Kapitel 1 Start');
  assert.equal(a.folder, '000000008-Kapitel 1 Start');
  const g = gamOf(a);
  g.gold = 4242;
  const out = openArchive(saveArchive(a, g.toArrayBuffer(), '000000008-Kapitel 1 Start-bearbeitet'));
  const names = [...out.entries.keys()];
  assert.ok(names.length >= 5, `nur ${names.length} Dateien`);
  assert.ok(names.every((n) => n.startsWith('000000008-Kapitel 1 Start-bearbeitet/')), names.join(', '));
  assert.ok(!names.some(isJunk) && !names.some((n) => n.includes('__MACOSX')));
  // alle Nicht-Müll-Dateien des Originals sind da, unveränderte Byte für Byte
  for (const [name, data] of a.entries) {
    if (isJunk(name) || name === a.gamName) continue;
    const rel = name.slice(a.dir.length + 1);
    assert.deepEqual(out.entries.get(`000000008-Kapitel 1 Start-bearbeitet/${rel}`), data, rel);
  }
  assert.equal(gamOf(out).gold, 4242);
  assert.equal(out.folder, '000000008-Kapitel 1 Start-bearbeitet');
});

test('Einzeln gewählte Dateien ohne Ordnernamen: Ausgabe in einem Ordner "Spielstand-bearbeitet"', () => {
  const flat = openArchive(load('ee-steam.cloud'));
  const files = [...flat.entries].map(([path, data]) => ({ path, data }));
  const a = archiveFromFiles(files);
  assert.equal(a.dir, '');
  assert.equal(a.folder, '');
  const out = openArchive(saveArchive(a, gamOf(a).toArrayBuffer(), 'Spielstand-bearbeitet'));
  assert.equal(out.entries.size, flat.entries.size);
  assert.ok([...out.entries.keys()].every((n) => n.startsWith('Spielstand-bearbeitet/')));
  assert.ok(out.entries.has('Spielstand-bearbeitet/BALDUR.SAV'));
});

test('Ordnerauswahl mit relativen Pfaden: Ordnername wird erkannt', () => {
  const flat = openArchive(load('ee-steam.cloud'));
  const files = [...flat.entries].map(([path, data]) => ({ path: `000000002-Final Save/${path}`, data }));
  const a = archiveFromFiles(files);
  assert.equal(a.folder, '000000002-Final Save');
  const out = openArchive(saveArchive(a, gamOf(a).toArrayBuffer(), '000000002-Final Save-bearbeitet'));
  assert.equal(out.folder, '000000002-Final Save-bearbeitet');
  assert.equal(out.entries.size, flat.entries.size);
});

test('Ohne Ordnernamen bleibt die Struktur wie im Original (Steam-Cloud, iOS-Export)', () => {
  const a = openArchive(load('ee-steam.cloud'));
  const out = openArchive(saveArchive(a, gamOf(a).toArrayBuffer()));
  assert.deepEqual([...out.entries.keys()], [...a.entries.keys()]);
});

test('Fehlende BALDUR.GAM unter den gewählten Dateien wird gemeldet', () => {
  assert.throws(() => archiveFromFiles([{ path: 'BALDUR.SAV', data: new Uint8Array(4) }]), /BALDUR\.GAM fehlt/);
});

test('Ordnernamen werden bereinigt', () => {
  assert.equal(cleanFolderName('  a/b\\c:d*e?f"g<h>i|j  '), 'abcdefghij');
  assert.equal(cleanFolderName('000000007-Prolog Start-bearbeitet'), '000000007-Prolog Start-bearbeitet');
  assert.equal(cleanFolderName('x'.repeat(300)).length, 120);
  assert.equal(isJunk('__MACOSX/a/._BALDUR.gam'), true);
  assert.equal(isJunk('000000007-Prolog Start/BALDUR.gam'), false);
});
