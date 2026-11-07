import { currentDbGame, dbItem, dbRows } from './item-db.js';
import { dbStats } from './item-db-stats.js';
import { itemName } from './item-names.js';
import { itemInfo } from './item-info-de.js';
import { parseProps, type Ability } from './item-props.js';

/**
 * Werte der Gegenstände: Rüstungsklasse, ETW0, Schaden, Rettungswürfe, Trefferpunkte, Zauberplätze, Attribute.
 *
 * Zwei Stufen:
 * 1. Eine Tabelle mit den Werten aus Lilura1s "Baldur's Gate Item Code List" (lilura1.blogspot.com, BG1-Teil),
 *    dort stehen zu den meisten BG1-Gegenständen Code und Werte. Eingetragen ist nur, was die Quelle nennt.
 * 2. Regeln für alles andere, abgeleitet aus Code und Namen: "+N" bei Waffen (ETW0 und Schaden +N), Rüstungsart
 *    (Leder RK 8 … Ritterrüstung RK 1, je "+N" eine Stufe besser), Schilde, "of Protection +N", "Bracers of
 *    Defense AC N". Grundschaden je Waffenart nach AD&D-Regelwerk.
 * Einzelne Gegenstände können im Spiel abweichen (vor allem BG2 und Enhanced-Edition-Neuheiten). Die Spieldateien
 * (ITM) selbst liegen dem Editor nicht vor.
 *
 * Vorzeichen: "ac", "thac0", "save" sind Boni, positiv ist besser (RK sinkt, ETW0 sinkt, Wurf sinkt).
 */
export interface ItemStats {
  /** Rüstung, Robe oder Armschienen setzen die Grund-RK auf diesen Wert. */
  acSet?: number;
  /** RK-Bonus gegen alles. */
  ac?: number;
  /** Nur gegen bestimmte Angriffe, als Text angezeigt, nicht mitgerechnet. */
  acVs?: string;
  thac0?: number;
  /** Nur für Fernkampfwaffen (Armschienen des Bogenschießens). */
  thac0Missile?: number;
  dmg?: number;
  /** Grundschaden der Waffe, z. B. "2d4". */
  die?: string;
  save?: number;
  hp?: number;
  mr?: number;
  /** Magier-Zauberplätze: Grad (1-basiert) → "x2" oder "+N". */
  wizard?: Record<number, string>;
  priest?: Record<number, string>;
  /** Attribut wird auf diesen Wert gesetzt (Stärke als 18.100 = 18/00). */
  strSet?: number;
  dexSet?: number;
  dex?: number;
  con?: number;
  cha?: number;
  /** Prozent Widerstand je Schadensart (Feuer, Kälte, Elektrizität, Säure, Gift, Geschosse, Wucht, Klinge, Stich, Magieschaden). */
  res?: Record<string, number>;
  /** Immunitäten in Worten (Gift, Bezauberung, Bewegungseinschränkungen ...). */
  imm?: string[];
  /** Tagesfähigkeiten, z. B. "Unsichtbarkeit (1×/Tag)". */
  uses?: string[];
  attackBonus?: number;
  speed?: number;
  regen?: string;
  /** Diebesfertigkeiten und ähnliche Prozentwerte. */
  skills?: Record<string, number>;
  /** Trefferpunkte in Prozent. */
  hpPct?: number;
  /** Attribut wird auf diesen Wert gesetzt (außer Stärke und Geschick, dafür strSet und dexSet). */
  attrSet?: Partial<Record<Ability, number>>;
  attrAdd?: Partial<Record<Ability, number>>;
  /** Weitere Wirkung in Worten. */
  text?: string;
  cursed?: boolean;
  /** 'table' = aus der Quelle, 'rule' = abgeleitet, 'list' = aus der deutschen Gegenstandsliste gelesen, 'db' = aus den Spieldateien. */
  origin: 'table' | 'rule' | 'list' | 'db';
}

