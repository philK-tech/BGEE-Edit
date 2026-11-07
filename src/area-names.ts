/**
 * Gebietsnamen zu Area-Codes für Baldur's Gate 1 (Enhanced Edition), Siege of Dragonspear,
 * die Black Pits und Baldur's Gate 2 (Schatten von Amn, Thron des Bhaal, Zusatzcharaktere).
 * BG2-Namen stammen aus cheatAreas der BG2:EE-Lua-Datei, die Bezeichnungen sind gekürzt.
 *
 * Quelle: cheatAreas in BGEE.lua. Allgemeine Häuser und Zufallsbegegnungen ("Generic home",
 * "Random encounter area") sind weggelassen. Die Codes von BG2 überschneiden sich mit denen von
 * BG1 (AR0800 gibt es in beiden Spielen) und bedeuten dort etwas anderes. Deshalb liefert
 * areaName() nur bei erkanntem BG1 einen Namen. Die BD-Codes (Siege of Dragonspear) sind eindeutig.
 */
const RAW = `
AR0002 Temple of Helm (Baldur's Gate)
AR0100 NW Baldur's Gate
AR0101 Silvershield Estate, ground floor
AR0102 Silvershield Estate, second floor
AR0103 Splurging Sturgeon, ground floor
AR0104 Splurging Sturgeon, second floor
AR0105 Blade and Stars, ground floor
AR0106 Blade and Stars, second floor
AR0107 Blade and Stars, third floor
AR0108 Duchal Palace, ground floor
AR0109 Duchal Palace, second floor
AR0110 Duchal Palace, third floor
AR0111 Duchal Palace, basement
AR0112 Undercellars
AR0114 Blushing Mermaid, ground floor
AR0115 Blushing Mermaid, second floor
AR0116 Helm & Cloak, ground floor
AR0117 Helm & Cloak, second floor front
AR0118 Helm & Cloak, second floor rear
AR0119 Three Old Kegs, ground floor
AR0120 Three Old Kegs, second floor
AR0121 Three Old Kegs, third floor
AR0123 Undercity (Temple of Bhaal, old city ruins)
AR0125 Temple of Bhaal (game finale)
AR0126 Ragefast's home
AR0127 Merchant League, ground floor
AR0128 Merchant League, second floor
AR0129 Merchant League, third floor
AR0130 Hall of Wonders
AR0131 Temple of Gond
AR0132 Lady's House
AR0133 Low Lantern, ground floor
AR0134 Low Lantern, first underwater level
AR0135 Low Lantern, second underwater level
AR0136 Low Lantern, third underwater level
AR0137 Ramazith's Tower, ground floor
AR0138 Ramazith's Tower, sixth (top) floor
AR0139 Ramazith's Tower, second floor
AR0140 Ramazith's Tower, third floor
AR0141 Ramazith's Tower, fourth floor
AR0142 Ramazith's Tower, fifth floor
AR0143 Oberan's Estate, ground floor
AR0144 Oberan's Estate, second floor
AR0145 Oberan's Estate, third floor
AR0146 Thieves Guild, Maze
AR0149 Ilmater's Shrine
AR0153 Thieves Guild, main area
AR0154 Keexie Tavern, ground floor
AR0171 Keexie Tavern, second floor
AR0200 N Baldur's Gate
AR0224 BG Sewers, western area
AR0225 BG Sewers, central area
AR0226 BG Sewers, eastern area
AR0300 NE Baldur's Gate
AR0307 Counting House, ground floor
AR0308 Counting House, second floor
AR0400 Farm NE of BG (Wenric)
AR0401 Wenric's farmhouse
AR0500 Durlag's Tower, exterior
AR0501 Durlag's Tower, first subterranean level
AR0502 Durlag's Tower, ground floor
AR0503 Durlag's Tower, second floor
AR0504 Durlag's Tower, third floor
AR0505 Durlag's Tower, fourth floor
AR0506 Durlag's Tower, chessboard
AR0507 Durlag's Tower, cold elemental challenge
AR0508 Durlag's Tower, fire elemental challenge
AR0509 Durlag's Tower, air elemental challenge
AR0510 Durlag's Tower, earth elemental challenge
AR0511 Durlag's Tower, second subterranean level
AR0512 Durlag's Tower, third subterranean level
AR0513 Durlag's Tower, fourth subterranean level
AR0514 Durlag's Tower, fifth subterranean level
AR0515 Durlag's Tower, stone golem question chamber
AR0516 Durlag's Tower, demon knight chamber
AR0600 W Baldur's Gate
AR0601 Seven Suns, ground floor
AR0602 Seven Suns, second floor
AR0603 Seven Suns, basement
AR0606 Flaming Fist HQ, basement
AR0607 Flaming Fist HQ, ground floor
AR0608 Flaming Fist HQ, second floor
AR0609 Temple of Umberlee
AR0611 Iron Throne, basement
AR0612 Iron Throne, second floor
AR0613 Iron Throne, third floor
AR0614 Iron Throne, fourth floor
AR0615 Iron Throne, fifth (top) floor
AR0616 Iron Throne, ground floor
AR0621 Iron Throne, roof
AR0700 Central Baldur's Gate
AR0702 Harbormaster's building
AR0703 Sorcerous Sundries, ground floor
AR0704 Sorcerous Sundries, second floor
AR0705 Elfsong Tavern, ground floor
AR0706 Elfsong Tavern, second floor
AR0720 Drakon Tavern
AR0800 E Baldur's Gate
AR0900 Wyrm's Crossing
AR1000 Ulgoth's Beard
AR1001 Ulgoth Beard's Inn
AR1002 Aec'Letec cult building, basement
AR1003 Aec'Letec cult building, ground floor
AR1008 Ice island, exterior
AR1009 Ice island, dungeon
AR1100 SW Baldur's Gate
AR1200 S Baldur's Gate
AR1300 SE Baldur's Gate
AR1400 Fishing village
AR1401 Ankheg pit
AR1500 Balduran's Isle, north (Werewolf Isle)
AR1501 Balduran's ship, ground floor
AR1502 Balduran's ship, second floor
AR1503 Balduran's ship, third floor
AR1504 Balduran's ship, fourth floor
AR1505 Dradeel's home
AR1600 Cloakwood, third main area
AR1601 Tree house, ground floor
AR1602 Tree house, second floor
AR1603 Baby wyvern cave
AR1700 Cloakwood, fourth main area
AR1800 Cloakwood mines, exterior
AR1801 Cloakwood mines, first subterranean level
AR1802 Cloakwood mines, third subterranean level
AR1803 Cloakwood mines, fourth subterranean level
AR1804 Cloakwood mines, second subterranean level
AR1805 Cloakwood mines, barracks ground floor
AR1806 Cloakwood mines, barracks second floor
AR1807 Cloakwood mines, elevator
AR1808 Cloakwood mines, storehouse
AR1809 Cloakwood mines, shed leading to elevator
AR1900 Bandit Camp
AR1901 Bandit Camp, main tent
AR1903 Bandit Camp, cave
AR2000 Balduran's Isle, south (Werewolf Isle)
AR2012 Werewolf caverns
AR2100 Cloakwood, second main area
AR2101 Spider nest
AR2200 Cloakwood, first main area
AR2215 Hunting lodge
AR2300 Friendly Arm Inn, exterior
AR2301 Friendly Arm Inn, ground floor
AR2302 Friendly Arm Inn, second floor
AR2303 Friendly Arm Inn, third floor
AR2304 Friendly Arm Inn, Temple of Wisdom
AR2306 Friendly Arm Inn, Joia's home
AR2400 Peldvale
AR2600 Candlekeep (prologue), exterior
AR2602 Candlekeep (prologue), Priest's Quarters
AR2605 Candlekeep (prologue), infirmary
AR2606 Candlekeep (prologue), storehouse
AR2607 Candlekeep (prologue), bunkhouse
AR2608 Candlekeep Citadel, ground floor
AR2609 Candlekeep Citadel, second floor
AR2610 Candlekeep Citadel, third floor
AR2611 Candlekeep Citadel, fourth floor
AR2612 Candlekeep Citadel, fifth floor (Gorion's old room)
AR2613 Candlekeep Catacombs, entrance area
AR2614 Candlekeep Citadel, sixth floor
AR2615 Candlekeep Catacombs, first level
AR2616 Candlekeep (prologue), Inn ground floor
AR2617 Candlekeep (prologue), Inn second floor
AR2618 Candlekeep (prologue), barracks
AR2619 Candlekeep Catacombs, second level
AR2626 Candlekeep (chapter 6), exterior
AR2627 Candlekeep (chapter 6), Priest's Quarters
AR2628 Candlekeep (chapter 6), storehouse
AR2629 Candlekeep (chapter 6), Inn ground floor
AR2630 Candlekeep (chapter 6), Inn second floor
AR2631 Candlekeep (chapter 6), barracks
AR2632 Candlekeep (chapter 6), bunkhouse
AR2633 Candlekeep (chapter 6), infirmary
AR2643 Candlekeep (prologue), warehouse
AR2700 Lion's Way (east of Candlekeep)
AR2800 Coast Way (south of Friendly Arm Inn)
AR2900 Larswood
AR3000 Spider Wood
AR3100 Shipwreck's Coast
AR3200 High Hedge, exterior
AR3201 High Hedge, generic house
AR3202 High Hedge, interior
AR3300 Beregost
AR3301 Thunderhammer Smithy
AR3303 Red Sheaf, second floor
AR3304 Jovial Juggler, ground floor
AR3305 Jovial Juggler, second floor front
AR3306 Jovial Juggler, second floor rear
AR3307 Burning Wizard, ground floor
AR3308 Burning Wizard, second floor
AR3320 Travenhurst Manor, ground floor
AR3321 Travenhurst Manor, second floor
AR3322 Travenhurst Manor, Servants' Quarters
AR3351 Feldepost's Inn, ground floor
AR3352 Feldepost's Inn, second floor
AR3357 Red Sheaf, ground floor
AR3400 Beregost Temple, exterior
AR3401 Beregost Temple, vestibule
AR3402 Beregost Temple, interior
AR3500 Mutamin's Garden
AR3600 Seawatcher Lighthouse
AR3601 Black Alaric's cave
AR3700 Red Canyons
AR3800 South Beregost Road
AR3900 Ulcaster School, exterior
AR3901 Ulcaster School, dungeon
AR4000 Gullykin, exterior
AR4003 Temple of Yondalla, ground floor
AR4004 Temple of Yondalla, basement
AR4100 Archaeological Site, exterior
AR4101 Archaeological Site, interior tomb
AR4200 Fisherman's Lake
AR4300 North Nashkel Road
AR4400 Lonely Peaks
AR4500 Firewine Bridge
AR4501 Wyvern cave
AR4600 Bear River
AR4700 Xvart Village
AR4800 Nashkel
AR4801 Nashkel Inn
AR4802 Temple of Helm (Nashkel)
AR4803 Nashkel Store
AR4804 Nashkel Manor, ground floor
AR4805 Nashkel Manor, second floor
AR4809 Belching Dragon Tavern
AR4810 Nashkel barracks
AR4900 Nashkel Carnival
AR5000 Valley of the Tombs
AR5001 Tombs
AR5100 Gnoll Stronghold
AR5200 Dryad Falls
AR5201 Firewine Ruins
AR5300 Fire Leaf Forest
AR5400 Nashkel Mines, exterior
AR5401 Nashkel Mines, first subterranean level
AR5402 Nashkel Mines, second subterranean level
AR5403 Nashkel Mines, third subterranean level
AR5404 Nashkel Mines, fourth subterranean level
AR5405 Nashkel Mines, Mulahey's lair
AR5406 Mine storehouse
AR5500 Gibberling Mountains
AR5506 Candlekeep Caves
OH1000 Dorn: random encounter area
OH2000 Neera: Adoy's Enclave, exterior
OH2010 Neera: Adoy's Enclave, interior
OH3000 Rasaad: Dark Moon temple, exterior
OH3010 Rasaad: Dark Moon temple, interior
OH3020 Rasaad: Dark Moon temple, interior
OH3100 Rasaad: Dark Moon temple, interior
OH9310 The Black Pits: Arena 1
OH9350 The Black Pits: Arena 2
OH9360 The Black Pits: Hub
TU0015 Baldur's Gate Estate (tutorial start)
TU0016 Baldur's Gate Estate (tutorial)
TU0017 Baldur's Gate Estate (tutorial)
TU0018 Baldur's Gate Estate Cellar (tutorial)
BD0010 Ducal Palace, city exterior
BD0020 Sorcerous Sundries / Elfsong, city exterior
BD0030 Flaming Fist, city exterior
BD0040 Three Kegs, city exterior
BD0050 Iron Throne, city exterior
BD0060 Random area: cave entrance
BD0061 Random area: cave interior
BD0062 Random area: cave pool
BD0063 Random area: canyon ambush
BD0064 Random area: forest paths
BD0065 Random area: wilderness open area
BD0066 Random area: wilderness hole
BD0067 Random area: cave interior
BD0070 The Scrying Pool: The Hooded Man
BD0071 The Scrying Pool: Caelar
BD0100 Ducal Palace, second floor
BD0101 Ducal Palace, leaving BG
BD0102 Ducal Palace, first floor
BD0103 Ducal Palace, third floor
BD0104 Flaming Fist HQ
BD0105 Flaming Fist HQ, basement
BD0106 Three Old Kegs, first floor
BD0107 Three Old Kegs, second floor
BD0108 Three Old Kegs, third floor
BD0109 Elfsong Tavern, first floor
BD0110 Elfsong Tavern, second floor
BD0111 Iron Throne, first floor
BD0112 Baldur's Gate East
BD0113 Underground Cavern Wyrms
BD0114 Spider Cave
BD0115 Vampire Cavern
BD0116 Ducal Palace, basement
BD0117 Iron Throne, basement
BD0118 The Scrying Pool: Imoen
BD0120 Tomb Safehouse, first floor
BD0121 Sorcerous Sundries, first floor
BD0122 Sorcerous Sundries, second floor
BD0130 Tomb Safehouse, second floor
BD1000 Coast Way Crossing
BD1010 Cave
BD1100 The Dig
BD1200 Lich Outpost
BD2000 Boareskyr Bridge and Bridgefort
BD2010 Cave
BD2100 Bridgefort Interior
BD3000 Allied Siege Camp
BD4000 Dragonspear Castle, exterior
BD4100 Dragonspear Castle Keep, first floor
BD4300 Dragonspear Castle Basement
BD4400 Avernus
BD4500 Avernus Bridge
BD4600 Avernus Interior
BD4601 Avernus Elevator
BD4700 Avernus Roof
BD5000 Underground River Entrance
BD5100 Underground River
BD5110 Ettin Ghost Cave
BD5200 The Warrens
BD5300 Kanaglym
BD6000 Abandoned Sewers and Caverns
BD6100 The Ambush
BD6200 Sewers Exit
BD7000 Coast Way Forest
BD7100 Troll Forest
BD7110 Troll Cave
BD7200 Forest of Wyrms
BD7210 Wyrm Cave
BD7220 Bugbear Stronghold
BD7230 Temple of Cyric
BD7300 Dead Man's Pass
BD7310 Hidden Cellar / Treasure Stash
BD7400 Bloodbark Grove
BD7410 Vampire Hideout
`;

