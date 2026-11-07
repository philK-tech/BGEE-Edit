// Rauchtest der gebauten HTML-Datei in jsdom (kein echter Safari-Test, kein Layout).
import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { openArchive } from '../.build/src/archive.js';
import { GameFile } from '../.build/src/game.js';
import { ChrFile } from '../.build/src/chr.js';
import { spellCatalog, spellLabel } from '../.build/src/spells.js';

const html = readFileSync('dist/index.html', 'utf8');
const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true });
const { window } = dom;
const { document } = window;
const errors = [];
window.addEventListener('error', (e) => errors.push(e.message));
let captured = null;
window.URL.createObjectURL = (b) => ((captured = b), 'blob:test');
window.URL.revokeObjectURL = () => {};
// jsdom hat kein Canvas: Bilder fallen dann auf die Blob-Adresse zurück
window.HTMLCanvasElement.prototype.getContext = () => null;
window.HTMLAnchorElement.prototype.click = function () { window.__lastDownload = this.download; };
window.scrollTo = () => {};
window.confirm = () => true;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await wait(100); // DOMContentLoaded abwarten, danach hängt init() die Listener an

async function openFixture(path, name) {
  const file = new window.File([readFileSync(path)], name, { type: 'application/octet-stream' });
  const input = document.getElementById('file');
  Object.defineProperty(input, 'files', { value: [file], configurable: true });
  input.dispatchEvent(new window.Event('change'));
  await wait(300);
}
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const $1 = (sel, root = document) => root.querySelector(sel);
const setValue = (el, v) => {
  el.value = String(v);
  el.dispatchEvent(new window.Event('change'));
};
const chip = (re) => $$('.pchip').find((c) => re.test(c.textContent));
const tab = (name) => $$('.tab').find((t) => t.textContent.includes(name));
const readBlob = (blob) => new Promise((res) => { const r = new window.FileReader(); r.onload = () => res(r.result); r.readAsArrayBuffer(blob); });
const changeCount = () => document.querySelector('.footer-in .ghost').textContent;
const download = async () => {
  captured = null;
  $1('.footer-in .primary').click();
  return readBlob(captured);
};

// 0) Start
assert.equal(document.getElementById('nojs').hidden, true);
assert.match(document.getElementById('ver').textContent, /^v\d+\.\d+\.\d+(-\w+)?$/);
assert.match(document.title, /v\d+\.\d+\.\d+/);
assert.match(document.querySelector('.hero').textContent, /Ordner auswählen/);
assert.equal(document.getElementById('footer').hidden, true);

// 1) BG1:EE-iPad-Save öffnen: Gruppenleiste, Kopfzeile, Fußleiste
await openFixture('test/fixtures/ipad-kapitel1.zip', '000000008-Kapitel_1_Start.zip');
assert.equal(document.getElementById('toast').hidden, true, document.getElementById('toast').textContent);
assert.equal(document.getElementById('footer').hidden, false);
assert.match(document.getElementById('filechip').textContent, /Kapitel_1_Start/);
assert.ok(chip(/Spielstand/), 'Spielstand-Karte');
assert.ok(chip(/Sophia/) && chip(/Imoen/), 'Gruppenmitglieder');
assert.ok(!chip(/Weitere/), 'keine Charaktere außerhalb der Gruppe mehr');
assert.equal($$('.pchip .avatar img[src="blob:test"]').length, 2, 'Porträts aus dem Archiv');
assert.match($1('.panel').textContent, /Gruppengold/); // Spielstand-Ansicht ist der Start
assert.equal(changeCount(), 'Keine Änderungen');

// 2) Gruppengold per Schnellwahl
const goldBefore = Number($1('.stp input[aria-label="Gruppengold"]').value);
$$('.presets .chip').find((b) => b.textContent === '+1000').click();
assert.equal(Number($1('.stp input[aria-label="Gruppengold"]').value), goldBefore + 1000);
assert.equal(changeCount(), '1 Änderung');

