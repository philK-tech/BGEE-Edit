// Zwei echte BG:EE-Spielstände (Steam Cloud, .cloud) aus test/spielstaende/. Anders als der Ordner fixtures liegen sie im
// Repository und laufen deshalb auch in der Prüfung auf GitHub mit (Auswahl: scripts/test-ohne-spielstaende.mjs).
// Werte gemessen am Stand 3.4.5 mit dem Editor-Code, nicht von Hand erwartet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GameFile } from '../src/game.js';
import { openArchive, saveArchive } from '../src/archive.js';
import { decodeBmp } from '../src/ui/bmp.js';
import { ITEM_SLOT, type InventoryItem } from '../src/index-exports.js';

const SPIELSTAENDE = [
  { datei: 'nashkell-3.cloud', gam: 182276, gegenstaende: 197 },
  { datei: 'kapitel-7-start.cloud', gam: 198528, gegenstaende: 214 },
];
const EINTRAEGE = ['BALDUR.SAV', 'BALDUR.bmp', 'BALDUR.gam', 'PORTRT0.bmp', 'PORTRT1.bmp', 'PORTRT2.bmp', 'PORTRT3.bmp', 'PORTRT4.bmp', 'PORTRT5.bmp'];
const TRANK: InventoryItem = { resref: 'POTN08', expiry: 0, qty1: 5, qty2: 0, qty3: 0, flags: 1 };

const lade = (datei: string): ArrayBuffer => {
  const b = readFileSync(`test/spielstaende/${datei}`);
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};
const gamVon = (archiv: ReturnType<typeof openArchive>): ArrayBuffer => archiv.entries.get(archiv.gamName)!.slice().buffer as ArrayBuffer;
const gleich = (a: Uint8Array, b: Uint8Array) => a.length === b.length && a.every((v, i) => v === b[i]);

for (const s of SPIELSTAENDE) {
  test(`${s.datei}: einlesen`, () => {
    const a = openArchive(lade(s.datei));
    assert.deepEqual([...a.entries.keys()].sort(), EINTRAEGE);
    const gam = gamVon(a);
    assert.equal(gam.byteLength, s.gam);
    const g = GameFile.parse(gam);
    assert.equal(g.detectGame(), 'BG1');
    assert.equal(g.characters.filter((c) => c.inParty).length, 6);
    assert.equal(g.characters.length, 42);
    assert.equal(g.characters.reduce((n, c) => n + c.cre.getInventory().filter(Boolean).length, 0), s.gegenstaende);
    const bild = decodeBmp(a.entries.get('BALDUR.bmp')!)!;
    assert.deepEqual([bild.width, bild.height], [170, 128]);
    const portraet = decodeBmp(a.entries.get('PORTRT0.bmp')!)!;
    assert.deepEqual([portraet.width, portraet.height], [54, 84]);
  });

  test(`${s.datei}: unverändert gespeichert ist Byte für Byte gleich`, () => {
    const a = openArchive(lade(s.datei));
    const gam = gamVon(a);
    assert.ok(gleich(new Uint8Array(GameFile.parse(gam).toArrayBuffer()), new Uint8Array(gam)));
  });

  test(`${s.datei}: Gegenstand ergänzen, wieder einlesen, Paket neu schreiben`, () => {
    const a = openArchive(lade(s.datei));
    const gam = gamVon(a);
    const g = GameFile.parse(gam);
    const pc = g.characters[0]!;
    const inv = pc.cre.getInventory();
    const platz = inv.findIndex((it, i) => it === null && i >= ITEM_SLOT.INVENTORY_FIRST && i <= ITEM_SLOT.INVENTORY_LAST);
    assert.ok(platz >= 0, 'freier Rucksackplatz nötig');
    pc.cre.putItem(platz, TRANK);
    const neu = g.toArrayBuffer();
    assert.equal(neu.byteLength, gam.byteLength + 20);
    const zurueck = GameFile.parse(neu);
    assert.equal(zurueck.characters[0]!.cre.getInventory()[platz]?.resref, 'POTN08');
    const alt = GameFile.parse(gam);
    for (let i = 1; i < alt.characters.length; i++) {
      assert.ok(gleich(zurueck.characters[i]!.cre.creBytes(), alt.characters[i]!.cre.creBytes()), `Charakter ${i} unverändert`);
    }
    // Zweiter Durchlauf ändert nichts mehr
    assert.ok(gleich(new Uint8Array(zurueck.toArrayBuffer()), new Uint8Array(neu)));
    const paket = openArchive(saveArchive(a, neu));
    assert.deepEqual([...paket.entries.keys()].sort(), EINTRAEGE);
    assert.ok(gleich(paket.entries.get(paket.gamName)!, new Uint8Array(neu)));
    for (const n of EINTRAEGE.filter((n) => n !== 'BALDUR.gam')) assert.ok(gleich(paket.entries.get(n)!, a.entries.get(n)!), `${n} unverändert`);
  });
}
