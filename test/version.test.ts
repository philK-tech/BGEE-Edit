import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { VERSION } from '../src/version.js';

test('Version in src/version.ts, package.json, Sperrdatei und CHANGELOG stimmen überein', () => {
  // Die Prüfung steckt in scripts/version.mjs, dasselbe Skript wie in den anderen Projekten.
  execFileSync('node', ['scripts/version.mjs', 'pruefe'], { stdio: 'pipe' });
  const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
  assert.equal(VERSION, pkg.version);
  assert.match(VERSION, /^\d+\.\d+\.\d+$/);
});