// 3) Charakter wählen, Stärke ändern
chip(/Sophia/).click();
assert.match($1('.charhead').textContent, /Sophia/);
assert.equal($$('.tab').length, 5);
const str = $1('input[aria-label="Sophia: Stärke"]');
setValue(str, 99);
assert.equal(str.value, '25');
assert.equal(changeCount(), '2 Änderungen');
$1('button[aria-label="Sophia: Stärke verringern"]').click();
assert.equal($1('input[aria-label="Sophia: Stärke"]').value, '24');
// Punkte verteilen: der Topf ist die aktuelle Summe, erhöhen geht erst, wenn Punkte frei sind
$$('.panel .btn').find((b) => /Punkte verteilen/.test(b.textContent)).click();
const pts = () => Number($1('.note.points').textContent.match(/Punkte: (\d+)/)[1]);
const sumNow = () => ['Stärke', 'Geschick', 'Konstitution', 'Intelligenz', 'Weisheit', 'Charisma'].reduce((s, a) => s + Number($1(`input[aria-label="Sophia: ${a}"]`).value), 0);
assert.equal(pts(), sumNow(), 'ohne Würfeln gilt die aktuelle Summe');
const chaBefore = $1('input[aria-label="Sophia: Charisma"]').value;
$1('button[aria-label="Sophia: Charisma erhöhen"]').click();
assert.equal($1('input[aria-label="Sophia: Charisma"]').value, chaBefore, 'kein Erhöhen über den Topf hinaus');
// Würfeln: alle sechs Attribute auf 10, dazu 6 × 2W3 (12 bis 36)
const abilityLabels = ['Stärke', 'Geschick', 'Konstitution', 'Intelligenz', 'Weisheit', 'Charisma'];
const beforeRoll = abilityLabels.map((a) => $1(`input[aria-label="Sophia: ${a}"]`).value);
$$('.panel .btn').find((b) => /^Würfeln/.test(b.textContent)).click();
const rolled = abilityLabels.map((a) => Number($1(`input[aria-label="Sophia: ${a}"]`).value));
assert.deepEqual(rolled, [10, 10, 10, 10, 10, 10], 'Würfeln setzt alle sechs auf den Grundwert zurück');
const budget = pts();
assert.ok(budget >= 72 && budget <= 96, `Topf außerhalb 72 bis 96: ${budget}`);
for (let i = 0; i < 40; i++) $1('button[aria-label="Sophia: Stärke erhöhen"]').click();
assert.ok(sumNow() <= budget, 'nicht mehr verteilt als gewürfelt');
$1('button[aria-label="Sophia: Weisheit verringern"]').click();
assert.equal($1('input[aria-label="Sophia: Weisheit"]').value, '10', 'nach dem Würfeln nicht unter den Sockel');
$$('.panel .btn').find((b) => /Einzeln einstellen/.test(b.textContent)).click();
abilityLabels.forEach((a, i) => setValue($1(`input[aria-label="Sophia: ${a}"]`), Number(beforeRoll[i]))); // Stand wiederherstellen
assert.ok(!/Punkte:/.test($1('.panel').textContent), 'zurück in der einzelnen Ansicht');
// Kits gehören zur Klasse: Sophia ist Paladin in BG1:EE, dort gibt es laut Handbuch auch die Schwarze Garde
tab('Werte').click();
const kitOpts = [...$1('select[aria-label="Kit"]').options].map((o) => o.textContent);
assert.ok(kitOpts.includes('Ritter') && kitOpts.some((t) => /Finsterer Streiter/.test(t)), kitOpts.join(', '));
assert.match($1('.rules').textContent, /Mindestwerte/);
$$('.rules .btn').find((b) => /Klassenregeln/.test(b.textContent)).click();
assert.match($1('.sheet').textContent, /Dual-Klassen/);
$1('.sheet .iconbtn').click();
tab('Übersicht').click();

