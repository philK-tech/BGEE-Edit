import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GameFile } from '../src/game.js';
import { ChrFile, ChrFormatError } from '../src/chr.js';
import { ITEM_SLOT } from '../src/schema.js';

const load = (name: string): ArrayBuffer => {
  const b = readFileSync(`test/fixtures/${name}`);
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};
const diff = (a: ArrayBuffer, b: ArrayBuffer): number[] => {
  const x = new Uint8Array(a), y = new Uint8Array(b);
  const out: number[] = [];
  for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) out.push(i);
  return out;
};

test('BG1 klassisch (GAME V1.1): 6 in der Gruppe, 26 außerhalb, Werte plausibel', () => {
  const g = GameFile.parse(load('bg1-classic.gam'));
  assert.equal(g.version, 'V1.1');
  assert.equal(g.characters.filter((c) => c.inParty).length, 6);
  assert.equal(g.characters.length, 32);
  const pc = g.characters[0]!;
  assert.equal(pc.name, 'Palagorn');
  assert.equal(pc.cre.strength, 18);
  assert.deepEqual([pc.cre.hpCurrent, pc.cre.hpBase], [45, 45]);
  assert.equal(pc.cre.levels[0], 7);
  assert.equal(pc.cre.get('class'), 6); // Paladin
  assert.equal(g.reputation, 20);
});

test('BG2 klassisch (GAME V2.0): 6 + 17 Charaktere, Inventar und Effekte lesbar', () => {
  const g = GameFile.parse(load('bg2-classic.gam'));
  assert.equal(g.version, 'V2.0');
  assert.equal(g.characters.length, 23);
  assert.equal(g.gold, 115275);
  const pc = g.characters[0]!;
  assert.equal(pc.name, 'Palagorn');
  assert.equal(pc.cre.strength, 19);
  assert.equal(pc.cre.levels[0], 14);
  assert.equal(pc.cre.getInventory().filter(Boolean).length, 25);
  assert.equal(pc.cre.getEffects().length, 13);
  assert.ok(pc.cre.getInventory()[ITEM_SLOT.BODY] !== undefined);
});

for (const file of ['bg1-classic.gam', 'bg2-classic.gam']) {
  test(`${file}: unverändert exportiert = byteidentisch`, () => {
    const orig = load(file);
    assert.deepEqual(diff(orig, GameFile.parse(orig).toArrayBuffer()), []);
  });
}

test('BG2: Gold, STR und HP ändern berührt nur die erwarteten Bytes', () => {
  const orig = load('bg2-classic.gam');
  const g = GameFile.parse(orig);
  g.gold = 999999;
  const pc = g.characters[0]!;
  pc.cre.strength = 25;
  pc.cre.hpBase = 200;
  pc.cre.hpCurrent = 200;
  const out = g.toArrayBuffer();
  const changed = diff(orig, out);
  // Gold: 115275 = 0x1C24B -> 999999 = 0xF423F, 3 Bytes. STR 19 -> 25: 1 Byte. HP 68/73 -> 200: 2 Bytes.
  assert.ok(changed.length <= 6, `zu viele geänderte Bytes: ${changed.length}`);
  assert.ok(changed.length >= 4);
  const back = GameFile.parse(out);
  assert.equal(back.gold, 999999);
  assert.equal(back.characters[0]!.cre.strength, 25);
  assert.equal(back.characters[0]!.cre.hpCurrent, 200);
  // Alle anderen Charaktere bleiben unberührt.
  assert.equal(back.characters[1]!.cre.strength, 18);
});

test('Name des Spielercharakters wird im Charinfo-Block geändert', () => {
  const g = GameFile.parse(load('bg2-classic.gam'));
  g.setPlayerName(g.characters[0]!, 'Jürgen');
  const back = GameFile.parse(g.toArrayBuffer());
  assert.equal(back.characters[0]!.name, 'Jürgen');
  assert.throws(() => g.setPlayerName(g.characters[1]!, 'X'), ChrFormatError);
});

test('Kaputte Charakterliste wird erkannt', () => {
  const bad = new Uint8Array(load('bg2-classic.gam'));
  new DataView(bad.buffer).setUint32(0x20, 0x7fffffff, true);
  assert.throws(() => GameFile.parse(bad.buffer), ChrFormatError);
});

