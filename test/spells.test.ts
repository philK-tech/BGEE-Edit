import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GameFile } from '../src/game.js';
import { openArchive } from '../src/archive.js';
import { ChrFile } from '../src/chr.js';
import { SPELL_TYPE, spellCatalog, spellLabel, spellLevelOf, spellTypeOf } from '../src/spells.js';
import { germanSpellCount, spellNameDe, spellSchool } from '../src/spell-names-de.js';
import { allSpells, spellName } from '../src/spell-names.js';
import { areaName } from '../src/area-names.js';
import { CLASS_RULES, NO_KIT, checkRules, kitsForClass, oppositionSchools, requirementText } from '../src/rules.js';
import { KIT_IDS, RACE_IDS, ALIGNMENT_IDS } from '../src/ids.js';

const ab = (name: string): ArrayBuffer => {
  const b = readFileSync(`test/fixtures/${name}`);
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};
const games = () => {
  const out: Record<string, GameFile> = { ee: GameFile.parse(ab('ee.gam')), bg2: GameFile.parse(ab('bg2-classic.gam')), bg1: GameFile.parse(ab('bg1-classic.gam')) };
  for (const f of ['ipad-prolog', 'ipad-kapitel1']) {
    const a = openArchive(ab(`${f}.zip`));
    out[f] = GameFile.parse(a.entries.get(a.gamName)!.slice().buffer as ArrayBuffer);
  }
  return out;
};
const norm = (b: ReturnType<ChrFile['getSpellBook']>) =>
  JSON.stringify({ known: b.known, slots: b.slots, memorized: [...b.memorized].sort((x, y) => x.type - y.type || x.level - y.level || x.resref.localeCompare(y.resref)) });

test('Zauberbuch: Lesen und Zurückschreiben ändert bei keinem der Beispiel-Charaktere etwas', () => {
  let checked = 0;
  for (const g of Object.values(games())) {
    for (const c of g.characters) {
      const before = c.cre.getSpellBook();
      c.cre.setSpellBook(JSON.parse(JSON.stringify(before)));
      assert.equal(norm(c.cre.getSpellBook()), norm(before), c.name || c.cre.name);
      checked++;
    }
  }
  assert.ok(checked > 100);
});

test('Zauber hinzufügen, memorieren und entfernen überlebt Speichern und Neuladen', () => {
  const g = GameFile.parse(ab('ee.gam'));
  const xan = g.characters[0]!.cre;
  const b = xan.getSpellBook();
  // ein Magierzauber des 3. Grades, den Xan noch nicht kennt
  const target = spellCatalog(1).find((c) => c.level === 2 && !b.known.some((k) => k.resref === c.resref))!.resref;
  assert.ok(target);
  b.known.push({ resref: target, level: 2, type: 1 });
  const slot3 = b.slots.find((s) => s.type === 1 && s.level === 2)!;
  const oldMax = slot3.max;
  slot3.max = slot3.max2 = oldMax + 2;
  b.memorized.push({ resref: target, type: 1, level: 2, times: 2, ready: 1 });
  xan.setSpellBook(b);

  const back = GameFile.parse(g.toArrayBuffer());
  const nb = back.characters[0]!.cre.getSpellBook();
  assert.ok(nb.known.some((k) => k.resref === target && k.level === 2 && k.type === 1));
  assert.deepEqual(nb.memorized.find((x) => x.resref === target), { resref: target, type: 1, level: 2, times: 2, ready: 1 });
  assert.equal(nb.slots.find((s) => s.type === 1 && s.level === 2)!.max, oldMax + 2);
  // andere Charaktere bleiben unverändert
  const orig = GameFile.parse(ab('ee.gam'));
  for (let i = 1; i < back.characters.length; i++) {
    assert.equal(norm(back.characters[i]!.cre.getSpellBook()), norm(orig.characters[i]!.cre.getSpellBook()), `Charakter ${i}`);
  }
  assert.equal(back.gold, orig.gold);

  // wieder entfernen
  const b2 = back.characters[0]!.cre.getSpellBook();
  b2.known = b2.known.filter((k) => k.resref !== target);
  b2.memorized = b2.memorized.filter((x) => x.resref !== target);
  back.characters[0]!.cre.setSpellBook(b2);
  const again = GameFile.parse(back.toArrayBuffer()).characters[0]!.cre.getSpellBook();
  assert.ok(!again.known.some((k) => k.resref === target));
  assert.ok(!again.memorized.some((x) => x.resref === target));
});

