/**
 * Zaubernamen zu Resrefs (SPPR = Priester/Druide, SPWI = Magier).
 *
 * Quelle: die Tastenbelegungs-Tabellen in BGEE.lua (Baldur's Gate: Enhanced Edition und
 * Siege of Dragonspear), die zu jedem Zauber-Resref den englischen Namen als Kommentar tragen.
 * BG2:EE-Zauber, die dort nicht vorkommen (z. B. Sorcerer-Zauber und Hexxat-Fähigkeiten),
 * fehlen. Die Ziffern nach dem Präfix lesen sich als Grad und laufende Nummer (SPWI304 = Grad 3).
 */
const RAW = `
SPPR101 Bless
SPPR102 Command
SPPR103 Cure Light Wounds
SPPR104 Detect Evil
SPPR105 Entangle
SPPR106 Magical Stone
SPPR107 Protection From Evil
SPPR108 Remove Fear
SPPR109 Sanctuary
SPPR110 Shillelagh
SPPR111 Armor of Faith
SPPR113 Doom
SPPR150 Spirit Ward
SPPR201 Aid
SPPR202 Barkskin
SPPR203 Chant
SPPR204 Charm Person or Mammal
SPPR205 Find Traps
SPPR206 Flame Blade
SPPR207 Goodberry
SPPR208 Hold Person
SPPR209 Know Alignment
SPPR210 Resist Fire and Cold
SPPR211 Silence, 15' Radius
SPPR212 Slow Poison
SPPR213 Spiritual Hammer
SPPR214 Draw Upon Holy Might
SPPR250 Writhing Fog
SPPR301 Animate Dead
SPPR302 Call Lightning
SPPR303 Dispel Magic
SPPR304 Glyph of Warding
SPPR305 Hold Animal
SPPR306 Protection From Fire
SPPR307 Remove Curse
SPPR308 Remove Paralysis
SPPR309 Invisibility Purge
SPPR310 Miscast Magic
SPPR311 Rigid Thinking
SPPR312 Strength of One
SPPR313 Holy Smite
SPPR314 Unholy Blight
SPPR315 Cure Medium Wounds
SPPR317 Cure Disease
SPPR318 Zone of Sweet Air
SPPR319 Summon Insects
SPPR350 Spiritual Clarity
SPPR401 Cure Serious Wounds
SPPR402 Animal Summoning I
SPPR403 Free Action
SPPR404 Neutralize Poison
SPPR405 Mental Domination
SPPR406 Defensive Harmony
SPPR407 Protection From Lightning
SPPR408 Protection From Evil, 10' Radius
SPPR409 Death Ward
SPPR410 Call Woodland Beings
SPPR411 Poison
SPPR412 Holy Power
SPPR413 Negative Plane Protection
SPPR414 Cause Serious Wounds
SPPR415 Farsight
SPPR416 Cloak of Fear
SPPR417 Lesser Restoration
SPPR450 Spirit Fire
SPPR501 Animal Summoning II
SPPR502 Cure Critical Wounds
SPPR503 Flame Strike
SPPR504 Raise Dead
SPPR505 True Seeing
SPPR506 Iron Skins
SPPR507 Champion's Strength
SPPR508 Chaotic Commands
SPPR509 Magic Resistance
SPPR510 Cause Critical Wounds
SPPR511 Slay Living
SPPR512 Greater Command
SPPR513 Righteous Magic
SPPR514 Mass Cure
SPPR515 Repulse Undead
SPPR516 Pixie Dust
SPPR517 Insect Plague
SPPR550 Recall Spirit
SPPR601 Aerial Servant
SPPR602 Animal Summoning III
SPPR603 Blade Barrier
SPPR604 Conjure Animals
SPPR605 Conjure Fire Elemental
SPPR606 Fire Seeds
SPPR607 Heal
SPPR608 Harm
SPPR609 False Dawn
SPPR610 Dolorous Decay
SPPR611 Wondrous Recall
SPPR612 Bolt of Glory
SPPR613 Physical Mirror
SPPR614 Sol's Searing Orb
SPPR650 Spiritual Lock
SPPR701 Shield of the Archons
SPPR702 Conjure Earth Elemental
SPPR703 Gate
SPPR704 Nature's Beauty
SPPR705 Fire Storm
SPPR706 Symbol, Fear
SPPR707 Sunray
SPPR708 Finger of Death
SPPR709 Confusion
SPPR710 Holy Word
SPPR711 Regeneration
SPPR712 Resurrection
SPPR713 Greater Restoration
SPPR715 Unholy Word
SPPR717 Creeping Doom
SPPR718 Symbol, Stun
SPPR719 Symbol, Death
SPPR720 Earthquake
SPPR721 Energy Blades
SPPR729 Mass Raise Dead
SPPR722 Storm of Vengeance
SPPR723 Elemental Summoning
SPPR724 Greater Elemental Summoning
SPPR725 Globe of Blades
SPPR726 Summon Deva
SPPR727 Summon Fallen Deva
SPPR728 Implosion
SPPR730 Aura of Flaming Death
SPPR731 Fire Elemental Transformation
SPPR732 Earth Elemental Transformation
SPPR750 Ether Gate
SPPR751 Ethereal Retribution
SPWI101 Grease
SPWI102 Armor
SPWI103 Burning Hands
SPWI104 Charm Person
SPWI105 Color Spray
SPWI106 Blindness
SPWI107 Friends
SPWI108 Protection From Petrification
SPWI110 Identify
SPWI111 Infravision
SPWI112 Magic Missile
SPWI113 Protection From Evil
SPWI114 Shield
SPWI115 Shocking Grasp
SPWI116 Sleep
SPWI117 Chill Touch
SPWI118 Chromatic Orb
SPWI119 Larloch's Minor Drain
SPWI120 Reflected Image
SPWI123 Find Familiar
SPWI124 Nahal's Reckless Dweomer
SPWI125 Spook
SPWI201 Blur
SPWI202 Detect Evil
SPWI203 Detect Invisibility
SPWI205 Horror
SPWI206 Invisibility
SPWI207 Knock
SPWI208 Know Alignment
SPWI209 Luck
SPWI210 Resist Fear
SPWI211 Melf's Acid Arrow
SPWI212 Mirror Image
SPWI213 Stinking Cloud
SPWI214 Strength
SPWI215 Web
SPWI217 Agannazar's Scorcher
SPWI218 Ghoul Touch
SPWI219 Vocalize
SPWI220 Power Word, Sleep
SPWI221 Ray of Enfeeblement
SPWI222 Chaos Shield
SPWI223 Deafness
SPWI224 Glitterdust
SPWI301 Clairvoyance
SPWI302 Remove Magic
SPWI303 Flame Arrow
SPWI304 Fireball
SPWI305 Haste
SPWI306 Hold Person
SPWI307 Invisibility, 10' Radius
SPWI308 Lightning Bolt
SPWI309 Monster Summoning I
SPWI310 Non-Detection
SPWI311 Protection From Normal Missiles
SPWI312 Slow
SPWI313 Skull Trap
SPWI314 Vampiric Touch
SPWI315 Wraithform
SPWI316 Dire Charm
SPWI317 Ghost Armor
SPWI318 Minor Spell Deflection
SPWI319 Protection From Fire
SPWI320 Protection From Cold
SPWI321 Spell Thrust
SPWI322 Detect Illusion
SPWI324 Hold Undead
SPWI325 Melf's Minute Meteors
SPWI326 Dispel Magic
SPWI401 Confusion
SPWI402 Dimension Door
SPWI403 Fire Shield (Blue)
SPWI404 Ice Storm
SPWI405 Improved Invisibility
SPWI406 Minor Globe of Invulnerability
SPWI407 Monster Summoning II
SPWI408 Stoneskin
SPWI409 Contagion
SPWI410 Remove Curse
SPWI411 Emotion: Hopelessness
SPWI412 Greater Malison
SPWI413 Otiluke's Resilient Sphere
SPWI414 Spirit Armor
SPWI415 Polymorph Other
SPWI416 Polymorph Self
SPWI417 Enchanted Weapon
SPWI418 Fire Shield (Red)
SPWI419 Secret Word
SPWI420 Minor Sequencer
SPWI421 Teleport Field
SPWI423 Spider Spawn
SPWI424 Farsight
SPWI425 Wizard Eye
SPWI501 Animate Dead
SPWI502 Cloudkill
SPWI503 Cone of Cold
SPWI504 Monster Summoning III
SPWI505 Shadow Door
SPWI506 Domination
SPWI507 Hold Monster
SPWI508 Chaos
SPWI509 Feeblemind
SPWI510 Spell Immunity
SPWI511 Protection From Normal Weapons
SPWI512 Protection From Electricity
SPWI513 Breach
SPWI514 Lower Resistance
SPWI515 Oracle
SPWI516 Conjure Lesser Fire Elemental
SPWI517 Protection From Acid
SPWI518 Phantom Blade
SPWI519 Spell Shield
SPWI520 Conjure Lesser Air Elemental
SPWI521 Conjure Lesser Earth Elemental
SPWI522 Minor Spell Turning
SPWI523 Sunfire
SPWI601 Invisible Stalker
SPWI602 Globe of Invulnerability
SPWI603 Tenser's Transformation
SPWI604 Flesh to Stone
SPWI605 Death Spell
SPWI606 Protection From Magic Energy
SPWI607 Mislead
SPWI608 Pierce Magic
SPWI609 True Sight
SPWI611 Protection From Magical Weapons
SPWI612 Power Word, Silence
SPWI613 Improved Haste
SPWI614 Death Fog
SPWI615 Chain Lightning
SPWI616 Disintegrate
SPWI617 Contingency
SPWI618 Spell Deflection
SPWI619 Wyvern Call
SPWI620 Conjure Fire Elemental
SPWI621 Conjure Air Elemental
SPWI622 Conjure Earth Elemental
SPWI623 Carrion Summons
SPWI624 Summon Nishruu
SPWI625 Stone to Flesh
SPWI701 Spell Turning
SPWI702 Protection From The Elements
SPWI703 Project Image
SPWI704 Ruby Ray of Reversal
SPWI705 Khelben's Warding Whip
SPWI707 Cacofiend
SPWI708 Mantle
SPWI710 Spell Sequencer
SPWI711 Sphere of Chaos
SPWI712 Delayed Blast Fireball
SPWI713 Finger of Death
SPWI714 Prismatic Spray
SPWI715 Power Word, Stun
SPWI716 Mordenkainen's Sword
SPWI717 Summon Efreeti
SPWI718 Summon Djinni
SPWI719 Summon Hakeashar
SPWI720 Control Undead
SPWI721 Mass Invisibility
SPWI722 Limited Wish
SPWI723 Improved Chaos Shield
SPWI803 Protection From Energy
SPWI804 Simulacrum
SPWI805 Pierce Shield
SPWI807 Summon Fiend
SPWI808 Improved Mantle
SPWI809 Spell Trigger
SPWI810 Incendiary Cloud
SPWI811 Symbol, Fear
SPWI812 Abi-Dalzim's Horrid Wilting
SPWI813 Maze
SPWI815 Power Word, Blind
SPWI816 Symbol, Stun
SPWI817 Symbol, Death
SPWI818 Bigby's Clenched Fist
SPWI902 Spell Trap
SPWI903 Spellstrike
SPWI905 Gate
SPWI907 Absolute Immunity
SPWI908 Chain Contingency
SPWI909 Time Stop
SPWI910 Imprisonment
SPWI911 Meteor Swarm
SPWI912 Power Word, Kill
SPWI913 Wail of the Banshee
SPWI914 Energy Drain
SPWI915 Black Blade of Disaster
SPWI916 Shapechange
SPWI917 Freedom
SPWI918 Bigby's Crushing Hand
SPWI919 Wish
`;

