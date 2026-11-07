import { dbSpellName } from './spell-db.js';
import { allSpells, spellName } from './spell-names.js';
import { spellNameDe } from './spell-names-de.js';

/** Zaubertyp im CRE: 0 = Priester und Druiden, 1 = Magier, 2 = angeboren. */
export const SPELL_TYPE = { PRIEST: 0, WIZARD: 1, INNATE: 2 } as const;

export function spellTypeOf(resref: string): number | undefined {
  const p = resref.trim().toUpperCase().slice(0, 4);
  if (p === 'SPPR') return SPELL_TYPE.PRIEST;
  if (p === 'SPWI') return SPELL_TYPE.WIZARD;
  if (p === 'SPIN') return SPELL_TYPE.INNATE;
  return undefined;
}

/** Grad 0-basiert (SPWI304 → 2), aus der Ziffer im Namen. undefined, wenn sie nicht lesbar ist. */
export function spellLevelOf(resref: string): number | undefined {
  const m = /^SP(?:WI|PR)(\d)\d\d/i.exec(resref.trim());
  return m ? Number(m[1]) - 1 : undefined;
}

export interface SpellLabel {
  /** Anzeigename: deutsch, sonst englisch, sonst der Code. */
  name: string;
  /** Englischer Name, wenn er sich vom Anzeigenamen unterscheidet. */
  en?: string;
}

export function spellLabel(resref: string): SpellLabel {
  const de = spellNameDe(resref);
  const en = spellName(resref);
  if (de) return { name: de, en: en && en !== de ? en : undefined };
  return { name: en ?? dbSpellName(resref) ?? resref };
}

export interface CatalogSpell {
  resref: string;
  name: string;
  en?: string;
  /** 0-basiert. */
  level: number;
  type: number;
}

/** Alle Zauber mit Namen für die Suche beim Hinzufügen. */
export function spellCatalog(type: number): CatalogSpell[] {
  const out: CatalogSpell[] = [];
  for (const [resref] of allSpells()) {
    if (spellTypeOf(resref) !== type) continue;
    const level = spellLevelOf(resref);
    if (level === undefined) continue;
    const l = spellLabel(resref);
    out.push({ resref, name: l.name, en: l.en, level, type });
  }
  return out.sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, 'de'));
}
