/**
 * Sterne für Zauber nach der Einschätzung von Haeravon (Leitfäden "Baldur's Gate: Enhanced Edition" und
 * "Baldur's Gate II" auf GameFAQs). Er nennt je Zaubergrad seine besten Zauber (Liste "TOP SPELLS", im Text mit *
 * markiert), zu allen anderen schreibt er eine Einschätzung.
 *
 *   3 Sterne  seine Top-Zauber (ausdrücklich von ihm markiert)
 *   2 Sterne  brauchbar oder in bestimmten Lagen gut (aus seinem Text abgeleitet)
 *   1 Stern   von ihm als schwach, überholt oder verzichtbar beschrieben (aus seinem Text abgeleitet)
 *
 * Die Bewertung gilt für Spieler, die so spielen wie er (Gruppe mit Magiern, Enhanced-Edition-Regeln). Sie ist seine
 * Meinung und keine Regel. Zeilenformat: Spiel (1 = BG1, 2 = BG2), Gruppe (C Kleriker, D Druide, A Magier), Zaubergrad,
 * Sterne, Name.
 */
const RAW = `
1A11 Armor
1A13 Blindness
1A11 Burning Hands
1A11 Charm Person
1A11 Chill Touch
1A11 Chromatic Orb
1A11 Color Spray
1A12 Find Familiar
1A12 Friends
1A11 Grease
1A13 Identify
1A11 Infravision
1A12 Larloch's Minor Drain
1A13 Magic Missile
1A11 Nahal's Reckless Dweomer
1A12 Protection from Evil
1A13 Protection from Petrification
1A11 Reflected Image
1A11 Shield
1A11 Shocking Grasp
1A13 Sleep
1A11 Spook
1A21 Agannazar's Scorcher
1A23 Blur
1A21 Chaos Shield
1A21 Deafness
1A22 Detect Evil
1A21 Detect Invisibility
1A21 Ghoul Touch
1A21 Glitterdust
1A23 Horror
1A23 Invisibility
1A23 Knock
1A21 Know Alignment
1A21 Luck
1A23 Melf's Acid Arrow
1A23 Mirror Image
1A21 Power Word: Sleep
1A21 Ray of Enfeeblement
1A23 Resist Fear
1A23 Stinking Cloud
1A21 Strength
1A21 Vocalize
1A23 Web
1A31 Clairvoyance
1A31 Detect Illusion
1A31 Dire Charm
1A33 Dispel Magic
1A31 Fireball
1A31 Flame Arrow
1A31 Ghost Armor
1A33 Haste
1A31 Hold Person
1A31 Hold Undead
1A32 Invisibility 10' Radius
1A31 Lightning Bolt
1A31 Melf's Minute Meteors
1A31 Minor Spell Deflection
1A31 Monster Summoning I
1A31 Non-Detection
1A31 Protection From Cold
1A31 Protection From Fire
1A31 Protection From Normal Missiles
1A31 Remove Magic
1A31 Skull Trap
1A33 Slow
1A31 Spell Thrust
1A31 Vampiric Touch
1A31 Wraithform
1A43 Confusion
1A41 Contagion
1A42 Emotion, Hopelessness
1A41 Farsight
1A41 Fireshield (Blue)
1A41 Fireshield (Red)
1A43 Greater Malison
1A43 Improved Invisibility
1A43 Minor Globe of Invulnerability
1A43 Minor Sequencer
1A41 Monster Summoning II
1A41 Otilukes's Resilient Sphere
1A41 Polymorph Self
1A41 Remove Curse
1A41 Secret Word
1A41 Spider Spawn
1A41 Spirit Armor
1A43 Stoneskin
1A41 Teleport Field
1A53 Chaos
1A51 Cloudkill
1A51 Domination
1A51 Feeblemind
1A51 Hold Monster
1A51 Monster Summoning III
1A53 Shadow Door
1A51 Sunfire
1C13 Armor of Faith
1C13 Bless
1C13 Command
1C13 Cure Light Wounds
1C12 Detect Evil
1C12 Doom
1C11 Magic Stone
1C11 Protection from Evil
1C13 Remove Fear
1C11 Sanctuary
1C11 Shillelagh
1C21 Aid
1C21 Barkskin
1C21 Chant
1C23 Draw Upon Holy Might
1C21 Find Traps
1C22 Flame Blade
1C23 Hold Person
1C22 Know Alignment
1C23 Resist Fire and Cold
1C23 Silence 15' Radius
1C23 Slow Poison
1C21 Spiritual Hammer
1C33 Animate Dead
1C31 Cure Disease
1C33 Cure Medium Wounds
1C33 Dispel Magic
1C31 Glyph of Warding
1C33 Holy Smite (Good characters Only)
1C31 Invisibility Purge
1C31 Miscast Magic
1C33 Protection from Fire
1C31 Remove Curse
1C33 Remove Paralysis
1C31 Rigid Thinking
1C31 Strength of One
1C31 Unholy Blight (Evil Characters Only)
1C31 Zone of Sweet Air
1C41 Animal Summoning I
1C41 Cloak of Fear
1C42 Cure Serious Wounds
1C42 Death Ward
1C43 Defensive Harmony
1C41 Farsight
1C42 Free Action
1C42 Holy Power
1C42 Lesser Restoration
1C41 Mental Domination
1C41 Negative Plane Protection
1C43 Neutralize Poison
1C41 Poison
1C41 Protection From Lightning
1C43 Protection from Evil 10' Radius
1D13 Armor of Faith
1D13 Bless
1D13 Cure Light Wounds
1D12 Detect Evil
1D12 Doom
1D13 Entangle
1D11 Shillelagh
1D21 Barkskin
1D21 Charm Person or Mammal
1D21 Find Traps
1D22 Flame Blade
1D21 Good Berry
1D22 Know Alignment
1D23 Resist Fire and Cold
1D23 Slow Poison
1D31 Call Lightning
1D31 Cure Disease
1D33 Cure Medium Wounds
1D33 Dispel Magic
1D31 Invisibility Purge
1D31 Miscast Magic
1D33 Protection from Fire
1D31 Rigid Thinking
1D31 Strength of One
1D31 Summon Insects
1D41 Animal Summoning
1D43 Call Woodland Beings
1D41 Cause Serious Wounds
1D41 Cloak of Fear
1D42 Cure Serious Wounds
1D42 Death Ward
1D43 Defensive Harmony
1D41 Farsight
1D41 Negative Plane Protection
1D43 Neutralize Poison
1D41 Poison
1D41 Protection From Lightning
1D51 Animal Summoning II
1D51 Cause Critical Wounds
1D53 Chaotic Commands
1D52 Cure Critical Wounds
1D53 Iron Skins
1D51 Magic Resistance
1D51 Mass Cure
1D53 Pixie Dust
1D53 True Sight
2A11 Armor
2A13 Blindness
2A11 Burning Hands
2A11 Charm Person
2A11 Chill Touch
2A11 Chromatic Orb
2A11 Color Spray
2A12 Find Familiar
2A12 Friends
2A11 Grease
2A13 Identify
2A11 Infravision
2A11 Larloch's Minor Drain
2A13 Magic Missile
2A11 Nahal's Reckless Dweomer
2A11 Protection from Evil
2A11 Protection from Petrification
2A11 Reflected Image
2A11 Shield
2A11 Shocking Grasp
2A11 Sleep
2A11 Spook
2A21 Agannazar's Scorcher
2A23 Blur
2A21 Chaos Shield
2A21 Deafness
2A21 Detect Evil
2A21 Detect Invisibility
2A21 Ghoul Touch
2A21 Glitterdust
2A21 Horror
2A23 Knock
2A21 Know Alignment
2A21 Luck
2A21 Melf's Acid Arrow
2A23 Mirror Image
2A21 Power Word: Sleep
2A21 Ray of Enfeeblement
2A23 Resist Fear
2A22 Stinking Cloud
2A21 Strength
2A21 Vocalize
2A22 Web
2A31 Clairvoyance
2A31 Detect Illusion
2A31 Dire Charm
2A33 Dispel Magic
2A31 Fireball
2A31 Flame Arrow
2A31 Ghost Armor
2A33 Haste
2A31 Hold Person
2A31 Hold Undead
2A31 Invisibility 10' Radius
2A31 Lightning Bolt
2A31 Melf's Minute Meteors
2A31 Minor Spell Deflection
2A31 Monster Summoning I
2A31 Non-Detection
2A31 Protection From Cold
2A31 Protection From Fire
2A31 Protection From Normal Missiles
2A31 Remove Magic
2A31 Skull Trap
2A33 Slow
2A31 Spell Thrust
2A31 Vampiric Touch
2A43 Confusion
2A41 Contagion
2A42 Emotion, Hopelessness
2A41 Enchanted Weapon
2A41 Farsight
2A42 Fireshield (Blue)
2A42 Fireshield (Red)
2A43 Greater Malison
2A41 Ice Storm
2A43 Improved Invisibility
2A41 Minor Globe of Invulnerability
2A43 Minor Sequencer
2A41 Monster Summoning II
2A41 Otilukes's Resilient Sphere
2A41 Polymorph Other
2A41 Polymorph Self
2A41 Remove Curse
2A41 Secret Word
2A41 Spider Spawn
2A41 Spirit Armor
2A43 Stoneskin
2A41 Teleport Field
2A41 Wizard Eye
2A51 Animate Dead
2A53 Breach
2A53 Chaos
2A51 Cloudkill
2A52 Cone of Cold
2A51 Conjure Lesser Air Elemental
2A51 Conjure Lesser Earth Elemental
2A51 Conjure Lesser Fire Elemental
2A51 Domination
2A51 Feeblemind
2A51 Hold Monster
2A53 Lower Resistance
2A51 Minor Spell Turning
2A51 Monster Summoning III
2A51 Oracle
2A51 Phantom Blade
2A51 Protection From Acid
2A51 Protection From Electricity
2A51 Shadow Door
2A53 Spell Immunity
2A51 Spell Shield
2A51 Sunfire
2A61 Carrion Summons
2A61 Chain Lightning
2A61 Conjure Air Elemental
2A61 Conjure Earth Elemental
2A61 Conjure Fire Elemental
2A62 Contingency
2A61 Death Fog
2A63 Death Spell
2A61 Disintegrate
2A61 Flesh to Stone
2A61 Globe of Invulnerability
2A62 Improved Haste
2A61 Invisibile Stalker
2A61 Mislead
2A63 Pierce Magic
2A62 Power Word: Silence
2A61 Protection from Magic Energy
2A61 Protection from Magical Weapons
2A61 Spell Deflection
2A61 Stone to Flesh
2A62 Summon Nishruu
2A62 Tenser's Transformation
2A63 True Sight
2A61 Wyvern Call
2A71 Cacofiend
2A71 Control Undead
2A71 Delayed Blast Fireball
2A73 Finger of Death
2A71 Khelben's Warding Whip
2A73 Limited Wish
2A71 Mantle
2A71 Mass Invisibility
2A72 Mordenkainen's Sword
2A71 Power Word: Stun
2A71 Prismatic Spray
2A71 Project Image
2A71 Protection from the Elements
2A71 Ruby Ray of Reversal
2A73 Spell Sequencer
2A71 Spell Turning
2A71 Sphere of Chaos
2A71 Summon Djinni
2A71 Summon Efreeti
2A71 Summon Hakeashar
2A83 Abi-Dalzim's Horrid Wilting
2A81 Bigby's Clenched Fist
2A81 Improved Mantle
2A82 Incendiary Cloud
2A81 Maze
2A81 Pierce Shield
2A81 Power Word: Blind
2A81 Protection from Energy
2A82 Simulacrum
2A83 Spell Trigger
2A81 Summon Fiend
2A81 Symbol: Death
2A81 Symbol: Fear
2A82 Symbol: Stun
2A91 Absolute Immunity
2A91 Bigby's Crushing Hand
2A91 Chain Contigency
2A93 Comet
2A91 Dragon's Breath
2A91 Energy Blades
2A91 Energy Drain
2A91 Freedom
2A91 Gate
2A91 Imprisonment
2A91 Improved Alacrity
2A91 Meteor Swarm
2A91 Power word: Kill
2A91 Shapechange
2A91 Spell Trap
2A91 Spellstrike
2A91 Summon Planetar/Summon Dark Planetar
2A93 Time Stop
2A91 Wail of the Banshee
2A91 Wish
2C13 Armor of Faith
2C11 Bless
2C11 Command
2C13 Cure Light Wounds
2C12 Detect Evil
2C11 Doom
2C11 Magic Stone
2C11 Protection from Evil
2C13 Remove Fear
2C11 Sanctuary
2C11 Shillelagh
2C21 Aid
2C21 Barkskin
2C21 Chant
2C23 Draw Upon Holy Might
2C21 Find Traps
2C22 Flame Blade
2C23 Hold Person
2C22 Know Alignment
2C23 Resist Fire and Cold
2C23 Silence 15' Radius
2C23 Slow Poison
2C21 Spiritual Hammer
2C31 Animate Dead
2C33 Cure Disease
2C33 Cure Medium Wounds
2C33 Dispel Magic
2C31 Glyph of Warding
2C33 Holy Smite (Good characters Only)
2C31 Invisibility Purge
2C31 Miscast Magic
2C33 Protection from Fire
2C31 Remove Curse
2C33 Remove Paralysis
2C31 Rigid Thinking
2C31 Strength of One
2C31 Unholy Blight
2C31 Zone of Sweet Air
2C41 Animal Summoning I
2C41 Cause Serious Wounds
2C41 Cloak of Fear
2C42 Cure Serious Wounds
2C43 Death Ward
2C42 Defensive Harmony
2C41 Farsight
2C42 Free Action
2C41 Holy Power
2C42 Lesser Restoration
2C41 Mental Domination
2C41 Negative Plane Protection
2C43 Neutralize Poison
2C41 Poison
2C41 Protection From Lightning
2C43 Protection from Evil 10' Radius
2C51 Animal Summoning II
2C51 Cause Critical Wounds
2C51 Champion's Strength
2C53 Chaotic Commands
2C52 Cure Critical Wounds
2C53 Flame Strike
2C53 Greater Command
2C51 Magic Resistance
2C51 Mass Cure
2C51 Repulse Undead
2C51 Righteous Magic
2C51 Slay Living
2C53 True Sight
2C61 Aerial Servant
2C61 Animal Summoning III
2C61 Blade Barrier
2C63 Bolt of Glory
2C61 Conjure Animals
2C61 False Dawn
2C61 Harm
2C63 Heal
2C61 Physical Mirror
2C61 Sol's Searing Orb
2C61 Wondrous Recall
2C73 Aura of Flaming Death
2C71 Confusion
2C71 Earthquake
2C72 Elemental Summoning
2C73 Finger of Death
2C71 Firestorm
2C71 Gate
2C72 Globe of Blades
2C73 Greater Restoration
2C71 Holy Word
2C71 Implosion
2C71 Mass Raise Dead
2C71 Regeneration
2C71 Resurrection
2C71 Shield of the Archons
2C71 Storm of Vengeance
2C73 Summon Deva/Summon Fallen Deva
2C73 Sunray
2C71 Symbol: Death
2C72 Symbol: Fear
2C72 Symbol: Stun
2C71 Unholy Word
2D11 Bless
2D13 Cure Light Wounds
2D12 Detect Evil
2D11 Doom
2D11 Entangle
2D11 Shillelagh
2D21 Barkskin
2D21 Charm Person or Mammal
2D21 Find Traps
2D22 Flame Blade
2D21 Good Berry
2D22 Know Alignment
2D23 Resist Fire and Cold
2D23 Slow Poison
2D31 Call Lightning
2D33 Cure Disease
2D33 Cure Medium Wounds
2D33 Dispel Magic
2D31 Hold Animal
2D31 Invisibility Purge
2D31 Miscast Magic
2D33 Protection from Fire
2D31 Rigid Thinking
2D31 Strength of One
2D31 Summon Insects
2D31 Zone of Sweet Air
2D41 Animal Summoning
2D41 Call Woodland Beings
2D41 Cause Serious Wounds
2D41 Cloak of Fear
2D42 Cure Serious Wounds
2D43 Death Ward
2D42 Defensive Harmony
2D41 Farsight
2D41 Negative Plane Protection
2D43 Neutralize Poison
2D41 Poison
2D41 Protection From Lightning
2D51 Animal Summoning II
2D51 Cause Critical Wounds
2D53 Chaotic Commands
2D52 Cure Critical Wounds
2D53 Insect Plague
2D53 Iron Skins
2D51 Magic Resistance
2D51 Mass Cure
2D51 Pixie Dust
2D51 Raise Dead
2D53 True Sight
2D61 Animal Summoning III
2D61 Conjure Animals
2D63 Conjure Fire Elemental
2D61 Fire Seeds
2D61 Harm
2D63 Heal
2D61 Physical Mirror
2D61 Wondrous Recall
2D73 Aura of Flaming Death
2D71 Confusion
2D71 Conjure Earth Elemental
2D71 Creeping Doom
2D71 Earthquake
2D72 Elemental Summoning
2D71 Fire Storm
2D72 Globe of Blades
2D73 Greater Elemental Summoning
2D71 Nature's Beauty
2D71 Regeneration
2D71 Shield of the Archons
`;

