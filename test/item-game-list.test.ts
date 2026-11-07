import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BG1_ONLY, BG2_ONLY, onlyInGame } from '../src/item-game-list.js';
import { itemAvailability } from '../src/item-games.js';

test('Spielzuordnung nach der Wiki-Liste aus den Spieldateien', () => {
  assert.equal(onlyInGame('CARSOMYR'), 'bg2');
  assert.equal(onlyInGame('SW1H78'), 'bg1');
  assert.equal(onlyInGame('BDSW1H01'), 'bg1'); // Siege of Dragonspear
  assert.equal(onlyInGame('OHDSW03'), 'bg2'); // EE-Begleiter BG2
  assert.equal(onlyInGame('OHSW1H51'), null); // gibt es in beiden
  assert.equal(onlyInGame('HELM07'), null); // Helm von Balduran in beiden
  assert.equal(onlyInGame('BAG05'), null); // Munitionsgürtel: früher fälschlich "nur BG2"
  for (const c of BG1_ONLY) assert.ok(!BG2_ONLY.has(c), c);
});

test('Verfügbarkeit: Gegenstand des anderen Spiels gilt als nicht vorhanden', () => {
  assert.equal(itemAvailability('CARSOMYR', 'BG1'), 'no');
  assert.equal(itemAvailability('BDSW1H01', 'BG2'), 'no');
  assert.equal(itemAvailability('CARSOMYR', 'BG2'), 'yes');
  assert.equal(itemAvailability('HELM21', 'BG1'), 'no'); // im Test vom Spiel entfernt
  assert.equal(itemAvailability('RING08', 'BG1'), 'yes');
  assert.equal(itemAvailability('AMUL24', 'BG1'), 'yes'); // gibt es laut Spieldateien in beiden Spielen
});