// 4) Inventar: hinzufügen über die Suche
tab('Inventar').click();
const tilesBefore = $$('.tile.full').length;
const emptyBackpack = $$('.tile.empty').find((t) => /Rucksack/.test(t.getAttribute('aria-label')));
emptyBackpack.click();
assert.ok($1('.sheet'), 'Blatt geöffnet');
const search = $1('.sheet input[type=search]');
search.value = 'potion of healing';
search.dispatchEvent(new window.Event('input'));
const hit = $$('.sheet .result').find((r) => /Heiltrank/.test(r.textContent));
assert.ok(hit, 'Treffer für Suche (englisch gesucht, deutsch angezeigt)');
assert.match(hit.textContent, /Potion of Healing/, 'englischer Name als Zusatz');
search.value = 'heiltrank';
search.dispatchEvent(new window.Event('input'));
assert.ok($$('.sheet .result').some((r) => /Heiltrank/.test(r.textContent)), 'auch deutsch suchbar');
$$('.sheet .result').find((r) => /Heiltrank/.test(r.textContent)).click();
assert.equal($1('.sheet'), null, 'Blatt geschlossen');
assert.equal($$('.tile.full').length, tilesBefore + 1);
const out1 = openArchive(await download());
const g1 = GameFile.parse(out1.entries.get(out1.gamName).slice().buffer);
assert.equal(g1.gold, goldBefore + 1000);
assert.equal(g1.characters[0].cre.strength, 24);
assert.ok(g1.characters[0].cre.getInventory().some((i) => i?.resref === 'POTN08'));

// 5) Menge ändern, verschieben, entfernen
const potion = $$('.tile.full').find((t) => /Heiltrank/.test(t.textContent));
potion.click();
$$('.sheet .presets .chip').find((b) => b.textContent === '+10').click();
assert.match($1('.sheet .stp-ctl input').value, /^11$/);
$$('.sheet .btn').find((b) => /Verschieben/.test(b.textContent)).click();
assert.match($1('.banner').textContent, /Zielplatz/);
const target = $1('.tile.target');
assert.ok(target, 'Zielplatz markiert');
target.click();
assert.equal($1('.banner'), null);
$$('.tile.full').find((t) => /Heiltrank/.test(t.textContent)).click();
$$('.sheet .btn.danger').find((b) => /Entfernen/.test(b.textContent)).click();
assert.equal($$('.tile.full').length, tilesBefore);

// 6) Änderungsliste und Verwerfen
$1('.footer-in .ghost').click();
assert.match($1('.sheet .changes').textContent, /Sophia: Stärke/);
assert.match($1('.sheet .changes').textContent, /Gruppengold/);
$$('.sheet .btn.danger').find((b) => /verwerfen/.test(b.textContent)).click();
assert.equal(changeCount(), 'Keine Änderungen');
tab('Übersicht').click();
assert.equal($1('input[aria-label="Sophia: Stärke"]').value, '18');

// 7) (entfällt: Charaktere außerhalb der Gruppe lassen sich nicht mehr auswählen)

// 8) EE-Save: Fertigkeiten (Sterne), Werte (Auswahlfelder), Zauber
await openFixture('test/fixtures/ee.gam', 'ee.gam');
assert.equal($$('.pchip .avatar img[src="blob:test"]').length, 0, 'ohne Archiv keine Porträts');
chip(/Xan/).click();
tab('Fertigkeiten').click();
const row = $$('.profrow').find((r) => /Bastardschwert/.test(r.textContent));
row.querySelectorAll('.star')[4].click(); // 5 Sterne
assert.equal(row.querySelectorAll('.star.on').length, 5);
tab('Werte').click();
assert.ok($1('select[aria-label="Klasse"]'));
assert.ok($1('select[aria-label="Kit"]'));
tab('Zauber').click();
assert.ok($$('.spellrow').length > 5, 'bekannte Zauber als Zeilen');
assert.ok($$('.spellrow .starRating').length > 3, 'Sterne bei den Zaubern');
// Kein Hinweis "Nur Anzeige" mehr: Zauber sind bearbeitbar
assert.ok(!/Nur Anzeige/.test($1('.panel').textContent));
const xanBook = GameFile.parse(readFileSync('test/fixtures/ee.gam')).characters[0].cre.getSpellBook();
const spellTarget = spellCatalog(1).find((c) => c.level === 2 && !xanBook.known.some((k) => k.resref === c.resref));
const targetName = spellLabel(spellTarget.resref).name;
$$('.panel .btn').find((b) => /Zauber hinzufügen/.test(b.textContent)).click();
const sp = $1('.sheet input[type=search]');
sp.value = targetName.slice(0, 6).toLowerCase();
sp.dispatchEvent(new window.Event('input'));
const hitSpell = $$('.sheet .result').find((r) => r.textContent.includes(spellTarget.resref));
assert.ok(hitSpell, 'Zauber im Katalog gefunden');
hitSpell.click();
assert.equal($1('.sheet'), null, 'Blatt zu');
const newRow = $$('.spellrow').find((r) => r.textContent.includes(targetName));
assert.ok(newRow, 'neuer Zauber in der Liste');
// Zauberplätze für den Grad sicherstellen, sonst kappt der Editor die Memorierung
const slotInput = $1(`input[aria-label="Xan: Grad ${spellTarget.level + 1} Zauberplätze (Magier)"]`);
setValue(slotInput, Number(slotInput.value) + 2);
const freshRow = $$('.spellrow').find((r) => r.textContent.includes(targetName));
assert.equal(freshRow.closest('.spell-group').querySelectorAll('.mem-slot.empty').length, 2, 'freie Zauberplätze als leere Felder in der Leiste');
// memorieren: Plus-Knopf zweimal
freshRow.querySelector('button.pm[aria-label$="erhöhen"]').click();
$$('.spellrow').find((r) => r.textContent.includes(targetName)).querySelector('button.pm[aria-label$="erhöhen"]').click();
const rowAfterMemorize = $$('.spellrow').find((r) => r.textContent.includes(targetName));
assert.equal(rowAfterMemorize.closest('.spell-group').querySelectorAll('.mem-slot.empty').length, 0, 'leere Felder verschwinden, sobald belegt');
const out2 = await download();
const g2 = GameFile.parse(out2);
assert.equal(g2.characters[0].cre.getProficiencies().find((p) => p.id === 89).first, 5);
const book2 = g2.characters[0].cre.getSpellBook();
assert.ok(book2.known.some((k) => k.resref === spellTarget.resref), 'Zauber im gespeicherten Zauberbuch');
assert.equal(book2.memorized.find((m) => m.resref === spellTarget.resref).times, 2);
// wieder entfernen
$$('.spellrow').find((r) => r.textContent.includes(targetName)).querySelector('.iconbtn.del').click();
assert.ok(!$$('.spellrow').some((r) => r.textContent.includes(targetName)));
tab('Werte').click();

