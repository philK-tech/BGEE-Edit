import { dbRows } from '../item-db.js';
import { spellKind } from '../spell-icons.js';
import { h } from './dom.js';
import { ICON_DATA } from '../icon-data.generated.js';

/**
 * Symbole. Eigene Bilder liegen in assets/icons/<schluessel>.webp (oder .png) und werden beim Build eingebettet.
 * Fehlt ein Bild, zeigt die Oberfläche ein Emoji. Feinere Schlüssel (z. B. "potion_fire") fallen auf ihren
 * Grundschlüssel zurück ("potion"), bevor das Emoji greift.
 */
const EMOJI: Record<string, string> = {
  sword: '⚔️', axe: '🪓', mace: '🔨', hammer: '🔨', dagger: '🗡️', spear: '🔱', halberd: '🔱', staff: '🪄', bow: '🏹', crossbow: '🎯', sling: '🪃', dart: '➴',
  arrow: '➶', bolt: '⚡', bullet: '⚫', helmet: '⛑️', armor: '🥋', robe: '👘', shield: '🛡️', cloak: '🧥', boots: '🥾', gloves: '🧤', belt: '🎗️', ring: '💍',
  amulet: '📿', potion: '🧪', scroll: '📜', wand: '✨', gem: '💎', key: '🗝️', book: '📕', bag: '🎒', coin: '🪙', chest: '📦', quiver: '🏺', rod: '📏',
  str: '💪', dex: '🤸', con: '🫀', int: '🧠', wis: '🦉', cha: '🎭', hp: '❤️', xp: '⭐', gold: '🪙', skull: '💀', save: '💾', open: '📂',
  ac: '🛡️', thac0: '🎯', resist: '🔰', pearl: '🦪', horn: '📯', harp: '🎼', figurine: '🗿', club: '🏏', katana: '⚔️',
  mage: '📖', priest: '☀️', innate: '✳️', star_full: '★', star_empty: '☆', pin: '📍', party: '👥', settings: '⚙️', undo: '↩️', warning: '⚠️', check: '✔️', search: '🔍',
};

/** Feine Schlüssel, deren Grundschlüssel sich nicht aus dem Namen vor dem Unterstrich ergibt. */
const ALIAS: Record<string, string> = {
  greatsword: 'sword', shortsword: 'sword', rapier: 'sword', scimitar: 'sword', bastard: 'sword',
  greataxe: 'axe', handaxe: 'axe', morningstar: 'mace', maul: 'hammer', flail: 'mace', glaive: 'halberd', trident: 'spear', javelin: 'spear', sickle: 'dagger',
  shortbow: 'bow', composite_bow: 'bow', heavy_crossbow: 'crossbow', oil_fire: 'potion', vial_acid: 'potion', dust: 'potion',
  circlet: 'helmet', gauntlets: 'gloves', necklace: 'amulet', locket: 'amulet', heart: 'hp', lockpicks: 'key', manual: 'book', tome: 'book',
  club: 'mace', katana: 'sword', pearl: 'gem', gold_pile: 'coin', horn: 'chest', harp: 'chest', figurine: 'chest',
  map: 'scroll', letter: 'scroll', rune: 'gem', idol: 'chest', wand_fire: 'wand', wand_magic: 'wand',
};

export function baseKey(key: string): string {
  if (EMOJI[key]) return key;
  if (ALIAS[key]) return ALIAS[key]!;
  const head = key.split('_')[0]!;
  return EMOJI[head] ? head : key;
}

const emojiFor = (key: string, fallback?: string): string => fallback ?? EMOJI[baseKey(key)] ?? '❔';

/** Symbol als Element: eigenes Bild, sonst (oder bei Ladefehler) Emoji. */
export function icon(key: string, extraClass = '', fallback?: string): HTMLElement {
  const data = ICON_DATA[key];
  const wrap = h('span', { class: `ico ${extraClass}`.trim(), 'aria-hidden': 'true' });
  if (!data) {
    wrap.textContent = emojiFor(key, fallback);
    return wrap;
  }
  wrap.classList.add('img');
  const img = h('img', { src: data, alt: '', draggable: 'false' });
  img.addEventListener('error', () => {
    wrap.classList.remove('img');
    wrap.textContent = emojiFor(key, fallback);
  });
  wrap.append(img);
  return wrap;
}

