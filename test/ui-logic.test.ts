import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { baseKey, categoryHas, CATEGORIES, enchantTier, itemIconKey } from '../src/ui/icons.js';
import { record, S } from '../src/ui/state.js';
import { itemName, uniqueItems } from '../src/item-names.js';
import { ICON_DATA } from '../src/icon-data.generated.js';

const iconMap = JSON.parse(readFileSync('tools/icon_map.json', 'utf8')) as { icons: Record<string, [string, number, number]> };
const mapped = new Set(Object.keys(iconMap.icons));

test('Symbol-Zuordnung nach Präfix und Stichwort', () => {
  const k = (code: string) => itemIconKey(code, itemName(code));
  assert.equal(k('SW1H13'), 'sword'); // Xan's Moonblade
  assert.equal(k('SW2H01'), 'greatsword');
  assert.equal(k('SW1H07'), 'shortsword');
  assert.equal(k('SW1H20'), 'scimitar');
  assert.equal(k('ISW1H07'), 'shortsword'); // "I"-Variante
  assert.equal(k('AX1H04'), 'handaxe'); // Throwing Axe
  assert.equal(k('BLUN06'), 'morningstar');
  assert.equal(k('STAF01'), 'staff');
  assert.equal(k('STAF11'), 'staff_magic');
  assert.equal(k('BOW05'), 'shortbow');
  assert.equal(k('BOW03'), 'bow');
  assert.equal(k('XBOW01'), 'heavy_crossbow');
  assert.equal(k('AROW08'), 'arrow_fire');
  assert.equal(k('LEAT04'), 'armor_studded');
  assert.equal(k('CHAN01'), 'armor_chain');
  assert.equal(k('PLAT04'), 'armor_plate');
  assert.equal(k('CLCK19'), 'robe_arch'); // Robe of the Good Archmagi
  assert.equal(k('BOOT01'), 'boots_speed');
  assert.equal(k('RING06'), 'ring_signet'); // Ring of the Princes
  assert.equal(k('POTN08'), 'potion');
  assert.equal(k('POTN02'), 'potion_fire');
  assert.equal(k('POTN10'), 'potion_clear');
  assert.equal(k('SCRL1G'), 'scroll_fire');
  assert.equal(k('SCRL1H'), 'scroll_transmute'); // Hast
  assert.equal(k('SCRL10'), 'scroll_cursed'); // verfluchte Schriftrolle
  assert.equal(k('MISC17'), 'gem'); // Lynx Eye Gem, normaler Edelstein ohne Eigenschaften: generisches Symbol
  assert.equal(k('MISC07'), 'gold_pile');
  assert.equal(k('BAG03D'), 'case_scroll'); // Scroll Case
  assert.equal(k('GANZUNBEKANNT'), 'chest');
});

test('Alle Gegenstände der Liste bekommen ein Symbol, fast alle ein eigenes Bild', () => {
  const used = new Map<string, number>();
  for (const [code, name] of uniqueItems()) {
    const key = itemIconKey(code, name);
    used.set(key, (used.get(key) ?? 0) + 1);
    assert.ok(mapped.has(key) || baseKey(key) !== key || key.length > 0, code);
  }
  const uncovered = [...used].filter(([key]) => !mapped.has(key));
  const uncoveredItems = uncovered.reduce((n, [, c]) => n + c, 0);
  const total = [...used.values()].reduce((a, b) => a + b, 0);
  // Ohne Bild bleibt nur das Emoji: erlaubt für seltene Gruppen (Munition ohne Bild, Köcher, Kugeln ...).
  assert.ok(uncoveredItems / total < 0.05, `zu viele Gegenstände ohne eigenes Bild: ${uncovered.map(([k, c]) => `${k}:${c}`).join(' ')}`);
});

test('Jeder Eintrag der Zuordnung hat eine Bilddatei', () => {
  for (const key of mapped) assert.ok(existsSync(`assets/icons/${key}.webp`), `assets/icons/${key}.webp fehlt (npm run icons?)`);
});