// Format: CODE[,CODE…]|schlüssel=wert;…  Schlüssel wie in ItemStats, wizard als wiz=1:x2 oder wiz=2:+1.
const RAW = `
AMUL14|ac=1;save=1
AMUL15|text=Schild-Amulett, beim Benutzen Grund-RK 4 und RK +2 gegen Geschosse für 5 Runden
AMUL16|wiz=2:+1
AMUL17|text=Beim Benutzen immun gegen Bezauberung, Schlaf, Festhalten, Verwirrung, Schwachsinn und Panik
AMUL18|text=ETW0 und Schaden +2 gegen Lykanthropen
AROW02|thac0=1
AROW04|thac0=1;text=+2W6 Säure
AROW10|thac0=4;text=+6 Schaden, Rettungswurf gegen Tod
AROW11|thac0=2
BOLT02|thac0=1;dmg=1
BOLT06|thac0=2;dmg=2
BULL01|dmg=1
BULL02|thac0=1;dmg=2
BULL03|thac0=2;dmg=3
AX1H02|dmg=1
AX1H03|thac0=2;dmg=2
AX1H05|thac0=2;dmg=2
AX1H07|text=Bei Treffer 80 % Zauberpatzer, Rettungswurf gegen Zauber -2
BELT02|acVs=RK +3 gegen Hiebwaffen
BELT03|acVs=RK +4 gegen Wuchtwaffen
BELT04|acVs=RK +4 gegen Stichwaffen
BELT05|cursed=1;text=Wechselt das Geschlecht
BLUN02|dmg=1
BLUN03|thac0=1;dmg=2
BLUN04|dmg=1
BLUN05|thac0=1;dmg=2
BLUN07|thac0=1;dmg=1
BLUN09|thac0=3;dmg=3;cursed=1;text=Berserkerwut
BLUN10|text=+3 gegen widernatürliche Wesen
BLUN11|thac0=2;dmg=3
HAMM03|thac0=2;dmg=3;text=+1 Elektrizität
HAMM04|thac0=1;dmg=2;text=ETW0 +4 und Schaden +5 gegen Riesen
STAF05|thac0=3;dmg=9
STAF06|thac0=2;die=2d4;dmg=2
STAF07|thac0=2;die=1d8;dmg=3
STAF08|thac0=3;dmg=3
BOOT01|text=Doppelte Bewegungsrate
BOOT02|text=Leise bewegen +35
BOOT03|text=Kälteresistenz +50 %
BOOT04|acVs=RK +5 gegen Geschosse
BOOT05|text=Elektrizitätsresistenz +50 %
BOW01|thac0=1;dmg=1
BOW02|thac0=2;dmg=3
BOW03|thac0=1
BOW04|thac0=2;dmg=1
BOW06|thac0=1;dmg=1
BOW07|thac0=3;dmg=2
BOW08|thac0=2;dmg=2
BRAC01|acSet=8
BRAC02|acSet=7
BRAC03|acSet=6
BRAC04|thac0Missile=2
BRAC06|strSet=18.100
BRAC07|dexSet=18
BRAC08|thac0=-10;dex=-2;cursed=1
BRAC09|thac0=1
BRAC10|thac0=1;dmg=2
BRAC11|thac0=-5;dmg=-5;cursed=1;text=75 % Zauberpatzer
CHAN01|acSet=5
CHAN02|acSet=4
CHAN03|acSet=3
CHAN04|acSet=4
CHAN05|acSet=3
CHAN06|acSet=1
CHAN07|acSet=2
CLCK01|ac=1;save=1
CLCK02|ac=2;save=2
CLCK03|acVs=RK +4 gegen Geschosse;text=Rettungswürfe gegen Tod, Odem und Zauberstäbe +2
CLCK04|text=Verwandlung in einen Wolf
CLCK05|ac=1;save=1;mr=25
CLCK06|text=Unauffindbarkeit
CLCK07|cha=2
CLCK08|cha=2;text=Bezaubern ohne Rettungswurf
CLCK09|text=Kälteresistenz +20 %
CLCK10|text=Feuerresistenz +20 %
CLCK11|text=Elektrizitätsresistenz
CLCK12|acVs=RK +1 gegen Hiebwaffen;text=Rettungswurf gegen Tod +1
CLCK13|acVs=RK +1 gegen Geschosse;text=Rettungswurf gegen Odem +1
CLCK14|acVs=RK +1 gegen Wuchtwaffen;text=Rettungswurf gegen Verwandlung +1
CLCK15,CLCK16,CLCK17,CLCK19|acSet=5;save=1;mr=5
CLCK20|text=Beim Benutzen RK +1 und RK +5 gegen Geschosse für 1 Runde
HELM02|cursed=1;text=Kehrt die Gesinnung um
HELM03|ac=1;cha=1
HELM04|save=1;text=Feuer-, Kälte- und Elektrizitätsresistenz +20 %
HELM05|text=Infravision
HELM06|text=Immun gegen Bezauberung
HELM07|ac=1;thac0=1;save=1;hp=5
HELM14|text=Immun gegen Panik
SW1H03|thac0=1;dmg=1;text=Schaden +3 gegen Gestaltwandler
SW1H06|thac0=2;dmg=2;text=+1 Kälte
SW1H13|ac=1;text=Feuerresistenz +50 %, nur für Xan
SW1H15|thac0=3;dmg=3
SW1H16|thac0=3;dmg=3;ac=2
SW1H18|text=ETW0 und Schaden +4 gegen Lykanthropen
SW1H23|thac0=2;dmg=2
SW1H24|thac0=1;dmg=1;text=+2 gegen Regenerierende, +3 gegen Kältewesen, +4 gegen Untote
SW1H99|die=1d8;dmg=5
SW2H03|thac0=3;dmg=3;cursed=1;text=Berserkerwut
SW2H06|thac0=2;dmg=2;text=Bewegungsfreiheit
SW2H07|thac0=3;dmg=3
LEAT01|acSet=8
LEAT02|acSet=7
LEAT03|acSet=6
LEAT04|acSet=7
LEAT05|acSet=6
LEAT06|acSet=5;cursed=1;text=Zieht Geschosse an
LEAT07|acSet=5
LEAT08|acSet=4;text=Leise bewegen +15
LEAT09|acSet=5
LEAT10|acSet=6
MISC72|ac=1;con=-2;cursed=1;acVs=RK +4 gegen Geschosse;text=Rettungswürfe +3, gegen Tod -4
MISC73|save=2;cursed=1;acVs=RK +5 gegen Geschosse;text=Immun gegen Zauber der Grade 1 und 2
MISC75|thac0=2;dmg=2;text=Gift, 6 Schaden je Runde bis 15
DART03|text=Betäubt 7 Runden, Rettungswurf gegen Zauber
DART04|text=Gift, 20 Schaden in 20 Sekunden
SLNG03|thac0=3;dmg=3
XBOW03|thac0=5;dmg=2
XBOW06|thac0=1;dmg=1;text=+1 Angriff je Runde
PLAT01|acSet=3
PLAT02|acSet=2
PLAT04|acSet=1
PLAT05|acSet=0
PLAT06|acSet=1
RING02|text=Feuerresistenz +40 %
RING05|text=Unsichtbarkeit
RING08|wiz=1:x2
RING09|text=Bewegungsfreiheit
RING21|text=Infravision
SHLD01|ac=1
SHLD02|ac=2
SHLD03|ac=1
SHLD04|ac=2
SHLD05|ac=1;acVs=RK +1 gegen Geschosse
SHLD06|ac=2;acVs=RK +1 gegen Geschosse
SHLD07|ac=2;acVs=RK +5 gegen Geschosse
SHLD08|ac=1
SHLD19|ac=3;acVs=RK +1 gegen Geschosse
SHLD20|ac=1;dex=1
DAGG02|thac0=1;dmg=1
DAGG03|thac0=2;dmg=2
DAGG04|thac0=2;dmg=2
DAGG09|thac0=1;dmg=1;text=+4 gegen Lykanthropen
SW1H09|thac0=2;dmg=2
SW1H10|thac0=3;dmg=3
SPER03|thac0=3;dmg=3;text=+3 Stichschaden
HALB02|thac0=1
HALB03|thac0=2;dmg=2
HALBRD01|thac0=3;dmg=3
`;