export type Stars = 1 | 2 | 3;
export type SpellGroup = 'C' | 'D' | 'A';

interface Entry {
  game: 'BG1' | 'BG2';
  group: SpellGroup;
  stars: Stars;
}

/** Namen, die im Leitfaden anders geschrieben sind als in der Zaubertabelle. */
const ALIAS: Record<string, string> = {
  otilukessresilientsphere: 'otilukesresilientsphere',
  invisibilestalker: 'invisiblestalker',
  chaincontigency: 'chaincontingency',
  magicstone: 'magicalstone',
  goodberry: 'goodberry',
  animalsummoning: 'animalsummoningi',
  firestorm: 'firestorm',
  fireshieldblue: 'fireshieldblue',
  fireshieldred: 'fireshieldred',
};

/** Vergleichsform eines Zaubernamens: klein, ohne Zusätze wie "(Evil Characters Only)", ohne Satzzeichen. */
export function nameKey(name: string): string {
  let n = name.toLowerCase().replace(/\([^)]*only[^)]*\)/g, '');
  n = n.replace(/fire ?shield/g, 'fireshield').replace(/[^a-z0-9]/g, '');
  return ALIAS[n] ?? n;
}

let table: Map<string, Entry[]> | null = null;

function load(): Map<string, Entry[]> {
  if (table) return table;
  table = new Map();
  for (const line of RAW.split('\n')) {
    const m = /^([12])([CDA])(\d)([123]) (.+)$/.exec(line.trim());
    if (!m) continue;
    for (const part of m[5]!.split('/')) {
      const key = nameKey(part);
      const list = table.get(key) ?? [];
      list.push({ game: m[1] === '1' ? 'BG1' : 'BG2', group: m[2] as SpellGroup, stars: Number(m[4]) as Stars });
      table.set(key, list);
    }
  }
  return table;
}

