import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ChrFile, ChrFormatError } from '../src/chr.js';
import { ITEM_SLOT, NUM_ITEM_SLOTS } from '../src/schema.js';

const SAMPLE = process.env.CHR_SAMPLE ?? 'test/fixtures/autochar.chr'; // relativ zum Projektroot
const raw = (): ArrayBuffer => {
  const b = readFileSync(SAMPLE);
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};
const diff = (a: ArrayBuffer, b: ArrayBuffer): number[] => {
  const x = new Uint8Array(a), y = new Uint8Array(b);
  const out: number[] = [];
  for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) out.push(i);
  return out;
};

test('liest Kernwerte der Beispieldatei', () => {
  const c = ChrFile.parse(raw());
  assert.equal(c.name, 'Grigi');
  assert.deepEqual(
    [c.strength, c.dexterity, c.constitution, c.intelligence, c.wisdom, c.charisma],
    [17, 17, 17, 6, 11, 15],
  );
  assert.equal(c.hpCurrent, 6);
  assert.equal(c.hpBase, 6);
  assert.equal(c.gold, 110);
  assert.equal(c.reputation, 10);
  assert.equal(c.armorClass, 10);
  assert.equal(c.thac0, 20);
  assert.deepEqual(c.levels, [1, 0, 0]);
  assert.equal(c.get('alignment'), 0x22);
  assert.equal(c.get('race'), 7);
  assert.equal(c.get('class'), 4);
  const inv = c.getInventory();
  assert.equal(inv.length, NUM_ITEM_SLOTS);
  assert.equal(inv[ITEM_SLOT.QUICK_WEAPON1]?.resref, 'STAF01');
  assert.equal(inv.filter(Boolean).length, 1);
  assert.deepEqual(c.getEffects().map((e) => [e.type, e.np1, e.np2]), [[0xe9, 1, 114], [0xe9, 1, 107]]);
});

test('Endianness: Gold 110 liegt als 6E 00 00 00 bei Offset 100 + 0x1C', () => {
  const u8 = new Uint8Array(raw());
  assert.deepEqual([...u8.subarray(100 + 0x1c, 100 + 0x20)], [0x6e, 0, 0, 0]);
});

test('unverändert exportiert = byteidentisch', () => {
  const orig = raw();
  assert.deepEqual(diff(orig, ChrFile.parse(orig).toArrayBuffer()), []);
});

test('Skalar-Patches ändern nur die erwarteten Bytes', () => {
  const orig = raw();
  const c = ChrFile.parse(orig);
  c.strength = 18;
  c.hpCurrent = 99;
  c.hpBase = 99;
  c.gold = 99999;
  const out = c.toArrayBuffer();
  const base = 100;
  const expected = new Set<number>();
  // STR 17->18 (1 Byte), HP je 6->99 (1 Byte, High-Byte bleibt 0), Gold 110->99999 = 0x0001869F (110 = 0x6E)
  expected.add(base + 0x238);
  expected.add(base + 0x024);
  expected.add(base + 0x026);
  for (const o of [0, 1, 2]) expected.add(base + 0x1c + o); // 6E 00 00 -> 9F 86 01
  assert.deepEqual(new Set(diff(orig, out)), expected);
  const back = ChrFile.parse(out);
  assert.equal(back.strength, 18);
  assert.equal(back.hpCurrent, 99);
  assert.equal(back.gold, 99999);
  assert.equal(back.name, 'Grigi');
});

test('Name: Umlaute (Latin-1), Truncation auf 31 Bytes, Restbytes genullt', () => {
  const c = ChrFile.parse(raw());
  c.name = 'Jürgen';
  const out = c.toArrayBuffer();
  assert.deepEqual([...new Uint8Array(out).subarray(8, 8 + 7)], [0x4a, 0xfc, 0x72, 0x67, 0x65, 0x6e, 0]);
  assert.equal(ChrFile.parse(out).name, 'Jürgen');
  c.name = 'x'.repeat(50);
  assert.equal(ChrFile.parse(c.toArrayBuffer()).name.length, 31);
  assert.equal(new Uint8Array(c.toArrayBuffer())[8 + 31], 0);
});