let table: Map<string, ItemStats> | null = null;

function parseTable(): Map<string, ItemStats> {
  const out = new Map<string, ItemStats>();
  for (const line of RAW.split('\n')) {
    const bar = line.indexOf('|');
    if (bar < 0) continue;
    const s: ItemStats = { origin: 'table' };
    for (const part of line.slice(bar + 1).split(';')) {
      const eq = part.indexOf('=');
      if (eq < 0) continue;
      const k = part.slice(0, eq).trim();
      const v = part.slice(eq + 1).trim();
      if (k === 'wiz' || k === 'prie') {
        const [lv, mod] = v.split(':');
        const key = k === 'wiz' ? 'wizard' : 'priest';
        (s[key] ??= {})[Number(lv)] = mod!;
      } else if (k === 'text' || k === 'acVs' || k === 'die') s[k] = v;
      else if (k === 'cursed') s.cursed = v === '1';
      else (s as unknown as Record<string, number>)[k] = Number(v);
    }
    for (const code of line.slice(0, bar).split(',')) out.set(code.trim().toUpperCase(), s);
  }
  return out;
}

// ------------------------------------------------------------------ Regeln

const WEAPON_PREFIXES = ['SW1H', 'SW2H', 'DAGG', 'AX1H', 'BLUN', 'HAMM', 'HALB', 'SPER', 'STAF', 'DART', 'SLNG', 'BOW', 'XBOW', 'AROW', 'BOLT', 'BULL'];