test('Kategorien erkennen feine Schlüssel über den Grundschlüssel', () => {
  const weapons = CATEGORIES.find((c) => c[0] === 'Waffen')![1];
  const potions = CATEGORIES.find((c) => c[0] === 'Tränke')![1];
  assert.ok(categoryHas(weapons, 'greatsword'));
  assert.ok(categoryHas(weapons, 'heavy_crossbow'));
  assert.ok(!categoryHas(weapons, 'potion'));
  assert.ok(categoryHas(potions, 'potion_fire'));
  assert.ok(categoryHas(null, 'irgendwas'));
});

test('Anreicherungsstufe: 0/1/2/3/5, kein eigenes +4', () => {
  assert.equal(enchantTier(undefined), 0);
  assert.equal(enchantTier('Long Sword'), 0);
  assert.equal(enchantTier('Long Sword +1'), 1);
  assert.equal(enchantTier('Plate Mail +2'), 2);
  assert.equal(enchantTier('Shield +3'), 3);
  assert.equal(enchantTier('Sword of Balduran +4'), 5); // kein eigenes +4, rundet auf 5
  assert.equal(enchantTier('Celestial Fury +5'), 5);
  assert.equal(enchantTier('Ring of Protection +2'), 2); // Text egal, nur die Zahl zählt
});


test('Änderungsprotokoll: Ausgangswert bleibt erhalten, Rücksprung löscht den Eintrag', () => {
  S.changes.clear();
  record('a', 'Xan: Stärke', 19, 20);
  record('a', 'Xan: Stärke', 20, 22);
  assert.deepEqual(S.changes.get('a'), { label: 'Xan: Stärke', from: '19', to: '22' });
  record('a', 'Xan: Stärke', 22, 19);
  assert.equal(S.changes.has('a'), false);
  record('b', 'Gold', 'leer', 'Ring');
  assert.equal(S.changes.size, 1);
  S.changes.clear();
});

test('Neue Symbole werden ohne Codeänderung erkannt, sobald ein Bild vorhanden ist', () => {
  const k = (code: string) => itemIconKey(code, itemName(code));
  const keys = ['case_scroll', 'ioun_white'];
  const saved = keys.map((x) => ICON_DATA[x]);
  // ohne Bild: Grundschlüssel
  for (const x of keys) delete ICON_DATA[x];
  try {
    assert.equal(k('BAG03D'), 'bag');
    assert.equal(k('HELM18'), 'gem'); // Pearly White Ioun Stone
    for (const x of keys) ICON_DATA[x] = 'x';
    assert.equal(k('BAG03D'), 'case_scroll');
    assert.equal(k('HELM18'), 'ioun_white');
  } finally {
    keys.forEach((x, i) => {
      if (saved[i] !== undefined) ICON_DATA[x] = saved[i]!;
      else delete ICON_DATA[x];
    });
  }
});

test('Alle Oberflächen- und Klassensymbole haben ein Bild', () => {
  const ui = ['str', 'dex', 'con', 'int', 'wis', 'cha', 'hp', 'xp', 'gold', 'skull', 'save', 'open', 'mage', 'priest', 'innate', 'star_full', 'star_empty', 'pin', 'party', 'settings', 'undo', 'warning', 'check', 'search', 'ac', 'thac0', 'resist'];
  for (const key of ui) assert.ok(existsSync(`assets/icons/${key}.webp`), key);
  for (let n = 1; n <= 20; n++) assert.ok(existsSync(`assets/icons/class_${n}.webp`), `class_${n}`);
});

