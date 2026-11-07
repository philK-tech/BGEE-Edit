import type { ItemInfo } from './item-info-de.js';

/**
 * Wandelt die Eigenschaftstexte der deutschen Gegenstandsliste (item-info-de.ts) in Zahlen um: Rüstungsklasse,
 * Rettungswürfe, Widerstände, Immunitäten, Attribute, Trefferpunkte, Zauberplätze, Tagesfähigkeiten, Fertigkeiten.
 * Was sich nicht eindeutig lesen lässt, bleibt im Text der Liste stehen und wird hier ausgelassen.
 *
 * Schreibweise der Liste: "RK-2" = RK um 2 besser, "RK=5" = Grund-RK 5, "RW+1" = Rettungswürfe 1 besser,
 * "W+50 gg Feuer" = 50 % Widerstand, "W+10 gg Magie" = 10 % Magieresistenz, "ETW0-1" = Treffer 1 besser,
 * "Imm. gg X" = immun gegen X, "1x/Tag 'Zauber'" = einmal am Tag. Qualifizierte Angaben ("RW+6 gg Drachenodem",
 * "RW-2 gg Lähmung") sind in der Liste uneinheitlich und werden nicht in die Summen übernommen.
 */
export type Ability = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';

export interface ParsedProps {
  acSet?: number;
  ac?: number;
  acVs?: string[];
  thac0?: number;
  thac0Missile?: number;
  dmg?: number;
  save?: number;
  hp?: number;
  hpPct?: number;
  mr?: number;
  res?: Record<string, number>;
  imm?: string[];
  uses?: string[];
  attackBonus?: number;
  speed?: number;
  regen?: string;
  skills?: Record<string, number>;
  attrSet?: Partial<Record<Ability, number>>;
  attrAdd?: Partial<Record<Ability, number>>;
  wizard?: Record<number, string>;
  priest?: Record<number, string>;
  /** Klauseln, die sich nicht in Zahlen fassen lassen (Sondereffekte), im Wortlaut der Liste. */
  rest?: string[];
  cursed?: boolean;
}

const ABILITY: Record<string, Ability> = {
  Stärke: 'str', ST: 'str', Geschick: 'dex', GE: 'dex', Konstitution: 'con', KO: 'con',
  Intelligenz: 'int', IN: 'int', Weisheit: 'wis', WE: 'wis', Charisma: 'cha', CH: 'cha',
};

const RESIST_TARGET: [RegExp, string[]][] = [
  [/^(?:alle Waffen)$/i, ['Klinge', 'Stich', 'Wucht', 'Geschosse']],
  [/^Feuer$/i, ['Feuer']],
  [/^(?:Kälte|Frost)$/i, ['Kälte']],
  [/^(?:Elektrizität|Elekt\.?|Blitz)$/i, ['Elektrizität']],
  [/^Säure$/i, ['Säure']],
  [/^Gift$/i, ['Gift']],
  [/^(?:Geschosse|Geschosswaffen)$/i, ['Geschosse']],
  [/^(?:Wucht|Wuchtwaffen)$/i, ['Wucht']],
  [/^(?:Klinge|Klingenwaffen)$/i, ['Klinge']],
  [/^(?:Stich|Stichwaffen)$/i, ['Stich']],
  [/^magischen Schaden$/i, ['Magieschaden']],
];