/** Grundschaden und eingebauter Schadensbonus je Waffenart (AD&D-Regelwerk, wie in BG). */
function baseWeapon(code: string, n: string): { die: string; plus: number } | null {
  const p = code.slice(0, 4);
  const has = (...w: string[]) => w.some((x) => n.includes(x));
  if (p === 'SW2H') return { die: '1d10', plus: 0 };
  if (p === 'SW1H') {
    if (has('bastard')) return { die: '2d4', plus: 0 };
    if (has('short sword', 'wakizashi')) return { die: '1d6', plus: 0 };
    if (has('katana')) return { die: '1d10', plus: 0 };
    if (has('dagger')) return { die: '1d4', plus: 0 };
    return { die: '1d8', plus: 0 }; // Langschwert, Krummsäbel, Ninjato
  }
  if (p === 'DAGG') return { die: '1d4', plus: 0 };
  if (p === 'AX1H') return has('throwing') ? { die: '1d6', plus: 0 } : { die: '1d8', plus: 0 };
  if (p === 'BLUN') {
    if (has('morning')) return { die: '2d4', plus: 0 };
    if (has('flail')) return { die: '1d6', plus: 1 };
    if (has('club')) return { die: '1d6', plus: 0 };
    return { die: '1d6', plus: 1 }; // Streitkolben
  }
  if (p === 'HAMM') return { die: '1d4', plus: 1 };
  if (p === 'HALB') return { die: '1d10', plus: 0 };
  if (p === 'SPER') return { die: '1d6', plus: 0 };
  if (p === 'STAF') return { die: '1d6', plus: 0 };
  if (p === 'DART') return { die: '1d3', plus: 0 };
  if (p === 'AROW') return { die: '1d6', plus: 0 };
  if (p === 'BOLT') return { die: '1d8', plus: 0 };
  if (p === 'BULL') return { die: '1d4', plus: 1 };
  return null; // Bögen, Armbrüste, Schleudern: Schaden kommt von der Munition
}

const plusOf = (n: string): number => {
  const m = /\+(\d)/.exec(n);
  return m ? Number(m[1]) : 0;
};

function ruleStats(code: string, name: string): ItemStats | null {
  const n = name.toLowerCase();
  const p = code.slice(0, 4);
  const plus = plusOf(n);
  const s: ItemStats = { origin: 'rule' };

  const prot = /protection \+(\d)/.exec(n);
  if (prot && (p === 'RING' || p === 'CLCK' || p === 'AMUL')) return { ...s, ac: Number(prot[1]), save: Number(prot[1]) };
  const bod = /defense ac (\d)/.exec(n);
  if (bod && p === 'BRAC') return { ...s, acSet: Number(bod[1]) };
  if (/archmagi/.test(n)) return { ...s, acSet: 5, save: 1, mr: 5 };

  if (p === 'LEAT' || p === 'CHAN' || p === 'PLAT') {
    let base: number | null = null;
    if (n.includes('full plate')) base = 1;
    else if (n.includes('plate')) base = 3;
    else if (n.includes('splint')) base = 4;
    else if (n.includes('chain')) base = 5;
    else if (n.includes('hide')) base = 6;
    else if (n.includes('studded')) base = 7;
    else if (n.includes('leather')) base = 8;
    if (base === null) return null;
    return { ...s, acSet: base - plus };
  }
  if (p === 'SHLD') {
    const large = n.includes('large');
    return { ...s, ac: 1 + plus, acVs: large ? 'RK +1 gegen Geschosse' : undefined };
  }
  if (WEAPON_PREFIXES.some((w) => code.startsWith(w))) {
    const b = baseWeapon(code, n);
    return { ...s, die: b?.die, thac0: plus || undefined, dmg: (b?.plus ?? 0) + plus || undefined };
  }
  return null;
}