test('Gegenstände mit neuen Symbolen: Ioun-Steine, Behälter, Schleuderkugeln, normale Edelsteine generisch', () => {
  const k = (code: string) => itemIconKey(code, itemName(code));
  assert.equal(k('MISC20'), 'gem'); // Bloodstone, normaler Edelstein ohne Eigenschaften
  assert.equal(k('MISC19'), 'gem'); // Turquoise
  assert.equal(k('MISC42'), 'gem'); // Diamond
  assert.equal(k('HELM24'), 'ioun_obsidian');
  assert.equal(k('BAG02D'), 'bag_gem');
  assert.equal(k('BAG06B'), 'case_potion');
  assert.equal(k('BULL01'), 'bullet');
  assert.equal(k('RODS01'), 'rod');
  assert.equal(k('BLUN01'), 'club');
  assert.equal(k('SW1H43'), 'katana');
});

test('Pläne für neue Symbolblätter: Zaubersymbole (9 x 6) und Reiter-Symbole (5 x 2)', () => {
  const map = JSON.parse(readFileSync('tools/icon_map.json', 'utf8')) as { planned: Record<string, string[]> };
  assert.equal(map.planned['spells']!.length, 54);
  assert.equal(map.planned['tabs']!.length, 10);
  for (const key of map.planned['spells']!) assert.ok(existsSync(`assets/icons/${key}.webp`), `Zaubersymbol ${key} fehlt`);
});

test('Zauberart: jedes Zaubersymbol hat eine Einstufung, alle Symbole der Regeln sind erfasst', async () => {
  const { spellKind, SPELL_KIND_KEYS, spellIconKey } = await import('../src/spell-icons.js');
  assert.equal(SPELL_KIND_KEYS.length, 85);
  for (const key of SPELL_KIND_KEYS) assert.ok(existsSync(`assets/icons/${key}.webp`), `Bild für ${key} fehlt`);
  assert.equal(spellKind(spellIconKey('Fireball', 'mage')), 'damage');
  assert.equal(spellKind(spellIconKey('Haste', 'mage')), 'buff');
  assert.equal(spellKind(spellIconKey('Knock', 'mage')), 'other');
  assert.equal(spellKind('mage'), null, 'allgemeines Magiersymbol bleibt ohne Farbe');
  const kinds = new Set(SPELL_KIND_KEYS.map((k) => spellKind(k)));
  assert.deepEqual([...kinds].sort(), ['buff', 'damage', 'other']);
});

test('Pläne spells_red/spells_blue/spells_white passen zur Zauberart im Code und ergeben zusammen "spells"', async () => {
  const { SPELL_KIND_KEYS, spellKind } = await import('../src/spell-icons.js');
  const map = JSON.parse(readFileSync('tools/icon_map.json', 'utf8')) as { planned: Record<string, string[]> };
  const byKind = { damage: map.planned['spells_red']!, buff: map.planned['spells_blue']!, other: map.planned['spells_white']! };
  for (const [kind, keys] of Object.entries(byKind)) for (const key of keys) assert.equal(spellKind(key), kind, key);
  const together = [...byKind.damage, ...byKind.buff, ...byKind.other].sort();
  const later = new Set([...map.planned['spells_new_red']!, ...map.planned['spells_new_blue']!, ...map.planned['spells_new_white']!]);
  assert.deepEqual(together, SPELL_KIND_KEYS.filter((k) => !later.has(k)).sort());
});

test('Schutzzauber gelten nicht als Schadenszauber (Symbol und Farbe)', async () => {
  const { spellKind, spellIconKey } = await import('../src/spell-icons.js');
  for (const name of ['Protection From Fire', 'Protection From Cold', 'Protection From Petrification', 'Protection From Lightning']) {
    assert.equal(spellKind(spellIconKey(name, 'mage')), 'buff', name);
  }
  assert.equal(spellKind(spellIconKey('Fireball', 'mage')), 'damage');
  assert.equal(spellKind(spellIconKey('Flesh to Stone', 'mage')), 'damage');
});