/** Zaubersymbol mit Klasse für die Farbcodierung (k-damage, k-buff, k-other), die einfarbige Ansicht färbt darüber ein. */
export function spellIcon(key: string, extraClass = ''): HTMLElement {
  const kind = spellKind(key);
  return icon(key, `${kind ? `spell k-${kind} ` : ''}${extraClass}`.trim());
}

export const hasCustomIcons = (): boolean => Object.keys(ICON_DATA).length > 0;

/** Klassen-Emoji für die Gruppenleiste. */
const CLASS_EMOJI: Record<number, string> = {
  1: '🧙', 2: '⚔️', 3: '☀️', 4: '🗡️', 5: '🎵', 6: '🛡️', 7: '⚔️', 8: '⚔️', 9: '🗡️', 10: '🎭',
  11: '🌿', 12: '🏹', 13: '🧙', 14: '🧙', 15: '🗡️', 16: '🌿', 17: '⚔️', 18: '🏹', 19: '🔮', 20: '👊',
};
export const classEmoji = (id: number): string => CLASS_EMOJI[id] ?? '👤';

// ------------------------------------------------------------------ Zuordnung Item zu Symbol

/**
 * Wählt das Symbol zu einem Item. Grundlage ist das Präfix des Codes, verfeinert durch Stichwörter im
 * (englischen) Namen. Ohne Namen (oder bei unbekanntem Gegenstand) gilt der Grundschlüssel.
 */
/** Nimmt den ersten Schlüssel, für den ein eigenes Bild eingebettet ist, sonst den letzten (Grundschlüssel). */
const pick = (...keys: string[]): string => keys.find((k) => k in ICON_DATA) ?? keys[keys.length - 1]!;
/** Nimmt das erste Symbol, für das ein Bild vorhanden ist, sonst das letzte. So lassen sich neue Symbole nachrüsten. */
export const pickIcon = pick;

const IOUN_COLORS: [string, string][] = [
  ['pearly white', 'ioun_white'], ['dusty rose', 'ioun_rose'], ['pale green', 'ioun_green'], ['golden', 'ioun_gold'],
  ['obsidian', 'ioun_obsidian'], ['silver', 'ioun_silver'], ['lavender', 'ioun_lavender'], ['bronze', 'ioun_bronze'],
];

const RING_COLORS: [string, string[]][] = [
  ['ring_opal', ['fire opal', 'flamedance', 'fire resistance']],
  ['ring_ruby', ['ruby ring', 'bloodstone ring', 'garnet', 'regeneration']],
  ['ring_jade', ['jade', 'animal friendship']],
  ['ring_onyx', ['onyx', 'danger sense', 'clumsiness']],
  ['ring_gold', ['gold ring', 'holiness', 'human influence', 'plain ring']],
  ['ring_wood', ['free action']],
  ['ring_signet', ['protection', 'princes', "guard's ring"]],
  ['ring_skull', ['folly', 'discipliner']],
  ['ring_cluster', ['wizardry', 'acuity', 'djinni', 'invisibility']],
];
const AMUL_COLORS: [string, string[]][] = [
  ['amulet_sun', ['talos', 'lathander', 'helm', 'sune', 'holy symbol']],
  ['amulet_shield', ['shield amulet', 'protection', 'life protection']],
  ['amulet_eye', ['metaspell', 'spell warding', 'magic resistance']],
  ['amulet_star', ['seldarine', 'master harper']],
  ['amulet_vial', ['proof against poison', 'antidote']],
  ['amulet_jade', ['greenstone']],
  ['amulet_garnet', ['bloodstone amulet', 'agni mani']],
  ['amulet_fang', ['wolfsbane']],
  ['amulet_skull', ['amulet of power', 'form stability']],
];

