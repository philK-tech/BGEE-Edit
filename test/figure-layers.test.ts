import { test } from 'node:test';
import assert from 'node:assert/strict';
import { armorKind, dirFromYaw8, helmKey, idleFile, planFigure, shieldKey, type SpriteManifest } from '../src/figure-layers.js';
import { dbItems } from '../src/item-db.js';
import { ITEM_SLOT } from '../src/schema.js';
import type { ChrFile } from '../src/chr.js';

const man: SpriteManifest = {
  cell: [326, 408],
  bodies: { cloth: { file: 'a' }, plate: { file: 'b' }, chain: { file: 'c' } },
  layers: { helm: { file: 'h' }, helm_offen: { file: 'ho' }, helm_topf: { file: 'ht' }, helm_haube: { file: 'hh' }, shield: { file: 's' }, shield_round: { file: 'sr' }, sword_large: { file: 'w' }, mace: { file: 'm' } },
};

const cre = (slots: Record<number, string>, gender = 1) =>
  ({ get: () => gender, getInventory: () => Array.from({ length: 40 }, (_, i) => (slots[i] ? { resref: slots[i] } : null)) }) as unknown as ChrFile;

const first = (type: number, re?: RegExp) => dbItems().find((i) => i.type === type && (!re || re.test(i.name)));

test('Rüstungsart aus dem Namen', () => {
  assert.equal(armorKind('Plattenpanzer +1'), 'plate');
  assert.equal(armorKind('Kettenhemd'), 'chain');
  assert.equal(armorKind('Lederrüstung'), 'leather');
  assert.equal(armorKind('Robe des Erzmagiers'), 'robe');
  assert.equal(armorKind('Irgendwas'), 'cloth');
});

test('Blickrichtung 0 bis 7 aus dem Drehwinkel', () => {
  assert.equal(dirFromYaw8(0), 0);
  assert.equal(dirFromYaw8(Math.PI / 2), 2);
  assert.equal(dirFromYaw8(Math.PI), 4);
  assert.equal(dirFromYaw8(-Math.PI / 4), 7);
});

test('Ohne Ausrüstung: nur der einfache Körper', () => {
  const p = planFigure(cre({}), man);
  assert.deepEqual(p, { body: 'cloth', layers: [] });
});

test('Helm, Schild und Waffe werden als Ebenen gewählt, Reihenfolge Schild, Waffe, Helm', () => {
  const helm = first(7);
  const shield = first(12);
  const sword = first(20);
  assert.ok(helm && shield && sword);
  const p = planFigure(cre({ [ITEM_SLOT.HEAD]: helm.code, [ITEM_SLOT.SHIELD]: shield.code, [ITEM_SLOT.QUICK_WEAPON1]: sword.code }), man);
  assert.deepEqual(p.layers, [shieldKey(shield.name), 'sword_large', helmKey(helm.name)]);
});

test('Plattenrüstung wählt die Plattenbasis, fehlende Art fällt auf die nächste vorhandene zurück', () => {
  const plate = first(2, /platt/i);
  assert.ok(plate);
  assert.equal(planFigure(cre({ [ITEM_SLOT.BODY]: plate.code }), man).body, 'plate');
  const leather = first(2, /leder/i);
  assert.ok(leather);
  assert.equal(planFigure(cre({ [ITEM_SLOT.BODY]: leather.code }), man).body, 'chain');
});

test('Frau: weiblicher Körper, sonst männlicher Ersatz', () => {
  const m2: SpriteManifest = { ...man, bodies: { ...man.bodies, f_cloth: { file: 'fc' }, f_plate: { file: 'fp' } } };
  const plate = first(2, /platt/i);
  assert.equal(planFigure(cre({}, 2), m2).body, 'f_cloth');
  assert.equal(planFigure(cre({}, 1), m2).body, 'cloth');
  if (plate) assert.equal(planFigure(cre({ [ITEM_SLOT.BODY]: plate.code }, 2), m2).body, 'f_plate');
  assert.equal(planFigure(cre({}, 2), man).body, 'cloth');
});

test('Helm- und Schildform aus dem Namen', () => {
  assert.equal(helmKey('Helm mit Hörnern'), 'helm');
  assert.equal(helmKey('Topfhelm'), 'helm_topf');
  assert.equal(helmKey('Lederkappe'), 'helm_haube');
  assert.equal(helmKey('Stahlhelm'), 'helm_offen');
  assert.equal(shieldKey('Rundschild +1'), 'shield_round');
  assert.equal(shieldKey('Großschild'), 'shield');
});

test('Waffen ohne eigenes Bild nehmen den Streitkolben als Ersatz', () => {
  const mo = first(22);
  if (mo) assert.deepEqual(planFigure(cre({ [ITEM_SLOT.QUICK_WEAPON1]: mo.code }), man).layers, ['mace']);
});

test('Dateiname der Ruhebilder', () => {
  assert.equal(idleFile('layer_helm_cloth.webp', 0), 'layer_helm_cloth.webp');
  assert.equal(idleFile('layer_helm_cloth.webp', 2), 'layer_helm_cloth_i2.webp');
  assert.equal(idleFile('body_f_plate.webp', 3), 'body_f_plate_i3.webp');
});