test('Heilung und Aufhebung von Schäden sind blau, nicht rot', async () => {
  const { spellKind, spellIconKey } = await import('../src/spell-icons.js');
  for (const name of ['Remove Fear', 'Slow Poison', 'Neutralize Poison', 'Cure Disease', 'Remove Curse', 'Remove Paralysis', 'Freedom']) {
    assert.equal(spellKind(spellIconKey(name, 'priest')), 'buff', name);
  }
  assert.equal(spellKind(spellIconKey('Poison', 'priest')), 'damage');
  assert.equal(spellKind(spellIconKey('Symbol, Fear', 'priest')), 'damage');
});

test('Neue Zaubersymbole: Zuordnung, Zauberart und Pläne', async () => {
  const { spellKind, spellIconKey, SPELL_KIND_KEYS } = await import('../src/spell-icons.js');
  const map = JSON.parse(readFileSync('tools/icon_map.json', 'utf8')) as { planned: Record<string, string[]> };
  const cases: [string, string, string][] = [
    ['Blade Barrier', 'spell_blade_barrier', 'damage'],
    ['Implosion', 'spell_implosion', 'damage'],
    ['Globe of Blades', 'spell_globe_of_blades', 'damage'],
    ['Time Stop', 'spell_time_stop', 'buff'],
    ['Death Ward', 'spell_death_ward', 'buff'],
    ['Magic Resistance', 'spell_magic_resistance', 'buff'],
    ['Physical Mirror', 'spell_physical_mirror', 'buff'],
    ['Aura of Flaming Death', 'spell_flaming_aura', 'buff'],
    ['Limited Wish', 'spell_limited_wish', 'other'],
    ['Wish', 'spell_wish', 'other'],
    ['Infravision', 'spell_infravision', 'other'],
  ];
  for (const [name, key, kind] of cases) {
    assert.equal(spellIconKey(name, 'mage'), key, name);
    assert.equal(spellKind(key), kind, name);
  }
  const planKind = { spells_new_red: 'damage', spells_new_blue: 'buff', spells_new_white: 'other' } as const;
  for (const [plan, kind] of Object.entries(planKind)) {
    for (const key of map.planned[plan]!) {
      assert.equal(spellKind(key), kind, `${plan}: ${key}`);
      assert.ok(existsSync(`assets/icons/${key}.webp`), `Bild für ${key} fehlt`);
      assert.ok(SPELL_KIND_KEYS.includes(key));
    }
  }
  assert.equal(map.planned['spells_new_red']!.length + map.planned['spells_new_blue']!.length + map.planned['spells_new_white']!.length, 31);
});

test('Vertraute haben ein eigenes Symbol', () => {
  for (const key of ['fam_pseudodragon', 'fam_fairy', 'fam_ferret', 'fam_rabbit', 'fam_cat', 'fam_imp', 'fam_mephit', 'fam_quasit']) {
    assert.ok(existsSync(`assets/icons/${key}.webp`), key);
  }
  assert.equal(itemIconKey('FAMFAIR', undefined), 'fam_fairy');
  assert.equal(itemIconKey('FAMFERRE', 'Ferret Familiar'), 'fam_ferret');
});

test('Diagnose-Text: Version, unbekannte Gegenstände und Zauber ohne Namen', async () => {
  const { readFileSync } = await import('node:fs');
  const { GameFile } = await import('../src/game.js');
  const { diagnosticsText } = await import('../src/ui/party-views.js');
  const g = GameFile.parse(new Uint8Array(readFileSync('test/fixtures/ee.gam')).slice().buffer);
  const text = diagnosticsText(g, 'BALDUR.gam', 'Baldur’s Gate: Enhanced Edition', 'BG1');
  assert.match(text, /^BG:EE Editor \d/);
  assert.match(text, /Charaktere: \d+, Gruppe: 6/);
  assert.match(text, /Gegenstände ohne Namen: \d+/);
  assert.match(text, /Zauber ohne Namen: \d+/);
  assert.match(text, /Fähigkeiten ohne Namen/);
});
