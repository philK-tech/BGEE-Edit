/**
 * Symbol für einen Zauber, nach Wirkung gruppiert (nicht pro Zauber einzeln, dafür gibt es zu viele:
 * 194 Magier- und 130 Priesterzauber). Ordnet über Stichworte im englischen Zaubernamen zu, nach demselben
 * Prinzip wie itemIconKey() bei den Gegenständen. Ohne Treffer bleibt es beim allgemeinen Magier-/Priestersymbol.
 */
const RULES: [string, string[]][] = [
  // Spezialsymbole zuerst, sonst greifen die allgemeinen Stichworte weiter unten ("globe", "mirror", "death", "wish" ...)
  ['spell_cacofiend', ['cacofiend']],
  ['spell_writhing_fog', ['writhing fog']],
  ['spell_miscast', ['miscast magic']],
  ['spell_false_dawn', ['false dawn']],
  ['spell_blade_barrier', ['blade barrier']],
  ['spell_dolorous_decay', ['dolorous decay']],
  ['spell_bolt_of_glory', ['bolt of glory']],
  ['spell_energy_blades', ['energy blades']],
  ['spell_earthquake', ['earthquake']],
  ['spell_ethereal_retribution', ['ethereal retribution']],
  ['spell_implosion', ['implosion']],
  ['spell_globe_of_blades', ['globe of blades']],
  ['spell_vocalize', ['vocalize']],
  ['spell_time_stop', ['time stop']],
  ['spell_sweet_air', ['zone of sweet air']],
  ['spell_spiritual_clarity', ['spiritual clarity']],
  ['spell_death_ward', ['death ward']],
  ['spell_pixie_dust', ['pixie dust']],
  ['spell_magic_resistance', ['magic resistance']],
  ['spell_repulse_undead', ['repulse undead']],
  ['spell_physical_mirror', ['physical mirror']],
  ['spell_flaming_aura', ['aura of flaming death']],
  ['spell_infravision', ['infravision']],
  ['spell_reckless_dweomer', ['reckless dweomer']],
  ['spell_sequencer', ['minor sequencer']],
  ['spell_limited_wish', ['limited wish']],
  ['spell_wish', ['wish']],
  ['spell_woodland_beings', ['woodland beings']],
  ['spell_recall_spirit', ['recall spirit']],
  ['spell_aerial_servant', ['aerial servant']],
  ['spell_spiritual_lock', ['spiritual lock']],
  // Aufhebung und Heilung von Schäden zuerst, sonst zählen "remove fear", "slow poison" oder "remove curse" als Schaden
  ['spell_remove_curse', ['remove curse', 'remove fear', 'remove paralysis', 'neutralize poison', 'slow poison', 'cure disease', 'freedom']],
  // Schutz und Abwehr (steht vor den Schadenszaubern, damit "Protection From Fire" nicht als Feuerball zählt)
  ['spell_shield_bubble', ['shield', 'armor', 'protection from normal', 'protection from evil', 'sanctuary', 'resilient sphere', 'mantle', 'absolute immunity', 'spell immunity']],
  ['spell_stoneskin', ['stoneskin', 'iron skin', 'skin of']],
  ['spell_mirror_image', ['mirror image']],
  ['spell_globe', ['globe of invulnerability', 'minor globe']],
  ['spell_ward_rune', ['glyph of warding', 'magic circle', 'wondrous recall', "nature's beauty", 'warding whip', 'spirit ward']],
  ['spell_resist_elements', ['resist fire', 'resist cold', 'protection from fire', 'protection from cold', 'protection from lightning', 'protection from energy', 'protection from the elements', 'protection from electricity', 'protection from magic', 'protection from petrification', 'protection from', 'lower resistance']],
  ['spell_spell_deflect', ['minor spell deflection', 'spell deflection', 'spell shield', 'spell sequencer', 'spell trigger']],
  ['spell_spell_turn', ['spell turning', 'spell trap', 'contingency', 'spellstrike', 'ruby ray of reversal']],
  ['spell_blur', ['blur', 'displacement', 'mislead', 'project image', 'simulacrum', 'reflected image']],
  // Elementarschaden
  ['spell_fire', ['fire', 'flame', 'burning', 'fireball', 'incendiary', 'immolation', 'agannazar']],
  ['spell_lightning', ['lightning', 'spark', 'shock', 'storm of vengeance', 'call lightning']],
  ['spell_frost', ['cold', 'ice', 'frost', 'cone of cold', 'chill']],
  ['spell_acid', ['acid', 'melf']],
  ['spell_poison_gas', ['poison', 'stinking cloud', 'cloudkill', 'insect plague']],
  ['spell_missiles', ['magic missile', 'chromatic orb', 'magic stone', 'magical stone']],
  ['spell_negative_ray', ['negative plane', 'drain', 'larloch', 'enervation', 'energy drain', 'ray of enfeeblement', 'skull trap', 'death spell', 'death fog', 'wail of the banshee', 'symbol, death', 'symbol, stun']],
  ['spell_sunbeam', ['sun', 'holy smite', 'flame strike', 'searing', 'radiance', 'daylight', 'luck']],
  ['spell_force_orb', ['disintegrate', 'black blade', 'meteor swarm', "abi-dalzim", 'horrid wilting', "bigby's", "mordenkainen's sword", 'phantom blade', 'prismatic']],
  // Geist und Illusion
  ['spell_charm', ['charm', 'friends', 'emotion', 'domination']],
  ['spell_sleep', ['sleep']],
  ['spell_fear', ['fear', 'horror', 'scare', 'symbol of fear', 'spook']],
  ['spell_confusion', ['confusion', 'chaos', 'maze']],
  ['spell_hold', ['hold person', 'hold monster', 'hold animal', 'hold undead', 'paralyz', 'entangle', 'web', 'grease', 'silence']],
  ['spell_domination', ['dire charm', 'mental domination', 'geas', 'imprisonment', 'command', 'control undead']],
  ['spell_invisibility', ['invisib', 'non-detection', 'nondetection']],
  ['spell_feeblemind', ['feeblemind', 'glitterdust']],
  ['spell_hypnotic', ['hypnotic', 'color spray', 'rigid thinking', 'oracle', 'detect illusion']],
  // Beschwörung und Totenmagie
  ['spell_summon_portal', ['monster summoning', 'animal summoning', 'gate', 'summon deva', 'summon planetar', 'wyvern call', 'spider spawn']],
  ['spell_animate_dead', ['animate dead', 'skeleton warrior']],
  ['spell_raise_dead', ['raise dead', 'resurrection', 'revive']],
  ['spell_finger_death', ['finger of death', 'slay living', 'destruction', 'power word']],
  ['spell_summon_circle', ['conjure', 'summon']],
  ['spell_ghost', ['spectral', 'wraithform', 'shadow door', 'shades']],
  ['spell_vampiric', ['vampiric touch', 'harm', 'cause ']],
  ['spell_fire_elemental', ['elemental']],
  ['spell_planar_gate', ['plane', 'astral', 'teleport', 'dimension door']],
  // Verstärkung und Verwandlung
  ['spell_haste', ['haste', 'improved alacrity', 'tenser']],
  ['spell_slow', ['slow', 'greater malison']],
  ['spell_strength_boost', ['strength', "champion's strength", 'righteous magic', 'draw upon holy might', 'spiritual hammer']],
  ['spell_petrify', ['flesh to stone', 'petrif', 'stone to flesh']],
  ['spell_polymorph', ['polymorph', 'shapechange', 'shillelagh']],
  ['spell_curse_weak', ['curse', 'weak', 'doom', 'blindness', 'deafness', 'contagion', 'ghoul touch', 'disease', 'unholy']],
  ['spell_remove_curse', ['remove curse', 'remove fear', 'remove paralysis', 'neutralize poison', 'slow poison', 'cure disease', 'freedom']],
  ['spell_levitate', ['levitat', 'feather fall', 'featherfall']],
  ['spell_speed_boots', ['free action', 'wind walk', 'expeditious retreat']],
  // Göttliches, Natur, Nützliches
  ['spell_bless', ['bless', 'chant', 'prayer', 'aid', 'recitation', 'holy word', 'holy power']],
  ['spell_heal', ['cure light', 'cure serious', 'cure critical', 'cure moderate', 'cure medium', 'heal', 'healing', 'restoration', 'mass cure', 'regenerat', 'goodberry']],
  ['spell_detect_evil', ['detect evil', 'true sight', 'true seeing', 'know alignment', 'detect invisib']],
  ['spell_identify', ['identify', 'analysis', 'wizard eye', 'clairvoyance', 'clairaudience', 'farsight', 'oracle', 'detect illusion', 'non-detection', 'nondetection']],
  ['spell_knock', ['knock', 'find traps', 'find familiar']],
  ['spell_dispel_magic', ['dispel magic', 'remove magic', 'breach', 'pierce magic', 'spell thrust', 'secret word']],
  ['spell_entangle', ['entangle', 'spike growth', 'barkskin', "nature's"]],
  ['spell_control_weather', ['control weather', 'call lightning', 'storm']],
  ['spell_wall_fire', ['wall of fire', 'wall of', 'fire seeds', 'incendiary cloud']],
];