/** Getragene Arten (Rüstungen, Schilde, Helme, Schmuck, Umhänge, Stiefel, Gürtel, Handschuhe), auch mit Spielvorsilbe. */
export const isWornKind = (code: string): boolean => WORN_KIND.test(code);
const WORN_KIND = /^(?:BD|OH[A-Z]?|NP|DW|CD|WA2?)?(AMUL|BAND|BELT|BOOT|BRAC|CHAN|CLCK|HELM|LEAT|PLAT|RING|ROBE|SHLD)|^(BRUENPLA|NPARM)/;

/** Felder, die eine Regel bereits liefert, gewinnen; die Liste füllt nur Lücken, damit nichts doppelt zählt. */
const FIELDS: (keyof ItemStats)[] = ['acSet', 'ac', 'thac0', 'thac0Missile', 'dmg', 'save', 'hp', 'mr', 'wizard', 'priest'];

/** Ergänzt Werte um das, was die deutsche Gegenstandsliste sagt (nur für getragene Gegenstände). */
function withList(code: string, base: ItemStats | null): ItemStats | null {
  if (!WORN_KIND.test(code)) return base;
  const info = itemInfo(code);
  if (!info) return base;
  const p = parseProps(info);
  // Von Hand geprüfte BG1-Werte (Tabelle) bleiben unverändert. Nur was die Tabelle als Text führt (Widerstände,
  // Immunitäten), kommt als Zahl dazu, damit es in die Summen eingeht.
  const fromTable = base?.origin === 'table';
  const out: ItemStats = base ? { ...base } : { origin: 'list' };
  const set = out as unknown as Record<string, unknown>;
  const parsed = p as unknown as Record<string, unknown>;
  if (fromTable) {
    if (p.res) {
      out.res = p.res;
      if (out.text && /widerstand|resistenz/i.test(out.text)) out.text = undefined;
    }
    for (const f of ['imm', 'uses', 'attackBonus', 'speed', 'regen', 'skills', 'hpPct'] as const) if (p[f] !== undefined) (set as Record<string, unknown>)[f] = p[f];
    return out;
  }
  for (const f of FIELDS) {
    if (parsed[f] === undefined) continue;
    // Die Liste nennt Rüstungsklasse und Schildwert genau, die Regel schätzt sie nur aus dem Namen.
    const authoritative = (f === 'acSet') || (f === 'ac' && /^(?:BD|OH[A-Z]?|NP|DW|CD|WA2?)?(SHLD|HELM)/.test(code));
    if (authoritative || set[f] === undefined) set[f] = parsed[f];
  }
  if (p.acVs && out.acVs === undefined) out.acVs = p.acVs.join('; ');
  for (const f of ['res', 'imm', 'uses', 'attackBonus', 'speed', 'regen', 'skills', 'hpPct'] as const) {
    if (p[f] !== undefined) (set as Record<string, unknown>)[f] = p[f];
  }
  if (p.attrSet) {
    const { str, dex, ...rest } = p.attrSet;
    if (str !== undefined) out.strSet = str;
    if (dex !== undefined) out.dexSet = dex;
    if (Object.keys(rest).length) out.attrSet = rest;
  }
  if (p.attrAdd) {
    const { dex, con, cha, ...rest } = p.attrAdd;
    if (dex !== undefined && out.dex === undefined) out.dex = dex;
    if (con !== undefined && out.con === undefined) out.con = con;
    if (cha !== undefined && out.cha === undefined) out.cha = cha;
    if (Object.keys(rest).length) out.attrAdd = rest;
  }
  return out;
}