/** ITM-Typ → Symbol, wenn Code und Name nichts Besseres hergeben. */
const ICON_BY_TYPE: Record<number, string[]> = {
  1: ['amulet'], 2: ['armor_leather'], 3: ['belt'], 4: ['boots'], 5: ['arrow'], 6: ['gloves'], 7: ['helmet'], 8: ['key'], 9: ['potion'],
  10: ['ring'], 11: ['scroll'], 12: ['shield_kite'], 14: ['bullet'], 15: ['bow'], 16: ['dagger'], 17: ['mace'], 18: ['sling'],
  19: ['shortsword', 'sword'], 20: ['sword'], 21: ['hammer'], 22: ['mace'], 23: ['mace'], 24: ['dart'], 25: ['axe'], 26: ['staff'],
  27: ['crossbow'], 28: ['gloves'], 29: ['spear'], 30: ['halberd'], 31: ['bolt'], 32: ['cloak'], 33: ['coin'], 34: ['gem'],
  35: ['wand'], 36: ['bag'], 37: ['book'],
};

export function itemIconKey(resref: string, name?: string): string {
  const k = iconKeyByCode(resref, name);
  if (k !== 'chest') return k;
  const t = dbRows(resref)[0]?.type;
  const alt = t !== undefined ? ICON_BY_TYPE[t] : undefined;
  return alt ? pick(...alt, 'chest') : k;
}

