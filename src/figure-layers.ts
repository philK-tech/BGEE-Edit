/**
 * Figur aus hinterlegten Bildern: Welche Körperbasis und welche Ebenen (Helm, Schild, Waffe) gehören zur Datei?
 * Reine Logik ohne Darstellung. Die Bilder stehen im Ordner sprites/ neben der Seite (siehe assets/sprites/README.md),
 * die Anzeige in ui/figure-sprites.ts.
 *
 * Blickrichtungen: 8 Bilder je Ebene, Reihenfolge Süd, Südwest, West, Nordwest, Nord, Nordost, Ost, Südost.
 */
import type { ChrFile } from './chr.js';
import { dbItem } from './item-db.js';
import { ITEM_SLOT } from './schema.js';

/** Eine Ebene (Raster aus 4 x 2 Feldern, jedes Feld gleich groß, Fußpunkt überall an derselben Stelle). */
export interface LayerDef {
  /** Bilddatei; bei Ebenen, die je Körper eigens gerendert sind, stattdessen byBody. */
  file?: string;
  /** Bilddatei je Körperbasis (cloth, leather, chain, plate, robe). */
  byBody?: Record<string, string>;
  /** Bei Drehscheiben-Ebenen: Ausschnitt [x, y, Breite, Höhe] je Richtung im Raster der Datei. */
  frames?: [number, number, number, number][];
  /** Sitz am Körper je Richtung: Mitte x, y im Körperfeld, Maßstab, Drehung in Grad. */
  place?: [number, number, number, number][];
  /** Richtungen (0 bis 7), in denen die Ebene hinter dem Körper liegt (zum Beispiel Schild bei abgewandter Figur). */
  behind?: number[];
}

/** Dateiname des Ruhebilds n (n ≥ 1) zu einer Bilddatei: "layer_helm_cloth.webp" → "layer_helm_cloth_i1.webp". */
export const idleFile = (file: string, n: number): string => (n > 0 ? file.replace(/\.webp$/, `_i${n}.webp`) : file);

export interface SpriteManifest {
  /** Anzahl der Ruhebilder je Blickrichtung (Atmen im Stand); fehlt oder 1 = kein Leerlauf. */
  idle?: number;
  /** Größe eines Feldes in Bildpunkten. */
  cell: [number, number];
  /** Körperbasen nach Rüstungsart: cloth, robe, leather, chain, plate. */
  bodies: Record<string, LayerDef>;
  /** Ebenen nach Schlüssel, zum Beispiel helm, shield, sword_large, bow. */
  layers: Record<string, LayerDef>;
}

export interface FigurePlan {
  body: string;
  /** Ebenen von hinten nach vorn, jeweils Schlüssel aus dem Manifest. */
  layers: string[];
}

/** Rüstungsart aus dem deutschen Namen (die Daten des Spiels nennen die Art nicht in einem Feld). */
export function armorKind(name: string): 'plate' | 'chain' | 'leather' | 'robe' | 'cloth' {
  if (/leder|beschlag|studded|leather|fell/i.test(name)) return 'leather';
  if (/platt|harnisch|plate|vollrüstung/i.test(name)) return 'plate';
  if (/kett|schupp|splint|brigant|chain|scale|mail/i.test(name)) return 'chain';
  if (/robe|gewand|kutte|mantel|kleid/i.test(name)) return 'robe';
  return 'cloth';
}

/** Reihenfolge der Ersatz-Körper, wenn eine Rüstungsart (noch) kein eigenes Bild hat. */
const FALLBACK: Record<string, string[]> = {
  plate: ['plate', 'chain', 'leather', 'cloth'],
  chain: ['chain', 'plate', 'leather', 'cloth'],
  leather: ['leather', 'chain', 'cloth'],
  robe: ['robe', 'cloth'],
  cloth: ['cloth'],
};

/** Bilddatei einer Ebene für einen Körper (null, wenn es für ihn keine gibt). */
export const layerFile = (def: LayerDef, body: string): string | null => def.byBody ? def.byBody[body] ?? null : def.file ?? null;