let table: [string, string[]][] | null = null;

/** Symbol-Schlüssel für einen Zauber. resref hilft nur beim Nachschlagen des englischen Namens. */
export function spellIconKey(englishName: string | undefined, fallback: string): string {
  if (!englishName) return fallback;
  const n = englishName.toLowerCase();
  table ??= RULES;
  for (const [key, words] of table) if (words.some((w) => n.includes(w))) return key;
  return fallback;
}

export type SpellKind = 'damage' | 'buff' | 'other';

/**
 * Art des Zaubers nach Symbolfamilie, für die Farbcodierung wie im Spiel: rot schadet oder wirkt auf Gegner,
 * blau hilft Verbündeten, weiß ist alles andere (Nützliches, Beschwörung, Ortszauber). Eine grobe Einstufung
 * nach Zauberart, nicht aus den Spieldaten gelesen: Innerhalb einer Familie gibt es Ausreißer.
 */
const KIND: Record<string, SpellKind> = {};
for (const k of ['acid', 'curse_weak', 'charm', 'confusion', 'domination', 'entangle', 'fear', 'feeblemind', 'finger_death', 'fire', 'force_orb', 'frost', 'hold', 'hypnotic', 'lightning', 'missiles', 'negative_ray', 'petrify', 'poison_gas', 'sleep', 'slow', 'sunbeam', 'vampiric', 'wall_fire']) KIND[`spell_${k}`] = 'damage';
for (const k of ['bless', 'blur', 'globe', 'haste', 'heal', 'invisibility', 'levitate', 'mirror_image', 'raise_dead', 'remove_curse', 'resist_elements', 'shield_bubble', 'speed_boots', 'spell_deflect', 'spell_turn', 'stoneskin', 'strength_boost', 'polymorph']) KIND[`spell_${k}`] = 'buff';
// Ghost (Geisterform) ist eher Fortbewegung/Erkundung als Kampfhilfe, deshalb bei "sonstiges", nicht bei "hilfreich".
for (const k of ['cacofiend', 'writhing_fog', 'miscast', 'false_dawn', 'blade_barrier', 'dolorous_decay', 'bolt_of_glory', 'energy_blades', 'earthquake', 'ethereal_retribution', 'implosion', 'globe_of_blades']) KIND[`spell_${k}`] = 'damage';
for (const k of ['vocalize', 'time_stop', 'sweet_air', 'spiritual_clarity', 'death_ward', 'pixie_dust', 'magic_resistance', 'repulse_undead', 'physical_mirror', 'flaming_aura']) KIND[`spell_${k}`] = 'buff';
for (const k of ['infravision', 'reckless_dweomer', 'sequencer', 'limited_wish', 'wish', 'woodland_beings', 'recall_spirit', 'aerial_servant', 'spiritual_lock']) KIND[`spell_${k}`] = 'other';
for (const k of ['animate_dead', 'control_weather', 'detect_evil', 'dispel_magic', 'fire_elemental', 'ghost', 'identify', 'knock', 'planar_gate', 'summon_circle', 'summon_portal', 'ward_rune']) KIND[`spell_${k}`] = 'other';

/** Art für einen Symbolschlüssel aus spellIconKey(); null bei den allgemeinen Magier-/Priestersymbolen. */
export function spellKind(iconKey: string): SpellKind | null {
  return KIND[iconKey] ?? null;
}

/** Alle Symbolschlüssel mit Zauberart (für Tests). */
export const SPELL_KIND_KEYS = Object.keys(KIND);