/**
 * Sterne zu einem Zauber. Gesucht wird zuerst im passenden Spiel und in der passenden Gruppe, dann in der anderen
 * Priestergruppe, dann im anderen Spiel. undefined, wenn Haeravon den Zauber nicht bewertet.
 */
export function spellStars(englishName: string, group: SpellGroup, game: 'BG1' | 'BG2' | 'unknown'): Stars | undefined {
  const list = load().get(nameKey(englishName));
  if (!list) return undefined;
  const g = game === 'unknown' ? 'BG2' : game;
  const other = g === 'BG1' ? 'BG2' : 'BG1';
  const sameFamily = (a: SpellGroup, b: SpellGroup) => a === b || (a !== 'A' && b !== 'A');
  return (
    list.find((e) => e.game === g && e.group === group)?.stars ??
    list.find((e) => e.game === g && sameFamily(e.group, group))?.stars ??
    list.find((e) => e.game === other && e.group === group)?.stars ??
    list.find((e) => e.game === other && sameFamily(e.group, group))?.stars
  );
}

export const STAR_TEXT: Record<Stars, string> = {
  3: 'Top-Zauber laut Haeravon',
  2: 'brauchbar oder in bestimmten Lagen gut',
  1: 'schwach oder verzichtbar',
};

export const starString = (s: Stars): string => '★'.repeat(s) + '☆'.repeat(3 - s);
