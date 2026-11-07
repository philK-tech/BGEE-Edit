import { dbItems, dbRows, SLOT_GROUP_BY_TYPE } from './item-db.js';
import { germanItemEntries, itemNameDe, itemNameDeByEnglish } from './item-names-de.js';
import { eeAddable, eeItemName } from './item-names-ee.js';
/**
 * Anzeigenamen für Item-Codes (Resrefs) aus BG1 und BG2.
 *
 * Quelle: "Baldur's Gate Item Code List" (nach Angabe des Nutzers von
 * lilura1.blogspot.com). Übernommen wurden nur Codes und englische Namen. Effekttexte, Bücher,
 * Briefe, Schlüssel und die meisten Questgegenstände sind ausgelassen. Die Liste stammt aus den
 * klassischen Spielen: Gegenstände, die erst die Enhanced Edition brachte, fehlen, und einzelne
 * Codes der Quelle enthalten Tippfehler. Unbekannte Codes zeigt die Oberfläche unverändert an.
 *
 * Format: "CODE1,CODE2|Name". Wo BG1 und BG2 denselben Code unterschiedlich benennen, steht
 * "Name BG1 / Name BG2".
 */
const RAW = `
AMUL01|Necklace of Missiles
AMUL02|Necklace
AMUL04|Studded Necklace with Zios Gems
AMUL05|Bluestone Necklace
AMUL06|Agni Mani Necklace
AMUL07|Rainbow Obsidian Necklace
AMUL08|Tiger Cowrie Shell Necklace
AMUL09|Silver Necklace
AMUL10|Gold Necklace
AMUL11|Pearl Necklace
AMUL12|Laeral's Tear Necklace
AMUL13|Bloodstone Amulet
AMUL14|Amulet of Protection +1
AMUL15|Shield Amulet
AMUL16|Amulet of Metaspell Influence
AMUL17|Greenstone Amulet
AMUL18|Wolfsbane Charm
AMUL19|Amulet of 5% Magic Resistance
AMUL20|Kaligun's Amulet of Magic Resistance
AMUL21|Amulet of Power
AMUL22|Periapt of Proof Against Poison
AMUL23|Periapt of Life Protection
AMUL24|Necklace of Form Stability
AMUL25|Amulet of Spell Warding
AMUL26|Amulet of Cheetah Speed
AMUL27|Amulet of Seldarine
AMUL28|Amulet of the Master Harper
AROW01,IAROW01,QUIV01|Arrows
AROW02|Arrows +1
AROW03|Arrow of Slaying
AROW04|Acid Arrows
AROW05,AROW12|Arrow of Biting
AROW06|Arrows of Detonation
AROW07|Arrows of Dispelling
AROW08,ANGAROW,ARROPHE2,AROWKC|Arrow of Fire
AROW09,AROW16|Arrows of Ice
AROW10|Arrows of Piercing
AROW11,AROW1A|Arrow +2
AROW14|Poisoned Arrow
AROW15|Arrow +3
QUIVER01|Quiver of Plenty +1
QUIVER02|Case of Plenty +1
QUIVER03|Quiver of Plenty +2
QUIVER04|Case of Plenty +2
QUIVER05|Bag of Plenty +1
QUIVER06|Bag of Plenty +2
BOLT01|Bolt
BOLT02|Bolt +1
BOLT03|Bolt of Lightning
BOLT04|Bolt of Biting
BOLT05|Bolt of Polymorphing
BOLT06,BOLT060|Bolt +2
BOLT08|Blessed Bolt
BOLT09|Bolt +3
DWBOLT01|Drow Bolt of Sleep
DWBOLT02|Drow Bolt of Stunning
DWBOLT03|Drow Bolt +1
KUOBOLT,KUOBOLT2,KUOBOLT3|Kuo-Toa Bolts
SAHBOLT|Paralytic Bolt
BULL01|Bullet
BULL02|Bullet +1
BULL03|Bullet +2
BULL04|Sunstone Bullet +1
BULL05|Bullet +3
BULL06|Bullet +4
AX1H01,IAX1H01,DAX1H01|Battle Axe
AX1H02,KORAX01|Battle Axe +1
AX1H03,AX1H11,GIAFIR2|Battle Axe +2
AX1H04|Throwing Axe
AX1H05,AX1H06|Throwing Axe +2
AX1H07|Bala's Axe
AX1H08|Hangard's Axe +2
AX1H09|Rifthome Axe +3
AX1H10|Azuredge Axe
AX1H12|Battle Axe +3, Stonefire
AX1H13|Battle Axe +3, Frostreaver
AX1H14|Axe of the Unyielding +3
AX1H15|Axe of the Unyielding
AX1H16|K'logarath
AX1H17|Battle Axe +3
WAAXE|Axe of Hrothgar +3
BELT01|Girdle
BELT02|Golden Girdle of Urnst
BELT03|Girdle of Bluntness
BELT04|Girdle of Piercing
BELT05|Girdle of Gender
BELT06|Girdle of Hill Giant Strength
BELT07|Girdle of Stone Giant Strength
BELT08|Girdle of Frost Giant Strength
BELT09|Girdle of Fortitude
BELT10|Belt of Inertial Barrier
BELT11|Girdle of Fire Giant Strength
BELT12|Holy Symbol of Lathander
BELT13|Holy Symbol of Helm
BELT14|Holy Symbol of Talos
MEL01,IMOENHP1|Imoen's Belt
BLUN01|Club
BLUN02|Flail
BLUN03|Flail +1
BLUN04,IBLUN04|Mace
BLUN05|Mace +1
BLUN06|Morning Star
BLUN07|Morning Star +1
BLUN09|Kiel's Morning Star
BLUN10|Club +1: The Root of the Problem
BLUN11|Mace +2: Krotan's Skullcrusher BG1 / Mace BG2
BLUN12|Mace of Disruption +1
BLUN13|Flail +2
BLUN14|Flail of Ages +3
BLUN15|Morning Star +2
BLUN16|The Sleeper +2
BLUN17|Wyvern's Tail +2
BLUN18|Skullcrusher +3
BLUN19|Mauler's Arm +2
BLUN20|Ardulia's Fall +1
BLUN21|Mace +2
BLUN22|Club +3, Blackblood
BLUN23|Bone Club +2
BLUN24|Club +2, Gnasher
BLUN25|Mace of Disruption
BLUN26|Club of Detonation +3
BLUN27|Club of Detonation
BLUN29|Storm Star
BLUN30|Flail of Ages +5
BLUN30C,BLUN30D|Flail of Ages +4
BLUN31|Club +3
BLUN32|Flail +3
BLUN33|Mace +3
BLUN34|Morning Star +3
BLUN35|Ice Star
BOOK03|Manual of Bodily Health
BOOK04|Manual of Gainful Exercise
BOOK05|Manual of Quickness of Action
BOOK06|Tome of Clear Thought
BOOK07|Tome of Leadership and Influence
BOOK08|Tome of Understanding
BOOT01,BOOTDRIZ,MOVE7,TROLLBOO|Boots of Speed
BOOT02|Boots of Stealth
BOOT03|Boots of the North
BOOT04|Boots of Avoidance
BOOT05|Boots of Grounding
BOOT06|Worn Out Boots
BOOT07|Boots of Elvenkind
BOOT08|Boots of Phasing
BOOT09|Boots
BOOT10|Boots of Lightning Speed
BOOT11|Boots of Etherealness
BOOT12|Gargoyle Boots
BOW01,BOW98|Composite Longbow
BOW02|Composite Longbow +1
BOW03,IBOW03,BOWNON|Longbow
BOW04|Longbow +1
BOW05|Shortbow
BOW06|Shortbow +1
BOW07|Longbow of Marksmanship
BOW08,BOW99|Eagle Bow
BOW09|Ripper +2
BOW10|Heartseeker +3
BOW11|Strong Arm +2
BOW12,GORWOM2|Elven Court Bow +3
BOW13|Mana Bow +4
BOW14|Tuigan Bow
BOW15,CATTIBOW|Tansheron's Bow +3
BOW16|Composite Longbow +2
BOW17|Longbow +2
BOW18|Shortbow +2
BOW19|Shortbow of Gesen
BOW20|Darkfire Bow +4
BOW21|Darkfire Bow +5
BOW22|Taralash +4
BOW23|Taralash +5
BOW24|Composite Longbow +3
BOW25|Longbow +3
BOW26|Shortbow +3
NPBOW|Bow of Arvoreen
FINSOL01|Bow
BRAC01|Bracers of Defense AC 8
BRAC02|Bracers of Defense AC 7
BRAC03|Bracers of Defense AC 6
BRAC04|Bracers of Archery
BRAC05,BRAC12,MAGEBRAC|Bracers
BRAC06|Gauntlets of Ogre Power
BRAC07|Gauntlets of Dexterity
BRAC08|Gauntlets of Fumbling
BRAC09|Gauntlets of Weapon Skill
BRAC10|Gauntlets of Weapon Expertise
BRAC11|Bracers of Binding
BRAC13|Bracers of Defense AC 5
BRAC14|Bracers of Defense AC 4
BRAC15|Bracers of Defense AC 3
BRAC16|Bracers of Blinding Strike
BRAC17|Gloves of Pick Pocketing
BRAC18|Gloves of Missile Snaring
BRAC19|Gauntlets of Crushing
BRAC20|Gloves of Healing
BRAC21|Gauntlets of Extraordinary Specialization
BRAC22|Paladin's Bracers
BRAC23|Blessed Bracers
BRAC24|Bard's Gloves
BRAC25|Wondrous Gloves
BRAC26|Tzu-Zan's Bracers
NPMISC2|Jansen Techno-Gloves
CHAN01,ICHAN01,VISCHAN1|Chain Mail
CHAN02|Chain Mail +1
CHAN03|Chain Mail +2: Mail of the Dead
CHAN04,ICHAN04,VISCHAN2|Splint Mail
CHAN05|Splint Mail +1
CHAN06|Mithril Chain Mail
CHAN07,CHAN21|Chain Mail +3
CHAN08|Chain Mail +2
CHAN09,SHARARM,TAMCHAIN|Darkmail +3
CHAN10|Jester's Chain +4
CHAN11|Crimson Chain +5
CHAN12|Elven Chain Mail
CHAN13|Elven Chain +1
CHAN14|Sylvan Chain +2
CHAN15|Melodic Chain +3
CHAN16|Bladesinger Chain +4
CHAN17|Ashen Scales +2
CHAN18|Armor of Faith +3
CHAN19|Aslyferund Elven Chain
CHAN20|White Dragon Scale
CLOLTH|Dark Elven Chain
DWCHAN01|Drow Elven Chain +3
DWCHAN02|Drow Adamantine Chain +5
NPCHAN|Corthala Family Armor
NPARM|Jansen AdventureWear
NPPLAT|Firecam Full-Plate Armor
CLCK01|Cloak of Protection +1
CLCK02|Cloak of Protection +2
CLCK03|Cloak of Displacement
CLCK04|Cloak of the Wolf
CLCK05|Cloak of Balduran
CLCK06|Cloak of Non-Detection
CLCK07|Nymph Cloak
CLCK08|Algernon's Cloak
CLCK09|Mage Robe of Cold Resistance
CLCK10|Mage Robe of Fire Resistance
CLCK11|Mage Robe of Electrical Resistance
CLCK12,CLCK18|Knave's Robe
CLCK13|Traveller's Robe
CLCK14|Adventurer's Robe
CLCK15,CLCK19,HGWRA02|Robe of the Good Archmagi
CLCK16|Robe of the Neutral Archmagi
CLCK17|Robe of the Evil Archmagi
CLCK20|Cloak of the Shield
CLCK21|Holy Cloak
CLCK22|Shandalar's Cloak
CLCK23|Cloak of Elvenkind
CLCK24|Cloak of Reflection
CLCK25|Cloak of the Stars
CLCK26|Cloak of Mirroring
CLCK27|Cloak of the Sewers
CLCK28|Shadow Thief Cloak
CLCK29|Robe of the Apprenti
CLCK30|Cloak of Bravery
CLCK31|Improved Cloak of Protection +2
CLCK32,COMPON16|Montolio's Cloak
DWCLCK01,MISC9W|Drow Piwafwi Cloak
NPCLCK|Cloak of the High Forest
WA2ROBE|Robe of Vecna
HELM02|Helm of Opposite Alignment
HELM03|Helm of Glory
HELM04,CHALHELM|Helm of Defense
HELM05|Helm of Infravision
HELM06|Helm of Charm Protection
HELM07|Helm of Balduran
HELM14|Kiel's Helmet
HELM16|Helm of Brilliance
HELM17|Skull of Death
HELM18|Pearly White Ioun Stone
HELM19|Dusty Rose Ioun Stone
HELM20|Pale Green Ioun Stone
HELM21|Dragon Helm
HELM23|Golden Ioun Stone
HELM24|Obsidian Ioun Stone
HELM25|Silver Ioun Stone
HELM26|Lavender Ioun Stone
HELM27|Bronze Ioun Stone
HELM28,COMPON17|Circlet of Netheril
HELM29,HELM30|Thieves' Hood
HELM31,HELM32|Helm of the Rock
HELM33|Gold Horned Helm
HELM34|Wong Fei's Ioun Stone
NPMISC1|Jansen Spectroscopes
AMSOUL01|Malla's Soul Stone
WA2HELM|Vhailor's Helm
MISCA6|Patrol Leader's Helmet
COMPON05|Roranach's Horn
SW1H01|Bastard Sword
SW1H02|Bastard Sword +1
SW1H03|Bastard Sword +1, +3 vs. Shapeshifters: Kondar
SW1H04|Long Sword
SW1H05|Long Sword +1
SW1H06|Long Sword +2: Varscona
SW1H07,ISW1H07,SW1H21|Short Sword
SW1H08,SW1H14,SW1H98|Short Sword +1
SW1H09|Short Sword +2: The Whistling Sword
SW1H10|Short Sword of Backstabbing +3
SW1H12|Hull's Long Sword
SW1H13|Xan's Moonblade
SW1H15|Scimitar +3: Frostbrand, Icingdeath
SW1H16|Scimitar +5: Defender, Twinkle
SW1H17|Perdue's Short Sword
SW1H18|Sword of Balduran
SW1H19|The Vampire's Revenge
SW1H20,SW1H56|Scimitar
SW1H22|Scimitar +1
SW1H23|Scimitar +2: Rashad's Talon
SW1H24|Long Sword +1: Flame Tongue
SW1H25|Kundane
SW1H26|Ilbratha +1
SW1H27|Arbane's Sword +2
SW1H28|Cutthroat +4
SW1H29|Short Sword +2
SW1H30|Belm
SW1H31|Daystar
SW1H32|Dragonslayer
SW1H33|Ras +2
SW1H34|Albruin +1
SW1H35|Adjatha the Drinker +2
SW1H36|Namarra +2
SW1H38|Jhor the Bleeder
SW1H39|Blade of Searing +3
SW1H40|Blade of Roses +3
SW1H41|Long Sword +2
SW1H42|Bastard Sword +2
SW1H43|Katana
SW1H44|Katana +1
SW1H45|Malakar +2
SW1H46|Wakizashi
SW1H47|Wakizashi +1
SW1H48|Ninja-To
SW1H49|Ninja-To +1
SW1H50|Shazzellim +1
SW1H51|Celestial Fury
SW1H52,SW1H76|Scimitar +3
SW1H54|The Equalizer
SW1H55|Katana +2
SW1H57|Throwing Dagger
SW1H59|Short Sword of Mask
SW1H60|Angurvadal +4
SW1H61|Angurvadal +5
SW1H62|Foebane +3
SW1H63|Foebane
SW1H64|Purifier +4
SW1H65|Purifier +5
SW1H66|Yamato +4
SW1H67|Usuno's Blade +4
SW1H68|Spectral Brand +4
SW1H69|Spectral Brand
SW1H70|Hindo's Doom +3
SW1H71|Hindo's Doom +4
SW1H72|Bastard Sword +3
SW1H73|Long Sword +3
SW1H74|Short Sword +3
SW1H75|Katana +3
SW1H77|The Answerer +4
SW1H99|Sword of Chaos
NPSW01|Sword of Arvoreen
NPSW02|Katana +1
NPSW03|Hallowed Redeemer
NPSW04|Corthala Family Blade
NPSW05|Entropy
NPSW06|Chaos Blade
WA2S1H|Sword of Balduran
WAWAK|Kachiko's Wakizashi +3
WANINJA|Scarlet Ninja-To +3
MISCBC|Blackrazor
SBLADE|Selune's Blade
FBLADE|Flame Blade
SHAKTI1|Short Sword +4
CHEVIL10|Flame of the North
DWSW1H01|Drow Scimitar +3
DWSW1H02|Drow Long Sword +3
NEBDAG|Neb's Nasty Cutter
SW2H01|Two-handed Sword
SW2H02|Two-handed Sword +1
SW2H03,SW2H99|Cursed Sword of Berserking
SW2H06|Spider's Bane
SW2H07|The World's Edge BG1 / Harbinger +3 BG2
SW2H08|Durlag's Pride BG1 / Soul Reaver BG2
SW2H09|Warblade +4
SW2H10|Carsomyr +5
SW2H11|Two-handed Sword +2
SW2H12|Flame of the North
SW2H14|Lilarcor
SW2H15|Silver Sword
SW2H16|Sword of Chaos +2
SW2H17,SW2H18|Gram the Sword of Grief
SW2H19|Carsomyr
SW2H20|Two-handed Sword +3
SW2H21|Psion's Blade +5
WAS2H|Joril's Dagger
DAGG01|Dagger
DAGG02|Dagger +1
DAGG03|Dagger +2: Heart of the Golem
DAGG04|Dagger +2: Longtooth
DAGG05|Throwing Dagger
DAGG06|Nester's Dagger
DAGG07|Kylee's Dagger
DAGG08|Hentold's Dagger
DAGG09|Silver Dagger: Werebane
DAGG10|Soultaker Dagger
DAGG11|Boomerang Dagger
DAGG12|Fire Tooth Dagger
DAGG13|Pixie Prick +3
DAGG14|Boneblade +4
DAGG15|Dagger +2
DAGG16|Poisoned Throwing Dagger
DAGG17|Stiletto of Demarchess +2
DAGG20|Dagger +4: Life-Stealer
DAGG21|Dagger of the Star +4
DAGG22|Dagger of the Star +5
DAGG23|Ixil's Spike
DAGG24|Dagger +3
MISC75|Dagger of Venom
SPER01,SPER04|Spear
SPER02|Spear +1
SPER03|Spear +3: Backbiter
SPER05|Spear +2
SPER06|Spear +3
SPER07|Spear of the Unicorn +2
SPER08|Spear +3: Impaler
SPER09|Spear +1: Halcyon
SPER10|Spear of Withering +4
SPER11|Ixil's Nail +4
SPER12|Ixil's Spike
DWSPER01|Drow Lance +3
WASPEAR|Spear of Kuldahar +3
HALB01|Halberd
HALB02|Halberd +1
HALB03,HALB07,HALBSHA|Halberd +2
HALB04|Dragon's Bane +3
HALB05|Dragon's Breath +4
HALB06|Blackmist +4
HALB08|Halberd +2: Duskblade
HALB09|Halberd +4: Wave
HALB10|Ravager +4
HALB11|Ravager
HALB12|Halberd +3
HALBRD01|Halberd +3: Backbiter
DWHALB01|Drow Halberd +3
WA2HALB|Harmonium Halberd
HAMM01,IHAMM01|War Hammer
HAMM02|War Hammer +1
HAMM03,HAMM05,HAMM08|War Hammer +2
HAMM04|War Hammer +1: The Knee-Capper
HAMM06|Dwarven Thrower
HAMM07|Hammer of Thunderbolts +3
HAMM09|Crom Faeyr
HAMM10|Runehammer +4
HAMM11|Runehammer +5
HAMM12|War Hammer +3
AEGIS,AEGIS2|Aegis Fang
STAF01,STAF03,STAF04|Quarterstaff
STAF02|Quarterstaff +1
STAF05|Staff of Striking
STAF06|Staff Mace
STAF07|Staff Spear
STAF08|Quarterstaff +3: Aule's Staff BG1 / Martial Staff +3 BG2
STAF09|Staff of Command
STAF10|Staff of Curing
STAF11|Staff of the Magi
STAF12|Staff of Power
STAF13|Staff of Thunder and Lightning
STAF14|Staff of the Woodlands +4
STAF15|Staff of Air +2
STAF16|Staff of Earth +2
STAF17|Staff of Fire +2
STAF18|Quarterstaff +2
STAF19|Cleric's Staff +3
STAF20|Staff of Rynn +4
STAF21|Staff of the Ram +4
STAF22|Staff of the Ram
STAF23|Serpent Shaft
STAF24,ENSTAFF|Quarterstaff +3
NPSTAF|Staff of the High Forest
WASTAFF|Staff of Arundel
RODS01|Rod of Absorption
RODS02|Rod of Lordly Might
RODS03|Rod of Resurrection
RODS04|Rod of Smiting
RODS05|Rod of Terror
RODS06|Rod of Reversal
MISC5T|Shaman's Staff
MISC9O|Staff
SHLD01|Small Shield
SHLD02|Small Shield +1
SHLD03|Medium Shield
SHLD04|Medium Shield +1
SHLD05|Large Shield
SHLD06|Large Shield +1
SHLD07|Large Shield +1, +4 vs. Missiles
SHLD08|Buckler
SHLD17|Buckler +1
SHLD19,SHLD30|Large Shield +2
SHLD20|Kiel's Buckler
SHLD21|Dragon Scale Shield +2
SHLD22,CHALSHLD|Sentinel +4
SHLD23|Fortress Shield +3
SHLD24|Reflection Shield +1
SHLD25|Shield of Harmony
SHLD26|Shield of the Lost +2
SHLD27|Saving Grace +3
SHLD28|Small Shield +2
SHLD29|Medium Shield +2
SHLD31|Darksteel Shield +4
SHLD32|Shield of the Order +4
DWSHLD01|Drow Shield +3
NPSHLD|Delryn Family Shield
WA2SHIEL|Shield of Balduran
LEAT01,VISLEAT1|Leather Armor
LEAT02|Leather Armor +1
LEAT03|Leather Armor +2 BG1 / Protector of the Second +2 BG2
LEAT04,ILEAT04,VISLEAT2|Studded Leather Armor
LEAT05|Studded Leather Armor +1
LEAT06|Missile Attraction +2
LEAT07,LEAT15|Studded Leather Armor +2
LEAT08|Shadow Armor
LEAT09|Karajah's Leather Armor
LEAT10,DLEAT10|Hide Armor
LEAT11,TTLEAT|Leather Armor +2
LEAT12|Leather Armor +3
LEAT13|Skin of the Ghoul +4
LEAT14|The Night's Gift +5
LEAT16|Orc Leather +3
LEAT17|Armor of Deep Night +4
LEAT18|Armor of the Viper +5
LEAT19|Shadow Dragon Scale
LEAT20|Aeger's Hide +3
LEAT21|Human Flesh Armor
LEAT22|Human Flesh
LEAT23|Studded Leather of Thorns +6
LEAT24|Grandmaster's Armor
PLAT01,PLAT07,PLAT08,PLAT98,PLAT99,MISC99,IPLAT01,VISPLAT1|Plate Mail
PLAT02,PLAT10|Plate Mail +1
PLAT04|Full Plate Mail
PLAT05,PLAT14|Full Plate Mail +1
PLAT06|Ankheg Plate Mail
PLAT09|Mithral Field Plate Armor
PLAT11|Delver's Plate +2
PLAT12|Doomplate +3
PLAT13|Gorgon Plate +4
PLAT15,CHALARM|Pride of the Legion +2
PLAT16,PALPLAT|Armor of the Hart +3
PLAT17|T'rahcie's Plate +5
PLAT18|Red Dragon Scale
PLAT19|Full Plate +2
PLAT20|Blue Dragon Plate
PLAT21|Enkidu's Full Plate +3
PLAT22|Shuruppak's Plate
PLAT23|Full Plate Mail +2
WA2PLAT|Plate of Balduran
SECRET05|Big Metal Unit
DART01,IDART01|Dart
DART02|Dart +1
DART03|Dart of Stunning
DART04|Dart of Wounding
DART05|Asp's Nest
DART08|Crimson Dart +3
DARTMEL|Bone Dagger
STARDART|Dart +5
SLNG01|Sling
SLNG02|Sling +1
SLNG03,SLNG10|Sling +3
SLNG04|Sling +2
SLNG05|Sling +3: Arla's Dragonbane
SLNG06|Sling of Arvoreen +4
SLNG07|Sling of Seeking
SLNG08|Erinne Sling +4
SLNG09|Erinne Sling +5
WASLING|Sling of Everard +5
XBOW01,KUOBOW|Heavy Crossbow
XBOW02|Heavy Crossbow +1
XBOW03|Heavy Crossbow of Accuracy
XBOW04|Light Crossbow
XBOW05|Light Crossbow +1
XBOW06|Light Crossbow of Speed
XBOW07|Heavy Crossbow +2
XBOW08|Giant Hair Crossbow +3
XBOW09|Light Crossbow +2
XBOW10|Necaradan's Crossbow +3
XBOW12|Flasher Launcher
XBOW13|Crossbow of Affliction +4
XBOW14|Heavy Crossbow of Searing +1
XBOW16|Firetooth Crossbow
XBOW17|Heavy Crossbow +3
XBOW18|Light Crossbow +3
DWXBOW01|Drow Crossbow of Speed
POTN02|Potion of Fire Resistance
POTN03|Potion of Hill Giant Strength
POTN04|Potion of Frost Giant Strength
POTN05|Potion of Fire Giant Strength
POTN06|Potion of Cloud Giant Strength
POTN07|Potion of Storm Giant Strength
POTN08,POTN25,IPOTN08|Potion of Healing
POTN09|Potion of Heroism
POTN10|Potion of Invisibility
POTN11,POTN40,BTEST1|Potion of Invulnerability
POTN12|Potion of Stone Giant Strength
POTN13|Oil of Fiery Burning
POTN14,POTN23|Oil of Speed
POTN15|Red Potion
POTN16|Violet Potion
POTN17|Elixir of Health
POTN18|Potion of Absorption
POTN19|Potion of Agility
POTN20,POTN32|Antidote
POTN21|Potion of Clarity
POTN22|Potion of Cold Resistance
POTN24|Potion of Defense
POTN26|Potion of Explosions
POTN27|Potion of Firebreath
POTN28|Potion of Fortitude
POTN29|Potion of Genius
POTN30|Potion of Infravision
POTN31|Potion of Insulation
POTN33|Potion of Magic Blocking
POTN34|Potion of Magic Protection
POTN35|Potion of Magic Shielding
POTN36|Potion of Master Thievery
POTN37|Potion of Mind Focusing
POTN38|Potion of Mirrored Eyes
POTN39|Potion of Perception
POTN41,PTION41|Potion of Power
POTN42|Potion of Regeneration
POTN43|Potion of Insight
POTN44|Potion of Strength
POTN45|Potion of Freedom
POTN46|Potion of Stone Form
POTN47,POTNMARE|Marek's Potion of Antidote
POTN48|Vial of Mysterious Liquid
POTN52,TTPOT|Potion of Extra Healing
POTN53|Festule the Alchemist's Potion
POTN54|Empty Potion Bottle
POTN55|Potion of Superior Healing
POTN56|Rogue's Potion of Frost Giant Strength
PTION2K|Potion of Power (Wizard)
PTION2L|Potion of Power (Priest)
PTION2M|Potion of Power (Rogue)
PTION2N|Potion of Power (Warrior)
MISC98|Durlag's Goblet BG1 / Blood of Quallo's Friend BG2
MISC1A,MISC61|Bottle of Wine
MISC97|De'Tranion's Baalor Ale
MISC76|The Dream Potion
MISC9Y|Brine Potion
BAZPLO04|Breath Potion
RING01|Plain Ring
RING02|Ring of Fire Resistance
RING03|Ring of Animal Friendship
RING04|Ring of Clumsiness
RING05|Ring of Invisibility
RING06|Ring of Protection +1
RING07|Ring of Protection +2
RING08|Ring of Wizardry
RING09|Ring of Free Action
RING10|Gold Ring
RING11|Silver Ring
RING12|Onyx Ring
RING13|Jade Ring
RING14|Greenstone Ring
RING15|Bloodstone Ring
RING16|Angel Skin Ring
RING17|Flamedance Ring
RING18|Fire Opal Ring
RING19|Ruby Ring
RING20|Ring of Energy
RING21|Ring of Infravision
RING22|Ring of Holiness
RING23|Ring of Folly
RING25|Koveras' Ring of Protection
RING26|Ring of Djinni Summoning
RING27|Ring of Fire Control
RING28|Ring of Air Control
RING29|Ring of Earth Control
RING30|Ring of Human Influence
RING31|Ring of Regeneration
RING33|Ring of the Ram
RING34|Ring of Spell Turning
RING35|Ring of Lock Picks
RING36|Ring of Danger Sense
RING37|Storm Ring
RING38|Dawn Ring
RING39|Ring of Gaxx
RING40|Ring of Acuity
RING41|Ring of Protection +3
RING42|Ring of Improved Invisibility
RING43|Oaken Ring
RING44|Heartwood Ring
RING45|Delryn Family Ring
RING46|Ring of Anti-Venom
RINGJOIA|Joia's Flamedance Ring
RINGJOS|Joseph's Greenstone Ring
NPRING01|D'Arnisse Signet Ring
MISC8O|Isaea's Signet Ring
WA2RING|Mercykiller Ring
RABRING|Rabbit Ring
MISC5R|The Lover's Ring
MISC72|Claw of Kazgaroth
MISC73|Horn of Kazgaroth
MISC88|Rabbit's Foot
MISC89|Edwin's Amulet
SCRL03|Scroll: Protection From Acid
SCRL04|Scroll: Protection From Cold
SCRL05|Scroll: Protection From Electricity
SCRL06|Scroll: Protection From Fire
SCRL07|Scroll: Protection From Magic
SCRL08|Scroll: Protection From Poison
SCRL09|Scroll: Protection From Undead
SCRL15|Scroll: Protection From Petrification
SCRLPET|Scroll: Stone to Flesh
SCRL10|Cursed Scroll of Weakness
SCRL11|Cursed Scroll of Clumsiness
SCRL12|Cursed Scroll of Foolishness
SCRL13|Cursed Scroll of Ugliness
SCRL14|Cursed Scroll of Summon Monster
SCRL16|Cursed Scroll of Petrification
SCRL17|Cursed Scroll of Ailment
SCRL18|Cursed Scroll of Stupidity
SCRL1B|Scroll: Agannazar's Scorcher
SCRL1C|Scroll: Ghoul Touch
SCRL1D|Scroll: Clairvoyance
SCRL1E|Scroll: Dispel Magic
SCRL1F|Scroll: Flame Arrow
SCRL1G,SCRL5Z|Scroll: Fireball
SCRL1H|Scroll: Haste
SCRL1K|Scroll: Lightning Bolt
SCRL1L|Scroll: Monster Summoning I
SCRL1M|Scroll: Non-Detection
SCRL1N|Scroll: Protection From Normal Missiles
SCRL1O|Scroll: Slow
SCRL1P|Scroll: Skull Trap
SCRL1Q|Scroll: Vampiric Touch
SCRL1R|Scroll: Wraith Form
SCRL1S|Scroll: Dire Charm
SCRL1T|Scroll: Ghost Armor
SCRL1U|Scroll: Confusion
SCRL1V|Scroll: Dimension Door
SCRL1Y|Scroll: Improved Invisibility
SCRL1Z|Scroll: Minor Globe of Invulnerability
SCRL2A|Scroll: Monster Summoning II
SCRL2D|Scroll: Animate Dead
SCRL2E|Scroll: Cloudkill
SCRL2F|Scroll: Cone of Cold
SCRL2G|Scroll: Monster Summoning III
SCRL2H|Scroll: Shadow Door
SCRL3G|Scroll: Vocalize
SCRL3H,SCRL78|Scroll: Protection From Evil
SCRL56|Scroll: Cure Serious Wounds
SCRL58|Scroll: Free Action
SCRL59|Scroll: Neutralize Poison
SCRL5A|Scroll: Mental Domination
SCRL5B|Scroll: Defensive Harmony
SCRL5C|Scroll: Protection From Lightning
SCRL5D|Scroll: Protection From Evil 10' Radius
SCRL5E|Scroll: Champion's Strength
SCRL5F|Scroll: Chaotic Commands
SCRL5G|Scroll: Remove Curse
SCRL5H|Scroll: Emotion
SCRL5I,SCRL5W|Scroll: Greater Malison
SCRL5J|Scroll: Otiluke's Resilient Sphere
SCRL5K|Scroll: Spirit Armor
SCRL5L|Scroll: Polymorph Other
SCRL5M|Scroll: Polymorph Self
SCRL5N|Scroll: Domination
SCRL5O|Scroll: Hold Monster
SCRL5P|Scroll: Chaos
SCRL5Q|Scroll: Feeblemind
SCRL61|Scroll: Cure Critical Wounds
SCRL62|Scroll: Flame Strike
SCRL63|Scroll: Raise Dead
SCRL66|Scroll: Grease
SCRL67|Scroll: Armor
SCRL68|Scroll: Burning Hands
SCRL69|Scroll: Charm Person
SCRL70|Scroll: Color Spray
SCRL71|Scroll: Blindness
SCRL72|Scroll: Friends
SCRL73|Scroll: Protection From Petrification
SCRL75|Scroll: Identify
SCRL76|Scroll: Infravision
SCRL77|Scroll: Magic Missile
SCRL79|Scroll: Shield
SCRL80|Scroll: Shocking Grasp
SCRL81|Scroll: Sleep
SCRL82|Scroll: Chill Touch
SCRL83|Scroll: Chromatic Orb
SCRL84|Scroll: Larloch's Minor Drain
SCRL85|Scroll: Blur
SCRL86|Scroll: Detect Evil
SCRL87|Scroll: Detect Invisibility
SCRL89|Scroll: Horror
SCRL90|Scroll: Invisibility
SCRL91|Scroll: Knock
SCRL92|Scroll: Know Alignment
SCRL93|Scroll: Luck
SCRL94|Scroll: Resist Fear
SCRL95|Scroll: Melf's Acid Arrow
SCRL96|Scroll: Mirror Image
SCRL97|Scroll: Stinking Cloud
SCRL98|Scroll: Strength
SCRL99|Scroll: Web
SCRL7S|Scroll: Chain Lightning
SCRLZZ|Scroll: Summon Cow
SCRLJALA|Geas Removal Scroll
SCRL3Z|Gorion's Scroll
WAND02|Wand of Fear
WAND03|Wand of Magic Missiles
WAND04|Wand of Paralyzation
WAND05|Wand of Fire
WAND06|Wand of Frost
WAND07|Wand of Lightning
WAND08|Wand of Sleep
WAND09|Wand of Polymorphing
WAND10|Wand of Monster Summoning
WAND11,TTWAND|Wand of the Heavens
WAND12|Wand of Wonder
WAND13|Wand of Cloudkill
WAND15|Wand of Apprenti
WAND18|Wand of Spell Striking
WAND19|Wand of Cursing
BAG05|Ammo Belt
MISC07|Gold Piece
MISC16|Fire Agate Gem
MISC17|Lynx Eye Gem
MISC18|Sunstone Gem
MISC19|Turquoise Gem
MISC20|Bloodstone Gem
MISC21|Skydrop Gem
MISC22|Andar Gem
MISC23|Jasper Gem
MISC24|Tchazar Gem
MISC25|Zircon Gem
MISC26|Iol Gem
MISC27|Moonstone Gem
MISC28|Waterstar Gem
MISC29|Ziose Gem
MISC30|Chrysoberyl Gem
MISC31|Star Diopside Gem
MISC32|Shandon Gem
MISC33,TTGEM02|Aquamarine Gem
MISC34|Garnet Gem
MISC35|Horn Coral Gem
MISC36,TTGEM01|Pearl
MISC37|Sphene Gem
MISC38|Black Opal
MISC39|Water Opal
MISC40|Moonbar Gem
MISC41,TTTREAS|Star Sapphire
MISC42|Diamond
MISC43|Emerald
MISC44|King's Tears
MISC45,DMGEM1|Rogue Stone
MISC3C,BOTSMITH|Efreeti Bottle
MISC3D|Golden Lion Figurine
MISC3E|Black Spider Figurine
MISC3F|Jade Hound
MISC3H|Horn of Blasting
MISC3I|Silver Horn of Valhalla
MISC3J|Bronze Horn of Valhalla
MISC3K|Iron Horn of Valhalla
MISC3L|Horn of Silence
MISC3M|Harp of Discord
MISC3P|Glasses of Identification
MISC47|Golden Pantaloons
MISC6W|Wooden Stake
MISC84|Boo
EDWINKEY|Mae'Var's Strongbox Key
MAGE05|Edventar's Gift
MISC78|Invitation
NEBELT01|Adoy's Belt
SCRL2K|Letter
SCRL2L|Letter
SCRL2M|Letter
SCRL2R|Letter
SCRL3F|The Diary of Sarevok
SCRL5Y|Scroll: Greater Malison
SCRLZHA|Scroll
SLNG11|Sling of Unerring Accuracy +1
STAFN1|Neera's Staff +1
SW1H79|Harrower +1, +3 vs. undead
SW2HD1|Rancor +1
BOOK68|History of the Nether Scrolls
MISC48|Idol
TTSWORD5|Short Sword
TTSWORD6|Two-handed Sword
MONHP1|Minimum HP Amulet
FAMCAT|Familiar
FAMDUST|Familiar
FAMFAIR|Familiar
FAMFER|Familiar
FAMIMP|Familiar
FAMPSD|Familiar
FAMQUAS|Familiar
FAMRAB|Familiar
FAMMY|Ring of Invisibility
`;