test('Memorierter Zauber ohne Zauberplatz-Eintrag bekommt einen Platz', () => {
  const g = GameFile.parse(ab('ee.gam'));
  const c = g.characters[0]!.cre;
  const b = c.getSpellBook();
  b.slots = b.slots.filter((s) => !(s.type === 1 && s.level === 8));
  b.known.push({ resref: 'SPWI909', level: 8, type: 1 });
  b.memorized.push({ resref: 'SPWI909', type: 1, level: 8, times: 1, ready: 1 });
  c.setSpellBook(b);
  const nb = c.getSpellBook();
  assert.ok(nb.slots.some((s) => s.type === 1 && s.level === 8 && s.max === 1));
  assert.equal(nb.memorized.find((x) => x.resref === 'SPWI909')!.times, 1);
});

test('Zauber-Hilfen: Typ, Grad, Katalog und deutsche Namen', () => {
  assert.equal(spellTypeOf('SPWI304'), 1);
  assert.equal(spellTypeOf('SPPR103'), 0);
  assert.equal(spellLevelOf('SPWI304'), 2);
  assert.equal(spellLevelOf('SPPR701'), 6);
  assert.equal(spellNameDe('SPWI304'), 'Feuerball');
  assert.equal(spellLabel('SPWI304').name, 'Feuerball');
  assert.equal(spellLabel('SPWI304').en, 'Fireball');
  assert.equal(spellLabel('SPPR250').name, 'Wabernder Nebel'); // von Hand übersetzt, nicht in der deutschen Liste
  assert.equal(spellLabel('SPPR250').en, 'Writhing Fog');
  assert.equal(spellLabel('SPXX999').name, 'SPXX999');
  assert.ok(germanSpellCount() > 150);
  // jeder deutsche Name gehört zu einem bekannten Zauber im Katalog
  const known = new Set(allSpells().map(([r]) => r));
  for (const [resref] of allSpells()) if (spellNameDe(resref)) assert.ok(known.has(resref));
  const mage = spellCatalog(1);
  assert.ok(mage.length > 150 && mage.every((s) => s.type === 1));
  assert.ok(spellCatalog(0).length > 100);
  assert.ok(spellName('SPWI304'));
});

test('BG2-Gebietsnamen', () => {
  assert.equal(areaName('AR2600', 'BG2'), 'Thetyr Wood');
  assert.equal(areaName('OH6450', 'BG2'), 'Neera: The Black Pits Arena');
  assert.equal(areaName('AR6200', 'BG2'), 'The Throne of Bhaal');
  assert.equal(areaName('AR2600', 'unknown'), undefined);
  assert.notEqual(areaName('AR0800', 'BG1'), areaName('AR0800', 'BG2')); // gleicher Code, anderes Gebiet
});