// ---------------------------------------------------------------- Gruppe verwalten

const AT = { area: 'AR0125', x: 900, y: 1000 };

test('Gruppe: Mitglied entfernen rückt lückenlos nach, Gefährte bleibt im Spielstand', () => {
  const g = GameFile.parse(load('ee.gam'));
  const victim = g.characters.find((c) => c.inParty && c.partyPosition === 2)!;
  const outBefore = g.outsiders().length;
  g.removeFromParty(victim);
  assert.equal(g.partySize, 5);
  assert.deepEqual(g.characters.filter((c) => c.inParty).map((c) => c.partyPosition).sort(), [0, 1, 2, 3, 4], 'lückenlos');
  const back = GameFile.parse(g.toArrayBuffer());
  assert.equal(back.partySize, 5);
  assert.equal(back.outsiders().length, outBefore + 1, 'der Entfernte steht jetzt bei den übrigen');
  assert.equal(back.characters.length, g.characters.length, 'nichts geht verloren');
});

test('Gruppe: der Spielercharakter lässt sich nicht entfernen', () => {
  const g = GameFile.parse(load('ee.gam'));
  assert.throws(() => g.removeFromParty(g.characters.find((c) => c.inParty && c.partyPosition === 0)!), RangeError);
});

test('Gruppe: Gefährte des Spiels aufnehmen, landet auf dem ersten freien Platz am angegebenen Ort', () => {
  const g = GameFile.parse(load('ee.gam'));
  g.removeFromParty(g.characters.find((c) => c.inParty && c.partyPosition === 5)!);
  const npc = g.outsiders()[0]!;
  g.joinParty(npc, AT);
  assert.equal(g.partySize, 6);
  assert.equal(npc.partyPosition, 5);
  const back = GameFile.parse(g.toArrayBuffer());
  const again = back.characters.filter((c) => c.inParty).find((c) => c.cre.name === npc.cre.name)!;
  assert.ok(again, 'in der neuen Datei in der Gruppe');
  assert.equal(again.area, AT.area);
  assert.deepEqual([back.placeOf(again).x, back.placeOf(again).y], [AT.x, AT.y]);
  assert.equal(back.characters.length, g.characters.length);
});

test('Gruppe: bei voller Gruppe wird nichts aufgenommen', () => {
  const g = GameFile.parse(load('ee.gam'));
  assert.equal(g.freePartyPosition(), null);
  assert.throws(() => g.joinParty(g.outsiders()[0]!, AT), /voll/);
  assert.throws(() => g.addCharacter(ChrFile.blank(), AT), /voll/);
});

test('Gruppe: .chr-Datei als neues Mitglied hinzufügen, Rundreise erhält Name, Werte und Ort', () => {
  const g = GameFile.parse(load('ee.gam'));
  g.removeFromParty(g.characters.find((c) => c.inParty && c.partyPosition === 4)!);
  const chr = ChrFile.blank();
  chr.name = 'Rundir';
  chr.strength = 18;
  const total = g.characters.length;
  const added = g.addCharacter(chr, AT);
  assert.equal(added.partyPosition, 5);
  assert.equal(g.characters.length, total + 1);
  const back = GameFile.parse(g.toArrayBuffer());
  assert.equal(back.partySize, 6);
  assert.equal(back.characters.length, total + 1);
  const found = back.characters.find((c) => c.name === 'Rundir')!;
  assert.ok(found && found.inParty);
  assert.equal(found.cre.strength, 18);
  assert.equal(found.area, AT.area);
  assert.deepEqual([back.placeOf(found).x, back.placeOf(found).y], [AT.x, AT.y]);
  // Der Rest bleibt unberührt: Gold, Variablen, Journal
  assert.equal(back.gold, g.gold);
  assert.equal(back.globalsCount, g.globalsCount);
  assert.equal(back.journalCount, g.journalCount);
  // zweite Rundreise ändert nichts mehr
  assert.equal(diff(back.toArrayBuffer(), new Uint8Array(back.toArrayBuffer()).slice().buffer).length, 0);
});

