import { test } from 'node:test';
import assert from 'node:assert/strict';
import { germanItemEntries, itemNameDe } from '../src/item-names-de.js';
import { germanOnlyItems, itemLabel, itemName, uniqueItems } from '../src/item-names.js';
import { eeItemName } from '../src/item-names-ee.js';
import { enchantTier, itemIconKey } from '../src/ui/icons.js';

test('Deutsche Gegenstandsnamen: Stichproben', () => {
  assert.equal(itemNameDe('POTN08'), 'Heiltrank');
  assert.equal(itemNameDe('sw1h05'), 'Langschwert +1');
  assert.equal(itemNameDe('HELM07'), 'Helm von Balduran');
  assert.equal(itemNameDe('RING06'), 'Schutzring +1');
  assert.equal(itemNameDe('WAND07'), 'Stab der Blitze');
  assert.equal(itemNameDe('IAX1H02'), 'Streitaxt +1', 'Variante mit vorangestelltem I');
  assert.equal(itemNameDe('XXXX99'), undefined);
});

test('itemLabel: deutsch zuerst, englischer Name als Zusatz', () => {
  assert.deepEqual(itemLabel('POTN08'), { name: 'Heiltrank', en: 'Potion of Healing' });
  assert.deepEqual(itemLabel('BOOT01'), { name: 'Siebenmeilenstiefel', en: 'Boots of Speed' });
  // ohne deutschen Namen: englisch, sonst der Code
  assert.equal(itemLabel('CLCK05').name, 'Umhang von Balduran');
  // ein unbekannter Code zeigt den Code selbst
  assert.equal(itemLabel('ZZZZ01').name, 'ZZZZ01');
  assert.equal(itemLabel('ZZZZ99').name, 'ZZZZ99');
  assert.equal(itemLabel('ZZZZ99').en, undefined);
});

test('Gegenstände, die nur die deutsche Liste kennt, sind für die Auswahl verfügbar', () => {
  const only = germanOnlyItems();
  assert.ok(only.length >= 3 && only.length < 200, `${only.length}`);
  // Azlaers Harfe steht inzwischen auch in der englischen Liste der Enhanced Editions
  assert.equal(itemLabel('MISC3N').name, 'Azlaers Harfe');
});

test('Stufe „+N“ im deutschen und englischen Namen stimmt überein (Tippfehler-Schutz für die Codes)', () => {
  // Bekannte Abweichungen zwischen Quelle und englischer Liste: Katana (Liste +1, englisch +2),
  // Drizzts Verteidiger (+3, gilt als +5 Waffe).
  const known = new Set(['SW1H55', 'SW1H16']);
  for (const [code, de] of germanItemEntries()) {
    const en = itemName(code);
    const pd = /\+(\d+)/.exec(de)?.[1];
    const pe = en ? /\+(\d+)/.exec(en)?.[1] : undefined;
    if (pd && pe && !known.has(code)) assert.equal(pd, pe, `${code}: ${de} | ${en}`);
  }
});

test('Anreicherungsstufe aus deutschem Namen', () => {
  assert.equal(enchantTier('Baldurans +2'), 2);
  assert.equal(enchantTier('Kurzbogen +4, Gesens'), 5);
  assert.equal(enchantTier('Heiltrank'), 0);
});