function iconKeyByCode(resref: string, name?: string): string {
  const key = resref.trim().toUpperCase();
  const noI = key.length > 4 && key.startsWith('I') && key !== 'IMOENHP1' ? key.slice(1) : key;
  // Spielvorsilben der Enhanced Editions (BD = Siege of Dragonspear, OH = Erweiterungsquests, DW = Drow ...) vor der Art.
  const base = noI.replace(/^(?:BD|OH[A-Z]?|DW|CD|EN)(?=(?:AMUL|AROW|AX1H|BELT|BLUN|BOLT|BOOT|BOW|BRAC|BULL|CHAN|CLCK|DAGG|DART|HALB|HAMM|HELM|LEAT|PLAT|POTN|RING|ROBE|SHLD|SLNG|SPER|STAF|SW1H|SW2H|WAND|XBOW|QUIVER|BAND|SCRL))/, '');
  const p = base.slice(0, 4);
  const n = (name ?? '').toLowerCase();
  const has = (...w: string[]) => w.some((x) => n.includes(x));

  // Vertraute (Gegenstände im Inventar des Hauptcharakters): FAMFAIR ist der Feendrache, für die übrigen zählt der Name.
  {
    const fam = key.startsWith('FAMCAT') ? 'fam_cat' : key.startsWith('FAMDUS') ? 'fam_mephit' : key.startsWith('FAMFAI') ? 'fam_fairy' : key.startsWith('FAMFER') ? 'fam_ferret' : key.startsWith('FAMIMP') ? 'fam_imp' : key.startsWith('FAMPSD') ? 'fam_pseudodragon' : key.startsWith('FAMQUA') ? 'fam_quasit' : key.startsWith('FAMRAB') ? 'fam_rabbit' : null;
    if (fam) return pick(fam, 'gem');
  }

  if (/^BOW\d/.test(base)) return has('short') ? 'shortbow' : has('composite') ? 'composite_bow' : 'bow';
  switch (p) {
    case 'SW1H':
    case 'SW2H':
      if (p === 'SW2H' || has('two-handed', 'greatsword')) return 'greatsword';
      if (has('dagger', 'knife')) return 'dagger';
      if (has('short sword', 'wakizashi', 'ninja')) return 'shortsword';
      if (has('katana')) return pick('katana', 'scimitar');
      if (has('scimitar')) return 'scimitar';
      if (has('bastard')) return 'bastard';
      if (has('flame tongue', 'burning earth', 'flame of the north')) return 'sword_flame';
      if (has('cursed', 'berserking')) return 'sword_cursed';
      return 'sword';
    case 'DAGG': return 'dagger';
    case 'AX1H': return has('throwing', 'hand') ? 'handaxe' : 'axe';
    case 'BLUN': return has('flail') ? 'flail' : has('morning') ? 'morningstar' : has('club') ? pick('club', 'mace') : 'mace';
    case 'HAMM': return has('maul') ? 'maul' : 'hammer';
    case 'HALB': return 'halberd';
    case 'SPER': return 'spear';
    case 'STAF':
      if (has('ram')) return 'staff_ram';
      if (has('woodland', 'high forest', 'earth', 'air', 'fire')) return 'staff_nature';
      if (has('staff of', 'magi', 'rynn', 'power')) return 'staff_magic';
      return 'staff';
    case 'RODS': return pick('rod', 'staff_magic');
    case 'WAND':
      if (has('fire')) return 'wand_fire';
      if (has('missile')) return 'wand_magic';
      if (has('frost')) return 'wand_ice';
      if (has('lightning')) return 'wand_storm';
      if (has('sleep')) return 'wand_moon';
      if (has('monster summoning')) return 'wand_portal';
      if (has('cloudkill')) return 'wand_poison';
      if (has('polymorphing', 'wonder')) return 'wand_prism';
      if (has('paralyzation', 'cursing', 'fear')) return 'wand_thorn';
      if (has('spell striking', 'apprenti', 'heavens')) return 'wand_gem';
      return 'wand';
    case 'XBOW': return has('heavy') ? 'heavy_crossbow' : 'crossbow';
    case 'SLNG': return 'sling';
    case 'DART': return 'dart';
    case 'AROW': return has('fire') ? 'arrow_fire' : has('ice') || has('cold') ? 'arrow_cold' : has('acid') ? 'arrow_acid' : has('lightning', 'detonation') ? 'arrow_lightning' : has('slaying', 'piercing', 'dispelling') ? 'arrow_silver' : 'arrow';
    case 'BOLT': return 'bolt';
    case 'BULL': return 'bullet';
    case 'QUIV': return 'quiver';
    case 'LEAT': return has('studded') ? 'armor_studded' : has('hide') ? 'armor_hide' : 'armor_leather';
    case 'CHAN': return has('splint') ? 'armor_splint' : has('elven', 'sylvan', 'bladesinger', 'melodic', 'aslyferund') ? 'armor_elven' : has('scale', 'dragon') ? 'armor_scale' : 'armor_chain';
    case 'PLAT': return has('full plate', 'dragon', 'doomplate', 'gorgon') ? 'armor_plate' : 'armor_halfplate';
    case 'CLCK':
      if (has('robe')) return has('archmag', 'vecna') ? 'robe_arch' : 'robe';
      if (has('shadow', 'non-detection', 'displacement', 'sewers', 'wolf')) return 'cloak_dark';
      if (has('dragon')) return 'cloak_red';
      if (has('balduran', 'stars', 'elvenkind', 'mirroring')) return 'cloak_blue';
      return 'cloak';
    case 'HELM':
      if (has('ioun')) return pick(IOUN_COLORS.find(([w]) => n.includes(w))?.[1] ?? 'gem', 'gem');
      if (has('hood')) return pick('helmet_hood', 'helmet');
      if (has('circlet')) return 'circlet';
      if (has('glory', 'balduran', 'brilliance')) return 'helmet_winged';
      if (has('defense', 'dragon', 'rock')) return 'helmet_visor';
      return 'helmet';
    case 'SHLD': return has('large', 'medium', 'fortress', 'sentinel', 'order') ? 'shield_kite' : has('harmony', 'balduran', 'reflection') ? 'shield_sun' : 'shield';
    case 'BOOT': return has('speed', 'lightning', 'avoidance', 'phasing') ? 'boots_speed' : has('north', 'winter') ? 'boots_winter' : has('plate', 'greaves') ? 'boots_plate' : 'boots';
    case 'BELT': return has('girdle') ? 'belt_dwarven' : 'belt';
    case 'BRAC':
      if (has('archery')) return 'bracers_archery';
      if (has('healing')) return 'gloves_healing';
      if (has('binding', 'fumbling')) return 'gauntlets_heavy';
      if (has('pickpocket', 'missile snaring')) return 'gloves_thief';
      if (has('defense ac')) return 'bracers_steel';
      if (has('ogre power', 'weapon skill', 'weapon expertise', 'crushing')) return 'gauntlets_spiked';
      if (has('gauntlet')) return 'gauntlets';
      return 'gloves';
    case 'RING': {
      const t = RING_COLORS.find(([, words]) => words.some((w) => n.includes(w)));
      if (t) return pick(t[0]!, 'ring');
      if (has('silver')) return 'ring_silver';
      if (has('bronze', 'oaken', 'heartwood')) return 'ring_bronze';
      return 'ring';
    }
    case 'AMUL': {
      const t = AMUL_COLORS.find(([, words]) => words.some((w) => n.includes(w)));
      if (t) return pick(t[0]!, 'amulet');
      if (has('necklace', 'pearl', 'tear', 'bluestone', 'gold')) return 'necklace';
      if (has('dark', 'form')) return 'amulet_dark';
      if (has('cowrie', 'silver')) return 'amulet_bronze';
      return 'amulet';
    }
    case 'POTN': return potionKey(n, has);
    case 'SCRL': return scrollKey(n, has);
    case 'BOOK': return has('manual') ? 'manual' : has('tome') ? 'tome' : 'book';
    case 'BAG0':
      if (base.startsWith('BAG02')) return pick('bag_gem', 'bag');
      if (base.startsWith('BAG03')) return pick('case_scroll', 'bag');
      if (base.startsWith('BAG06')) return pick('case_potion', 'bag');
      if (base.startsWith('BAG05')) return pick('belt_ammo', 'belt');
      return 'bag';
    case 'MISC': {
      const num = parseInt(base.slice(4), 10);
      if (num >= 16 && num <= 45) return 'gem';
      if (num === 7) return pick('gold_pile', 'coin');
      if (has('horn')) return pick('horn', 'chest');
      if (has('harp', 'flute')) return pick('harp', 'chest');
      if (has('figurine', 'hound', 'statue')) return pick('figurine', 'chest');
      if (has('goblet')) return 'goblet';
      if (has('bottle of wine', 'wine')) return 'bottle_wine';
      if (has('glasses', 'spectroscopes')) return 'glasses';
      if (has('rabbit')) return 'rabbit_foot';
      if (has('stake')) return 'stake';
      if (has('soul stone', 'soul')) return 'soul_gem';
      if (has('pantaloons')) return 'pantaloons';
      if (has('key')) return 'key';
      if (has('gem', 'stone', 'opal', 'diamond', 'emerald', 'pearl', 'ruby')) return 'gem';
      if (has('letter', 'note', 'scroll')) return 'letter';
      if (has('book', 'diary', 'journal')) return 'book';
      if (has('potion', 'ale', 'wine', 'flask')) return 'potion_yellow';
      return byName(n, has);
    }
    default:
      if (base.startsWith('KEY')) return 'key';
      return byName(n, has);
  }
}

