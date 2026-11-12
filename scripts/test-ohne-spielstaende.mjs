// Testauswahl für die CI: Spielstände (test/fixtures/) liegen nicht im Repository, weil sie Spieldaten enthalten.
// Läuft deshalb nur die Testdateien, die keinen Spielstand öffnen, und nennt die ausgelassenen. Lokal mit den Dateien
// bleibt `npm test` der vollständige Lauf.
// Voraussetzung: `tsc -p .` ist gelaufen (übersetzte Tests unter .build/test/).
import { readdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const quellen = readdirSync('test').filter((d) => d.endsWith('.test.ts')).sort();
const mitSpielstand = quellen.filter((d) => readFileSync(`test/${d}`, 'utf8').includes('test/fixtures/'));
const ohne = quellen.filter((d) => !mitSpielstand.includes(d));

if (!ohne.length) {
  console.error('Keine Testdatei ohne Spielstand gefunden. Die Auswahl prüft nichts.');
  process.exit(1);
}
console.log(`Ohne Spielstand: ${ohne.length} Testdateien.`);
console.log(`Ausgelassen, brauchen test/fixtures/ (${mitSpielstand.length}): ${mitSpielstand.join(', ')}`);

const dateien = ohne.map((d) => `.build/test/${d.replace(/\.ts$/, '.js')}`);
const r = spawnSync(process.execPath, ['--test', ...dateien], { stdio: 'inherit' });
process.exit(r.status ?? 1);