/** Gruppen von Codes, die sich nur durch einen Buchstaben unterscheiden (Behälter mit Größenstufen). */
const PATTERNS: readonly [RegExp, string][] = [
  [/^BAG02[A-I]?$/, 'Gem Bag'],
  [/^BAG03[A-I]?$/, 'Scroll Case'],
  [/^BAG06[A-D]?$/, 'Potion Case'],
  [/^BAG(19[A-E]?|2\d|30|31|04)$/, 'Bag of Holding'],
];

let table: Map<string, string> | null = null;

function load(): Map<string, string> {
  if (table) return table;
  table = new Map();
  for (const line of RAW.split('\n')) {
    const bar = line.indexOf('|');
    if (bar < 0) continue;
    const name = line.slice(bar + 1).trim();
    for (const code of line.slice(0, bar).split(',')) {
      const key = code.trim().toUpperCase();
      if (key && !table.has(key)) table.set(key, name);
    }
  }
  return table;
}

/** Englischer Anzeigename zu einem Item-Code, oder undefined wenn der Code nicht in der Liste steht. */
export function itemName(resref: string): string | undefined {
  const key = resref.trim().toUpperCase();
  const hit = load().get(key);
  if (hit) return hit;
  for (const [re, name] of PATTERNS) if (re.test(key)) return name;
  // Die Quelle führt jede Variante mit vorangestelltem "I" unter demselben Namen (IAX1H01 = AX1H01).
  if (key.length > 4 && key.startsWith('I')) {
    const base = load().get(key.slice(1));
    if (base) return base;
  }
  // Gegenstände, die erst die Enhanced Editions bringen (Liste der Enhanced Editions)
  return eeItemName(key);
}