/** Zuordnung über den Namen für Sondercodes (NP…, DW…, WA… und ähnliche), bevor die Truhe als Rückfall greift. */
function byName(n: string, has: (...w: string[]) => boolean): string {
  if (!n) return 'chest';
  if (has('potion')) return potionKey(n, has);
  if (has('crossbow')) return has('heavy') ? 'heavy_crossbow' : 'crossbow';
  if (has('bolt')) return 'bolt';
  if (has('arrow')) return has('fire') ? 'arrow_fire' : 'arrow';
  if (has('bow')) return 'bow';
  if (has('sling')) return 'sling';
  if (has('dart')) return 'dart';
  if (has('halberd')) return 'halberd';
  if (has('lance', 'spear')) return 'spear';
  if (has('aegis', 'hammer')) return 'hammer';
  if (has('axe')) return 'axe';
  if (has('staff')) return has('high forest', 'shaman') ? 'staff_nature' : has('arundel') ? 'staff_magic' : 'staff';
  if (has('wand')) return 'wand_magic';
  if (has('katana')) return pick('katana', 'sword');
  if (has('wakizashi', 'ninja', 'short sword', 'cutter')) return 'shortsword';
  if (has('stake')) return 'stake';
  if (has('dagger')) return 'dagger';
  if (has('scimitar')) return 'scimitar';
  if (has('sword', 'blade', 'blackrazor', 'razor', 'entropy', 'redeemer', 'flame of the north')) return 'sword';
  if (has('shield', 'sentinel')) return 'shield_kite';
  if (has('plate', 'pride of the legion', 'big metal')) return 'armor_plate';
  if (has('elven chain', 'piwafwi')) return has('piwafwi') ? 'cloak_dark' : 'armor_elven';
  if (has('chain')) return 'armor_chain';
  if (has('hide')) return 'armor_hide';
  if (has('armor', 'adventurewear')) return 'armor_leather';
  if (has('robe')) return 'robe_arch';
  if (has('cloak')) return 'cloak';
  if (has('helm', 'circlet')) return has('circlet') ? 'circlet' : 'helmet';
  if (has('spectroscopes', 'glasses')) return 'circlet';
  if (has('gloves')) return 'gloves';
  if (has('belt', 'pantaloons')) return 'belt';
  if (has('ring')) return 'ring';
  if (has('amulet')) return 'amulet';
  if (has('horn')) return 'horn';
  if (has('stone', 'claw')) return has('claw') ? 'skull' : 'gem';
  if (has('goblet')) return 'goblet';
  if (has('bottle', 'blood')) return 'potion_dark';
  if (has('key')) return 'key';
  if (has('rabbit')) return 'rabbit_foot';
  if (has('foot', 'boo')) return 'figurine';
  return 'chest';
}