test('Wertebereiche wie in EEKeeper', () => {
  const c = ChrFile.parse(raw());
  c.strength = 99;
  assert.equal(c.strength, 25);
  c.dexterity = -5;
  assert.equal(c.dexterity, 2);
  c.reputation = 50;
  assert.equal(c.reputation, 20);
  assert.equal(c.get('reputation'), 200);
  c.thac0 = -3;
  assert.equal(c.thac0, -3); // signed byte
  assert.throws(() => (c.strength = NaN), RangeError);
});

test('Tot-Regel: Todesflag setzt aktuelle HP auf 0', () => {
  const c = ChrFile.parse(raw());
  c.setRaw('stateFlags', 0x800);
  assert.equal(ChrFile.parse(c.toArrayBuffer()).hpCurrent, 0);
});

test('Inventar ändern: Rebuild normalisiert Layout, Effekte und Zauberdaten bleiben erhalten', () => {
  const orig = raw();
  const c = ChrFile.parse(orig);
  const inv = c.getInventory();
  inv[ITEM_SLOT.QUICK_WEAPON1] = null;
  inv[ITEM_SLOT.FINGER1] = { resref: 'RING01', expiry: 0, qty1: 1, qty2: 0, qty3: 0, flags: 1 };
  inv[ITEM_SLOT.INVENTORY_FIRST] = { resref: 'POTN08', expiry: 0, qty1: 3, qty2: 0, qty3: 0, flags: 1 };
  c.setInventory(inv);
  const out = c.toArrayBuffer();
  const back = ChrFile.parse(out);

  const bi = back.getInventory();
  assert.equal(bi[ITEM_SLOT.FINGER1]?.resref, 'RING01');
  assert.equal(bi[ITEM_SLOT.INVENTORY_FIRST]?.qty1, 3);
  assert.equal(bi[ITEM_SLOT.QUICK_WEAPON1], null);
  assert.equal(bi.filter(Boolean).length, 2);
  assert.deepEqual(back.getEffects(), ChrFile.parse(orig).getEffects());

  // 100 CHR + 724 CRE + 256 MemInfo + 80 Slots + 2 Items * 20 + 2 Effekte * 264 = 1728
  assert.equal(out.byteLength, 100 + 724 + 256 + 80 + 40 + 528);
  const dv = new DataView(out);
  assert.equal(dv.getUint32(0x28, true), 100);
  assert.equal(dv.getUint32(0x2c, true), out.byteLength - 100);
  // Bekannte Zauber leer -> Offset 0 (EEKeeper-Konvention)
  assert.equal(dv.getUint32(100 + 0x2a0, true), 0);
});

test('Robustheit: kaputte Eingaben werfen ChrFormatError statt Müll zu lesen', () => {
  const o = raw();
  assert.throws(() => ChrFile.parse(o.slice(0, 500)), ChrFormatError);
  const bad = new Uint8Array(o.slice(0));
  bad[0] = 0x58;
  assert.throws(() => ChrFile.parse(bad.buffer), /Signatur/);
  const big = new Uint8Array(o.slice(0));
  new DataView(big.buffer).setUint32(100 + 0x2c0, 5000, true); // itemsCount
  assert.throws(() => ChrFile.parse(big.buffer), ChrFormatError);
  const off = new Uint8Array(o.slice(0));
  new DataView(off.buffer).setUint32(100 + 0x2c4, 0x7fffffff, true); // effectsOffset
  assert.throws(() => ChrFile.parse(off.buffer), ChrFormatError);
});

test('Original-Puffer des Aufrufers wird nie verändert', () => {
  const orig = raw();
  const snapshot = new Uint8Array(orig.slice(0));
  const c = ChrFile.parse(orig);
  c.gold = 1;
  c.toArrayBuffer();
  assert.deepEqual(new Uint8Array(orig), snapshot);
});