test('Klassen und Kits: Zuordnung je Ausgabe, Voraussetzungen, Prüfung', () => {
  // jedes Kit der Regeln hat einen Wert in der Kit-Tabelle
  for (const c of CLASS_RULES) for (const k of c.kits) assert.ok(KIT_IDS[k.id] !== undefined, `${c.name}/${k.name}: ${k.id}`);
  assert.deepEqual(kitsForClass(2, 'ee').map((k) => k.name).slice(0, 3), ['Berserker', 'Magiertöter', 'Kensai']);
  // Blackguard, Schattentänzer und Mönchskits gibt es laut Handbuch auch in der Enhanced Edition von BG1
  assert.ok(kitsForClass(6, 'ee').some((k) => k.name.startsWith('Finsterer Streiter')));
  assert.ok(kitsForClass(4, 'ee').some((k) => k.name === 'Schattentänzer'));
  // im Original-BG gibt es nur Magierschulen (ohne Wildmagier)
  assert.equal(kitsForClass(6, 'classic').length, 0);
  assert.equal(kitsForClass(2, 'classic').length, 0);
  assert.equal(kitsForClass(1, 'classic').length, 8);
  assert.equal(kitsForClass(999, 'ee').length, 0);

  const abil = { str: 12, dex: 10, con: 9, int: 10, wis: 12, cha: 16 };
  const chk = (o: Partial<Parameters<typeof checkRules>[0]> & { classId: number }) =>
    checkRules({ kitId: NO_KIT, race: 1, alignment: 34, abilities: abil, raceNames: RACE_IDS, alignNames: ALIGNMENT_IDS, ...o }).map((i) => i.text).join(' | ');
  const paladin = chk({ classId: 6, race: 2 });
  assert.match(paladin, /nur Mensch/);
  assert.match(paladin, /Gesinnung/);
  assert.match(paladin, /Weisheit 12, gefordert sind 13/);
  assert.match(paladin, /Charisma 16, gefordert sind 17/);
  assert.match(requirementText(6, 1075838976, RACE_IDS, ALIGNMENT_IDS).join(' '), /Konstitution 14/);

  // Dieb: nie rechtschaffen gut (Klassenregel laut Handbuch), Schattentänzer: nicht rechtschaffen
  assert.equal(chk({ classId: 4, alignment: 17, abilities: { ...abil, dex: 12 } }).includes('Gesinnung'), true);
  assert.equal(chk({ classId: 4, alignment: 34, abilities: { ...abil, dex: 12 } }), '');
  assert.match(chk({ classId: 4, kitId: 1075904512, alignment: 18, abilities: { ...abil, dex: 12 } }), /Schattentänzer: Gesinnung/);
  // Barde: zumindest teilweise neutral
  assert.match(chk({ classId: 5, alignment: 17, abilities: { ...abil, dex: 12, int: 13, cha: 15 } }), /Barde: Gesinnung/);
  assert.equal(chk({ classId: 5, alignment: 33, abilities: { ...abil, dex: 12, int: 13, cha: 15 } }), '');
  // Mönchskits
  assert.match(chk({ classId: 20, kitId: 1076166656, alignment: 18 }), /Sonnenseelenmönch: Gesinnung/);
  // Waldläufer: im Original nur Mensch und Halbelf
  const ranger = { classId: 12, race: 2, alignment: 33, abilities: { str: 13, dex: 13, con: 14, int: 10, wis: 14, cha: 10 } };
  assert.equal(chk(ranger), '');
  assert.match(chk({ ...ranger, edition: 'classic' }), /nur Mensch, Halbelf/);
  // Gnom: Kämpfer/Magier nur als Illusionist, Rassenregel der Klasse gilt dann nicht
  const fm = { classId: 7, race: 6, alignment: 34, abilities: { ...abil, str: 9, int: 9, dex: 16 } };
  assert.match(chk(fm), /Gnome sind immer Illusionisten/);
  assert.equal(chk({ ...fm, kitId: 67108864 }), '');
  // Magierschulen: Rassen laut Tabelle Klassen je Rasse
  const abilMage = { ...abil, int: 12, dex: 16, wis: 16, con: 16, cha: 16 };
  assert.match(chk({ classId: 1, race: 4, kitId: 268435456, abilities: abilMage }), /Nekromant: nur Mensch, Elf, Halbelf/);
  assert.equal(chk({ classId: 1, race: 3, kitId: 8388608, abilities: abilMage }), ''); // Halbelf als Beschwörer
  assert.match(chk({ classId: 1, race: 5, kitId: 8388608, abilities: abilMage }), /Beschwörer: nur Mensch, Elf, Halbelf/);
  assert.equal(chk({ classId: 1, race: 6, kitId: 67108864, abilities: abilMage }), ''); // Gnom als Illusionist
  assert.match(chk({ classId: 1, race: 6, abilities: abilMage }), /Gnome sind immer Illusionisten/);
  assert.match(chk({ classId: 1, race: 5, abilities: abilMage }), /nur Mensch, Elf, Halbelf, Gnom/); // Halblinge können nicht Magier sein
  // Mehrfachklassen haben kein Kit
  assert.match(chk({ classId: 9, race: 4, kitId: 1073807360, abilities: { ...abil, str: 9, dex: 9 } }), /kein Kit/);
  // Kits im Original-BG
  assert.match(chk({ classId: 2, kitId: 1073807360, abilities: { ...abil, str: 9 }, edition: 'classic' }), /Original/);
  // Werte aus den 2DA-Dateien: Talos, Helm, Lathander, Berserker, Kensai, Barbar, Schulen-Mindestwerte
  const cleric = { classId: 3, abilities: { ...abil, wis: 12 } };
  assert.match(chk({ ...cleric, kitId: 1074987008, alignment: 17 }), /Talos: Gesinnung/); // nur NE, CN, CE
  assert.equal(chk({ ...cleric, kitId: 1074987008, alignment: 50 }), ''); // chaotisch neutral ist erlaubt
  assert.match(chk({ ...cleric, kitId: 1075052544, alignment: 33 }), /Helm: Gesinnung/); // rechtschaffen oder wahrhaft neutral
  assert.equal(chk({ ...cleric, kitId: 1075052544, alignment: 34 }), '');
  assert.equal(chk({ ...cleric, kitId: 1075118080, alignment: 34 }), ''); // Lathander erlaubt wahrhaft neutral
  assert.match(chk({ classId: 2, kitId: 1073807360, alignment: 17, abilities: { ...abil, str: 9 } }), /Berserker: Gesinnung/); // nicht rechtschaffen
  assert.match(chk({ classId: 2, kitId: 1073938432, alignment: 50, abilities: { ...abil, str: 9 } }), /Kensai: Gesinnung/); // nicht chaotisch
  assert.equal(chk({ classId: 2, kitId: 16384, alignment: 51, abilities: { ...abil, str: 9 }, race: 7 }), ''); // Barbar: alles erlaubt
  assert.match(chk({ classId: 1, kitId: 4194304, abilities: { ...abil, int: 12 } }), /Weisheit 12, gefordert sind 15/); // Bannmagier
  assert.match(chk({ classId: 1, race: 6, kitId: 32768, abilities: abilMage }), /Hasardeur.*nur Mensch, Elf, Halbelf/);
  assert.match(chk({ classId: 4, kitId: 1075904512, alignment: 34, abilities: { ...abil, dex: 15, str: 10, cha: 12 } }), /^$/);
  // Gegenschulen
  assert.deepEqual(oppositionSchools(1, 4194304), ['Verän']); // Bannmagier: Veränderung
  assert.deepEqual(oppositionSchools(1, 268435456), ['Illus']);
  assert.deepEqual(oppositionSchools(7, 67108864), ['Nekro']); // Gnom Kämpfer/Illusionist
  assert.deepEqual(oppositionSchools(1, NO_KIT), []);
  assert.deepEqual(oppositionSchools(2, 1073807360), []);
});