// 9) .chr und klassisches BG1
await openFixture('test/fixtures/autochar.chr', 'autochar.chr');
assert.match($1('.charhead').textContent, /Grigi/);
assert.equal($1('input[aria-label="Name"]').value, 'Grigi');
await openFixture('test/fixtures/bg1-classic.gam', 'bg1.gam');
chip(/Palagorn|Spielstand/).click();
chip(/Palagorn/).click();
tab('Fertigkeiten').click();
assert.match($1('.panel').textContent, /Klassisches BG1/);
assert.equal($$('.profrow').length, 15);
// Original-BG: Kämpfer haben keine Kits, nur "Grundklasse"
tab('Werte').click();
assert.equal([...$1('select[aria-label="Kit"]').options].length >= 1, true);
assert.ok(![...$1('select[aria-label="Kit"]').options].some((o) => /Berserker/.test(o.textContent)), 'im Original keine Kämpfer-Kits');

// 9b) Mehrere Dateien und Ordner: Ausgabe als ZIP mit neuem Ordner
{
  const { unzipSync } = await import('fflate');
  const flat = unzipSync(new Uint8Array(readFileSync('test/fixtures/ee-steam.cloud')));
  const mk = (relative) => Object.entries(flat).map(([name, data]) => {
    const f = new window.File([data], name, { type: 'application/octet-stream' });
    if (relative) Object.defineProperty(f, 'webkitRelativePath', { value: `${relative}/${name}` });
    return f;
  });
  const pick = async (files, id = 'file') => {
    const input = document.getElementById(id);
    Object.defineProperty(input, 'files', { value: files, configurable: true });
    input.dispatchEvent(new window.Event('change'));
    await wait(400);
  };
  // a) mehrere Dateien ohne Ordnernamen
  await pick(mk());
  assert.equal(document.getElementById('toast').hidden, true, document.getElementById('toast').textContent);
  assert.match(document.getElementById('filechip').textContent, /Ausgewählte Dateien/);
  chip(/Xan/).click();
  tab('Übersicht').click();
  setValue($1('input[aria-label="Xan: Stärke"]'), 20);
  const outA = openArchive(await download());
  assert.equal(window.__lastDownload, 'Spielstand-bearbeitet.zip');
  assert.ok([...outA.entries.keys()].every((n) => n.startsWith('Spielstand-bearbeitet/')));
  assert.equal(outA.entries.size, Object.keys(flat).length, 'unveränderte Dateien sind dabei');
  assert.equal(GameFile.parse(outA.entries.get(outA.gamName).slice().buffer).characters[0].cre.strength, 20);
  // b) Ordner mit Namen (webkitdirectory)
  await pick(mk('000000002-Final Save'), 'dir');
  assert.match(document.getElementById('filechip').textContent, /000000002-Final Save/);
  assert.ok($$('.pchip .avatar img').length >= 6, 'Porträts im Ordner-Modus');
  chip(/Spielstand/).click();
  assert.ok($1('.shot img'), 'Vorschaubild im Ordner-Modus');
  $$('.presets .chip').find((b) => b.textContent === '+1000').click();
  const outB = openArchive(await download());
  assert.equal(window.__lastDownload, '000000002-Final Save-bearbeitet.zip');
  assert.equal(outB.folder, '000000002-Final Save-bearbeitet');
  // c) Ordner umbenennen
  $1('.footer-in .iconbtn[aria-label="Weitere Aktionen"]').click();
  $$('.sheet .action').find((a) => /Ordnernamen/.test(a.textContent)).click();
  const nameInput = $1('.sheet input[type=text]');
  nameInput.value = 'Mein Test';
  $$('.sheet .btn.primary').find((b) => /Übernehmen/.test(b.textContent)).click();
  await download();
  assert.equal(window.__lastDownload, 'Mein Test.zip');
  // d) ZIP mit Ordner (iPad): Ordner heißt -bearbeitet
  await openFixture('test/fixtures/ipad-kapitel1.zip', '000000008-Kapitel_1_Start.zip');
  await download();
  assert.equal(window.__lastDownload, '000000008-Kapitel 1 Start-bearbeitet.zip');
  // e) flaches Archiv (.cloud) bleibt flach
  await openFixture('test/fixtures/ee-steam.cloud', 'save_000000002-Final-Save.cloud');
  await download();
  assert.equal(window.__lastDownload, 'save_000000002-Final-Save-bearbeitet.cloud');
}

