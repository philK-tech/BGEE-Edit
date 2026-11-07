/** Attribute würfeln: Jede Fertigkeit beginnt bei einem festen Grundwert von 10 (60 insgesamt).
 *  Dazu kommt ein Punktetopf aus sechs Würfen mit je zwei W3 (2 bis 6 je Wurf): mindestens 12,
 *  höchstens 36 Punkte, frei auf die sechs Fertigkeiten verteilbar. */

export const ABILITY_BASE = 10;
const rollD3 = (): number => 1 + Math.floor(Math.random() * 3);

/** Punktetopf zum Verteilen: 6 × 2W3, also 12 bis 36. */
export function rollBonusPool(): number {
  let total = 0;
  for (let i = 0; i < 6; i++) total += rollD3() + rollD3();
  return total;
}
