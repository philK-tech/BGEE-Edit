import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { VERSION } from '../src/version.js';

test('Version in src/version.ts, package.json und CHANGELOG stimmen überein', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
  assert.equal(VERSION, pkg.version);
  assert.match(VERSION, /^\d+\.\d+\.\d+(-[a-z]+(\.\d+)?)?$/);
  const log = readFileSync('CHANGELOG.md', 'utf8');
  assert.ok(log.includes(`## ${VERSION}`), 'CHANGELOG.md braucht einen Abschnitt für die aktuelle Version');
});