// 9c-0) Symbole der Ausgaben: Spielstand
await openFixture('test/fixtures/ipad-prolog.zip', 'p.zip');
assert.ok($1('.pchip.game .ico.emblem'), 'Symbol im Spielstand-Knopf');
chip(/Spielstand/).click();
assert.match($1('.gamename').textContent, /Baldur’s Gate: Enhanced Edition/);

// 9c) BG2: Gebietsname aus der BG2-Liste
await openFixture('test/fixtures/bg2-classic.gam', 'bg2.gam');
assert.match($1('.panel').textContent, /Brynnlaw/);

// 9d) Versteinerte Branwen: Speichern belebt und heilt die Gruppe automatisch. Ort der Gruppe.
await openFixture('test/fixtures/akt5-nach-spiel.zip', '000000025-Akt5.zip');
chip(/branwen/i).click();
tab('Übersicht').click();
assert.match($1('.panel').textContent, /versteinert/);
assert.ok(!$$('.panel .btn').some((b) => /Wiederbeleben/.test(b.textContent)), 'kein manueller Knopf mehr, Speichern belebt automatisch');
chip(/Spielstand/).click();
assert.ok(!$$('.stp').some((e) => /Kapitel/.test(e.textContent)), 'kein Kapitel-Stepper mehr');
const areaSel = $1('select[aria-label="Gebiet"]');
assert.ok(areaSel, 'Ort der Gruppe');
areaSel.value = 'AR0100';
areaSel.dispatchEvent(new window.Event('change'));
assert.match($1('.panel').textContent, /keine begehbare Stelle bekannt/);
areaSel.value = 'AR0700';
areaSel.dispatchEvent(new window.Event('change'));
assert.equal($1('input[aria-label="x"]').value, '1656');
$$('.panel .btn').find((b) => /Gruppe dorthin setzen/.test(b.textContent)).click();
const arcD = openArchive(await download());
const outD = GameFile.parse(arcD.entries.get(arcD.gamName).slice().buffer);
const br = outD.characters.find((c) => (c.cre.name || '').toLowerCase() === 'branwen');
assert.equal(br.cre.deathKind, null, 'beim Speichern automatisch wiederbelebt');
assert.equal(br.cre.hpCurrent, br.cre.hpBase, 'beim Speichern automatisch voll geheilt');
assert.equal(outD.currentArea, 'AR0700');

