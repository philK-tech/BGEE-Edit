import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { areaName } from '../src/area-names.js';
import { spellName } from '../src/spell-names.js';
import { GameFile } from '../src/game.js';
import { openArchive } from '../src/archive.js';
import { allowedSlots, defaultQuantity } from '../src/item-slots.js';
import { ITEM_SLOT } from '../src/schema.js';
import { itemCodeByName, uniqueItems } from '../src/item-names.js';

const load = (name: string): ArrayBuffer => {
  const b = readFileSync(`test/fixtures/${name}`);
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};
const gamOf = (file: string): GameFile => {
  if (!file.endsWith('.zip')) return GameFile.parse(load(file));
  const a = openArchive(load(file));
  return GameFile.parse(a.entries.get(a.gamName)!.slice().buffer as ArrayBuffer);
};

test('Zaubernamen aus der Lua-Tabelle', () => {
  assert.equal(spellName('SPWI112'), 'Magic Missile');
  assert.equal(spellName('spwi304'), 'Fireball');
  assert.equal(spellName('SPPR607'), 'Heal');
  assert.equal(spellName('NOPE'), undefined);
});

test('Gebietsnamen je Spiel, BD-Codes immer', () => {
  assert.match(areaName('AR2600', 'BG1')!, /Candlekeep/);
  assert.equal(areaName('AR2600', 'BG2'), 'Thetyr Wood'); // BG2 nutzt dieselben Codes anders
  assert.equal(areaName('AR2600', 'unknown'), undefined);
  assert.match(areaName('BD4000', 'BG2')!, /Dragonspear/);
});

test('Spiel-Erkennung an den Beispieldateien', () => {
  assert.equal(gamOf('bg1-classic.gam').detectGame(), 'BG1');
  assert.equal(gamOf('bg2-classic.gam').detectGame(), 'BG2');
  assert.equal(gamOf('ee.gam').detectGame(), 'BG1'); // Steam-Save: BG1:EE, Gebiet AR0125 (Temple of Bhaal)
  assert.equal(gamOf('ipad-prolog.zip').detectGame(), 'BG1');
  assert.equal(gamOf('ipad-kapitel1.zip').detectGame(), 'BG1');
  const ee = gamOf('ee.gam');
  assert.equal(ee.currentArea, 'AR0125');
  assert.match(areaName(ee.currentArea, ee.detectGame())!, /Temple of Bhaal/);
  assert.match(areaName(gamOf('ipad-prolog.zip').masterArea, 'BG1')!, /Candlekeep/);
});

test('Zauber werden aus Speicherständen gelesen und benannt', () => {
  const g = gamOf('bg2-classic.gam');
  const known = g.characters[0]!.cre.getKnownSpells();
  assert.equal(known.length, 7);
  assert.ok(known.every((k) => k.resref.length > 0));
  const mem = g.characters[0]!.cre.getMemorizedSpells();
  assert.equal(mem.length, 45);
  const names = gamOf('ee.gam').characters.flatMap((c) => c.cre.getKnownSpells()).map((k) => spellName(k.resref)).filter(Boolean);
  assert.ok(names.length > 100, `nur ${names.length} bekannte Zauber benannt`);
});

test('Slot-Heuristik: Präfix bestimmt die passenden Plätze, Rucksack passt immer', () => {
  assert.ok(allowedSlots('RING06').includes(ITEM_SLOT.FINGER1));
  assert.ok(!allowedSlots('RING06').includes(ITEM_SLOT.NECK));
  assert.ok(allowedSlots('AMUL14').includes(ITEM_SLOT.NECK));
  assert.ok(allowedSlots('SW1H01').includes(ITEM_SLOT.QUICK_WEAPON1));
  assert.ok(allowedSlots('IAX1H01').includes(ITEM_SLOT.QUICK_WEAPON2)); // "I"-Variante
  assert.ok(allowedSlots('UNBEKANNT').every((i) => i >= ITEM_SLOT.INVENTORY_FIRST));
  assert.ok(allowedSlots('POTN08').includes(ITEM_SLOT.INVENTORY_FIRST));
  assert.equal(defaultQuantity('POTN08'), 1);
  assert.equal(defaultQuantity('SW1H01'), 0);
});