let table: Map<string, string> | null = null;
let table2: Map<string, string> | null = null;

const BG2_RAW = `
AR0011 Candlekeep Dream 1
AR0012 Candlekeep Library
AR0013 Candlekeep Library (stairway)
AR0014 Candlekeep Library (stairway down)
AR0015 Baldur's Gate Estate (Tutorial)
AR0016 Baldur's Gate Estate (Tutorial)
AR0017 Baldur's Gate Estate (Tutorial)
AR0018 Baldur's Gate Estate Cellar (Tutorial)
AR0020 City Gates
AR0021 Crooked Crane, 1st Floor
AR0022 Crooked Crane, 2nd Floor
AR0028 Candlekeep Dream (after Soultheft)
AR0041 Random Encounter, City
AR0042 Random Encounter, Outdoor
AR0043 Random Encounter, Outdoor (rocks)
AR0044 Random Encounter, Outdoor (sand)
AR0045 Random Encounter, City
AR0046 Random Encounter, City (bridge)
AR0069 Government Building (cutscene)
AR0070 Spellhold (Irenicus cutscene)
AR0071 Spellhold (Imoen Soultheft cutscene)
AR0072 Ust Natha Temple (cutscene)
AR0082 Lich Grave, Bridge District Inn
AR0083 Candlekeep Library (Slayer dream)
AR0084 Candlekeep Library (stairway down)
AR0085 Tree of Life
AR0086 Wooded Area
AR0087 Elven Dining Room
AR0201 Way to Ghoul Village and Beholder Lair (Temple District)
AR0202 Unseeing Eye Cult Hideout
AR0203 Temple of the Forgotten God, Amaunator
AR0204 The Forgotten Believers, Temple City
AR0205 Beholder Hideout
AR0206 Ghoul Village (Temple District)
AR0300 The Docks
AR0301 Mae'Var's Hideout
AR0302 Mae'Var's Inn, 1st Floor
AR0303 Mae'Var's Inn, 2nd Floor (training area)
AR0304 Mae'Var's Inn, 3rd Floor (Edwin)
AR0305 Shadow Thieves Guild Entrance
AR0306 Renal Bloodscalp's Hideout
AR0307 Aran Linvail's Hideout
AR0308 Harper's, 1st Floor
AR0309 Harper's, 2nd Floor
AR0310 Pirates' Hideout in Sea Bounty Tavern
AR0311 Living Room (Gaelan?)
AR0312 Sleeping Room (Arledrian)
AR0313 Sea Bounty Tavern, 1st Floor
AR0314 Sea Bounty Tavern, 2nd Floor
AR0315 Living Room (favour for Edwin)
AR0316 Sleeping Room (favour for Edwin)
AR0317 Sleeping Room (favour for Edwin)
AR0318 Storage Room
AR0319 Temple of Oghma
AR0321 Thief Stronghold (Hideout)
AR0322 Thief Stronghold, 1st Floor
AR0323 Thief Stronghold, 2nd Floor
AR0324 Thief Stronghold, 3rd Floor
AR0325 Corthala House, 1st Floor
AR0326 Corthala House, 2nd Floor
AR0327 Shadow Thief Entrance (sided with Bodhi)
AR0328 Shadow Thief, 1st Floor (sided with Bodhi)
AR0329 Aran's Hideout (sided with Bodhi)
AR0330 House, 1st Floor (Kangaxx)
AR0331 House Cellar (Kangaxx)
AR0332 Barracks in the Docks
AR0333 Barracks in the Docks
AR0334 Cromwell's Shop
AR0335 Sleeping Room
AR0400 Slums
AR0401 Jansen Cellar
AR0402 Jansen, 1st Floor
AR0403 Jansen, 2nd Floor
AR0404 Sewers beneath Coronet (Lilarcor)
AR0405 Slaver's Ship Building
AR0406 Copper Coronet
AR0407 Prebek's House
AR0408 Temple of Ilmater
AR0409 Living Room (Ployer's home)
AR0410 Sphere: Navigator's Room (Lavok's Hideout)
AR0411 Sphere: Entrance Floor
AR0412 Sphere: Ice and Fire Room
AR0413 Sphere: Engine Room
AR0414 Sphere: Demon Plane
AR0415 Living Room, 1st Floor
AR0416 Living Room, 2nd Floor
AR0417 Living Room
AR0418 Myconids
AR0419 Myconid
AR0420 Sphere: Lizardmen Hideout
AR0500 Bridge District
AR0501 Tanner's Hideout, 1st Floor
AR0502 Tanner's Hideout, Cellar
AR0503 Tanner's Hideout, Dock
AR0504 Saerk's House, 1st Floor
AR0505 Saerk's House, 2nd Floor
AR0506 Noble House, 1st Floor
AR0507 Kidnappers' Hideout, 1st Floor
AR0508 Kidnappers' Hideout, 2nd Floor
AR0509 Five Flagons Inn, 1st Floor
AR0510 Five Flagons Inn, Theater
AR0511 Five Flagons Inn, 2nd Floor
AR0512 Temple of Helm
AR0513 Calbor's Inn (Bridge District), 1st Floor
AR0514 Inn (Bridge District), 2nd Floor
AR0515 Inn (Bridge District), 3rd Floor
AR0516 Planar Prison
AR0517 Planar Prison Cell
AR0518 Planar Prison Cell
AR0519 Planar Prison Cell
AR0520 Planar Prison Cell
AR0521 Planar Prison Cell
AR0522 Five Flagons Inn (Stronghold)
AR0523 Five Flagons Theater (Stronghold)
AR0525 House, 1st Floor
AR0526 Sarcophagus Cellar
AR0527 House, 1st Floor
AR0528 House, 2nd Floor
AR0529 Neb's Hideout
AR0530 Storehouse
AR0531 Commoner House
AR0600 Circus Tent (phased)
AR0601 Air Plane in Irenicus's Dungeon
AR0602 Irenicus's Dungeon, 1st Floor
AR0603 Irenicus's Dungeon, 2nd Floor
AR0604 Circus Tent, 1st Floor
AR0605 Circus Tent, 2nd Floor
AR0606 Circus Tent, 3rd Floor
AR0607 Circus Tent (restored)
AR0700 Waukeen's Promenade
AR0701 The Sewers
AR0702 Adventurer's Mart
AR0703 Temple of Ilmater
AR0704 Mithrest Inn
AR0705 Mekrath's Hideout in the Sewers
AR0706 Armourer/Fletcher
AR0707 Enge's Shop
AR0708 Cernd's former home
AR0709 Den of the Seven Vales, 1st Floor
AR0710 Fennecia's Home
AR0711 Illithid Hideout in the Sewers
AR0712 Den of the Seven Vales, 2nd Floor
AR0713 Store or Inn at Promenade
AR0714 Debris at Waukeen's Promenade
AR0800 Graveyard
AR0801 Bodhi's Hideout (sided with Aran)
AR0802 Netherscroll, Korgan's Book, Edwin
AR0803 Bodhi's Lair (sided with Aran)
AR0804 Pai'Na's Hideout
AR0805 Crypt
AR0806 Crypt
AR0807 Crypt
AR0808 Bodhi's Hideout (Imoen's soul)
AR0809 Bodhi's Lair (Imoen's soul)
AR0810 Crypt
AR0811 Crypt
AR0812 Crypt
AR0813 Crypt
AR0900 Temple District
AR0901 Temple of Helm
AR0902 Temple of Lathander
AR0903 Order of the Radiant Heart
AR0904 Temple of Talos
AR0905 Pimlico's Estate
AR0906 Guarded Compound, 1st Floor
AR0907 Guarded Compound, 2nd Floor
AR1000 Government District
AR1001 Delryn's Estate
AR1002 Council Building
AR1003 Firecam's Estate
AR1004 Deril's Estate (Cernd)
AR1005 Prison
AR1006 Jysstev's Estate (Oisig)
AR1007 Noble House
AR1008 Twisted Rune
AR1009 Noble House (Isaea Roenall)
AR1010 Temple of Waukeen
AR1100 Umar Hills
AR1101 Valygar's Cabin
AR1102 Merella's Cabin
AR1103 Jermien's Cabin
AR1104 Mayor Lloyd's Cabin
AR1105 Imnesvale Inn
AR1106 Umar's Cave
AR1107 Ranger-Protector's Cabin (Stronghold)
AR1200 Windspear Hills
AR1201 Firkraag's Entrance
AR1202 Firkraag's Maze
AR1203 Firkraag's Hideout
AR1204 Garren Windspear's Cabin
AR1300 De'Arnise Keep (destroyed)
AR1301 De'Arnise Cellar
AR1302 De'Arnise Keep, 1st Floor
AR1303 De'Arnise Keep, 2nd Floor (destroyed)
AR1304 De'Arnise Keep (restored, Stronghold)
AR1305 De'Arnise Keep (Stronghold)
AR1306 De'Arnise Keep (Stronghold)
AR1307 De'Arnise Keep (Stronghold)
AR1400 Shadow Temple Land (restored)
AR1401 Shadow Temple
AR1402 Shadow Dragon Hideout
AR1403 Wolfwere Hideout
AR1404 Shadow Temple Land (shadowed)
AR1500 Spellhold
AR1501 Cave (Spellhold test)
AR1502 Fire Room (Spellhold test)
AR1503 Spore Room (Spellhold test)
AR1504 Crushing Trap Room (Spellhold test)
AR1505 Lever Room (Spellhold test)
AR1506 Troll Cave (Spellhold test)
AR1507 Kobold Room (Spellhold test)
AR1508 Final Judgement (Spellhold test)
AR1509 Myconid Room (Spellhold test)
AR1510 Sahuagin Room (Spellhold test)
AR1511 Elven Table (Spellhold test)
AR1512 Bodhi's Hunt, Level 1
AR1513 Bodhi's Hunt, Level 2
AR1514 Bodhi's Hunt, Level 3
AR1515 Spellhold (Irenicus' Living Room)
AR1516 Spellhold (Soultheft Level)
AR1600 Brynnlaw
AR1601 Desharik's Estate
AR1602 Brynnlaw's Inn
AR1603 Brynnlaw's Shop
AR1604 Temple of Umberlee
AR1605 CW's House
AR1606 House of Desharik's Lover
AR1607 Githyanki Assault
AR1608 Cellar of Brothel
AR1609 Courtesan Room
AR1610 Brothel Prison
AR1611 Brothel
AR1612 Brothel Kitchen
AR1613 Brothel HQ
AR1700 Small Teeth Pass
AR1800 North Forest
AR1900 Druid Grove Area
AR1901 Druid Grove
AR1902 Ihtafeer's Storehouse
AR1904 Troll Hill
AR1905 Store Tower
AR2000 Trademeet
AR2001 The Smithy
AR2002 Fentan's House
AR2006 Tiri's Home
AR2007 High Merchant's Estate
AR2008 Temple of Waukeen
AR2009 High Merchant Prison
AR2010 Trademeet's Inn
AR2011 Alibakkar's Estate
AR2012 Lurraxol's Estate
AR2013 Trademeet Crypt
AR2014 Djinni's Tent
AR2015 Merchant Tent
AR2016 Raffee's Tent
AR2017 Courtesan Tent
AR2018 Tent (no exit)
AR2100 Underdark
AR2101 Beholder Cave in Underdark
AR2102 Adalon's Cave
AR2200 Ust Natha
AR2201 Temple in Ust Natha
AR2202 Inn in Ust Natha, 1st Floor
AR2203 Inn in Ust Natha, 2nd Floor
AR2204 House in Ust Natha
AR2205 House in Ust Natha
AR2206 Qilue's House in Ust Natha
AR2207 Deirex's Tower in Ust Natha
AR2208 Jarlaxle's House
AR2209 Jae'llat's House
AR2210 Deirex's Cave
AR2300 Sahuagin City
AR2400 Mind Flayers in Underdark
AR2401 Cave between Underdark and Exit
AR2402 Kuo-Toa in Underdark
AR2500 Elven Temple at Underdark Exit
AR2600 Thetyr Wood
AR2601 Meet Drizzt Do'Urden
AR2602 Cave in Woods to Suldanesselar
AR2603 Coran's Cabin
AR2700 Ancient Spirits
AR2800 Suldanesselar
AR2801 House of the High Priestess
AR2802 House in Suldanesselar
AR2803 Rillifane Temple
AR2804 To the Tree of Life (entrance hidden)
AR2805 To the Tree of Life (entrance revealed)
AR2806 Tree of Life
AR2807 Black Dragon's Hideout
AR2808 House in Suldanesselar
AR2809 House in Suldanesselar (Puzzle Box)
AR2810 House in Suldanesselar
AR2811 House in Suldanesselar
AR2812 Temple of Rillifane after the Battle
AR2900 The Abyss
AR2901 Fear (Abyss)
AR2902 Pride (Abyss)
AR2903 Greed (Abyss)
AR2904 Selfish (Abyss)
AR2905 Sarevok (Abyss)
AR2906 Jon Battle
AR3000 Watcher's Keep
AR3001 Watcher's Keep, Altar Level
AR3003 Watcher's Keep, Compass Level
AR3004 Watcher's Keep
AR3005 Watcher's Keep, Tieflings
AR3006 Watcher's Keep, Succubus
AR3007 Watcher's Keep, Cambion
AR3008 Watcher's Keep, Baalor (Paladin Sword)
AR3009 Watcher's Keep, Wild Magic
AR3010 Watcher's Keep, Tanar'ri, Obelisk
AR3011 Watcher's Keep, Bard's Gloves, Manman's Journal
AR3012 Watcher's Keep, Tahazzar
AR3013 Watcher's Keep, Ka'rashur
AR3014 Watcher's Keep, White Dragon Scales
AR3015 Watcher's Keep, Aesgareth
AR3016 Watcher's Keep, Chromatic Demon, Elementalist Level
AR3017 Watcher's Keep, Carston and the Machine
AR3018 Watcher's Keep, Saladrex (Dragon)
AR3019 Watcher's Keep, Helmite Level, Last Seals
AR3020 Watcher's Keep, Imprisoned One
AR3021 Watcher's Keep, Ilithids
AR3022 Watcher's Keep, Anti-Paladins
AR3023 Watcher's Keep, Adventure Level
AR3024 Watcher's Keep, Dragon, Fear Challenge
AR3025 Watcher's Keep, Orcs, Ixil's Nail
AR3026 Watcher's Keep, Imp, Game
AR3027 Watcher's Keep, Crypt, Demi-Lich
AR4000 Spirit Heads
AR4500 Pocket Plane
AR5000 Saradush
AR5001 Gromnir, 1st Level
AR5002 Gromnir's Hideout
AR5003 Saradush Tavern (Tankard Tree)
AR5004 Temple of Waukeen
AR5005 Gromnir's Barracks
AR5006 Saradush Prison
AR5007 Basement Entrance to Gromnir's Hideout
AR5008 Kiser's Home
AR5009 House (no exit?)
AR5010 Countess Santele's Home
AR5011 Arcana Archives
AR5012 House
AR5013 Sewers beneath Saradush
AR5014 Kiser's Home, Cellar
AR5015 Saradush Militia Entrance
AR5016 Saradush Castle Jail (Kiser)
AR5200 Fire Giant Entrance Area
AR5201 Fire Giant Keep
AR5202 Nyalee's Hideout, Gorion Wraith
AR5203 Yaga-Shura's Camp
AR5204 Yaga-Shura's Keep
AR5500 Amkethran
AR5501 Amkethran Inn
AR5502 Kerrick the Smith's House
AR5503 Chyil's House
AR5504 Smuggler Cave
AR5505 Balthazar's Home
AR5506 Commoner's Home
AR5507 Empty Home
AR5508 Faheed's Home
AR5509 Amkethran Crypt
AR6000 Abazigal's Entrance
AR6001 Abazigal's Lair, Entrance Hall
AR6002 Abazigal's Lair, Cells
AR6003 Abazigal's Lair, Iycanth the Mad, Bondari
AR6004 Abazigal's Lair, Fll'Yissetat
AR6005 Abazigal's Hideout
AR6008 Frost Salamander Cave
AR6011 Orbs and Gauth
AR6012 Pool Home (breath under water)
AR6100 Area outside Sendai's Hideout
AR6101 Main Entrance, Sendai's Lair
AR6102 Sendai's Lair, Slavemaster
AR6103 Sendai's Lair, Spiders
AR6104 Sendai's Lair, Crossway
AR6105 Sendai's Lair, Diaytha, Abishai
AR6106 Sendai's Lair, Captain Egeissag
AR6107 Sendai's Lair, Mithykyl
AR6108 Sendai's Lair, Sendai
AR6109 Sendai's Lair, Drow
AR6110 Sendai's Lair, Odamaron
AR6111 Woodcutter's House (Sendai's Area)
AR6200 The Throne of Bhaal
AR6300 Oasis in Tethyr
AR6400 River Area
OH4000 Rasaad: The Amphitheater
OH4010 Rasaad: Tears of Selune Battle
OH4100 Rasaad: Dark Moon Heretic Temple
OH4101 Rasaad: Dark Moon Heretic Temple Interior
OH4200 Rasaad: Dwarven Clanhold Exterior
OH4210 Rasaad: Dwarven Clanhold Interior
OH4220 Rasaad: Dwarven Mines
OH4230 Rasaad: Plane of Shadow
OH4290 Rasaad: Sharran Ambush
OH5000 Dorn: Radiant Heart (Wedding)
OH5100 Dorn: Resurrection Gorge
OH5110 Dorn: Resurrection Gorge Cave
OH5120 Dorn: Resurrection Gorge Tree Interior
OH5200 Dorn: Resurrection Gorge Interior
OH5300 Dorn: Helmite Camp
OH5400 Dorn: Forest Clearing
OH5500 Dorn: Lunia
OH6000 Neera: The Wild Forest
OH6010 Neera: Random Encounter in Athkatla
OH6100 Neera: The Hidden Refuge
OH6200 Neera: The Hidden Refuge (destroyed)
OH6300 Neera: Red Wizard Enclave
OH6400 Neera: Wilderness Clearing
OH6450 Neera: The Black Pits Arena
OH6460 Neera: The Black Pits Staging Area
OH6500 Neera: Thayan Estate
OH7000 Hexxat: Top Left Quarter (Dragomir)
OH7100 Hexxat: Bottom Left Quarter (Shou Lung)
OH7200 Hexxat: Bottom Right Quarter (Zakhara)
OH7300 Hexxat: Completed Maze (Korkorran)
OH7310 Hexxat: Scene with L
OH8000 TBP2: Suzail Tavern
OH8100 TBP2: Staging Area Map
OH8200 TBP2: Arena 1
OH8300 TBP2: Arena 2
OH8400 TBP2: Arena 3
`;


