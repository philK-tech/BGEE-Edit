import { itemInfo } from './item-info-de.js';
import { parseProps } from './item-props.js';
import { describeStats, isWornKind, itemStats, type ItemStats } from './item-stats.js';

/**
 * Lesbare Kurzform der Angaben der Liste: Kürzel ausgeschrieben, aber nah am Wortlaut, damit sich nichts ändert.
 * "+1 TP d. Feuer" → "+1 Schaden durch Feuer", "W+50 gg Feuer" steht schon als Widerstand in den Zahlen.
 */
function readable(clause: string): string {
  let t = clause.trim();
  t = t.replace(/^Zaubern=(\d+)%$/, 'Zauberchance $1 %');
  t = t.replace(/heilt (?:bis zu )?(\d+) TP/gi, (m0, n: string) => `${m0.toLowerCase().includes('bis zu') ? 'heilt bis zu' : 'heilt'} ${n} Trefferpunkte`);
  t = t.replace(/^(\d+)x\s/, '$1× ');
  t = t.replace(/(\d+(?:\.\.\d+)?)\s*TP d\.\s*(\S+)/g, '$1 Schaden durch $2');
  t = t.replace(/(\d+(?:\.\.\d+)?)\s*TP\/Rd\s+d\.\s*(\S+)/g, '$1 Schaden pro Runde durch $2');
  t = t.replace(/(\d+)x\/Tag/g, '$1×/Tag');
  t = t.replace(/\bgg\b/g, 'gegen').replace(/\bImm\./g, 'Immun').replace(/\bd\. /g, 'durch ');
  t = t.replace(/\bRW([+-]\d+)/g, (_, v: string) => `Rettungswurf ${v.replace('-', '−')}`).replace(/\bRW\b/g, 'Rettungswurf');
  t = t.replace(/\bAng\/Rd\b/g, 'Angriffe pro Runde').replace(/(\d+)\s*Rd\b/g, '$1 Runden').replace(/\bRd\b/g, 'Runde');
  t = t.replace(/(\d+)s\b/g, '$1 s').replace(/\bLP\b/g, 'Trefferpunkte').replace(/\bTP\b/g, 'Schaden');
  t = t.replace(/Schaden([+-])(\d+)-(\d+)/g, (_, sg: string, a: string, b: string) => `Schaden ${sg === '-' ? '−' : '+'}${a}–${b}`).replace(/Schaden([+-])(\d+)/g, (_, sg: string, a: string) => `Schaden ${sg === '-' ? '−' : '+'}${a}`);
  t = t.replace(/\(kein RW\)/g, '(kein Rettungswurf)').replace(/\bkomb\. mit\b/g, 'zusammen mit');
  t = t.replace(/^\+(\d+) Waffe gegen /, 'zählt als +$1 Waffe gegen ');
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/**
 * Eine zusammenhängende Beschreibung der Boni und Effekte eines Gegenstands: Zahlen (Rüstungsklasse, Verzauberung,
 * Schaden, Rettungswürfe, Widerstände, Immunitäten, Attribute, Zauberplätze, Tagesfähigkeiten) und danach die
 * Sondereffekte in lesbarer Form. Leer, wenn der Editor nichts über den Gegenstand weiß.
 */
export function describeItem(resref: string): string[] {
  const code = resref.trim().toUpperCase();
  const info = itemInfo(code);
  let stats: ItemStats | null = itemStats(code);
  const lines: string[] = [];
  let rest: string[] = [];
  let cursed = false;
  if (info) {
    const p = parseProps(info);
    rest = p.rest ?? [];
    cursed = !!p.cursed;
    if (!isWornKind(code)) {
      // Waffen, Stäbe, Tränke u. a.: Wirkungen aus der Liste mit anzeigen, nur Treffer und Schaden zählt schon die Verzauberung.
      const extra: ItemStats = { ...(stats ?? { origin: 'list' }) };
      const e = extra as unknown as Record<string, unknown>;
      const parsed = p as unknown as Record<string, unknown>;
      for (const f of ['ac', 'acVs', 'save', 'hp', 'hpPct', 'mr', 'res', 'imm', 'uses', 'attackBonus', 'speed', 'regen', 'skills', 'attrSet', 'attrAdd', 'wizard', 'priest'] as const) {
        if (parsed[f] !== undefined && e[f] === undefined) e[f] = f === 'acVs' ? (p.acVs ?? []).join('; ') : parsed[f];
      }
      stats = extra;
    }
  }
  if (stats) lines.push(...describeStats(stats));
  if (info) {
    const range = /^(\d+)-(\d+)$/.exec(info.value);
    if (range) {
      const i = lines.findIndex((l) => l.startsWith('Schaden '));
      const span = `${range[1]}–${range[2]}`;
      if (i >= 0) lines[i] = `${lines[i]} (${span})`;
      else lines.unshift(`Schaden ${span}`);
    } else if (/^I?POTN/.test(code) && info.value) lines.unshift(`Wirkdauer ${info.value.replace(/\bRd\b/, 'Runden')}`);
  }
  // Widerstände aus den Spieldateien stehen schon in den Zahlen: Reste wie "Kälte" oder "Säure und Elektrizität" aus der Liste weglassen.
  const bareResist = /^(?:(?:Säure|Kälte|Frost|Feuer|Elektrizität|Gift|Geschosse|Wucht|Klinge|Stich)(?:,\s*|\s+und\s+|\s*)?)+$/i;
  if (stats?.origin === 'db' && stats.res) rest = rest.filter((r) => !bareResist.test(r.trim()));
  lines.push(...rest.map(readable));
  if (cursed && !lines.includes('verflucht')) lines.push('verflucht');
  return [...new Set(lines.filter(Boolean))];
}