/** ITM-Typen der getragenen Arten: Amulett, Rüstung, Gürtel, Stiefel, Handschuhe, Helm, Ring, Schild, Umhang. */
const WORN_TYPES = new Set([1, 2, 3, 4, 6, 7, 10, 12, 32]);
const DB_WORN_FIELDS: (keyof ItemStats)[] = ['acSet', 'ac', 'acVs', 'save', 'hp', 'hpPct', 'mr', 'res', 'strSet', 'dexSet', 'dex', 'con', 'cha', 'attrSet', 'attrAdd', 'thac0', 'thac0Missile', 'dmg'];

/**
 * Legt die Werte aus den Spieldateien über Tabelle, Regel und Liste. Bei getragenen Gegenständen ersetzen sie die dort
 * genannten Zahlen (auch wenn die Spieldateien nichts nennen: dann hat der Gegenstand den Wert nicht). Bei Waffen
 * gelten Treffer-, Schadensbonus und Grundschaden der ersten Angriffsfähigkeit. Alles andere (Tempo, Regeneration,
 * Tagesfähigkeiten, Fertigkeiten, Sondertexte) bleibt aus der Liste.
 */
function withDb(code: string, base: ItemStats | null): ItemStats | null {
  const it = dbItem(code);
  if (!it) return base;
  // BG1 und BG2 führen den Code verschieden (Ring des Zauberwissens: BG1 verdoppelt, BG2 gibt Zusatzplätze): ohne bekanntes Spiel gelten die bisherigen Werte.
  if (dbRows(code).length > 1 && !currentDbGame()) return base;
  const d = dbStats(code);
  if (!d) return base;
  const out: ItemStats = { ...(base ?? { origin: 'db' }), origin: 'db' };
  const set = out as unknown as Record<string, unknown>;
  const dd = d as unknown as Record<string, unknown>;
  if (WORN_TYPES.has(it.type)) {
    for (const f of DB_WORN_FIELDS) {
      if (dd[f] !== undefined) set[f] = dd[f];
      else if (f !== 'thac0' && f !== 'thac0Missile' && f !== 'dmg') delete set[f];
    }
    // Zauberplätze: nur ersetzen, wenn die Spieldateien welche nennen ("verdoppelt" lässt sich dort nicht lesen).
    if (d.wizard) out.wizard = d.wizard;
    if (d.priest) out.priest = d.priest;
    if (d.imm) out.imm = [...new Set([...(out.imm ?? []), ...d.imm])];
    if (d.res && out.text && /widerstand|resistenz/i.test(out.text)) delete out.text;
  } else if (it.attack) {
    out.thac0 = d.thac0;
    out.dmg = d.dmg;
    if (d.die) out.die = d.die;
  } else if (!d.uses) return base;
  if (d.uses) {
    // Zaubernamen aus den Spieldateien: Eintragen der Liste mit gleichem Namen werden genauer (Ladungen), Gegenstände ohne
    // Eintrag in der Liste bekommen ihre Fähigkeiten ganz. Sonst steht der Zauber schon im Sondertext der Liste.
    const key = (u: string) => u.replace(/ \(.*$/, '');
    if (itemInfo(code)) out.uses = (out.uses ?? []).map((u) => d.uses!.find((x) => key(x) === key(u)) ?? u);
    else out.uses = d.uses;
    if (!out.uses.length) delete out.uses;
  }
  return out;
}

/** Werte eines Gegenstands: Spieldateien, sonst Tabelle, Regel und Liste. Null, wenn nichts greift. */
export function itemStats(resref: string): ItemStats | null {
  return withDb(resref.trim().toUpperCase(), baseStats(resref));
}

function baseStats(resref: string): ItemStats | null {
  table ??= parseTable();
  const code = resref.trim().toUpperCase();
  const name = itemName(code) ?? '';
  const t = table.get(code);
  if (t) {
    // Grundschaden auch für Tabelleneinträge ergänzen
    if (!t.die && WEAPON_PREFIXES.some((w) => code.startsWith(w))) {
      const b = baseWeapon(code, name.toLowerCase());
      if (b) return { ...t, die: b.die };
    }
    return withList(code, t);
  }
  return withList(code, name ? ruleStats(code, name) : null);
}

const sign = (v: number) => (v > 0 ? `+${v}` : String(v));
const strText = (v: number) => (v > 18 && v < 19 ? `18/${Math.round((v - 18) * 1000) === 100 ? '00' : String(Math.round((v - 18) * 1000)).padStart(2, '0')}` : String(v));

/** Kurzbeschreibung auf Deutsch, z. B. "RK 1 · ETW0 +2 · Schaden 1W8+2". */
export function describeStats(s: ItemStats): string[] {
  const out: string[] = [];
  if (s.acSet !== undefined) out.push(`Rüstungsklasse ${s.acSet}`);
  if (s.ac) out.push(`RK ${sign(s.ac)}`);
  if (s.acVs) out.push(s.acVs);
  if (s.thac0) out.push(`ETW0 ${sign(s.thac0)}`);
  if (s.thac0Missile) out.push(`ETW0 ${sign(s.thac0Missile)} mit Fernkampfwaffen`);
  if (s.die) out.push(`Schaden ${s.die.replace('d', 'W')}${s.dmg ? sign(s.dmg) : ''}`);
  else if (s.dmg) out.push(`Schaden ${sign(s.dmg)}`);
  if (s.save) out.push(`Rettungswürfe ${sign(s.save)}`);
  if (s.hp) out.push(`Trefferpunkte ${sign(s.hp)}`);
  if (s.mr) out.push(`Magieresistenz ${s.mr} %`);
  // Gleiche Werte zusammenfassen: "Widerstand Kälte, Feuer, Elektrizität +20 %"
  const byValue = new Map<number, string[]>();
  for (const [k, v] of Object.entries(s.res ?? {})) (byValue.get(v) ?? byValue.set(v, []).get(v)!).push(k);
  for (const [v, kinds] of byValue) out.push(`Widerstand ${kinds.join(', ')} ${v > 0 ? '+' : ''}${v} %`);
  if (s.imm?.length) out.push(`Immun: ${s.imm.join(', ')}`);
  if (s.hpPct) out.push(`Trefferpunkte ${sign(s.hpPct)} %`);
  for (const [lv, mod] of Object.entries(s.wizard ?? {})) out.push(mod === 'x2' ? `Magierzauber Grad ${lv} verdoppelt` : `Magierzauber Grad ${lv} ${mod}`);
  for (const [lv, mod] of Object.entries(s.priest ?? {})) out.push(mod === 'x2' ? `Priesterzauber Grad ${lv} verdoppelt` : `Priesterzauber Grad ${lv} ${mod}`);
  if (s.strSet) out.push(`Stärke ${strText(s.strSet)}`);
  if (s.dexSet) out.push(`Geschick ${s.dexSet}`);
  if (s.dex) out.push(`Geschick ${sign(s.dex)}`);
  if (s.con) out.push(`Konstitution ${sign(s.con)}`);
  if (s.cha) out.push(`Charisma ${sign(s.cha)}`);
  const ABIL: Record<string, string> = { str: 'Stärke', dex: 'Geschick', con: 'Konstitution', int: 'Intelligenz', wis: 'Weisheit', cha: 'Charisma' };
  for (const [k, v] of Object.entries(s.attrSet ?? {})) out.push(`${ABIL[k]} ${v}`);
  for (const [k, v] of Object.entries(s.attrAdd ?? {})) out.push(`${ABIL[k]} ${sign(v)}`);
  if (s.attackBonus) out.push(`Angriffe pro Runde ${sign(s.attackBonus)}`);
  if (s.speed) out.push(`Bewegungstempo ${sign(s.speed)}`);
  if (s.regen) out.push(`Regeneration ${s.regen}`);
  for (const [k, v] of Object.entries(s.skills ?? {})) out.push(`${k} ${sign(v)}${k === 'Sagenkunde' ? '' : ' %'}`);
  for (const u of s.uses ?? []) out.push(u);
  if (s.text) out.push(s.text);
  if (s.cursed) out.push('verflucht');
  return out;
}