function potionKey(n: string, has: (...w: string[]) => boolean): string {
  if (has('extra healing', 'superior')) return 'potion_superior';
  if (has('healing', 'elixir of health', 'red potion')) return 'potion';
  if (has('fire', 'explosion', 'fiery')) return has('resist') ? 'potion_fire' : 'potion_fire';
  if (has('cold')) return 'potion_ice';
  if (has('speed')) return 'potion_yellow';
  if (has('invisib')) return 'potion_clear';
  if (has('heroism', 'power', 'thievery', 'perception')) return 'potion_gold';
  if (has('strength', 'violet')) return has('violet') ? 'potion_purple' : 'potion_strength';
  if (has('invulnerab', 'defense', 'shielding', 'protection', 'blocking', 'absorption', 'stone form', 'insulation')) return 'potion_blue';
  if (has('poison')) return 'potion_poison';
  if (has('antidote', 'regeneration', 'fortitude', 'agility', 'freedom')) return 'potion_green';
  if (has('acid')) return 'potion_acid';
  if (has('genius', 'insight', 'mind', 'clarity', 'focusing')) return 'potion_brain';
  return n ? 'potion' : 'potion';
}

function scrollKey(n: string, has: (...w: string[]) => boolean): string {
  if (has('cursed')) return 'scroll_cursed';
  if (has('wish')) return 'scroll_wish';
  if (has('fireball', 'flame', 'burning', 'scorcher')) return 'scroll_fire';
  if (has('magic missile', 'chromatic')) return 'scroll_missile';
  if (has('lightning')) return 'scroll_lightning';
  if (has('cone of cold', 'chill', 'ice')) return 'scroll_cold';
  if (has('sleep')) return 'scroll_sleep';
  if (has('hold')) return 'scroll_hold';
  if (has('blur')) return 'scroll_blur';
  if (has('mirror')) return 'scroll_mirror';
  if (has('invisib')) return 'scroll_invis';
  if (has('knock')) return 'scroll_knock';
  if (has('bless', 'champion', 'chant', 'aid')) return 'scroll_bless';
  if (has('sanctuary')) return 'scroll_sanctuary';
  if (has('dimension', 'teleport', 'gate')) return 'scroll_door';
  if (has('raise dead', 'resurrect')) return 'scroll_revive';
  if (has('charm', 'domination', 'friends', 'emotion')) return 'scroll_charm';
  if (has('summon', 'monster', 'gate')) return 'scroll_summon';
  if (has('animate dead', 'vampiric', 'finger of death', 'wraithform', 'death spell', 'skull trap', 'contagion')) return 'scroll_necro';
  if (has('identify', 'clairvoyance', 'detect', 'know alignment', 'true sight', 'farsight', 'wizard eye', 'non-detection')) return 'scroll_divination';
  if (has('poison', 'stinking cloud', 'cloudkill')) return 'scroll_poison';
  if (has('polymorph', 'stoneskin', 'haste', 'slow', 'flesh to stone', 'stone to flesh', 'feeblemind', 'shapechange')) return 'scroll_transmute';
  if (has('cure', 'heal', 'neutralize', 'restoration', 'remove')) return 'scroll_heal';
  if (has('protection', 'resist', 'shield', 'armor')) return 'scroll_resist';
  return n ? 'scroll' : 'scroll';
}