function load(raw: string): Map<string, string> {
  const m = new Map<string, string>();
  for (const line of raw.split('\n')) {
    const sp = line.indexOf(' ');
    if (sp > 0) m.set(line.slice(0, sp), line.slice(sp + 1).trim());
  }
  return m;
}

/**
 * Gebietsname zu einem Area-Code. Die Codes von BG1 und BG2 überschneiden sich (AR0800 gibt es in beiden),
 * darum zählt das erkannte Spiel. Bei unbekanntem Spiel liefern nur die eindeutigen BD-Codes einen Namen.
 */
export function areaName(code: string, game: 'BG1' | 'BG2' | 'unknown'): string | undefined {
  const key = code.trim().toUpperCase();
  if (game === 'BG2') {
    table2 ??= load(BG2_RAW);
    const n = table2.get(key);
    if (n || !key.startsWith('BD')) return n;
  }
  table ??= load(RAW);
  if (game !== 'BG1' && !key.startsWith('BD')) return undefined;
  return table.get(key);
}

/** Alle bekannten Gebiete des Spiels als [Code, Name], nach Code sortiert. */
export function areaList(game: 'BG1' | 'BG2' | 'unknown'): [string, string][] {
  table ??= load(RAW);
  table2 ??= load(BG2_RAW);
  const src = game === 'BG2' ? table2 : table;
  return [...src.entries()].sort((a, b) => a[0].localeCompare(b[0]));
}

/**
 * Begehbare Stellen, die sich im Spiel bewährt haben (Figuren standen dort und konnten laufen). Andere Koordinaten sind
 * geraten: Liegen sie in einem Haus oder einer Wand, steckt die Gruppe fest.
 */
const KNOWN_SPOTS: Record<string, [number, number]> = {
  AR0700: [1656, 1446], // Zentral-Baldur's-Gate, BG1:EE: Xan stand dort sicher (Sophia bei 1500/1300 steckte in einem Haus fest)
};

export function knownSpot(code: string): [number, number] | undefined {
  return KNOWN_SPOTS[code.trim().toUpperCase()];
}