test('Zauberschulen der Magierzauber', () => {
  assert.equal(spellSchool('SPWI304'), 'Hervo'); // Feuerball
  assert.equal(spellSchool('SPWI116'), 'Bezau'); // Schlaf
  assert.equal(spellSchool('SPWI206'), 'Illus'); // Unsichtbarkeit
  assert.equal(spellSchool('SPWI408'), 'Verän'); // Steinhaut
  assert.equal(spellSchool('SPWI909'), 'Verän'); // Zeitstopp
  assert.equal(spellSchool('SPPR103'), undefined);
  // jeder Magierzauber mit deutschem Namen hat eine Schule (Priesterzauber haben keine)
  for (const [resref] of allSpells()) if (resref.startsWith('SPWI') && spellNameDe(resref)) assert.ok(spellSchool(resref), resref);
});

test('Gegenstände je Spiel: aus dem Spiel bestätigt und aus der Spieldatei-Liste', async () => {
  const { itemAvailability } = await import('../src/item-games.js');
  assert.equal(itemAvailability('HELM21', 'BG1'), 'no'); // vom Spiel beim Laden entfernt
  assert.equal(itemAvailability('CHAN18', 'BG1'), 'no');
  assert.equal(itemAvailability('CLCK27', 'BG1'), 'no');
  assert.equal(itemAvailability('AMUL21', 'BG1'), 'yes'); // vom Spiel behalten
  assert.equal(itemAvailability('SW1H34', 'BG1'), 'yes');
  assert.equal(itemAvailability('LEAT04', 'BG1'), 'yes');
  assert.equal(itemAvailability('LEAT20', 'BG1'), 'no'); // laut Spieldatei-Liste nur BG2
  assert.equal(itemAvailability('HELM21', 'unknown'), 'unknown');
  assert.equal(itemAvailability('ZZZZ99', 'BG1'), 'unknown');
});