test('Umkehrsuche nach Name und Vorschlagsliste', () => {
  assert.equal(itemCodeByName('potion of healing'), 'POTN08');
  const list = uniqueItems();
  assert.ok(list.length > 700);
  assert.equal(new Set(list.map((x) => x[1])).size, list.length); // keine doppelten Namen
});

test('Waffenfertigkeiten aus Effekten lesen und schreiben', async () => {
  const { GameFile: GF } = await import('../src/game.js');
  const g = GF.parse(load('ee.gam'));
  const xan = g.characters[0]!.cre;
  const profs = xan.getProficiencies();
  assert.ok(profs.length >= 3);
  assert.ok(profs.some((p) => p.id === 89 && p.first === 2)); // Bastardschwert 2
  assert.equal(xan.isDualClass, false);

  // Dual-Class: beide Klassen stecken in einem Byte.
  const imoen = g.characters.find((c) => c.cre.isDualClass)!.cre;
  const ip = imoen.getProficiencies();
  assert.ok(ip.some((p) => p.first > 0 && p.second > 0), 'Dual-Class hat Werte in beiden Klassen');

  // Ändern und wieder einlesen.
  xan.setProficiencies([{ id: 89, first: 5, second: 0 }, { id: 96, first: 3, second: 0 }, { id: 90, first: 0, second: 0 }]);
  const back = GF.parse(g.toArrayBuffer()).characters[0]!.cre;
  const after = back.getProficiencies();
  assert.deepEqual(after.map((p) => [p.id, p.first]), [[89, 5], [96, 3]]); // 0-Werte entfallen
  // Andere Effekte bleiben erhalten.
  const before = GF.parse(load('ee.gam')).characters[0]!.cre.getEffects().filter((e) => e.type !== 0xe9).length;
  assert.equal(back.getEffects().filter((e) => e.type !== 0xe9).length, before);
});

test('Klassisches BG1 nutzt die Fertigkeits-Bytes im Kopf', async () => {
  const { GameFile: GF } = await import('../src/game.js');
  const { LEGACY_PROFICIENCIES } = await import('../src/ids.js');
  const g = GF.parse(load('bg1-classic.gam'));
  const pc = g.characters[0]!.cre;
  assert.equal(pc.getProficiencies().length, 0); // keine Effekte
  assert.equal(pc.getLegacyProficiency('profBows'), 2);
  pc.setLegacyProficiency('profBows', 4);
  const back = GF.parse(g.toArrayBuffer()).characters[0]!.cre;
  assert.equal(back.getLegacyProficiency('profBows'), 4);
  assert.equal(LEGACY_PROFICIENCIES.length, 15);
});

test('Kill-Statistik aus dem Charinfo-Block', async () => {
  const { GameFile: GF } = await import('../src/game.js');
  const g = GF.parse(load('ee.gam'));
  const st = g.getStats(g.characters[0]!);
  assert.ok(st.killsTotal > 0, `keine Kills gelesen: ${JSON.stringify(st)}`);
  assert.ok(st.killsXpTotal >= st.killsTotal);
  assert.equal(st.hoursInParty, 0); // der Spielercharakter hat keine Beitrittszeit
  // Ein Begleiter hat eine plausible Gruppenzeit (kleiner als die Spielzeit).
  const companion = g.characters.filter((c) => c.inParty).map((c) => g.getStats(c)).find((x) => x.hoursInParty > 0);
  assert.ok(companion, 'kein Begleiter mit Gruppenzeit');
  assert.ok(companion!.hoursInParty < g.hoursPlayed, `${companion!.hoursInParty} >= ${g.hoursPlayed}`);
});
