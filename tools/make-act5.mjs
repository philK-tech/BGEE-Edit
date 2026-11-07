// Erzeugt aus einem von BG1:EE gespeicherten Spielstand einen Test-Spielstand: Gruppe mit sechs Mitgliedern, ausgerüstet,
// Kapitel 5, optional in Baldur's Gate. Aufruf: node tools/make-act5.mjs <quelle.zip> <ziel.zip> [gebiet x y]
// Braucht den Build (npm run build ruft tsc auf, Ausgabe in .build).
import { readFileSync, writeFileSync } from 'node:fs';
import { GameFile } from '../.build/src/game.js';
import { openArchive, saveArchive } from '../.build/src/archive.js';
import { allowedSlots } from '../.build/src/item-slots.js';
import { itemAvailability } from '../.build/src/item-games.js';
import { itemName } from '../.build/src/item-names.js';
import { exclusiveConflicts } from '../.build/src/item-usage.js';

const [src, dst, area, x, y] = process.argv.slice(2);
const buf = readFileSync(src);
const archive = openArchive(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
const game = GameFile.parse(archive.entries.get(archive.gamName).slice().buffer);

// Slots: 0 Kopf, 1 Körper, 2 Schild, 3 Hände, 4/5 Ringe, 6 Hals, 7 Gürtel, 8 Füße, 9-12 Waffen, 13-15 Munition,
// 17 Umhang, 21-23 Schnellzugriff (Tränke)
const S = { head: 0, body: 1, shield: 2, hands: 3, ring1: 4, ring2: 5, neck: 6, belt: 7, feet: 8, w1: 9, w2: 10, w3: 11, a1: 13, cloak: 17, q1: 21, q2: 22, q3: 23 };
const it = (resref, qty = 0) => ({ resref, qty1: qty });
// Alles aus Gegenständen, die echte BG1-Spielstände bestätigen (item-games.ts).
const PARTY = [
  { key: 'sophia', kit: { head: 'HELM07', body: 'PLAT05', shield: 'SHLD19', hands: 'BRAC06', ring1: 'RING22', ring2: 'RING02', neck: 'AMUL21', belt: 'BELT02', feet: 'BOOT04', cloak: 'CLCK05', w1: 'SW1H24', w2: 'SW1H18', q1: ['POTN08', 3], q2: ['POTN09', 2], q3: ['POTN10', 1] } },
  { key: 'minsc', kit: { head: 'HELM14', body: 'PLAT02', hands: 'BRAC10', ring1: 'RING20', ring2: 'RING02', neck: 'AMUL11', belt: 'BELT04', feet: 'BOOT03', cloak: 'CLCK04', w1: 'SW2H06', w2: 'BOW07', a1: ['AROW11', 40], q1: ['POTN08', 3], q2: ['POTN12', 1] } },
  { key: 'jaheira', kit: { body: 'LEAT04', ring1: 'RING07', neck: 'AMUL25', belt: 'BELT03', cloak: 'CLCK03', w1: 'SW1H23', w2: 'SLNG03', a1: ['BULL03', 40], q1: ['POTN08', 3] } },
  // Coran statt Imoen: Imoens Gespräch aus Akt 1 hing im Test in einer Schleife.
  { key: 'coran', kit: { head: 'HELM05', body: 'LEAT04', hands: 'BRAC03', ring1: 'RING05', feet: 'BOOT02', cloak: 'CLCK06', w1: 'SW1H10', w2: 'BOW06', w3: 'DAGG09', a1: ['AROW10', 40], q1: ['POTN08', 3], q2: ['POTN14', 1] } },
  { key: 'xan', kit: { body: 'CLCK16', ring1: 'RING08', neck: 'AMUL16', hands: 'BRAC05', w1: 'STAF01', q1: ['POTN08', 3], q2: ['POTN29', 1] } },
  { key: 'branwen', kit: { body: 'CHAN04', shield: 'SHLD06', head: 'HELM04', ring1: 'RING21', neck: 'AMUL15', cloak: 'CLCK02', w1: 'BLUN11', q1: ['POTN08', 5] } },
];

const find = (key) => game.characters.find((c) => (c.cre.name || c.name || '').toLowerCase() === key) ?? game.characters.find((c) => (c.name || '').toLowerCase() === key);
const problems = [];
// Ohne Zielgebiet bleibt die Gruppe dort, wo der Spielercharakter steht (gültige Koordinaten).
const leader = game.characters.find((c) => c.inParty && c.partyPosition === 0);
const home = game.placeOf(leader);
const spot = { AR0700: [1656, 1446] }; // aus dem Test: dort konnten Figuren laufen
const target = area ? { area, x: x ? Number(x) : (spot[area]?.[0] ?? home.x), y: y ? Number(y) : (spot[area]?.[1] ?? home.y) } : home;
PARTY.forEach((p, i) => {
  const ch = find(p.key);
  if (!ch) return problems.push(`Charakter ${p.key} nicht gefunden`);
  // Inventar leeren, dann ausrüsten
  ch.cre.getInventory().forEach((old, slot) => old && ch.cre.putItem(slot, null));
  for (const [slotName, value] of Object.entries(p.kit)) {
    const [resref, qty] = Array.isArray(value) ? value : [value, 0];
    const slot = S[slotName];
    if (!allowedSlots(resref).includes(slot)) problems.push(`${p.key}: ${resref} passt nicht in ${slotName}`);
    if (itemAvailability(resref, 'BG1') !== 'yes') problems.push(`${p.key}: ${resref} (${itemName(resref)}) ist nicht als BG1-Gegenstand bestätigt`);
    ch.cre.putItem(slot, { resref, expiry: 0, qty1: qty, qty2: 0, qty3: 0, flags: 1 });
  }
  const worn = Object.entries(p.kit).filter(([k]) => !['w1', 'w2', 'w3', 'a1', 'q1', 'q2', 'q3'].includes(k)).map(([, v]) => (Array.isArray(v) ? v[0] : v));
  if (exclusiveConflicts(worn).length) problems.push(`${p.key}: mehrere Schutzgegenstände: ${exclusiveConflicts(worn).join(', ')}`);
  ch.cre.setRaw('enemyAlly', 2); // Gruppenmitglied (PC)
  if (ch.cre.deathKind) ch.cre.revive(); // Branwen ist im Vorspiel versteinert
  else ch.cre.hpCurrent = ch.cre.hpBase;
  ch.cre.experience = 80000;
  if (i > 0) game.placeInParty(ch, i, { area: target.area, x: target.x + 45 * i, y: target.y + 35 * (i % 2) });
  else if (area) game.placeInParty(ch, 0, target);
});
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
game.gold = 6000;
game.setGlobal('CHAPTER', 5);
if (area) game.setAreas(area);
const out = saveArchive(archive, game.toArrayBuffer(), process.env.FOLDER || '000000025-Akt5');
writeFileSync(dst, new Uint8Array(out));
const back = GameFile.parse(openArchive(out).entries.get(openArchive(out).gamName).slice().buffer);
console.log('Gruppe:', back.characters.filter((c) => c.inParty).sort((a, b) => a.partyPosition - b.partyPosition).map((c) => `${c.partyPosition}:${c.cre.name || c.name}`).join(' '), '| Gebiet', back.currentArea, '| Kapitel', back.getGlobal('CHAPTER'), '| Gold', back.gold);