let byName: Map<string, string> | null = null;

/** Umkehrung: englischer Name (ohne Beachtung der Schreibweise) zu Code. Erster Treffer gewinnt. */
export function itemCodeByName(name: string): string | undefined {
  if (!byName) {
    byName = new Map();
    for (const [code, n] of load()) {
      const key = n.toLowerCase();
      if (!byName.has(key)) byName.set(key, code);
    }
  }
  return byName.get(name.trim().toLowerCase());
}

/** Vorschlagsliste für den Editor: je Name ein Code (der alphabetisch erste), sortiert nach Name. */
export function uniqueItems(): [string, string][] {
  const seen = new Set<string>();
  const out: [string, string][] = [];
  for (const [code, name] of [...[...load()].sort((a, b) => a[0].localeCompare(b[0])), ...eeAddable().sort((a, b) => a[0].localeCompare(b[0]))]) {
    if (seen.has(name)) continue;
    seen.add(name);
    out.push([code, name]);
  }
  return out.sort((a, b) => a[1].localeCompare(b[1]));
}

export function knownItemCount(): number {
  return load().size;
}

/**
 * Gegenstandsart nach dem Anfang des Codes, für Gegenstände, die die Namenslisten nicht kennen (vor allem Neuheiten der
 * Enhanced Edition und Begleiter-Sondergegenstände). Statt des nackten Codes steht dann etwa "Stiefel (XYZ)".
 */
