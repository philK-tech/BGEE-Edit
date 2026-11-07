import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allSpells } from '../src/spell-names.js';
import { spellStars, nameKey, starString } from '../src/spell-ratings.js';

test('Sterne: seine Top-Zauber, brauchbare und schwache', () => {
  assert.equal(spellStars('Magic Missile', 'A', 'BG2'), 3);
  assert.equal(spellStars('Haste', 'A', 'BG2'), 3);
  assert.equal(spellStars('Time Stop', 'A', 'BG2'), 3);
  assert.equal(spellStars('Cure Light Wounds', 'C', 'BG2'), 3);
  assert.equal(spellStars('Holy Smite', 'C', 'BG2'), 3); // Zusatz "(Good characters Only)" fällt weg
  assert.equal(spellStars('Grease', 'A', 'BG2'), 1);
  assert.equal(spellStars('Web', 'A', 'BG2'), 2);
  assert.equal(spellStars('Fire Shield (Blue)', 'A', 'BG2'), 2);
  assert.equal(spellStars('Fire Shield (Red)', 'A', 'BG2'), 2);
  assert.equal(spellStars("Otiluke's Resilient Sphere", 'A', 'BG2'), 1); // im Leitfaden anders geschrieben
  assert.equal(spellStars('Summon Deva', 'C', 'BG2'), 3); // "Summon Deva/Summon Fallen Deva"
  assert.equal(spellStars('Invisible Stalker', 'A', 'BG2'), 1);
  assert.equal(spellStars('Goodberry', 'D', 'BG2'), 1);
});

test('Sterne unterscheiden Spiel und Gruppe, mit Rückfall auf das andere Spiel', () => {
  // Todesschutz: in BG1 nur "schau es dir an", in BG2 unverzichtbar
  assert.equal(spellStars('Death Ward', 'C', 'BG2'), 3);
  assert.equal(spellStars('Death Ward', 'C', 'BG1'), 2);
  // Unbekanntes Spiel zählt wie BG2
  assert.equal(spellStars('Death Ward', 'C', 'unknown'), 3);
  // Nur in BG2 bewertet: im BG1-Spiel gilt der Wert aus BG2
  assert.equal(spellStars('Time Stop', 'A', 'BG1'), 3);
  // Unbekannte Zauber haben keine Sterne
  assert.equal(spellStars('Zauber, den es nicht gibt', 'A', 'BG2'), undefined);
  assert.equal(nameKey('Holy Smite (Good characters Only)'), 'holysmite');
  assert.equal(starString(2), '★★☆');
});

test('Sterne decken den Großteil der Zaubertabelle ab', () => {
  let rated = 0;
  let total = 0;
  const missing: string[] = [];
  for (const [resref, name] of allSpells()) {
    if (!/^SP(WI|PR)/.test(resref)) continue;
    total++;
    const group = resref.startsWith('SPWI') ? 'A' : 'C';
    if (spellStars(name, group, 'BG2') !== undefined || spellStars(name, 'D', 'BG2') !== undefined) rated++;
    else missing.push(name);
  }
  assert.ok(rated / total > 0.75, `${rated} von ${total}, es fehlen: ${missing.slice(0, 40).join(', ')}`);
});
