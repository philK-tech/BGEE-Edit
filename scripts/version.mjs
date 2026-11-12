#!/usr/bin/env node
// scripts/version.mjs
//
// EINHEITLICHE VERSIONSFÜHRUNG (gleiche Datei in Synoptikus, Bürokratix, BGEE-Edit und Klinik-Browser).
//
// Quelle der Wahrheit ist "version" in package.json. Alle weiteren Stellen, an denen die Nummer
// im Quelltext steht, nennt package.json unter "versionsstellen"; jede Stelle ist eine Datei und
// ein regulärer Ausdruck mit GENAU EINER Fanggruppe um die Nummer:
//
//   "versionsstellen": [
//     { "datei": "public/js/app.js", "muster": "const VERSION = \"(\\d+\\.\\d+\\.\\d+)\"" }
//   ],
//   "versionsprotokoll": { "datei": "CHANGELOG.md" }                    (Überschrift "## … <Version> …")
//   "versionsprotokoll": { "datei": "x.html", "muster": "\\['{v}'," }   (eigenes Muster, {v} = Version)
//
// Aufruf:
//   node scripts/version.mjs pruefe              alle Stellen gleich? Protokolleintrag vorhanden? (Exit 1 bei Abweichung)
//   node scripts/version.mjs setze 1.6.9         schreibt die Nummer an alle Stellen
//   node scripts/version.mjs setze patch         nächste Nummer: Patch +1, auf x.y.9 folgt x.(y+1).0, auf x.9.9 folgt (x+1).0.0
//
// Keine Stelle wird zweistellig (Regel aller Projekte); pruefe meldet eine Nummer wie 0.13.0 als Fehler.
//
// "setze" schreibt KEINEN Protokolleintrag; den schreibt ein Mensch. Danach fehlt er, und "pruefe" schlägt an,
// bis er da ist. Die Regeln einer Fanggruppe werden selbst geprüft: ein Muster, das nichts oder mehrfach
// trifft, ist ein Fehler und wird nie still übergangen.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const wurzel = join(dirname(fileURLToPath(import.meta.url)), "..");
const lies = (d) => readFileSync(join(wurzel, d), "utf8");
const schreibe = (d, t) => writeFileSync(join(wurzel, d), t);
const NUMMER = /^\d+\.\d+\.\d+$/;
const maskiere = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const paket = JSON.parse(lies("package.json"));
const stellen = paket.versionsstellen || [];
const protokoll = paket.versionsprotokoll || null;

function trefferInDatei(stelle) {
  const text = lies(stelle.datei);
  const re = new RegExp(stelle.muster, "gm");
  const treffer = [...text.matchAll(re)];
  return { text, re, treffer };
}

function pruefe() {
  const fehler = [];
  const soll = paket.version;
  if (!NUMMER.test(soll || "")) fehler.push(`package.json: Version "${soll}" entspricht nicht dem Muster N.N.N ohne Zusatz.`);
  else if (soll.split(".").some((t) => Number(t) > 9)) fehler.push(`package.json: Version "${soll}" hat eine zweistellige Stelle; auf x.y.9 folgt x.(y+1).0, auf x.9.9 folgt (x+1).0.0.`);

  if (existsSync(join(wurzel, "package-lock.json"))) {
    const sperre = JSON.parse(lies("package-lock.json"));
    if (sperre.version !== soll) fehler.push(`package-lock.json (${sperre.version}) weicht von package.json (${soll}) ab.`);
    const w = sperre.packages && sperre.packages[""];
    if (w && w.version !== soll) fehler.push(`package-lock.json, Wurzelpaket (${w.version}) weicht von package.json (${soll}) ab.`);
  }

  for (const s of stellen) {
    const { treffer } = trefferInDatei(s);
    if (treffer.length !== 1) { fehler.push(`${s.datei}: Muster trifft ${treffer.length}-mal, erwartet genau einmal (${s.muster}).`); continue; }
    if (treffer[0][1] !== soll) fehler.push(`${s.datei} (${treffer[0][1]}) weicht von package.json (${soll}) ab.`);
  }

  if (protokoll) {
    const text = lies(protokoll.datei);
    const v = maskiere(soll);
    const re = new RegExp(protokoll.muster ? protokoll.muster.replace("{v}", v) : `^## .*(?<![\\d.])${v}(?![\\d.])`, "m");
    if (!re.test(text)) fehler.push(`${protokoll.datei}: kein Eintrag für Version ${soll}.`);
  }
  return fehler;
}

function naechste(aktuell) {
  let [a, b, c] = aktuell.split(".").map(Number);
  c += 1;
  if (c > 9) { c = 0; b += 1; }
  if (b > 9) { b = 0; a += 1; }
  return `${a}.${b}.${c}`;
}

function setze(arg) {
  const neu = arg === "patch" ? naechste(paket.version) : arg;
  if (!NUMMER.test(neu || "") || neu.split(".").some((t) => Number(t) > 9)) { console.error(`Ungültige Version "${arg}". Erwartet N.N.N ohne zweistellige Stelle oder "patch".`); process.exit(2); }
  const alt = paket.version;

  const pj = lies("package.json").replace(/("version"\s*:\s*")[^"]+(")/, `$1${neu}$2`);
  schreibe("package.json", pj);

  if (existsSync(join(wurzel, "package-lock.json"))) {
    let t = lies("package-lock.json");
    t = t.replace(/("version"\s*:\s*")[^"]+(")/, `$1${neu}$2`); // erste Fundstelle: oben
    t = t.replace(/("packages"\s*:\s*\{\s*""\s*:\s*\{[^}]*?"version"\s*:\s*")[^"]+(")/, `$1${neu}$2`);
    schreibe("package-lock.json", t);
  }

  for (const s of stellen) {
    const { text, re, treffer } = trefferInDatei(s);
    if (treffer.length !== 1) { console.error(`${s.datei}: Muster trifft ${treffer.length}-mal, erwartet genau einmal. Abbruch.`); process.exit(2); }
    const m = treffer[0];
    const von = m.index + m[0].indexOf(m[1]);
    schreibe(s.datei, text.slice(0, von) + neu + text.slice(von + m[1].length));
  }
  console.log(`Version ${alt} → ${neu}`);
  if (protokoll) console.log(`Noch zu tun: Eintrag für ${neu} in ${protokoll.datei} schreiben, danach "node scripts/version.mjs pruefe".`);
}

const [befehl, arg] = process.argv.slice(2);
if (befehl === "pruefe") {
  const f = pruefe();
  if (f.length) { f.forEach((x) => console.error("FEHLER: " + x)); process.exit(1); }
  console.log(`Version ${paket.version}: alle ${stellen.length + 1 + (existsSync(join(wurzel, "package-lock.json")) ? 1 : 0)} Stellen stimmen überein${protokoll ? ", Protokolleintrag vorhanden" : ""} ✓`);
} else if (befehl === "setze") {
  setze(arg);
} else {
  console.error("Aufruf: node scripts/version.mjs pruefe | setze <N.N.N|patch>");
  process.exit(2);
}