test('Ein „+N“ steht immer hinter dem Namen, kein Name beginnt mit „+“ oder einem Kleinbuchstaben', () => {
  for (const [code, de] of germanItemEntries()) {
    assert.ok(!de.startsWith('+'), `${code}: ${de}`);
    assert.ok(/^[A-ZÄÖÜ'0-9]/.test(de), `${code}: ${de}`);
  }
  assert.equal(itemNameDe('SW1H31'), 'Tagesstern +2/+4');
  assert.equal(itemNameDe('DAGG03'), "Dolch +2, 'Herz des Golems'");
  assert.equal(itemNameDe('AX1H14'), 'Streitaxt der Unnachgiebigkeit +3');
});

test('Übersetzung nach englischem Namen deckt Standardgegenstände, Varianten und Schriftrollen ab', () => {
  assert.equal(itemLabel('SW1H04').name, 'Langschwert');
  assert.equal(itemLabel('AX1H03').name, 'Streitaxt +2');
  assert.equal(itemLabel('AROW14').name, 'Giftpfeil');
  assert.equal(itemLabel('TTWAND').name, 'Stab der Himmel');
  assert.equal(itemLabel('MISC42').name, 'Diamant');
  assert.equal(itemLabel('SCRL1G').name, 'Schriftrolle: Feuerball');
  assert.equal(itemLabel('SCRL10').name, 'Verfluchte Schriftrolle: Schwäche');
  assert.equal(itemLabel('SCRL1G').en, 'Scroll: Fireball');
  assert.equal(itemLabel('ISW1H07').name, 'Kurzschwert', 'Variante mit vorangestelltem I');
  // Englischer Name nur als Zusatz, wenn er sich unterscheidet
  assert.equal(itemLabel('SW1H43').en, undefined, 'Katana heißt gleich');
});

test('Jeder Gegenstand des Katalogs hat einen deutschen Namen', () => {
  const missing = uniqueItems().filter(([code]) => !eeItemName(code)).filter(([code, en]) => !itemNameDe(code) && !itemLabel(code).en && itemLabel(code).name === en && !['Boo', 'Katana', 'Ninja-To', 'Wakizashi', 'Aegis Fang', 'Diamond'].includes(en));
  assert.deepEqual(missing.map(([c, n]) => `${c}=${n}`), []);
});

test('Unbekannte Gegenstände: Helme sind einfach Helme, sonst Art und Code statt des nackten Codes', () => {
  assert.deepEqual(itemLabel('HELM01'), { name: 'Helm', en: 'Helmet' });
  assert.equal(itemLabel('IHELM10').name, 'Helm');
  assert.equal(itemLabel('BOOTZZ').name, 'Stiefel (BOOTZZ)');
  assert.equal(itemLabel('RINGZZ').name, 'Ring (RINGZZ)');
  assert.equal(itemLabel('MIHP1').name, 'MIHP1');
});

test('Gegenstände, die auf einen Charakter beschränkt oder nur in Spielständen zu finden sind', () => {
  assert.equal(itemLabel('BELT16').name, 'Gürtel des Frostwiderstands');
  assert.equal(itemLabel('RSBOOT').name, 'Rasaads Stiefel');
  assert.equal(itemLabel('FAMFAIR').name, 'Feendrache (Vertrauter)');
});

test('Schriftrolle Personen festhalten (SCRL1I) aus der deutschen Zauberliste', () => {
  assert.equal(itemLabel('SCRL1I').name, 'Schriftrolle: Personen festhalten');
});

test('Codes aus der Enhanced-Edition-Liste: Namen und Vertraute', () => {
  assert.deepEqual(itemLabel('NEBELT01'), { name: 'Adoys Gürtel', en: "Adoy's Belt" });
  assert.equal(itemLabel('STAFN1').name, 'Neeras Stab +1');
  assert.equal(itemLabel('SW1H79').name, 'Harrower +1, +3 gegen Untote');
  assert.equal(itemLabel('SCRL5Y').name, 'Schriftrolle: Großer Malison');
  assert.equal(itemLabel('SCRL2K').name, 'Brief');
  assert.equal(itemLabel('TTSWORD5').name, 'Kurzschwert', 'über den englischen Namen');
  assert.equal(itemLabel('TTSWORD6').name, 'Zweihänder');
  const fam: [string, string, string][] = [
    ['FAMCAT', 'Katze (Vertrauter)', 'fam_cat'], ['FAMDUST', 'Staubmephit (Vertrauter)', 'fam_mephit'],
    ['FAMFAIR', 'Feendrache (Vertrauter)', 'fam_fairy'], ['FAMFER', 'Frettchen (Vertrauter)', 'fam_ferret'],
    ['FAMIMP', 'Imp (Vertrauter)', 'fam_imp'], ['FAMPSD', 'Pseudodrache (Vertrauter)', 'fam_pseudodragon'],
    ['FAMQUAS', 'Quasit (Vertrauter)', 'fam_quasit'], ['FAMRAB', 'Kaninchen (Vertrauter)', 'fam_rabbit'],
    ['FAMFER25', 'Frettchen (Vertrauter)', 'fam_ferret'], ['FAMQUA25', 'Quasit (Vertrauter)', 'fam_quasit'],
  ];
  for (const [code, name, icon] of fam) {
    assert.equal(itemLabel(code).name, name, code);
    assert.equal(itemIconKey(code, undefined), icon, code);
  }
});
