import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dbCount, dbGames, dbItem, dbRows } from '../src/item-db.js';
import { itemAvailability } from '../src/item-games.js';
import { dbStats } from '../src/item-db-stats.js';
import { allowedSlots, defaultQuantity } from '../src/item-slots.js';
import { restriction, unusableFor } from '../src/item-usage.js';
import { ITEM_SLOT } from '../src/schema.js';

test('Datenbank aus den Spieldateien: Umfang und Stichproben', () => {
  assert.ok(dbCount() > 2900, `${dbCount()} Codes`);
  assert.equal(dbItem('BAG02')?.name, 'Edelsteinbeutel');
  assert.equal(dbItem('BAG02')?.type, 36);
  assert.ok(dbItem('MISC16')?.name);
  assert.equal(dbRows('nicht-da').length, 0);
});

test('Plätze richten sich nach der Art des Gegenstands', () => {
  assert.ok(allowedSlots('RING06').includes(ITEM_SLOT.FINGER1));
  assert.ok(allowedSlots('SW1H01').includes(ITEM_SLOT.QUICK_WEAPON1));
  assert.ok(allowedSlots('CLCK01').includes(ITEM_SLOT.BACK));
  assert.ok(allowedSlots('CLCK09').includes(ITEM_SLOT.BODY), 'Zauberrobe ist Rüstung');
  assert.ok(!allowedSlots('CLCK09').includes(ITEM_SLOT.BACK));
  assert.ok(!allowedSlots('BAG02').includes(ITEM_SLOT.HEAD), 'Beutel nur im Rucksack');
  assert.equal(defaultQuantity('POTN08') > 0, true);
  assert.equal(defaultQuantity('SW1H01'), 0);
});

test('Verfügbarkeit nach den Spieldateien', () => {
  const g = dbGames('BAG02');
  assert.ok(g?.bg1 && g.bg2);
  assert.equal(itemAvailability('BAG02', 'BG1'), 'yes');
  assert.equal(itemAvailability('BAG02', 'BG2'), 'yes');
});

test('Sperren nach Klasse, Rasse und Gesinnung stammen aus den Spieldateien', () => {
  assert.equal(restriction('LEAT08', { classId: 16 }), 'Klasse', 'Jaheira (Kämpferin/Druidin) legte die Schattenrüstung ab');
  assert.equal(restriction('BOOT02', { classId: 16 }), 'Klasse');
  assert.equal(restriction('PLAT06', { classId: 16 }), null, 'den Ankheg-Panzer darf sie tragen');
  assert.equal(restriction('PLAT06', { classId: 1 }), 'Klasse');
  assert.equal(restriction('ZZZZ99', { classId: 1 }), null, 'unbekannt: keine Warnung');
  // Robe der guten Erzmagier: nicht für Böse und Neutrale. Gesinnung 0x11 = rechtschaffen gut, 0x13 = rechtschaffen böse
  assert.equal(restriction('CLCK15', { classId: 1, alignment: 0x11 }), null);
  assert.equal(restriction('CLCK15', { classId: 1, alignment: 0x13 }), 'Gesinnung');
  assert.equal(restriction('CLCK15', { classId: 1, alignment: 0x22 }), 'Gesinnung');
  assert.equal(restriction('CLCK16', { classId: 1, alignment: 0x22 }), null, 'Robe der neutralen Erzmagier');
  assert.equal(unusableFor('CLCK16', 1, { alignment: 0x11 }), true);
});

test('Werte aus den Spieldateien: Rüstungsklasse, Trefferpunkte, Widerstände, Zauberplätze', () => {
  assert.equal(dbStats('CHAN01')?.acSet, 5);
  assert.match(dbStats('CHAN01')?.acVs ?? '', /RK \+2 gegen Hiebwaffen/);
  assert.equal(dbStats('PLAT09')?.acSet, 1, 'die Schätzung nach dem Namen sagte 3');
  assert.equal(dbStats('HELM20')?.hpPct, 10);
  assert.equal(dbStats('HELM07')?.hp, 5);
  assert.equal(dbStats('HELM04')?.res?.['Feuer'], 20);
  assert.equal(dbStats('AMUL14')?.save, 1);
  assert.equal(dbStats('AMUL16')?.wizard?.[2], '+1');
  assert.equal(dbStats('BELT10')?.res?.['Geschosse'], 25);
});

test('Fähigkeiten der Gegenstände heißen wie die Zauber im Spiel', () => {
  assert.ok(dbStats('AX1H07')?.uses?.includes('Magie bannen (1×/Tag)'));
  assert.ok(dbStats('SW1H31')?.uses?.includes('Sonnenstrahl (1×/Tag)'));
  assert.ok(dbStats('AMUL15')?.uses?.[0]?.startsWith('Schild ('));
});
