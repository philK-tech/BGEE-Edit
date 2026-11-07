import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GameFile } from '../src/game.js';
import { openArchive } from '../src/archive.js';
import { ITEM_SLOT, type InventoryItem } from '../src/index-exports.js';

const load = (name: string): ArrayBuffer => {
  const b = readFileSync(`test/fixtures/${name}`);
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};
const gamOf = (file: string): ArrayBuffer => {
  if (!file.endsWith('.zip')) return load(file);
  const a = openArchive(load(file));
  return a.entries.get(a.gamName)!.slice().buffer as ArrayBuffer;
};

const FILES = ['bg1-classic.gam', 'bg2-classic.gam', 'ee.gam', 'ipad-prolog.zip', 'ipad-kapitel1.zip'];
const NEW_ITEM: InventoryItem = { resref: 'POTN08', expiry: 0, qty1: 5, qty2: 0, qty3: 0, flags: 1 };

interface Hdr {
  len: number;
  globals: [number, number];
  journal: [number, number];
  familiar: number;
  stored: number;
  pocket: number;
  tailExtra: number | null;
}
function header(buf: ArrayBuffer): Hdr {
  const d = new DataView(buf);
  const u = (o: number) => d.getUint32(o, true);
  const fam = u(0x68);
  return {
    len: buf.byteLength,
    globals: [u(0x38), u(0x3c)],
    journal: [u(0x50), u(0x4c)],
    familiar: fam,
    stored: u(0x6c),
    pocket: u(0x78),
    tailExtra: fam ? u(fam + 0x48) : null,
  };
}
const slice = (buf: ArrayBuffer, a: number, b: number) => new Uint8Array(buf.slice(a, b));

function freeBackpackSlot(inv: (InventoryItem | null)[]): number {
  return inv.findIndex((it, i) => it === null && i >= ITEM_SLOT.INVENTORY_FIRST && i <= ITEM_SLOT.INVENTORY_LAST);
}

for (const file of FILES) {
  test(`${file}: Gegenstand hinzufügen verschiebt den Rest konsistent`, () => {
    const orig = gamOf(file);
    const g = GameFile.parse(orig);
    const pc = g.characters[0]!;
    const inv = pc.cre.getInventory();
    const slot = freeBackpackSlot(inv);
    assert.ok(slot >= 0, 'freier Rucksackplatz nötig');
    pc.cre.putItem(slot, NEW_ITEM);
    const out = g.toArrayBuffer();
    assert.equal(out.byteLength, orig.byteLength + 20);

    const back = GameFile.parse(out);
    assert.equal(back.characters.length, g.characters.length);
    assert.equal(back.characters[0]!.cre.getInventory()[slot]?.resref, 'POTN08');
    assert.equal(back.characters[0]!.cre.getInventory()[slot]?.qty1, 5);
    // Alle anderen Charaktere sind Byte für Byte unverändert.
    const o = GameFile.parse(orig);
    for (let i = 1; i < o.characters.length; i++) {
      assert.deepEqual(back.characters[i]!.cre.creBytes(), o.characters[i]!.cre.creBytes(), `Charakter ${i}`);
    }
    // Der Rest (Variablen, Journal, Familiar-Block) ist unverändert und die Zeiger stimmen.
    const h0 = header(orig);
    const h1 = header(out);
    const delta = 20;
    const restStart0 = h0.globals[0];
    const restNew = slice(out, h1.globals[0], h1.len);
    const restOld = slice(orig, restStart0, h0.len);
    if (h0.familiar) {
      // Einzige erlaubte Abweichung: der absolute Zeiger im Familiar-Block (bei +0x48), er wandert mit.
      const at = h0.familiar - restStart0 + 0x48;
      for (let k = 0; k < 4; k++) {
        restNew[at + k] = 0;
        restOld[at + k] = 0;
      }
    }
    assert.deepEqual(restNew, restOld);
    assert.equal(h1.globals[0], h0.globals[0] + delta);
    assert.equal(h1.journal[0], h0.journal[0] + delta);
    assert.equal(h1.globals[0] + h1.globals[1] * 84, h1.journal[0]);
    const journalEnd = h1.journal[0] + h1.journal[1] * 12;
    if (h0.familiar) {
      assert.equal(h1.familiar, h0.familiar + delta);
      assert.equal(journalEnd, h1.familiar);
      assert.equal(h1.familiar + 400, h1.len);
      assert.equal(h1.tailExtra, h0.tailExtra! + delta);
      assert.equal(h1.stored, h0.stored + delta);
      assert.equal(h1.pocket, h0.pocket === 0 ? 0 : h0.pocket + delta);
    } else {
      assert.equal(journalEnd, h1.len); // klassisches BG1 (V1.1) hat keinen Familiar-Block
    }
    // Zweiter Durchlauf ändert nichts mehr.
    assert.deepEqual(new Uint8Array(back.toArrayBuffer()), new Uint8Array(out));
  });
}