/**
 * Angeborene Fähigkeiten und Klassen-Sonderfähigkeiten (SPIN, SPCL). Quelle: ein Forenbeitrag mit den
 * Tastenbelegungs-Codes (GameFAQs, "Baldur's Gate: Enhanced Edition"-Forum), englische Namen. Nur zur Anzeige,
 * nicht Teil des "Zauber hinzufügen"-Katalogs (spellCatalog() filtert auf SPPR/SPWI).
 */
const RAW_INNATE = `
SPIN101 Bhaalspawn Cure Light Wounds
SPIN102 Bhaalspawn Slow Poison
SPIN103 Bhaalspawn Draw upon Holy Might
SPIN104 Bhaalspawn Larloch's Minor Drain
SPIN105 Bhaalspawn Horror
SPIN106 Bhaalspawn Vampiric Touch
SPIN117 Minsc Berserk
SPIN829 Jan Ammo
SPCL900 Warrior Whirlwind Attack
SPCL901 Warrior Greater Whirlwind Attack
SPCL902 Warrior Deathblow
SPCL903 Warrior Greater Deathblow
SPCL904 Warrior Resist Magic
SPCL905 Warrior Critical Strike
SPCL906 Warrior Power Attack
SPCL907 Warrior Hardiness
SPCL908 Warrior War Cry
SPCL909 Warrior Smite
SPCL321 Berserker Rage
SPCL144 Kensai Kai
SPCL311 Ranger Charm Animal
SPCL121 Archer Called Shot
SPCL211 Paladin Lay on Hands
SPCL213 Paladin Protection from Evil
SPCL212 Paladin Detect Evil
SPCL923 Paladin Summon Deva
SPCL222 Cavalier Remove Fear
SPCL231 Inquisitor Dispel Magic
SPCL232 Inquisitor True Sight
GBALCHPR Priest Alchemy
GBASCRBPR Priest Scribe Scrolls
SPCL721 Priest of Talos Stormshield
SPCL722 Priest of Talos Lightning Bolt
SPCL731 Priest of Helm Seeking Sword
SPCL732 Priest of Helm True Sight
SPCL741 Priest of Lathander Boon of Lathander
SPCL742 Priest of Lathander Hold Undead
SPCL611 Druid Shapeshift: Brown Bear
SPCL612 Druid Shapeshift: Wolf
SPCL613 Druid Shapeshift: Black Bear
SPIN123 Druid Human Form
SPCL643 Shapeshifter: Werewolf
SPCL644 Shapeshifter: Greater Werewolf
SPIN124 Shapeshifter Natural Form
SPCL632 Avenger Shapeshift: Sword Spider
SPCL633 Avenger Shapeshift: Baby Wyvern
SPCL634 Avenger Shapeshift: Fire Salamander
SPIN122 Avenger Natural Form
GBALCHMG Mage Alchemy
GBSCRBMG Mage Scribe Scrolls
SPWI420D Minor Sequencer
SPWI710D Spell Sequencer
SPWI809D Spell Trigger
SPCL412 Set Snare Trap
SPCL912 Set Time Trap
SPCL911 Set Exploding Trap
SPCL910 Set Spike Trap
SPCL913 Evasion
SPCL914 Greater Evasion
SPCL916 Assassination
SPCL917 Avoid Death
SPCL423 Assassin Poison Weapon
SPCL414 Bounty Hunter Special Snare Trap
SPCL522 Blade: Defensive Spin
SPCL521 Blade: Offensive Spin
SPCL811 Stunning Blow
SPCL815 Monk Lay on Hands
SPCL820 Quivering Palm
SPCL152 Barbarian Rage
`;

let table: Map<string, string> | null = null;

/** Englischer Zaubername zu einem Resref oder undefined. */
export function spellName(resref: string): string | undefined {
  if (!table) {
    table = new Map();
    for (const line of (RAW + RAW_INNATE).split('\n')) {
      const sp = line.indexOf(' ');
      if (sp > 0) table.set(line.slice(0, sp), line.slice(sp + 1).trim());
    }
  }
  return table.get(resref.trim().toUpperCase());
}

/** Alle bekannten Resrefs mit englischem Namen, in Tabellenreihenfolge. */
export function allSpells(): [string, string][] {
  spellName('');
  return [...table!.entries()];
}