/** ITM-Typ einer Waffe → Ebenenschlüssel. */
export const WEAPON_LAYER: Record<number, string> = {
  15: 'bow', 16: 'dagger', 17: 'mace', 18: 'sling', 19: 'sword_small', 20: 'sword_large', 21: 'hammer', 22: 'morningstar',
  23: 'flail', 24: 'dart', 25: 'axe', 26: 'staff', 27: 'crossbow', 29: 'spear', 30: 'halberd', 41: 'club',
};

/** Ersatz-Ebene für Waffenarten ohne eigenes Bild (zum Beispiel Morgenstern und Hammer sehen wie der Streitkolben aus). */
const WEAPON_STAND_IN: Record<string, string> = { hammer: 'mace', morningstar: 'mace', flail: 'mace', club: 'mace' };

/** Helmform aus dem deutschen Namen: Hörnerhelm, Topfhelm, Haube (Leder, Stoff, Kette) oder sonst der offene Helm. */
export function helmKey(name: string): string {
  if (/horn|hörner/i.test(name)) return 'helm';
  if (/topf|groß|gross|great|vollhelm|kübel/i.test(name)) return 'helm_topf';
  if (/kappe|haube|kapuze|leder|stoff|cap|coif|hood/i.test(name)) return 'helm_haube';
  return 'helm_offen';
}

/** Schildform aus dem deutschen Namen: runde Schilde (Rundschild, Buckler) oder sonst das Wappenschild. */
export const shieldKey = (name: string): string => (/rund|buckler|round|tartsche/i.test(name) ? 'shield_round' : 'shield');

/** Wahl der Bilder aus dem Inventar. Fehlende Ebenen im Manifest werden ausgelassen. */
export function planFigure(cre: ChrFile, manifest: SpriteManifest): FigurePlan {
  const inv = cre.getInventory();
  const item = (slot: number) => {
    const it = inv[slot];
    return it ? dbItem(it.resref.toUpperCase()) : undefined;
  };
  const armor = item(ITEM_SLOT.BODY);
  const kind = armor ? armorKind(armor.name) : 'cloth';
  const female = typeof cre.get === 'function' && Number(cre.get('gender')) === 2;
  const order = FALLBACK[kind] ?? [];
  // Frauen: erst die weiblichen Körper (Schlüssel "f_..."), dann die männlichen als Ersatz
  const body = [...(female ? order.map((k) => `f_${k}`) : []), ...order, ...(female ? Object.keys(manifest.bodies).filter((k) => k.startsWith('f_')) : []), ...Object.keys(manifest.bodies)].find((k) => manifest.bodies[k]) ?? '';
  const layers: string[] = [];
  const add = (key: string | undefined) => {
    if (key && manifest.layers[key]) layers.push(key);
  };
  const sh = item(ITEM_SLOT.SHIELD);
  add(sh ? shieldKey(sh.name) : undefined);
  let weapon = '';
  for (const s of [ITEM_SLOT.QUICK_WEAPON1, ITEM_SLOT.QUICK_WEAPON2, ITEM_SLOT.QUICK_WEAPON3, ITEM_SLOT.QUICK_WEAPON4]) {
    const w = item(s);
    if (w && WEAPON_LAYER[w.type]) {
      weapon = WEAPON_LAYER[w.type]!;
      break;
    }
  }
  add(manifest.layers[weapon] ? weapon : WEAPON_STAND_IN[weapon]);
  const hd = item(ITEM_SLOT.HEAD);
  add(hd ? helmKey(hd.name) : undefined);
  return { body, layers };
}

/** Blickrichtung 0 bis 7 aus einem Drehwinkel in Bogenmaß (0 = Süd, wächst über Südwest nach West). */
export const dirFromYaw8 = (yaw: number): number => ((Math.round((yaw / (Math.PI * 2)) * 8) % 8) + 8) % 8;