/** Klauseln trennen (Komma und Semikolon), aber nicht innerhalb von Klammern; "2., 3. und 4. Grades" bleibt zusammen. */
function clauses(text: string): string[] {
  const t = text.replace(/(\d)\.,\s*(\d)/g, '$1. und $2');
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of t) {
    if (ch === '(' || ch === '[') depth++;
    if (ch === ')' || ch === ']') depth--;
    if ((ch === ',' || ch === ';') && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.filter(Boolean);
}

const strip = (s: string) => s.replace(/['’]/g, '').trim();
const splitList = (s: string) => s.split(/\s+und\s+|\/|,\s*/).map((x) => strip(x)).filter(Boolean);
const addTo = (rec: Record<string, number>, k: string, v: number) => {
  rec[k] = (rec[k] ?? 0) + v;
};

/** Grade aus "1..4.", "2-4.", "5.-7.", "2. und 3. und 4.", "7." (nur Zahlen vor dem Wort "Grad"). */
function grades(spec: string): number[] {
  const part = spec.replace(/Grades?.*$/i, '');
  const range = /(\d)\.{0,2}\s*(?:\.\.|-|\.-)\s*(\d)/.exec(part);
  if (range) {
    const a = Number(range[1]);
    const b = Number(range[2]);
    return Array.from({ length: b - a + 1 }, (_, i) => a + i);
  }
  return [...part.matchAll(/(\d)/g)].map((m) => Number(m[1]));
}

export function parseProps(info: ItemInfo): ParsedProps {
  const p: ParsedProps = {};
  const priest = /\b(Kl|Dr)\b/.test(info.note);
  if (/\bverfl\b/.test(info.note)) p.cursed = true;

  // Grundwert der Spalte "RK": "RK=8" setzt die Grund-RK, "RK-2" ist ein Bonus (Schilde, Helme).
  const value = info.value.trim();
  let m = /^RK=(-?\d+)$/.exec(value);
  if (m) p.acSet = Number(m[1]);
  m = /^RK-(\d+)$/.exec(value);
  if (m) p.ac = Number(m[1]);

  for (const raw of clauses(info.properties)) {
    const c = raw.replace(/^aber\s+/i, '');
    // Rüstungsklasse
    if ((m = /^RK-(\d+) und RK-(\d+) gg (.+?)(?: für .*)?$/.exec(c))) {
      p.ac = (p.ac ?? 0) + Number(m[1]);
      (p.acVs ??= []).push(`RK −${m[2]} gegen ${m[3]}`);
      continue;
    }
    if ((m = /^RK=(-?\d+)$/.exec(c))) {
      p.acSet = Number(m[1]);
      continue;
    }
    if ((m = /^(?:nur )?RK([-+])(\d+) gg (.+)$/.exec(c))) {
      (p.acVs ??= []).push(`RK ${m[1] === '-' ? '−' : '+'}${m[2]} gegen ${m[3]!.replace(/\s+für .*$/, '')}`);
      continue;
    }
    if ((m = /^RK([-+])(\d+)$/.exec(c))) {
      p.ac = (p.ac ?? 0) + (m[1] === '-' ? Number(m[2]) : -Number(m[2]));
      continue;
    }
    if ((m = /^RW\+(\d+)$/.exec(c))) {
      p.save = (p.save ?? 0) + Number(m[1]);
      continue;
    }
    // Widerstände und Magieresistenz
    if ((m = /^W\+(\d+)%? gg (.+)$/.exec(c))) {
      const n = Number(m[1]);
      for (const raw of splitList(m[2]!.replace(/\s+für .*$/, ''))) {
        const t = strip(raw);
        if (/^Magie$/i.test(t)) p.mr = (p.mr ?? 0) + n;
        else {
          const hit = RESIST_TARGET.find(([re]) => re.test(t));
          if (hit) for (const key of hit[1]) addTo((p.res ??= {}), key, n);
        }
      }
      continue;
    }
    // Immunitäten
    if ((m = /^Imm\. (?:gg|vor) (.+?)(?:\s*\(.*\))?$/.exec(c))) {
      const items = splitList(m[1]!).map((x) => x.replace(/^alle /i, '').replace(/^Einschränkungen der /i, '').replace(/^Magie des (.+)$/, 'Magie des $1'));
      (p.imm ??= []).push(...items);
      continue;
    }
    if (c === 'Handlungsfreiheit') {
      (p.imm ??= []).push('Bewegungseinschränkungen');
      continue;
    }
    // Trefferpunkte
    if ((m = /^L?P?max\+(\d+)%$/i.exec(c)) || (m = /^LPmax\+(\d+)%$/.exec(c))) {
      p.hpPct = (p.hpPct ?? 0) + Number(m[1]);
      continue;
    }
    if ((m = /^L(?:P)?max\+(\d+)$/.exec(c))) {
      p.hp = (p.hp ?? 0) + Number(m[1]);
      continue;
    }
    // Attribute
    if ((m = /^(Stärke|ST)=(\d+)(?:\/(\d+))?$/.exec(c))) {
      const bonus = m[3] === undefined ? 0 : m[3] === '00' ? 100 : Number(m[3]);
      (p.attrSet ??= {}).str = Number(m[2]) + bonus / 1000;
      continue;
    }
    if ((m = /^(Stärke|ST|Geschick|GE|Konstitution|KO|Intelligenz|IN|Weisheit|WE|Charisma|CH)=(\d+)$/.exec(c))) {
      (p.attrSet ??= {})[ABILITY[m[1]!]!] = Number(m[2]);
      continue;
    }
    if ((m = /^(Stärke|ST|Geschick|GE|Konstitution|KO|Intelligenz|IN|Weisheit|WE|Charisma|CH)([+-])(\d+)$/.exec(c))) {
      const k = ABILITY[m[1]!]!;
      (p.attrAdd ??= {})[k] = ((p.attrAdd ?? {})[k] ?? 0) + (m[2] === '-' ? -Number(m[3]) : Number(m[3]));
      continue;
    }
    if ((m = /^IN und GE\+(\d+)$/.exec(c))) {
      const n = Number(m[1]);
      p.attrAdd = { ...p.attrAdd, int: (p.attrAdd?.int ?? 0) + n, dex: (p.attrAdd?.dex ?? 0) + n };
      continue;
    }
    // Treffer, Schaden, Angriffe, Tempo
    if ((m = /^ETW0-(\d+) für Fernkampf$/.exec(c))) {
      p.thac0Missile = (p.thac0Missile ?? 0) + Number(m[1]);
      continue;
    }
    if ((m = /^(?:ETW0|TW)([-+])(\d+)$/.exec(c))) {
      p.thac0 = (p.thac0 ?? 0) + (m[1] === '-' ? Number(m[2]) : -Number(m[2]));
      continue;
    }
    if ((m = /^(?:TP|Schaden)([-+])(\d+)$/.exec(c))) {
      p.dmg = (p.dmg ?? 0) + (m[1] === '+' ? Number(m[2]) : -Number(m[2]));
      continue;
    }
    if ((m = /^Ang\/Rd\+(\d+(?:\/\d+)?)$/.exec(c))) {
      const [a, b] = m[1]!.split('/');
      p.attackBonus = (p.attackBonus ?? 0) + Number(a) / (b ? Number(b) : 1);
      continue;
    }
    if ((m = /^Bewegungstempo(?: des Trägers)?\+(\d+)$/.exec(c))) {
      p.speed = (p.speed ?? 0) + Number(m[1]);
      continue;
    }
    if ((m = /^(?:regeneriert|Regeneriert) (\d+) LP\/(\d+)?\s*(Rd|s|Sek|Min)\b/.exec(c))) {
      p.regen = `${m[1]} LP je ${m[2] ? m[2] + ' ' : ''}${m[3] === 'Rd' ? 'Runde' : m[3] === 'Min' ? 'Minute' : m[3] === 'Sek' || m[3] === 's' ? 'Sekunde' : m[3]}`;
      continue;
    }
    // Zauberplätze
    if ((m = /^(?:Anz\.|max\. Anzahl) (?:Zauber|Sprüche)(?: des)? (.+?)[: ]+\+(\d+)(?:\s*\(.*\))?$/.exec(c))) {
      const gs = grades(m[1]!);
      const target = priest ? (p.priest ??= {}) : (p.wizard ??= {});
      for (const g of gs) target[g] = `+${m[2]}`;
      continue;
    }
    // Tagesfähigkeiten
    if ((m = /^(\d+)x\/Tag:? (.+)$/.exec(c))) {
      const text = strip(m[2]!).replace(/\s+für \d+\s*(?:s|Rd|Min|Std|Stunden)\b.*$/, '').replace(/\s+r=\S+$/, '');
      (p.uses ??= []).push(`${text} (${m[1]}×/Tag)`);
      continue;
    }
    // Diebesfertigkeiten
    if ((m = /^alle Diebesfähigkeiten\+(\d+)%?$/.exec(c))) {
      addTo((p.skills ??= {}), 'alle Diebesfertigkeiten', Number(m[1]));
      continue;
    }
    if ((m = /^(Öffnen|Diebstahl|List|Leise|Verbergen|Fallen finden|Fallen stellen|Sagenkunde)([+-])(\d+)%?$/.exec(c))) {
      addTo((p.skills ??= {}), m[1]!, m[2] === '-' ? -Number(m[3]) : Number(m[3]));
      continue;
    }
    if ((m = /^(Öffnen|Diebstahl) und (Öffnen|Diebstahl)\+(\d+)%?$/.exec(c))) {
      addTo((p.skills ??= {}), m[1]!, Number(m[3]));
      addTo(p.skills, m[2]!, Number(m[3]));
      continue;
    }
    // Kein Zahlenwert: Sondereffekt im Wortlaut (Grundwerte wie "ETW0 -2" bei Waffen stecken schon in der Verzauberung)
    if (!/^ETW0 ?-\d+$/.test(c)) (p.rest ??= []).push(c);
  }
  return p;
}