// 9e) Gegenstandswerte: Xan mit Helm von Balduran und Ring des Zauberwissens
await openFixture('test/fixtures/new-party.gam', 'BALDUR.gam');
chip(/Xan/).click();
tab('Werte').click();
const eqCard = $$('.card').find((c) => /Mit Ausrüstung/.test(c.textContent));
assert.ok(eqCard, 'Karte Mit Ausrüstung');
assert.match(eqCard.textContent, /zusammen 54/);
assert.match(eqCard.textContent, /Helm von Balduran: RK \+1, ETW0 \+1, Rettungswürfe \+1, Trefferpunkte \+5/);
tab('Zauber').click();
assert.match($1('.mem-tray .row-title').textContent, /Eingeprägt: 8\/8/);
assert.ok($$('.mem-tray .over').length >= 1, 'Hinweis auf zu viel Memoriertes');
tab('Inventar').click();
$$('.tile.full').find((t) => /Balduran/.test(t.textContent)).click();
assert.match($1('.sheet .itemstats').textContent, /Trefferpunkte \+5/);
$1('.sheet .sheet-close, .sheet [aria-label="Schließen"]')?.click();

// 9f) Gruppe verwalten: entfernen, aus .chr-Datei und aus den Gefährten des Spiels aufnehmen
await openFixture('test/fixtures/bg2-classic.gam', 'BALDUR.gam');
chip(/Spielstand/).click();
const partyCardEl = () => $$('.card').find((c) => /Gruppenmitglieder/.test(c.querySelector('h3')?.textContent ?? ''));
assert.ok(partyCardEl(), 'Karte Gruppenmitglieder');
assert.equal($$('.member', partyCardEl()).length, 6);
assert.match(partyCardEl().textContent, /Gruppe ist voll/);
assert.equal($$('.member .btn.danger', partyCardEl()).length, 5, 'der Anführer hat keinen Entfernen-Knopf');
assert.equal($$('.member .btn.ghost', partyCardEl()).length, 6, 'jedes Mitglied lässt sich als .chr sichern');
captured = null;
$$('.member .btn.ghost', partyCardEl())[1].click();
const exported = ChrFile.parse(await readBlob(captured));
assert.ok(exported.name.length > 0 || exported.strength > 0, 'exportierte .chr ist lesbar');
$$('.member .btn.danger', partyCardEl())[4].click(); // letztes Mitglied entfernen
assert.equal($$('.member', partyCardEl()).length, 5);
assert.doesNotMatch(partyCardEl().textContent, /Gruppe ist voll/);
assert.equal(changeCount(), '1 Änderung');
const outA = GameFile.parse(await download());
assert.equal(outA.characters.filter((c) => c.inParty).length, 5);
// aus .chr-Datei aufnehmen
const chrIn = $1('input[aria-label=".chr-Dateien hinzufügen"]', partyCardEl());
const newChr = ChrFile.blank();
newChr.name = 'Rundir';
const chrFile = new window.File([newChr.toArrayBuffer()], 'Rundir.chr', { type: 'application/octet-stream' });
Object.defineProperty(chrIn, 'files', { value: [chrFile], configurable: true });
chrIn.dispatchEvent(new window.Event('change'));
await wait(300);
assert.equal($$('.member', partyCardEl()).length, 6);
assert.match(partyCardEl().textContent, /Rundir/);
assert.match(partyCardEl().textContent, /Gruppe ist voll/);
assert.ok(chip(/Rundir/), 'neues Mitglied in der Gruppenleiste');
const outB = GameFile.parse(await download());
assert.equal(outB.characters.filter((c) => c.inParty).length, 6);
assert.ok(outB.characters.some((c) => c.inParty && c.name === 'Rundir'));
// Gefährten des Spiels aufnehmen: erst Platz schaffen
chip(/Spielstand/).click();
$$('.member .btn.danger', partyCardEl())[4].click(); // Rundir wieder raus (in dieser Sitzung neu: ganz weg)
assert.equal($$('.member', partyCardEl()).length, 5);
const npcSel = $1('select[aria-label="Gefährte des Spiels"]', partyCardEl());
assert.ok(npcSel && npcSel.options.length > 0, 'Gefährten zur Auswahl');
const npcName = npcSel.options[0].textContent.replace(/ \(.*/, '');
$$('.addrow .btn', partyCardEl()).find((b) => /Aufnehmen/.test(b.textContent)).click();
assert.equal($$('.member', partyCardEl()).length, 6);
assert.match(partyCardEl().textContent, new RegExp(npcName));
const outC = GameFile.parse(await download());
assert.equal(outC.characters.filter((c) => c.inParty).length, 6);
assert.equal(outC.characters.some((c) => c.name === 'Rundir'), false, 'Rundir wurde nicht gespeichert');

// 9g) Zurücknehmen: letzte Änderung rückgängig, Protokoll folgt
const undoB = $1('.footer-in .iconbtn[aria-label="Letzte Änderung zurücknehmen"]');
chip(/Spielstand/).click();
const goldIn = () => $1('input[aria-label="Gruppengold"]');
const goldPrev = goldIn().value;
const countPrev = changeCount();
$$('.presets .chip').find((b) => b.textContent === '+1000').click();
assert.equal(Number(goldIn().value), Number(goldPrev) + 1000);
assert.equal(undoB.disabled, false);
undoB.click();
assert.equal(goldIn().value, goldPrev, 'Gold wieder wie vorher');
assert.equal(changeCount(), countPrev, 'Änderungsliste wieder wie vorher');
// Ruf mit Einstufung, Erfahrung bis zur nächsten Stufe
assert.match($1('.panel').textContent, /Unauffällig|Geachtet|Verehrt|Held|Zwielichtig|Verhasst|Übel/);
chip(/Minsc|Jaheira|Aerie/).click();
tab('Übersicht').click();
const nextBtn = $$('.xpnext .btn').find((b) => /nächste Stufe/.test(b.textContent));
if (nextBtn) {
  const need = Number($1('.xpnext .note').textContent.replace(/\D/g, ''));
  nextBtn.click();
  assert.equal(Number($1('input[aria-label$=": Erfahrungspunkte"]').value), need);
}

// 9h) Gruppenübersicht, Gegenstände der Gruppe, Diagnose
await openFixture('test/fixtures/ee.gam', 'BALDUR.gam');
chip(/Spielstand/).click();
const cardOf = (t) => $$('.card').find((c) => new RegExp(t).test(c.querySelector('h3')?.textContent ?? ''));
assert.ok(cardOf('Gruppenübersicht'), 'Gruppenübersicht vorhanden');
assert.equal($$('.ovrow', cardOf('Gruppenübersicht')).length, 6, 'sechs Mitglieder in der Übersicht');
assert.match(cardOf('Gruppenübersicht').textContent, /ETW0/);
$$('.ovrow', cardOf('Gruppenübersicht'))[2].click();
assert.ok($1('.charhead'), 'Tipp auf eine Zeile öffnet den Charakter');
chip(/Spielstand/).click();
const pitems = cardOf('Gegenstände der Gruppe');
assert.ok(pitems, 'Gegenstandsliste vorhanden');
assert.ok($$('.result', pitems).length > 5, 'Gegenstände der Gruppe aufgelistet');
const q = $1('input[type=search]', pitems);
q.value = 'zzzzzzzz';
q.dispatchEvent(new window.Event('input'));
assert.equal($$('.result', pitems).length, 0, 'Suche ohne Treffer');
q.value = '';
q.dispatchEvent(new window.Event('input'));
$$('.result', pitems)[0].click();
assert.ok($1('.tile'), 'Tipp auf einen Gegenstand öffnet das Inventar des Trägers');
chip(/Spielstand/).click();
$1('.footer-in .iconbtn[aria-label="Weitere Aktionen"]').click();
$$('.sheet .action').find((a) => /Diagnose/.test(a.textContent)).click();
assert.match($1('.sheet .diag').textContent, /BG:EE Editor/);
$1('.sheet .sheet-close, .sheet [aria-label="Schließen"]')?.click();

// 10) Kaputte Datei
await openFixture('package.json', 'x.chr');
assert.equal(document.getElementById('toast').hidden, false);
assert.match(document.getElementById('toast').textContent, /Unbekanntes Format/);
assert.deepEqual(errors, []);

console.log('UI-Rauchtest OK');