test('Gegenstand entfernen verkürzt die Datei und Offsets bleiben stimmig', () => {
  const orig = gamOf('ipad-kapitel1.zip');
  const g = GameFile.parse(orig);
  const pc = g.characters[0]!;
  const inv = pc.cre.getInventory();
  const first = inv.findIndex((it) => it !== null);
  const removed = inv[first]!.resref;
  pc.cre.putItem(first, null);
  const out = g.toArrayBuffer();
  assert.equal(out.byteLength, orig.byteLength - 20);
  const back = GameFile.parse(out);
  assert.equal(back.characters[0]!.cre.getInventory()[first], null);
  assert.ok(!back.characters[0]!.cre.getInventory().some((it) => it?.resref === removed && it === inv[first]));
  const h = header(out);
  assert.equal(h.journal[0] + h.journal[1] * 12, h.familiar);
  assert.equal(h.familiar + 400, h.len);
  assert.equal(h.tailExtra, h.len);
});

test('Mehrere Charaktere gleichzeitig ändern, inklusive Name des Spielercharakters', () => {
  const orig = gamOf('ee.gam');
  const g = GameFile.parse(orig);
  const party = g.characters.filter((c) => c.inParty);
  const outside = g.characters.find((c) => !c.inParty)!;
  const slot0 = freeBackpackSlot(party[0]!.cre.getInventory());
  const slot1 = freeBackpackSlot(party[1]!.cre.getInventory());
  party[0]!.cre.putItem(slot0, NEW_ITEM);
  party[1]!.cre.putItem(slot1, { ...NEW_ITEM, resref: 'RING06', qty1: 1 });
  outside.cre.putItem(freeBackpackSlot(outside.cre.getInventory()), { ...NEW_ITEM, resref: 'AMUL14' });
  g.setPlayerName(party[0]!, 'Tester');
  g.gold = 424242;
  const out = g.toArrayBuffer();
  assert.equal(out.byteLength, orig.byteLength + 60);
  const back = GameFile.parse(out);
  assert.equal(back.characters[0]!.name, 'Tester');
  assert.equal(back.gold, 424242);
  assert.equal(back.characters.length, g.characters.length);
  const h = header(out);
  assert.equal(h.tailExtra, h.len);
  assert.equal(h.familiar + 400, h.len);
  // Die Charinfo-Zeiger zeigen genau auf die CREs.
  const d = new DataView(out);
  let expected = 180 + 6 * 352;
  for (let i = 0; i < 6; i++) {
    assert.equal(d.getUint32(180 + i * 352 + 4, true), expected);
    expected += d.getUint32(180 + i * 352 + 8, true);
  }
  assert.equal(d.getUint32(0x30, true), expected);
});

test('Wert-Änderungen ohne Größenänderung berühren weiterhin nur die erwarteten Bytes', () => {
  const orig = gamOf('ipad-prolog.zip');
  const g = GameFile.parse(orig);
  g.characters[0]!.cre.strength = 25;
  const out = new Uint8Array(g.toArrayBuffer());
  let n = 0;
  const o = new Uint8Array(orig);
  for (let i = 0; i < o.length; i++) if (o[i] !== out[i]) n++;
  assert.equal(n, 1);
});