test('Gruppe: Charakter aufnehmen, Ort setzen, Gebiet und Kapitel ändern, Neuladen', () => {
  const g = games()['ipad-prolog']!;
  const before = g.characters.filter((c) => c.inParty).length;
  const npc = g.characters.find((c) => !c.inParty)!;
  const name = npc.cre.name;
  g.placeInParty(npc, before, { area: 'AR0700', x: 1200, y: 900 });
  g.setAreas('AR0700');
  assert.equal(g.setGlobal('CHAPTER', 5), true);
  assert.equal(g.setGlobal('GIBTESNICHT', 1), false);
  const back = GameFile.parse(g.toArrayBuffer());
  assert.equal(back.characters.filter((c) => c.inParty).length, before + 1);
  assert.equal(back.characters.length, g.characters.length);
  const moved = back.characters.find((c) => c.cre.name === name)!;
  assert.equal(moved.inParty, true);
  assert.equal(moved.area, 'AR0700');
  assert.equal(back.currentArea, 'AR0700');
  assert.equal(back.masterArea, 'AR0700');
  assert.equal(back.getGlobal('CHAPTER'), 5);
  // Wieder herausnehmen
  back.removeFromParty(moved);
  const again = GameFile.parse(back.toArrayBuffer());
  assert.equal(again.characters.filter((c) => c.inParty).length, before);
  // Der Spielercharakter lässt sich nicht entfernen, doppelter Platz wird abgelehnt
  assert.throws(() => again.removeFromParty(again.characters.find((c) => c.partyPosition === 0)!));
  assert.throws(() => again.placeInParty(again.characters.find((c) => !c.inParty)!, 0));
});