const KIND_BY_PREFIX: [RegExp, string][] = [
  [/^I?HELM/, 'Helm'], [/^I?BELT/, 'Gürtel'], [/^I?BOOT|BOOT$/, 'Stiefel'], [/^I?BRAC/, 'Armschienen'], [/^I?CLCK/, 'Umhang'],
  [/^I?RING/, 'Ring'], [/^I?AMUL/, 'Amulett'], [/^I?SHLD/, 'Schild'], [/^I?(LEAT|CHAN|PLAT)/, 'Rüstung'],
  [/^I?(SW1H|SW2H|AX1H|BLUN|HAMM|HALB|SPER|DAGG|STAF)/, 'Waffe'], [/^I?BOW/, 'Bogen'], [/^I?XBOW/, 'Armbrust'],
  [/^I?SLNG/, 'Schleuder'], [/^I?AROW/, 'Pfeile'], [/^I?BOLT/, 'Bolzen'], [/^I?BULL/, 'Kugeln'], [/^I?DART/, 'Wurfpfeile'],
  [/^I?POTN/, 'Trank'], [/^I?SCRL/, 'Schriftrolle'], [/^I?WAND/, 'Stab'],
];

/** Anzeigename mit deutschem Namen zuerst; der englische Name steht als Zusatz, wenn er sich unterscheidet. */
export function itemLabel(resref: string): { name: string; en?: string } {
  const en = itemName(resref);
  const de = itemNameDe(resref) ?? (en ? itemNameDeByEnglish(en) : undefined);
  if (de) return { name: de, en: en && en.toLowerCase() !== de.toLowerCase() ? en : undefined };
  if (en) return { name: en };
  const code = resref.trim().toUpperCase();
  // Gegenstände, die nur die Spieldateien kennen: offizieller deutscher Name.
  const official = dbRows(code).find((r) => r.name)?.name;
  if (official) return { name: official };
  // Schlichte Helme ohne Verzauberung stehen in keiner Liste: jeder unbekannte Helm ist einfach ein Helm.
  if (/^I?HELM/.test(code)) return { name: 'Helm', en: 'Helmet' };
  const kind = KIND_BY_PREFIX.find(([re]) => re.test(code))?.[1];
  return { name: kind ? `${kind} (${code})` : resref };
}

