// Testauswahl für die CI: Die Dateien unter test/fixtures/ liegen nicht im Repository. Läuft deshalb nur die Testdateien,
// die nichts von dort öffnen, und nennt die ausgelassenen. Spielstände unter test/spielstaende/ liegen im Repository und
// laufen mit (seit 3.4.5). Lokal mit den Dateien
// bleibt `npm test` der vollständige Lauf.
// Voraussetzung: `tsc -p .` ist gelaufen (übersetzte Tests unter .build/test/).
import { readdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const quellen = readdirSync('test').filter((d) => d.endsWith('.test.ts')).sort();
const mitSpielstand = quellen.filter((d) => readFileSync(`test/${d}`, 'utf8').includes('test/fixtures/'));
const ohne = quellen.filter((d) => !mitSpielstand.includes(d));

if (!ohne.length) {
  console.error('Keine Testdatei ohne test/fixtures/ gefunden. Die Auswahl prüft nichts.');
  process.exit(1);
}
console.log(`Ohne test/fixtures/: ${ohne.length} Testdateien.`);
console.log(`Ausgelassen, brauchen test/fixtures/ (${mitSpielstand.length}): ${mitSpielstand.join(', ')}`);

const dateien = ohne.map((d) => `.build/test/${d.replace(/\.ts$/, '.js')}`);
const r = spawnSync(process.execPath, ['--test', ...dateien], { stdio: 'inherit' });
process.exit(r.status ?? 1);