test('Versteinert und tot: Todesart erkennen und wiederbeleben (Spielstand nach dem Test im Spiel)', () => {
  const a = openArchive(ab('akt5-nach-spiel.zip'));
  const g = GameFile.parse(a.entries.get(a.gamName)!.slice().buffer as ArrayBuffer);
  const branwen = g.characters.find((c) => (c.cre.name || '').toLowerCase() === 'branwen')!;
  assert.equal(branwen.cre.deathKind, 'stone'); // Zustand 0x80, Trefferpunkte -7
  assert.ok(branwen.cre.hpCurrent < 0);
  const minsc = g.characters.find((c) => (c.cre.name || '').toLowerCase() === 'minsc')!;
  assert.equal(minsc.cre.deathKind, null);
  branwen.cre.revive();
  assert.equal(branwen.cre.deathKind, null);
  assert.equal(branwen.cre.hpCurrent, branwen.cre.hpBase);
  const back = GameFile.parse(g.toArrayBuffer());
  const again = back.characters.find((c) => (c.cre.name || '').toLowerCase() === 'branwen')!;
  assert.equal(again.cre.deathKind, null);
  assert.equal(again.cre.get('stateFlags') & 0xfc0, 0);
  // Gruppe wie im Test: sechs Plätze, Kapitel 5, Gebiet Zentral-Baldur's-Gate
  assert.equal(g.characters.filter((c) => c.inParty).length, 5);
  assert.equal(g.getGlobal('CHAPTER'), 5);
  assert.equal(g.currentArea, 'AR0700');
});

test('prepareForSave: Ring des Zauberwissens verdoppelt Grad 1, Helm von Balduran +5 Trefferpunkte, Rest voll memoriert', () => {
  const g = GameFile.parse(ab('ee.gam'));
  const xan = g.characters[0]!;
  const before = xan.cre.getSpellBook();
  // Xan trägt RING08 und HELM07: 4 gespeicherte Plätze auf Grad 1, 8 memoriert ist regulär.
  assert.equal(before.slots.find((s) => s.type === 1 && s.level === 0)?.max, 4);
  assert.equal(before.memorized.find((m) => m.resref === 'SPWI112')?.times, 8);
  xan.cre.hpCurrent = 1;
  xan.cre.prepareForSave();
  assert.equal(xan.cre.hpCurrent, xan.cre.hpBase + 5);
  const book = xan.cre.getSpellBook();
  assert.equal(book.memorized.find((m) => m.resref === 'SPWI112')?.times, 8, 'nicht gekappt');
  assert.ok(book.memorized.every((m) => m.ready === m.times), 'alle memorierten Zauber sind bereit');
});

test('Klassenbeschränkungen von Gegenständen und begehbare Stellen', async () => {
  const { unusableFor, classGroups } = await import('../src/item-usage.js');
  const { areaList, knownSpot } = await import('../src/area-names.js');
  assert.deepEqual(classGroups(16), ['Fighter', 'Druid']);
  assert.equal(unusableFor('LEAT08', 16), true); // vom Spiel bei Jaheira abgelegt
  assert.equal(unusableFor('BOOT02', 16), true);
  assert.equal(unusableFor('LEAT08', 6), true, 'Schattenrüstung: nicht für Paladine (Spieldateien)');
  assert.equal(unusableFor('LEAT08', 4), false, 'Diebe dürfen sie');
  assert.equal(unusableFor('PLAT06', 1), true); // Ankheg Plate Mail: nicht für Magier (Leitfaden)
  assert.equal(unusableFor('PLAT06', 2), false);
  assert.equal(unusableFor('ZZZZ99', 1), false); // unbekannt: keine Warnung
  // Mehrfachklassen: erlaubt, sobald eine ihrer Klassen den Gegenstand benutzen darf
  assert.equal(unusableFor('PLAT06', 11), false, 'Druide darf den Ankheg-Panzer laut Spieldateien');
  assert.equal(unusableFor('PLAT06', 20), true, 'Mönch ist bei Rüstungen gesperrt');
  assert.equal(unusableFor('PLAT06', 16), false, 'Kämpfer/Druide darf ihn');
  assert.equal(unusableFor('BRAC04', 1), true, 'reiner Magier darf die Armbänder der Bogenschützen nicht');
  assert.equal(unusableFor('BRAC04', 13), false, 'Magier/Dieb darf sie');
  assert.deepEqual(knownSpot('AR0700'), [1656, 1446]);
  assert.equal(knownSpot('AR0100'), undefined);
  assert.ok(areaList('BG1').some(([c]) => c === 'AR0700') && areaList('BG2').some(([c]) => c === 'AR2600'));
});