test('Gruppe: in dieser Sitzung neu aufgenommener Charakter lässt sich wieder ganz entfernen', () => {
  const g = GameFile.parse(load('ee.gam'));
  g.removeFromParty(g.characters.find((c) => c.inParty && c.partyPosition === 3)!);
  const total = g.characters.length;
  const chr = ChrFile.blank();
  chr.name = 'Probe';
  const added = g.addCharacter(chr, AT);
  g.removeFromParty(added);
  assert.equal(g.characters.length, total, 'kein Rest im Spielstand');
  assert.equal(g.partySize, 5);
  const back = GameFile.parse(g.toArrayBuffer());
  assert.equal(back.characters.some((c) => c.name === 'Probe'), false);
});

test('Gruppe: Ausgangsdatei und zweimal gespeicherte Datei sind gleich lang und lesbar (alle Beispieldateien)', () => {
  for (const f of ['ee.gam', 'bg2-classic.gam', 'bg1-classic.gam', 'new-party.gam']) {
    const g = GameFile.parse(load(f));
    g.removeFromParty(g.characters.find((c) => c.inParty && c.partyPosition === 5)!);
    const chr = ChrFile.blank();
    chr.name = 'Neu';
    g.addCharacter(chr, { area: g.currentArea, x: 500, y: 500 });
    const once = g.toArrayBuffer();
    const back = GameFile.parse(once);
    assert.equal(back.partySize, 6, f);
    assert.equal(back.toArrayBuffer().byteLength, once.byteLength, f);
  }
});

test('Gruppe: Mitglied als .chr exportieren, wieder lesbar, Werte und Name bleiben, wieder aufnehmbar', () => {
  const g = GameFile.parse(load('ee.gam'));
  const member = g.characters.find((c) => c.inParty && c.partyPosition === 2)!;
  const chrBuf = g.exportChr(member);
  const chr = ChrFile.parse(chrBuf);
  assert.equal(chr.strength, member.cre.strength);
  assert.equal(chr.get('class'), member.cre.get('class'));
  assert.equal(chr.getInventory().filter((i) => i).length, member.cre.getInventory().filter((i) => i).length);
  // Kopf: Signatur, Name, Schnellzugriff aus dem Charinfo-Datensatz
  const bytes = new Uint8Array(chrBuf);
  assert.equal(String.fromCharCode(...bytes.slice(0, 8)), 'CHR V2.0');
  assert.equal(new DataView(chrBuf).getUint32(0x28, true), 100);
  // wieder in eine Gruppe aufnehmen (erst Platz schaffen)
  g.removeFromParty(member);
  const again = g.addCharacter(chr, AT);
  assert.equal(again.cre.strength, member.cre.strength);
  const back = GameFile.parse(g.toArrayBuffer());
  assert.equal(back.partySize, 6);
});

test('equipment(): Widerstände, Immunitäten, Attribute und Tagesfähigkeiten aus der Gegenstandsliste', async () => {
  const { equipment } = await import('../src/equipment.js');
  const { ChrFile } = await import('../src/chr.js');
  const { ITEM_SLOT } = await import('../src/schema.js');
  const chr = ChrFile.blank();
  const put = (slot: number, resref: string) => {
    const inv = chr.getInventory();
    inv[slot] = { resref, qty1: 0, qty2: 0, qty3: 0, flags: 0 } as never;
    chr.setInventory(inv);
  };
  put(ITEM_SLOT.HEAD, 'HELM04'); // W+20 gg Kälte/Feuer/Elektrizität, RW+1
  put(ITEM_SLOT.WAIST, 'BELT07'); // Stärke 20
  put(ITEM_SLOT.FINGER1, 'RING39'); // Ring von Gaxx
  put(ITEM_SLOT.FINGER2, 'RING09'); // Handlungsfreiheit
  const eq = equipment(chr);
  assert.equal(eq.res['Feuer'], 20);
  assert.equal(eq.res['Kälte'], 20);
  assert.equal(eq.mr, 10);
  assert.ok(eq.imm.some((i) => i.what === 'Gift'));
  assert.ok(eq.imm.some((i) => i.what === 'Bewegungseinschränkungen'));
  assert.ok(eq.uses.some((u) => /Verbesserte Hast/.test(u.text)));
  assert.equal(eq.regen[0]?.text, '3 LP je Sekunde');
  assert.ok(eq.saveBonus >= 3, `Rettungswürfe ${eq.saveBonus}`);
  assert.equal(eq.str, 20);
});