/** Grober Filter für den Item-Dialog, über den Grundschlüssel. */
export const CATEGORIES: [string, readonly string[] | null][] = [
  ['Alle', null],
  ['Waffen', ['sword', 'axe', 'mace', 'hammer', 'dagger', 'spear', 'halberd', 'staff', 'bow', 'crossbow', 'sling', 'dart']],
  ['Munition', ['arrow', 'bolt', 'bullet', 'quiver']],
  ['Rüstung', ['armor', 'robe', 'shield', 'helmet', 'cloak', 'boots', 'gloves', 'belt']],
  ['Schmuck', ['ring', 'amulet']],
  ['Tränke', ['potion']],
  ['Schriftrollen', ['scroll', 'book']],
  ['Stäbe', ['wand', 'rod']],
  ['Sonstiges', ['gem', 'key', 'bag', 'coin', 'chest', 'hp', 'gloves']],
];

export const categoryHas = (cats: readonly string[] | null, key: string): boolean => !cats || cats.includes(baseKey(key));

// ------------------------------------------------------------------ Anreicherungsstufe (+1/+2/+3/+5)

/** Waffen und Rüstung: derselbe Grundschlüssel deckt jede Stufe ab, nur ein farbiger Schein unterscheidet sie. */
const ENCHANTABLE = new Set(['sword', 'axe', 'mace', 'hammer', 'dagger', 'spear', 'halberd', 'staff', 'bow', 'crossbow', 'sling', 'dart', 'armor', 'robe', 'shield', 'helmet', 'cloak', 'boots', 'gloves', 'belt']);

/**
 * "+N" aus dem Namen, auf die im Spiel üblichen Sprünge gerundet: 0, 1, 2, 3, 5. Ein eigenes "+4" gibt es im
 * Spiel praktisch nicht (Sprung von +3 direkt auf +5 bei den seltenen Artefakten), darum auch hier nicht.
 */
export function enchantTier(name?: string): 0 | 1 | 2 | 3 | 5 {
  const m = name ? /\+(\d+)/.exec(name) : null;
  const n = m ? Number(m[1]) : 0;
  if (n <= 0) return 0;
  if (n >= 4) return 5;
  return n as 1 | 2 | 3;
}

/**
 * Symbol für ein Item: dieselbe Grundform je Typ, bei Waffen und Rüstung zusätzlich ein farbiger Schein für
 * +1 (blau), +2 (rot), +3 (grün) und +5 (gold) – rein per CSS-Filter auf demselben Bild, kein eigenes Symbol
 * je Stufe nötig.
 */
export function itemIcon(resref: string, name?: string, extraClass = '', enchantFrom?: string): HTMLElement {
  const key = itemIconKey(resref, name);
  // Die Stufe steht oft nur im deutschen Namen ("+2 Baldurans"), die Symbolwahl braucht dagegen den englischen.
  const tier = ENCHANTABLE.has(baseKey(key)) ? enchantTier(enchantFrom ?? name) : 0;
  return icon(key, tier ? `${extraClass} enchant-${tier}`.trim() : extraClass);
}