test('ChrFile.blank(): minimaler gültiger Rohling, unverfängliche Platzhalter, Gegenprobe liest ihn zurück', () => {
  const c = ChrFile.blank();
  assert.equal(c.hpCurrent, 8);
  assert.equal(c.hpBase, 8);
  assert.equal(c.strength, 10);
  assert.equal(c.name, '');
  assert.deepEqual(c.getInventory().filter((x) => x !== null), []);
  assert.deepEqual(c.getSpellBook(), { known: [], slots: [], memorized: [] });
  assert.deepEqual(c.getEffects(), []);
  c.name = 'Probeheld';
  c.setRaw('race', 2);
  c.setRaw('class', 1);
  c.setRaw('kit', 0x40000000);
  c.setRaw('gender', 2);
  c.setRaw('alignment', 0x21);
  c.strength = 16;
  c.dexterity = 17;
  c.constitution = 15;
  c.intelligence = 18;
  c.wisdom = 12;
  c.charisma = 9;
  const buf = c.toArrayBuffer();
  const back = ChrFile.parse(buf);
  assert.equal(back.name, 'Probeheld');
  assert.equal(back.get('race'), 2);
  assert.equal(back.get('class'), 1);
  assert.equal(back.get('gender'), 2);
  assert.equal(back.get('alignment'), 0x21);
  assert.equal(back.strength, 16);
  assert.equal(back.intelligence, 18);
});

test('Speichern entfernt Gift, Verlangsamung und Betäubung samt Symbol und Klang, sonst nichts', () => {
  const chr = ChrFile.blank();
  const sections = (chr as unknown as { loadSections(): { effects: Uint8Array[] } }).loadSections();
  const eff = (type: number, timing: number, parent: string) => {
    const raw = new Uint8Array(264);
    const v = new DataView(raw.buffer);
    v.setUint32(0x08, type, true);
    v.setUint32(0x1c, timing, true);
    for (let i = 0; i < parent.length; i++) raw[0x8c + i] = parent.charCodeAt(i);
    return raw;
  };
  sections.effects.push(
    eff(40, 4096, 'SPWI312'), // Verlangsamen
    eff(142, 4096, 'SPWI312'), // sein Statussymbol
    eff(174, 7, 'SPWI312'), // sein Klang
    eff(25, 1, 'SPIN999'), // Gift
    eff(45, 9, ''), // Betäubung ohne Quelle
    eff(142, 4096, 'SPWI412'), // Symbol eines anderen Zaubers: bleibt
    eff(40, 2, 'RING99'), // Verlangsamung nur solange getragen: bleibt
    eff(233, 9, ''), // Fertigkeit: bleibt
  );
  ((chr as unknown) as { structureDirty: boolean }).structureDirty = true;
  chr.prepareForSave();
  const left = chr.getEffects().map((e) => e.type);
  assert.deepEqual(left, [142, 40, 233]);
  assert.equal(chr.clearHarmfulEffects(), 0, 'zweiter Durchlauf findet nichts mehr');
  // und die Datei bleibt lesbar
  assert.equal(ChrFile.parse(chr.toArrayBuffer()).getEffects().length, 3);
});

test('Dual-Class setzen und löschen nimmt die Waffenfertigkeiten mit', () => {
  const c = ChrFile.parse(raw());
  c.setProficiencies([{ id: 90, first: 3, second: 0 }]);
  assert.equal(c.dualFrom, 0);
  c.setDualFrom(0x40);
  assert.equal(c.isDualClass, true);
  assert.equal(c.dualFrom, 0x40);
  assert.deepEqual(c.getProficiencies(), [{ id: 90, first: 3, second: 0 }]);
  c.setProficiencies([{ id: 90, first: 3, second: 2 }]);
  c.setDualFrom(0x10);
  assert.deepEqual(c.getProficiencies(), [{ id: 90, first: 3, second: 2 }]);
  c.setDualFrom(0);
  assert.equal(c.isDualClass, false);
  assert.deepEqual(c.getProficiencies(), [{ id: 90, first: 3, second: 0 }]);
  const again = ChrFile.parse(c.toArrayBuffer());
  assert.equal(again.dualFrom, 0);
});