/** Gegenstände, die nur die deutsche Liste kennt (im englischen Katalog fehlen): Code und deutscher Name. */
export function germanOnlyItems(): [string, string][] {
  const out = germanItemEntries().filter(([code]) => !itemName(code));
  const seen = new Set(out.map(([, n]) => n.toLowerCase()));
  // Alles, was die Spieldateien sonst noch kennen und sich benutzen oder tragen lässt (Beutel, Edelsteine, Nahrung ...).
  for (const it of dbItems()) {
    if (itemName(it.code) || out.some(([c]) => c === it.code)) continue;
    if (!it.name || it.name.length > 40 || /[.!?…]/.test(it.name) || !DB_PICK_TYPES.has(it.type) || DB_SKIP_NAME.test(it.name)) continue;
    const key = `${it.name.toLowerCase()}|${it.type}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push([it.code, it.name]);
  }
  return out;
}

/** ITM-Typen, die in der Auswahlliste erscheinen: ausrüstbar oder benutzbar, dazu Nahrung, Edelsteine und Behälter. */
const DB_PICK_TYPES = new Set([...Object.keys(SLOT_GROUP_BY_TYPE).map(Number), 13, 34, 36]);
const DB_SKIP_NAME = /(Schlüssel|Brief|Notiz|Nachricht|Leiche|Körper|Kopf|Tagebuch|Journal|Platzhalter|Angriff|Faust|Schädel|griff$|Ghulpranke|taut auf|Kaputter|Faulty|Dr\. Freeze)/i;
