import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextLevelXp, raceMax, reputationInfo } from '../src/progression.js';

test('Erfahrung für die nächste Stufe: Einzelklassen und Mehrfachklassen', () => {
  assert.equal(nextLevelXp(2, [1]), 2000); // Kämpfer 1 → 2
  assert.equal(nextLevelXp(2, [8]), 250000);
  assert.equal(nextLevelXp(1, [7]), 90000); // Magier 7 → 8
  assert.equal(nextLevelXp(4, [9]), 160000); // Dieb
  assert.equal(nextLevelXp(6, [7]), 150000); // Paladin
  assert.equal(nextLevelXp(7, [6, 6]), 60000); // Kämpfer/Magier: Magier 6 → 7 kommt zuerst
  assert.equal(nextLevelXp(20, [3]), 6000, 'Mönch laut Tabelle des Spiels');
  assert.equal(nextLevelXp(11, [15]), 3150000, 'Druide ab Stufe 15 laut Tabelle des Spiels');
});

test('Ruf: Einstufung an den Rändern', () => {
  assert.equal(reputationInfo(1).label, 'Verhasst');
  assert.equal(reputationInfo(10).label, 'Unauffällig');
  assert.equal(reputationInfo(20).label, 'Held');
});

test('Rassengrenzen der Attribute', () => {
  assert.equal(raceMax(1, 'str'), 18);
  assert.equal(raceMax(2, 'dex'), 19);
  assert.equal(raceMax(2, 'con'), 17);
  assert.equal(raceMax(7, 'str'), 19);
});