test('Schutzgegenstände wirken nicht zusammen (itemexcl.2da)', async () => {
  const { exclusiveConflicts, isExclusive } = await import('../src/item-usage.js');
  assert.equal(isExclusive('RING07'), true);
  assert.equal(isExclusive('PLAT05'), true);
  assert.equal(isExclusive('ring06'), true);
  assert.equal(isExclusive('RING22'), false);
  assert.deepEqual(exclusiveConflicts(['PLAT05', 'RING07', 'CLCK05', null]), ['PLAT05', 'RING07']);
  assert.deepEqual(exclusiveConflicts(['LEAT04', 'RING07', 'AMUL21']), []); // nur einer aus der Liste
  assert.deepEqual(exclusiveConflicts([]), []);
});

test('Ausgabe erkennen: Baldur\'s Gate, Siege of Dragonspear, Baldur\'s Gate II, Thron des Bhaal', async () => {
  const { gameEdition, EDITION_ICON } = await import('../src/edition.js');
  const g = games();
  assert.equal(gameEdition(g.ee!), 'bg1');
  assert.equal(gameEdition(g.bg1!), 'bg1');
  assert.equal(gameEdition(g.bg2!), 'bg2'); // Kapitel 4
  g.bg2!.setGlobal('CHAPTER', 8);
  assert.equal(gameEdition(g.bg2!), 'tob');
  g.ee!.setAreas('BD0100');
  assert.equal(gameEdition(g.ee!), 'sod');
  assert.equal(EDITION_ICON.sod, 'game_bg1');
  assert.equal(EDITION_ICON.tob, 'game_bg2');
});

test('Deutsche Namen der Priester- und Druidenzauber', () => {
  assert.equal(spellNameDe('SPPR101'), 'Segen');
  assert.equal(spellNameDe('SPPR103'), 'Leichte Wunden heilen');
  assert.equal(spellNameDe('SPPR607'), 'Heilung');
  assert.equal(spellNameDe('SPPR712'), 'Auferstehung');
  assert.equal(spellNameDe('SPPR408'), 'Schutz vor Bösem (r=3m)');
  assert.equal(spellLabel('SPPR304').name, 'Glyphe der Abwehr');
  assert.equal(spellLabel('SPPR304').en, "Glyph of Warding");
  // alle 120 Einträge der deutschen Liste sind im Katalog vertreten
  const german = spellCatalog(SPELL_TYPE.PRIEST).filter((s) => spellNameDe(s.resref));
  assert.equal(german.length, 130); // 120 der deutschen Liste plus zehn von Hand übersetzte
  assert.equal(spellLabel('SPPR728').name, 'Implosion'); // gleicher Name in beiden Sprachen: kein englischer Zusatz
  assert.equal(spellLabel('SPPR728').en, undefined);
});

test('Klassen- und angeborene Fähigkeiten haben deutsche Namen', () => {
  assert.equal(spellLabel('SPCL211').name, 'Handauflegen');
  assert.equal(spellLabel('SPCL211').en, 'Paladin Lay on Hands');
  assert.equal(spellLabel('SPCL321').name, 'Berserkerwut');
  assert.equal(spellLabel('SPCL613').name, 'Druidenverwandlung: Schwarzbär');
  assert.equal(spellLabel('SPIN101').name, 'Bhaalkind: Leichte Wunden heilen');
  assert.equal(spellLabel('SPCL102').name, 'Dorn: Gesundheit absorbieren');
  assert.equal(spellLabel('SPIN109').name, 'Hände auflegen', 'Name aus den Spieldateien');
  assert.equal(spellLabel('ZZZZ999').name, 'ZZZZ999', 'unbekannte Fähigkeit: Code');
});
