/**
 * Englische Namen weiterer Gegenstände aus der Codeliste der Enhanced Editions (BG:EE mit Siege of Dragonspear und
 * BG2:EE), soweit sie in item-names.ts noch fehlen: Gegenstände der Enhanced Edition, Questgegenstände, Bücher,
 * Schlüssel, Briefe, Kleidung von Nichtspielerfiguren. Technische Einträge der Quelle (Angriffe, "No such index",
 * Dateinamen, ganze Sätze) sind ausgelassen. Wo BG:EE und BG2:EE einen Code verschieden benennen, steht "Name / Name".
 *
 * Format: "CODE|Name". Diese Namen dienen der Anzeige und Suche. In die Auswahlliste zum Hinzufügen kommen nur
 * ausrüstbare oder benutzbare Gegenstände (eeAddable()), damit dort keine Briefe und Schlüssel stehen.
 */
const RAW = `
AERIEBAB|Aerie's Baby
AIFAST|Ring
ALDETH|Edventar's Gift
AMUL13CO|Colquetle's Family Amulet
ANTIWEB|ANTIWEB Amulet
ARROPHEO|Short Sword +1
AURSTAF|Staff of the Ram +4
AX1H18|Beruel's Retort +1
AX1H19|Golden Axe +1
BAG01|Winter Wolf Pelt
BAG03J|Scroll Case
BAG27A|Bag of Holding
BAND01|Circlet
BAND02|Silver Circlet
BAND03|Eilistraee's Boon +1
BAND04|Circlet of the Archmagi
BAPOTION|Speedily Stolen Slaves' Salve
BARING|Barrityl's Burden
BARLFL|Barl's Flail
BAZPLO01|Abazigal's Wardstone
BAZPLO02|Draconis's Head
BAZPLO03|Yellow Dragon Eggs
BAZPLO05|Rope
BAZPLO06|Scroll of Reversal
BAZPLO07|Empty Breath Potion Flask
BAZPLO08|Gauth Eyestalk
BDALNT01|Alveus Note 01
BDALNT02|Alveus Note 02
BDALNT03|Alveus Note 03
BDALNT04|Alveus Note 04
BDALNT05|Alveus Note 05
BDALNT06|Alveus Note 06
BDALNT07|Alveus Note 07
BDAMUL01|Amulet of Whispers
BDAMUL02|Archer's Eyes
BDAMUL03|Amulet of Abnormally Awesome Ankheg Summoning
BDAMUL04|Seal of Bhaal
BDAMUL05|Ghost Locket
BDAMUL06|Clasp of Helm
BDAMUL07|Locket of Embracing
BDAMUL08|Modron Heart
BDAMUL09|Amulet of the Keeper of Secrets Under the Mountain
BDAMUL10|Kendra's Chain
BDAMUL11|Lon's Amulet
BDAMUL12|The Gift
BDAMUL21|The One Gift Lost
BDAMUL24|Amulet of Protection +1
BDAMUL25|Amulet of Protection +2
BDAMUL26|Heart of the Mountain
BDAROW01|Arrow of Antimagic +1
BDAROW02|Void-tipped Arrow +3
BDAROW03|Flaming Arrow
BDAROW04|Arrow +3
BDASDAG1|Dagger
BDAX1H01|Battle Axe
BDAX1H02|Axe of Kruntur +2
BDAX1H03|Chill Axe +2
BDAX1H04|Throwing Axe +1
BDAX1H05|Grubdoubler's Axe +1
BDAX1HGH|Battle Axe +1
BDBCASE|Empty Bottle Case
BDBELLAD|Belladonna
BDBELT01|Cloverleaf
BDBELT02|Belt of the Skillful Blade
BDBELT03|Belt of the Cunning Rogue
BDBELT04|The Protector of the Unworthy
BDBELT12|Golden Girdle
BDBELT13|Girdle of Bluntness
BDBELT14|Girdle of Piercing
BDBFLYE2|Black Pits Flyer
BDBFLYER|Black Pits Flyer
BDBLOOD|Vial of Devil Blood
BDBLUN01|Mosela's Cudgel +2
BDBLUN02|Cudgel of Montgomer +1
BDBLUN04|Martyr's Morningstar +2
BDBLUN05|The Hydra +2
BDBLUN06|The Uncursed Staff +1
BDBLUN07|Backwhacker +2
BDBLUN08|Glimmer of Hope +2
BDBLUNGH|Club +1
BDBODY01|Lexa's Body
BDBODY02|Herdrin's Body
BDBODY03|Kendra's Body
BDBODY04|Ymori's Body
BDBOLT01|Bolt of Fire +1
BDBOLT02|Bolt of Ice +1
BDBOLT03|Bolt +3
BDBONE01|Remains
BDBONE02|Ettin Club +1
BDBOOK01|Magical Entrapments
BDBOOK02|Kanaglym: The Abandoned City
BDBOOK03|The Fugue Plane
BDBOOK04|The Nine Hells
BDBOOK05|The Nine Hells: Avernus
BDBOOK06|The Nine Hells: Dis
BDBOOK07|The Nine Hells: Minauros
BDBOOK09|The Fountain of Nepenthe
BDBOOK10|Godsbane
BDBOOK11|A Historical Treatise of Dragonspear Castle
BDBOOK12|Charred Journal
BDBOOK13|Faces of Evil: Volume XIII
BDBOOKNJ|Journal of Ithtaerus
BDBOOT01|Soft Feet
BDBOOT02|Ostentatious Boots
BDBOOT03|Star-Strewn Boots
BDBOOT04|Boot and a Half of Speed
BDBOOT05|Boots of Speed (Siege of Dragonspear)
BDBOOT11|The Paws of the Cheetah
BDBOOT12|Sidestep Slippers
BDBOW01|Blightbringer +1
BDBOW02|Corinth's Bow +2
BDBOW03|Fleshripper +2
BDBOW04|Bow of the Banshee +2
BDBOW05|Savage Shortbow +2
BDBOW06|Corwin's Bow +1
BDBRAC01|Bracers of the Shuttered Lid
BDBRAC02|Jester's Bracers
BDBRAC03|Nimblefinger Gloves
BDBRAC04|Gloves of Gripping
BDBRAC05|Stalker Gauntlets
BDBRAC09|Gauntlets of Weapon Skill
BDBRAC10|Gauntlets of Weapon Expertise
BDBRAC13|Bracers of Defense AC 6
BDBRAC14|Bracers of Defense AC 5
BDBRAC15|Bracers of Perseverance
BDBRD01|The Forest Queen's Benediction
BDBRD02|Flute of the Immaculate Breeze
BDBRD03|Tangled Strings
BDBRD04|Screaming Bagpipes
BDBULL02|Bullet of Darkness +3
BDBULL03|Bullet +3
BDBWOOSH|Barrel of Bwoosh!
BDCHAN01|Jegg's Leathers +2
BDCHAN02|Kruntur's Armor +3
BDCHAN03|Crusader Uniform
BDCHAN04|Commander's Chain Mail +3
BDCHAN05|Corwin's Armor +2
BDCHAN06|Stalwart Scales +2
BDCHANCA|Mail of the Hallowed Hero +3
BDCHANEL|Elven Chain Mail
BDCHANGH|Splint Mail +1
BDCHICKN|Dusty Chicken
BDCLCK02|Sable Cloak
BDCLCK03|Crommus's Capelet
BDCLCK04|Cloak of the Beluir Watch
BDCLCK05|Cloak of the Gargoyle
BDCLCK06|Cloak of Minor Arcana
BDCLCKGH|Knave's Robe
BDDAGG01|Elements' Fury +2
BDDAGG02|Dagger of Troll-fighting +1
BDDAGG03|Gemblade +1
BDDAGG04|Throwing Dagger +1
BDDAGG05|Acid-Etched Dagger +2
BDDAGG06|Dagger +2
BDDAGG07|Throwing Dagger +1
BDDAGG3A|Gemblade +2
BDDART01|Biter +2
BDDUMPL|Cook's Special Dumplings
BDEGG01|Spider Egg
BDENTANG|Entangle
BDEYE|Stone Dowser
BDFEATH|Planetar Feather
BDGIANHL|Spear
BDGOGH01|Morning Star
BDGOGH02|Shortbow
BDGOGH2A|Battle Axe
BDHALB01|Storm Pike +2
BDHALB02|Festering Spear +1
BDHALB03|Cold Fury +2
BDHAMM01|Sundermaul +3
BDHAMM02|Voidhammer +3
BDHAMM03|Throwing Hammer
BDHAMM04|Throwing Hammer +1
BDHAMM06|Dread Hammer +2
BDHELM01|Crown of Lies
BDHELM02|Quality Helmet
BDHELM03|Helmet
BDHELM04|The Guardian Devil
BDHELM05|Battle Tankard
BDHELM06|Peacock Cap
BDHELM07|Helm of Equus
BDHELM08|Helmet
BDHELM09|Helmet of Dumathoin
BDHELM10|Helm of Unwavering Purpose
BDHELM11|Bard Hat
BDHELM12|Wizzard Hat
BDHELM15|Headband of Focus
BDHELM16|Circlet of Lost Souls
BDHELM17|Voghiln's Helmet
BDHELMCA|Circlet of the Cynosure
BDHELMGH|Helmet
BDHELMJ3|Helmet
BDIMMGAS|Ring
BDINSIGC|House Catanzaro Insignia
BDINSIGR|House Ryrrl Insignia
BDIOUN01|Trollblood Ioun Stone
BDIOUN02|Blood Red Ioun Stone
BDJAR|Ghost Jar
BDJUICE|Wilhelmina's Miracle Turnip Juice
BDKEY01|Troll Pen Key
BDKEY02|Dragonspear Vault Key
BDKEY03|Cell Key
BDKEY04|Skull Key
BDKEY05|Tomb Key
BDKEY06|Cabinet Key
BDKEY07|Drawbridge Key
BDKEY08|Supply Chest Key
BDKEY09|Rusty Key
BDKEY10|Treasure Key
BDKEY11|Jail Key
BDKEY12|Ritual Room Key
BDKEY13|Chest Key
BDKEY14|Ancient Key
BDKEYR|Key Ring
BDLEAT01|Cornugon's Revenge +2
BDLEAT02|Goblin Hide Armor +2
BDLEAT03|Raconteur's Regalia +2
BDLEAT04|Changeling's Vest
BDLEAT05|Dragonscale Armor
BDLEAT06|Goblin Leathers +1
BDLEAT07|The Night's Embrace +3
BDLEAT08|Hide Armor +1
BDLICH|Free Action
BDLIQUOR|Bottle of Wine
BDLOINCL|Cloak of the Strange Beast
BDMEPSUT|Amulet
BDMIRR01|Gentrus's Hand Mirror
BDMISC01|Spectacles of Spectacle
BDMISC02|Agathor's Near-Universal Solvent
BDMISC03|Statue of Selûne
BDMISC04|Seal of Caelar
BDMISC05|Purification Stone
BDMISC06|Enchanted Seed
BDMISC07|Ankheg Whistle
BDMISC08|Myconid Bloom-Sac
BDMISC10|Reed of Echoes
BDMISC11|Barrel of Wine
BDMISC12|Barrel of Ruby Wine
BDMISC13|Cobalt Moss
BDMISC14|Jamven's Head
BDMISC15|Chorster's Head
BDMISC16|Voidstone Shards
BDMISC18|First Stone Fragment
BDMISC19|Second Stone Fragment
BDMISC20|Sanctified Shards
BDMISC21|Hephernaan's Ritual Notes
BDMISC22|Coroniir
BDMISC23|Tristian's Holy Symbol
BDMISC24|Annotated Map
BDMISC25|Token of Faith
BDMISC26|Battle Standard
BDMISC27|Voghiln's Love Letter
BDMISC28|Morning Report
BDMISC29|Empty Wineskin
BDMISC30|Full Wineskin
BDMISC31|Blackthorn Bark Cure
BDMISC32|Medal of Valor
BDMISC33|Basilisk Claw
BDMISC34|Fine Bearskin
BDMISC35|Ordinary Boots
BDMISC36|Lucky Boots
BDMISC37|Junk
BDMISC38|Trash
BDMISC39|Rubbish
BDMISC40|Sack of Grain
BDMISC41|Damp Note
BDMISC43|Parchment
BDMISC44|Journal of Gurn Coldhearth
BDMISC45|Volume MCXII of the History of the Netherese Empire
BDMISC46|Mortal to Lich Notes
BDMISC47|The Secret Revealed
BDMISC48|Ziatar's Journal
BDMISC49|Akanna's Journal
BDMISC50|Parchment
BDMISC51|Wardstone
BDMISC52|Keherrem's Badge
BDMISC53|Tome of Ancient Knowledge
BDMISC54|A Philosophical Treatise on the Nature of Lichdom
BDMISC55|Silver Scepter
BDMISC56|Parchment
BDMISC57|Gold Bust
BDMISC58|Golden Goblet
BDMISC59|Essence of Clarity
BDMISC60|Coldhearth Phylactery
BDMISC61|Notes on a Failed Experiment
BDMISC62|Failed Phylactery
BDMISC63|Crusader Tract
BDMISC64|The Troll-Tender's Journal
BDMISC65|Bloodsoaked Minutes
BDMISC66|Rhino Beetle Shell
BDMISC67|Portrait (item)
BDMISCX6|Cursed Enchanted Seed
BDMISX47|The Secret Revealed
BDNEOIMM|Ring
BDOGRE03|Katana
BDPETSG|Stone Ally
BDPLANT|Ring
BDPLAT01|Daeros's Full Plate +1
BDPLAT03|Bloody Bone Plate +2
BDPLAT04|Rhino Beetle Plate
BDPOTN01|Poison of Terror
BDPOTN02|Viper's Venom
BDPOTN06|Slime Sickness Curative
BDPOTN07|Tepid Mug of Ale
BDRING01|Ring of the Tiny Fiend
BDRING02|Lexa's Ring
BDRING03|Ring of the Crusade
BDRING04|Dreon's Signet Ring
BDRING06|Ring of Protection +1
BDRING07|Ring of Protection +2
BDRING08|Ring of Wizardry
BDRING09|Ring of Free Action
BDRING10|Ring of Purity
BDRING12|Ring of Fire Resistance
BDRINGGE|Ring
BDRINGGH|Ring
BDROBE01|Robe of Arcane Aptitude
BDROBE02|Robe of Netheril
BDROBE03|The Ghostdreamers' Robe
BDROBE04|Cleric's Vestments
BDROBE05|Robe of Red Flames
BDSALF01|Spear
BDSCALEG|Dragon Scales
BDSCRL01|Seditious Letter
BDSCRL02|Arcane Scroll of Impactful Doom
BDSCRL03|Traitor's Letter
BDSCRL04|Treasury Note
BDSCRL1|Tsolak's Scroll
BDSCRL1A|Dancing Lights
BDSCRL1B|Faerie Fire
BDSCRL2A|Darkness, 15' Radius
BDSCRL3A|Scroll
BDSCRL3B|Scroll
BDSEMAHL|Spear +1
BDSHACKL|Troll Shackles
BDSHBHR|Bhaal Research
BDSHKEY|Korlasz's Key
BDSHKORJ|Korlasz's Journal
BDSHKORO|Orders from Korlasz
BDSHLD01|Buckler of the Fist +2
BDSHLD02|The Suncatcher +2
BDSHLD03|Shield of Egons +2
BDSHLD04|Rhino Beetle Shield +2
BDSHLD05|Dragonscale Shield +3
BDSHLD06|Steadfast +2
BDSHLD07|M'Khiin's Buckler +2
BDSHLD08|The Bloodied Guardian +2
BDSHLDCA|Solar Aegis +3
BDSHPAM1|Crusader Pamphlet
BDSHPAM2|Crusader Pamphlet
BDSHSARE|Page from Sarevok's Notes
BDSHSTF1|Wooden Staff
BDSHSTF2|Ornate Headpiece
BDSILK01|Spider Silk
BDSKGR05|Long Sword
BDSKIEDR|Ring
BDSLIME|Entangle
BDSLNG01|Firefly +2
BDSLUG|Morning Star
BDSPER01|Shadowed Spear +2
BDSPIDER|Giant Spider Leg
BDSTAF01|Brevin's Quarterstaff +1
BDSTAF02|The Soulherder's Staff +2
BDSTAF03|Echo of the Fiend +3
BDSTAKE|Wooden Stake
BDSUPPLY|Supplies
BDSW1H01|Crimson Dawn +2
BDSW1H02|Tongue of Acid +3
BDSW1H03|Eadro's Blade +1
BDSW1H04|Bartleby's Wakizashi +1
BDSW1H05|Gift of the Demon +5
BDSW1H06|Voidsword +3
BDSW1H07|Pritchard's Family Stiletto +2
BDSW1H08|Dervish Crescent +2
BDSW1H09|Herdrin's Short Sword +2
BDSW1H13|Short Sword +2
BDSW1H14|Fractal Blade +3
BDSW1H20|Ophyllis's Short Sword +2
BDSW1H21|Vexation +2
BDSW1H22|Severance +2
BDSW1H23|Scimitar +2
BDSW1H24|Short Sword +2
BDSW1H25|Spell Breaker +2
BDSW1H26|Long Sword
BDSW1HCA|Aster's Edge +3
BDSW1HDA|Half-Digested Sword
BDSW1HEL|Long Sword +1
BDSW1HGH|Short Sword +1
BDSW1HX5|Gift of the Demon +1
BDSW2H01|Dragon Blade +3
BDSW2H02|Sword of Troll Decapitation +1
BDSW2H03|Sword of Ruin +2
BDSW2HGH|Two-handed Sword +1
BDTEERA|Teera's Earnings
BDTELEKI|Magical Sword
BDTINDER|Tinderbox
BDTORCB|Burned-Out Torch
BDTORCP|Lit Torch (purple)
BDTORCR|Lit Torch (red)
BDTORCY|Lit Torch (yellow)
BDTROLL2|Invulnerable
BDWAND01|Wand of Water Elemental Summoning
BDWOLFD1|Ring of Regeneration
BDXBOW01|Astral Crossbow +2
BDXBOW02|Harold +2
BDYMORI|Ymori's Head
BELT15|Big-Fisted Belt
BELT16|Belt of Antipode
BELTBW|Holy Symbol of Baervan Wildwanderer
BELTSH|Holy Symbol of Shar
BELTTY|Holy Symbol of Tyr
BERSERK|Berserk / No such index
BLAKBLAD|Black Blade of Disaster
BLUN08|Flail
BLUN14A|Flail Head (Cold)
BLUN14B|Flail Head (Fire)
BLUN14C|Flail Head (Acid)
BLUN14D|Flail of Ages +2
BLUN14E|Flail of Ages +2
BLUN14F|Flail of Ages +2
BLUN14G|Flail of Ages +1
BLUN14H|Flail of Ages +1
BLUN14I|Flail of Ages +1
BLUN28|Storm Star +3
BLUN30A|Flail Head (Poison)
BLUN30B|Flail Head (Electric)
BLUN36|Club +1
BLUN37|Mighty Oak +2
BLUN38|Night Club +1
BLUN39|The Thresher +2
BLUN40|Chanserv's Fish +2
BLUN41|The Stupefier +1
BLUN42|Krotan's Skullcrusher +2
BOLT07|Flasher Master Bruiser Mate
BOOK01|Magical Book
BOOK02|Spellbook
BOOK09|Normal Book
BOOK10|History of Calimshan
BOOK11|History of Cormyr
BOOK12|History of Dambrath
BOOK13|History of Durpar and Var the Golden / History of Durpar and Var
BOOK14|History of Estagund
BOOK15|History of Gondegal the Lost King / Gondegal the Lost King
BOOK16|History of Halruaa
BOOK17|History of Luiren
BOOK18|History of Sembia
BOOK19|History of Shadowdale I
BOOK20|History of Shadowdale II
BOOK21|History of Shadowdale III
BOOK22|History of Shadowdale IV
BOOK23|History of Shadowdale V
BOOK24|History of Shadowdale VI
BOOK25|History of Shadowdale VII
BOOK26|History of Shadowdale VIII
BOOK27|History of Shadowdale IX
BOOK28|History of Shadowdale X
BOOK29|History of Shadowdale XI
BOOK30|History of Shadowdale XII
BOOK31|History of Shadowdale XIII
BOOK32|History of Tethyr
BOOK33|History of the Bell in the Depths
BOOK34|History of the Chosen of Mystra
BOOK35|History of the Dales and the Elven Court
BOOK36|History of the Dead Three
BOOK37|History of the Dragon Coast
BOOK38|History of the Drow I
BOOK39|History of the Drow II
BOOK40|History of the Fateful Coin
BOOK41|History of the Last March of the Giants / Last March of the Giants
BOOK42|History of the Moonsea
BOOK43|History of the North I
BOOK44|History of the North II
BOOK45|History of the North III
BOOK46|History of the North IV
BOOK47|History of the North V
BOOK48|History of the North VI
BOOK49|History of the North VII
BOOK50|History of the North VIII
BOOK51|History of the North IX
BOOK52|History of the North X
BOOK53|History of the Red Ravens
BOOK55|History of the Unicorn Run
BOOK56|History of the Valley of the Gods
BOOK57|History of the Vast
BOOK58|History of the Western Heartlands / History of the Western Heartland
BOOK59|History of the Zhentarim
BOOK60|History of the Ulgarth
BOOK61|History of Amn
BOOK62|History of Waterdeep I
BOOK63|History of Waterdeep II
BOOK64|History of Waterdeep III
BOOK65|History of Waterdeep IV
BOOK66|History of Waterdeep V
BOOK67|History of Waterdeep VI
BOOK70|Yago's Book of Curses
BOOK71|Dusty Book
BOOK72|Dusty Book
BOOK73|Dusty Book
BOOK74|Dusty Book
BOOK75|Dusty Book
BOOK76|Dusty Book
BOOK77|Dusty Book
BOOK78|Dusty Book
BOOK79|Dusty Book
BOOK80|Dusty Book
BOOK81|Dusty Book
BOOK82|Dusty Book
BOOK83|Dusty Book
BOOK84|Dusty Book
BOOK85|Dusty Book
BOOK86|Dusty Book
BOOK87|Balduran's Logbook
BOOK88|The Recipes and Ruminations of One Dradeel of Tethyr
BOOK89|The Book of Kaza
BOOK90|Golem-Building Book
BOOK91|Tome of Amaunator
BOOK92|Merella's Journal
BOOK93|Orcish Cookbook
BOOK94|The Vampiricus Omnibus: Unabridged
BOOK95|Dea Vampir Becomos
BOOK96|Conjur Ota Servanta
BOOK97|Lellyn's Journal
BOOK98|Book of King Strohm III
BOOKEE|Elminster's Ecologies: Appendix IIIa
BOOT02ZH|Worn Whispers
BOW19A|Gesen Bow Shaft
BOW19B|Gesen Bowstring
BOWPHEO|Short Sword +1
BPNOTE1|Note from Krancor
BPRNG1|Slave Ring
BRDFLUT1|Magic Flute
BRDFLUT2|Magic Flute
BRDFLUT3|Magic Flute
BRDFLUTE|Magic Flute
BRUENAXE|Battle Axe +3
BRUENPLA|Mithral Field Plate +2
BULL07|Bullet of Fire +1
BULL08|Bullet of Ice +1
BULL09|Bullet of Electricity +1
C6LANTHO|Lanthorn
C6LENS|Lens Piece
C6LENS1|Lens 1
C6LENS2|Lens 2
C6LENS3|Lens 3
CARSOMYR|Carsomyr +5
CATTAC1|Two-handed Sword
CDBAG02I|Gem Bag
CDBAG02J|Gem Bag
CDNEBDAG|Neb's Nasty Cutter +2
CDSW2H07|Harbinger +3
CHALCY1|The Shadow's Blade +3
CHALCY2|The Shadow's Blade +3
CHALCY3|Greenstone Amulet
CHALSLAY|Ring
CHILLT|Chill Touch
COMPB05|Shortbow
COMPB06|Shortbow +1
COMPB08|Protector of the Dryads +2
COMPB14|Tuigan Bow +1
COMPB15|Tansheron's Bow +3
COMPB18|Shortbow +2
COMPB19|Shortbow of Gesen
COMPB20|Darkfire Bow +4
COMPB21|Darkfire Bow +5
COMPB26|Shortbow +3
COMPON01|Liquid Mercury
COMPON02|Eye of Tyr
COMPON03|Fflar's Scabbard
COMPON04|Balor's Claw
COMPON06|Skull of the Lich
COMPON07|Hindo's Hand
COMPON08|Starfall Ore
COMPON09|Rune of Clangeddin
COMPON10|Bowstring of Gond
COMPON11|Montolio's Clasp
COMPON12|Horn
COMPON13|Horn
COMPON14|Nymph's Tear
COMPON15|Heart of the Damned
COMPON18|White Dragon Scales
COMPON19|Blue Dragon Scales
COMPS01|Bastard Sword
COMPS02|Bastard Sword +1
COMPS03|Kondar +1
COMPS18|Sword of Balduran
COMPS34|Albruin +1
COMPS37|Taragarth the Bloodbrand +1
COMPS38|Jhor the Bleeder +2
COMPS39|Blade of Searing +3
COMPS42|Bastard Sword +2
COMPS62|Foebane +3
COMPS63|Foebane +5
COMPS64|Purifier +4
COMPS65|Purifier +5
COMPS72|Bastard Sword +3
CRITICAL|Cause Critical Wounds
CUTAROW1|Arrow of Ice
DAGG18|Shadow Thief Dagger
DAGG19|Dagger of CHARNAME
DAGG25|Throwing Dagger
DAGGSHIT|Dagger
DART06|Giant Rock
DART09|Dart of Fire +1
DART10|Dart of Ice +1
DART11|Dart of Acid +1
DASBOOT|The Paws of the Cheetah
DECK|Deck of Many Things
DEVA|Mace / Mace of Disruption +2
DHELM01|Helmet
DIMRING|Ring
DNNOTE|Letter to Kryll
DRAGRING|Ring
DSHLD01|Small Shield
DWBLUN01|Drow Flail +3
DWDART01|Drow Dart of Sleep +1
DWDUST|Adamantine Dust
DWPLAT01|Drow Full Plate +3 / Drow Full Plate +5
ELFHELM|Helmet
ENEBLADE|Energy Blade
ENMACE|Mace +3
ENMORN|Morning Star +3
ENSW1H01|Long Sword +3
ENSW1H02|Short Sword +3
ENSW2H|Battle Axe +3
FIGRING1|Normal Haste / No such index
FIGRING2|Color Change / No such index
FIGRING3|Invisibility / No such index
FIGURE01|Shakti Figurine
FIRERING|Sandthief's Ring
FIRESEED|Fire Seed
FLAM01|Flamethrower
FLIND1|Bastard Sword
FLOLTH|Drow Flail +3
FRAG01|Frag Grenade
FRAGSAP|Fragmentation Skull
FREERING|Edventar's Gift
GBERRY|Good Berry
GHOST|Ghost Effects
GHOUL1|Ghoul Touch
GHOULLOR|Ghoul Lord Touch
GHOULT|Ghoul Touch
GIAFIR|Ashideena +2
GIANTS01|Two-handed Sword
GITH|Silver Sword
GLOBBLU1|Blue Globe
GLOBBLU2|Blue Globe
GLOBBLU3|Blue Globe
GLOBBLU4|Blue Globe
GLOBGRE1|Green Globe
GLOBGRE2|Green Globe
GLOBGRE3|Green Globe
GLOBGRE4|Green Globe
GLOBPUR1|Purple Globe
GLOBPUR2|Purple Globe
GLOBPUR3|Purple Globe
GLOBPUR4|Purple Globe
GLOBRED1|Red Globe
GLOBRED2|Red Globe
GLOBRED3|Red Globe
GLOBRED4|Red Globe
GLOBRING|Ring
GODBOW|Shortbow
GOLSTONE|Ring
GORAIR|Ring
GORCAMB|Two-handed Sword +2
GORFIRG|Ring
GORJELFU|Ring
GORJELGR|Ring
GORMISTI|Ring
GORMISTP|Ring
GORWOM4|Drow Flail +3
HALB09A|Wave Shaft
HALB09B|Wave Blade
HALB13|The Chesley Crusher +2
HAMM13|Hammer of Dawn +1
HARM|Harm
HELM01|Helmet
HELM08|Helmet
HELM09|Helmet
HELM10|Helmet
HELM11|Helmet
HELM12|Helmet
HELM13|Helmet
HELM15|Helmet
HELM22|Helmet
HELM35|Mirror Helm
HELMNOAN|Undroppable helmet with no animation
HELMSKWA|Helmet
HGBER01|Two-handed Sword +1
HGBOOK1|Yaga-Shura's Journal
HGHEART|Beating Heart
HGHEART2|Yaga-Shura's Heart
HGNYA01|Quarterstaff
HGSALF|Spear
HGSTONE|Cold Stone
HGWARD01|Flame Wardstone
HGWARD02|Skull Wardstone
HGWARD03|Hammer Wardstone
HGWARD04|Blood Wardstone
HGWRA01|Quarterstaff
HLOLTH|Handmaiden's Mace
HSPECTRE|Spectral Harpist hand weapon
HSWORD|Holy Sword
IHELM01|Helmet
IHELM10|Helmet
IMMCHS|Ring
IMPINVIS|Invisibility / Sandthief's Ring
INNOC|Ring
IPSION|Greenstone Amulet
JWSUPER|Edventar's Gift
KEY01|Cult Key
KEY02|Gaal's Key
KEY03|Planar Key
KEY04|Sun Ray Symbol
KEY05|Dawn's Light Symbol
KEY06|Lightstone Symbol
KEY07|Chapel Key
KEY08|Chain Key
KEY09|Firkraag Prison Key
KEY10|Keep Key
KEY11|Planar Prison Cell Key
KEY12|Key to Aran's Lair
KEY13|Shadow Thief Prison Key
KEY14|Piece of Burial Mask
KEY15|Piece of Burial Mask
KEY16|Piece of Burial Mask
KEY17|Piece of Burial Mask
KEY18|Piece of Burial Mask
KEY19|Piece of Burial Mask
KEY20|Mask of King Strohm III
KEY21|Samia's Key
KEY22|Shadow Prison Key
KEY23|Symbol of Amaunator
KEY24|Sahuagin Treasury Key
KEY25|Despana Treasury Key
KEY26|Sekolah's Tooth
KEY27|Guild House Key
KEY28|Jon's Key
KEY29|Sewer Key
KILLSW01|Varscona +2
KUOSPER|Spear
LACEDO|Lacedon Touch
LACEDO02|Greater Lacedon Touch
LASER|Laser
LEAT25|Rugged Leathers +2
LICH|Free Action / No such index
LIGHT|Wand of Magic Missiles
LOPOTN20|Lothander's Potion of Antidote
LUM1|Handwritten Note
LUM2|Handwritten Note
LUM3|Handwritten Note
LUM4|Handwritten Note
LUM5|Handwritten Note
LUM6|Handwritten Note
LUM7|Handwritten Note
LUM8|Handwritten Note
LUM9|Carston's Note
MAGE01|Ring of Invisibility
MAGE03|Mirror Image
MAGE06|Haste Ring
MAGEAMUL|Necklace
MANE01|Ring
MDK2BUL2|Bullet
MDK2BULL|Bullet
MDK2GUN|Big Gun
MDK2MTOV|Molotov Cocktail
MDK2RING|Big Gun
MDK2SUMM|The MDK2 Spell
MELFMET|Melf's Minute Meteor
MINHP1|Minimum HP Ring/Amulet
MISC01|Winter Wolf Pelt
MISC02|Mirror
MISC03|Small Box
MISC04|Bassilus's Holy Symbol
MISC12|Ankheg Shell
MISC13|Samuel
MISC1B|Butter Knife of Balduran
MISC1C|Sea Charts
MISC1E|Evan's Body
MISC1F|Dradeel's Spellbook
MISC1G|Farthing's Dolly
MISC1H|Gong Mallet
MISC1I|Belladonna Flowers
MISC1J|Glittering Beljuril Gemstone
MISC2A|Doppelganger Wardstone
MISC2B|Level 1 Exit Wardstone
MISC2C|Islanne Wardstone
MISC2D|Kiel Wardstone
MISC2E|Fuernebol Wardstone
MISC2F|Teleportation Wardstone
MISC2G|Level 2 Exit Wardstone
MISC2H|Shandalar's Wardstone
MISC2I|Wardstone Forgery
MISC2J|Wardstone Forgery
MISC2K|Compass Wardstone
MISC2L|Bone Wardstone
MISC2M|Dwarven Rune Wardstone / Dwarven Rune 1 Wardstone
MISC2N|Dwarven Rune Wardstone / Dwarven Rune 2 Wardstone
MISC2O|Lock of Hair from Kirinhale / Lock of hair from Kirinhale
MISC2P|The Captive Audience
MISC3A|Book of Infinite Spells
MISC3A1|Book of Infinite Spells
MISC3A2|Book of Infinite Spells
MISC3A3|Book of Infinite Spells
MISC3A4|Book of Infinite Spells
MISC3A5|Book of Infinite Spells
MISC3A6|Book of Infinite Spells
MISC3A7|Book of Infinite Spells
MISC3A8|Book of Infinite Spells
MISC3A9|Book of Infinite Spells
MISC3AA|Book of Infinite Spells
MISC3N|Azlaer's Harp
MISC3O|Methild's Harp
MISC49|Melicamp the Chicken
MISC4A|Activation Stone
MISC4B|Jail Cell Key
MISC4C|Air Elemental Statue
MISC4D|The Genie's Flask
MISC4E|Energy Cells
MISC4F|Equipment and Weapons
MISC4G|Portal Key
MISC4H|Wand of Fire Key
MISC4I|Wand of Frost Key
MISC4J|Wand of Summoning Key
MISC4K|Wand of Lightning Key
MISC4L|Wand of Cloudkill Key
MISC4M|Wand of Missiles Key
MISC4N|Acorns
MISC4O|Sewage Golem Key
MISC4P|Key to Frennedan's Room
MISC4Q|The Ogre's Sword
MISC4R|Haegan's Key
MISC4S|Shadow Thief Cellar Key
MISC4T|Letter of Transfer
MISC4U|Embarl's Dagger
MISC4V|Mae'Var's Letter
MISC4W|Edwin's Documents
MISC4X|Statuette of Lathander
MISC4Y|Necklace of Talos
MISC4Z|Beastmaster Key
MISC51|Lock of Nymph's Hair
MISC52|Wyvern Head
MISC53|Bowl of Water Elemental Control
MISC54|Child's Body
MISC55|Duke Eltan's Body
MISC5A|Rift Device Part (first part)
MISC5B|Rift Device Part (second part)
MISC5C|Rift Device
MISC5D|Harper Bird
MISC5E|Harper Amulet
MISC5F|Renfeld's Body
MISC5G|Exotic Hide
MISC5H|Guril Berries
MISC5I|Am-si's Key
MISC5J|Writ of Innocence
MISC5K|Illithium Ore
MISC5L|Littleman the Stuffed Bear
MISC5M|Inspector's Body
MISC5N|Piece of Red Cloth
MISC5O|Silver Pantaloons
MISC5P|Ransom Note
MISC5Q|Blood of Quallo's Friend
MISC5S|Hand
MISC5U|Montaron's Body
MISC5V|Lock of Jaheira's Hair
MISC5W|Keepsake Locket
MISC5X|Harper Pin
MISC5Y|Jaheira's Note
MISC5Z|Rift Device
MISC60|Spider Body
MISC62|Dead Cat
MISC63|Chew Toy
MISC64|Telescope
MISC65|Brage's Body
MISC66|Nathan's Corpse
MISC67|Brun's Dead Son
MISC68|Abela the Nymph
MISC69|Helshara's Artifact Fragment
MISC6A|Tanner's Letter
MISC6B|Dennis's Mother's Gong
MISC6C|Guril Berries
MISC6D|Solik Berries
MISC6E|Oak Bark
MISC6F|Quataris's Confession
MISC6G|Bust of Sune
MISC6H|Mekrath's Mirror
MISC6I|Anarg's Cup
MISC6J|Golem Head
MISC6K|Golem Arm
MISC6L|Golem Brain
MISC6M|Demon Heart
MISC6N|Sun Gem
MISC6O|Sun Gem
MISC6P|Shadow Dragon Wardstone
MISC6Q|Amuana's Bones
MISC6R|Note to Order
MISC6S|Chunk of Illithium Alloy
MISC6T|Planar Stone
MISC6U|Firkraag's Challenge
MISC6V|Smuggled Shipment
MISC6X|Portal Gem
MISC6Y|Mimic's Blood
MISC6Z|Beljuril
MISC70|Ithmeera's Statue
MISC71|Delorna's Spellbook
MISC74|The Candle
MISC77|Skull of Kereph
MISC79|Female Body / Raissa's Skin
MISC7A|Chicken
MISC7B|Chicken
MISC7C|Contact's Note
MISC7D|Barl's Antidote
MISC7E|Fairy Dust
MISC7F|Ti'Vael's Head
MISC7G|Jaheira's Note for <CHARNAME>
MISC7H|Umar Witch Project Journal
MISC7I|Chaos Tome
MISC7J|Wand of Activation
MISC7K|Head of Cotirso
MISC7L|Valygar's Body
MISC7M|Corthala Tax Notice
MISC7N|Wand of Lightning
MISC7P|Tombelthen's Journal (first half)
MISC7Q|Tombelthen's Journal (2nd half)
MISC7R|Mithral Medallion
MISC7S|Lord Tombelthen's Note
MISC7T|Moon Dog Figurine
MISC7U|Dog Stew
MISC7V|Dog Meat
MISC7W|Lavok's Tome
MISC7X|Mastery Orb
MISC7Y|Thrall Collar
MISC7Z|Coal
MISC80|Male Body
MISC81|Skull of Kereph
MISC82|Ancient Armor
MISC83|Key to River Plug
MISC85|Mulahey's Holy Symbol
MISC86|Bandit Scalp
MISC87|Contaminated Iron
MISC8C|Morn Ritual
MISC8D|Noontide Ritual
MISC8E|Dusk Ritual
MISC8F|Playhouse Deed
MISC8G|Rune of Imprisonment
MISC8H|Blood of a Silver Dragon
MISC8I|Note from Imnesvale
MISC8J|Boots of the West
MISC8K|Ihtafeer's Head
MISC8L|Mantle of Waukeen
MISC8M|Trademeet Tomb Key
MISC8N|Isaea's Financial Statements
MISC8P|Isaea's Slavery Document
MISC8Q|Rebel's Orb
MISC8R|Fake Rebel's Heart
MISC8S|Rebel's Heart
MISC8T|Cernd's Baby
MISC8U|Silver Blade
MISC8V|Wardstone for Asylum
MISC8W|Opal Stone
MISC8X|Ruby Stone
MISC8Y|Sapphire Stone
MISC8Z|Kurtulmak's Crystal Shard
MISC90|Chelak's Body / Chelak's body
MISC91|Grapes
MISC92|Switch for an Engine
MISC93|Odd-looking Key
MISC94|Mallet Head
MISC95|Mallet Handle
MISC96|Peladan
MISC9A|The Hand of Dace
MISC9B|Vampire Stake
MISC9C|Lium's Journal of Malevolent Magicks
MISC9D|Giant Troll's Head
MISC9E|Minotaur Horn
MISC9F|Minotaur Horn
MISC9G|Pirate Horn
MISC9H|Neb's Head
MISC9I|First Journal of Jon Irenicus
MISC9J|Second Journal of Jon Irenicus
MISC9K|Third Journal of Jon Irenicus
MISC9L|Deed to the Windspear Hills
MISC9M|Pipe
MISC9N|Pendant
MISC9P|Helmet
MISC9Q|Scimitar
MISC9R|Light Gem
MISC9S|Mind Amplification Device
MISC9T|Dragon Eggs
MISC9U|Fake Dragon Eggs (Phaere's)
MISC9V|Fake Dragon Eggs (Solaufein's)
MISC9X|Control Circlet
MISC9Z|Corrupted Tadpoles
MISCA2|Sulfurous Poison
MISCA3|Book of Rituals
MISCA4|Potion of Squirrel Change
MISCA5|Stoneshape Scroll
MISCA7|Kuo-toa's Blood
MISCA8|Eyestalk of an Elder Orb
MISCA9|Star Medallion
MISCAA|Golden Circlet
MISCAB|Jar of Water
MISCAC|Sundial
MISCAD|Sun Medallion
MISCAE|Sword Medallion
MISCAF|The Gagged Man
MISCAG|Mirror
MISCAH|Hourglass
MISCAI|Worn-out Boots
MISCAJ|Grinning Skull
MISCAK|Warden's Note
MISCAL|Mithral Token
MISCAM|Galvena's Key
MISCAN|Galvena's Medallion
MISCAO|Mind Flayer Painting
MISCAP|Umber Hulk Painting
MISCAQ|Troll Painting
MISCAR|Djinni Painting
MISCAS|Sleeping Draught
MISCAT|Mug of Ale
MISCAU|Elven Holy Water
MISCAV|Golden Skull
MISCAW|Golden Arm and Leg
MISCAX|Golden Leg
MISCAY|Golden Torso
MISCAZ|Beholder Eye
MISCB1|Talisman of Rillifane
MISCB2|Golden Goblet of Life
MISCB3|Moonblade
MISCB4|Small Tree of Life Nut
MISCB5|Tears of Bhaal
MISCB6|Tears of Bhaal
MISCB7|Tears of Bhaal
MISCB8|Tears of Bhaal
MISCB9|Tears of Bhaal
MISCBA|Tears of Bhaal
MISCBD|Dog Bones
MISCBE|Gilded Rope
MISCBF|Jae'llat Wardstone
MISCBG|Lich's Tooth
MISCBH|Deirex's Gems
MISCBI|Magical Rope
MISCBJ|Qilue's Brain
MISCBK|Illithid Serum
MISCBL|Aerie's Body
MISCBM|Anomen's Body
MISCBN|Jaheira's Body
MISCBO|Viconia's Body
MISCBP|Bodhi's Black Heart
MISCBQ|Large Tree of Life Nut
MISCBR|Stone Harp
MISCBS|Stone Horn
MISCBT|Elven Priest Stone
MISCBU|Yoshimo's Heart
MISCBV|Elder Brain Blood
MISCBW|Sahuagin Scribe's Notes
MISCBX|Terrece's Note
MISCBY|Tainted Dragon Eggs
MISCBZ|Tizzak's Journal
MISCCA|Demin's Note
MISCCB|Bronze Pantalettes
MORSWORD|Mordenkainen's Sword
MYBOLT|Short Sword +1
NERING01|Rilsa's Ring
NOCIRC|Invisibility / Sandthief's Ring
NOCIRCLE|Ring
OBJRING|Ring
OGRE1|Ogre Morning Star
OHAMUL13|Arkion's Bloodstone Amulet
OHAROW50|Arrow +4
OHBBLUN1|Marduuk's Mallet +3
OHBBOOK1|The Journal of Geldorf Tinbasher
OHBBOOK2|Thassk's Journal
OHBBOOK3|Bannor's Journal
OHBBOOK4|Dennaton's Journal
OHBBOOK5|Dennaton's Journal
OHBBOOK6|Dennaton's Journal
OHBBRAC1|Enforcer Bracers
OHBCLCK1|Cloak of the Lich
OHBCOM01|Powdered Funguswood
OHBCOM02|Piece of the Concocter
OHBCOM03|Lotus Root
OHBCOM04|Rat Droppings
OHBCOM05|Feather from a Planetar's Wing
OHBCOM06|Wyrm Tooth
OHBCOM07|Carrion Crawler Egg
OHBCOM08|Ettin Skin Scroll
OHBCOM09|Rose Petals
OHBCOM10|Powdered Quartz
OHBCOM11|Disintegrated Item
OHBCOM12|Mirror Shard
OHBDAGG1|Ornate Dagger
OHBDEVA|Mace of Disruption +2
OHBDEVA1|Rod of Smiting
OHBDGELU|Spear
OHBDORMA|Scimitar
OHBDRAG1|Dragon Claw
OHBDRAKE|Dragon Claw
OHBDRKRG|Ring
OHBGASIM|Ring
OHBGLOV1|The Winged's Gauntlet
OHBKEY01|Illithid's Runestone
OHBKEY02|Key to the Hunters' Lounge
OHBKEY03|Guard Captain's Key
OHBKEY05|Branson's Key
OHBLUN50|Club +1
OHBLUN51|Club +2
OHBNAJIM|Scimitar
OHBNOSHU|Noser Uniform
OHBOLT50|Bolt +4
OHBPTN01|Potion of Barkskin
OHBPTN02|Salve of Senile Serenity
OHBPTN03|The Concocter's Poison
OHBPTN04|Ceremonial Ale
OHBPTN05|Gezzthemin's Poison
OHBPTN06|Feldrak's Poison
OHBPTN07|Brother Ellraish's Poison
OHBPTN08|Wine Vinegar
OHBPTN09|Distilled Alcohol
OHBPTN10|Rat Poison
OHBPTN11|Myconid Soup
OHBREW05|Drowbasla
OHBREW06|Golden Calf Idol
OHBRING1|Stannel Eibor's Ring
OHBRING2|Dal Family Ring
OHBSCRL|Scroll of Spirit Transference
OHBSCRL2|Scroll of Spirit Transference
OHBSHLD1|Kazrah's Shield +4
OHBSTAF1|Stirv's Wrangler +2
OHBWING|Dark Justice +5
OHBWING2|Dark Justice +5
OHCHAN50|Splint Mail +2
OHDACOR2|Acorn of Yarrow
OHDACORN|Acorn of Yarrow
OHDAPPLE|Silver Apple
OHDARMOR|Silver Dragon Scale
OHDART50|Dart +2
OHDART51|Dart +3
OHDCRYST|Purple Crystal
OHDHSWD|Holy Long Sword of Tyr +3
OHDINK|Ink and Sand
OHDJOUR|The Journal of Saemon Havarian
OHDMASK|The Visage
OHDPOTN1|Potion of Clairvoyance
OHDROD|Rod of Shadowstep
OHDSCALE|Silver Dragon Scales
OHDSCRL|Telwyn's Note
OHDSIGIL|Sigil of Tyr
OHDSUMS1|Winterbrook's Summoning Stone
OHDSUMS2|Fil's Summoning Stone
OHDSUMS3|Xachrimos's Summoning Stone
OHDSW03|The Brass Blade +5
OHDSW2HA|Abyssal Blade
OHDSW2HB|Abyssal Blade
OHDSW2HC|Abyssal Blade
OHDSW2HD|Abyssal Blade
OHDWAND1|Wand of Glitterdust
OHHBAG|Dragomir's Respite
OHHBOOK|Tale of the Prophet Unproved
OHHBOOK2|Of Simulacrum and Sanity
OHHBOOKA|Dusty Book
OHHBOOKB|Dusty Book
OHHBOOKC|Dusty Book
OHHBOOKD|Dusty Book
OHHBOOKE|Dusty Book
OHHBOOKF|Dusty Book
OHHBOOKG|Dusty Book
OHHBOOKH|Dusty Book
OHHCASK|Empty Casket
OHHCASK2|Hexxat's Coffin
OHHCASQ|Casque of Dragomir
OHHCLAW|The Claw of the Black Leopard
OHHCLOAK|Cloak of Dragomir
OHHDAG01|The Jade Fang
OHHEXAM0|Hexxat's Amulet
OHHEXAM1|Hexxat's Amulet
OHHEXAM2|Hexxat's Amulet
OHHEXAM3|Hexxat's Amulet
OHHEXAM4|Hexxat's Amulet
OHHEXAM5|Hexxat's Amulet
OHHEXAM9|Hexxat's Amulet
OHHJOUR|Journal of Umolex the Far-Eyed
OHHKEY|Key of the Master's Crypt
OHHKORK|Korkorran's Cowl
OHHOIL|Lamp of Oil
OHHONKEY|Key of Scholars
OHHPHREY|Soultaker Dagger
OHHPRISN|Casque of Entrapment
OHHROD|Iron Rod
OHHSCIM|Scimitar +1
OHHSHROU|Shroud of the Unproved
OHHSILK|Piece of Silk
OHHSTAT1|Gold Statue
OHHSTATU|Gold Statue
OHLEAT50|Hide Armor +1
OHLEAT51|Hide Armor +2
OHLEAT52|Hide Armor +3
OHLEAT53|Studded Leather Armor +3
OHNAMUL1|Talisman of the Hearthfire
OHNAMUL2|Wooden Horse Necklace
OHNCASK|Halfling's Help
OHNCAT|Tabby Cat
OHNCOLL|Collar Bell
OHNDINGS|Dings
OHNFOOD|Cat Food
OHNHAIRB|Hairband
OHNHAMM1|The Brick +2
OHNHELM1|Thayan Circlet
OHNHTUNI|Bloodied Tunic of Hayes
OHNKEY01|A Pile of Gravel
OHNKEY02|Slave Pen Key
OHNKEY03|Laboratory Key
OHNMBIRD|Mechanical Bird
OHNNOTE1|Contract
OHNNOTE3|Lanneth's Journal
OHNNOTE4|The Journal of Fadell Ironeye
OHNNOTE5|Diary of Vicross
OHNPOTN1|Green Dragon Potion
OHNROBE1|Robe of Goodman Hayes
OHNROBE2|Robe of Invocation
OHNROBE3|Tunic of Blindeye
OHNSHLD1|Shield of Fyrus Khal +2
OHNSLNG1|Wild Sling +1
OHNTANK|CHARNAME's Tankard
OHNWAND1|Wand of Whips
OHPLAT50|Plate Mail +2
OHRAMUL1|Brooch of the Vagrant Blades
OHRASH|Pile of Ash
OHRAX1H1|Hojar's Fame +1
OHRAXE01|Dwarven Pickaxe +1
OHRBELT1|Ox-Tail Belt
OHRBELT2|Belt of Minor Invulnerability
OHRBOOK1|Alorgoth's Journal
OHRBOOK2|Journal of Boldcam Deepstone
OHRBOOT1|Night Walkers
OHRBRAC1|Gauntlets of Aln Zekk
OHRCLCK1|Cowl of the Stars
OHRCLCK2|Cloak of Unerring Strikes
OHRCLCK3|Cloak of Atonement
OHRCLCK4|Cloak of the Dark Moon
OHREAVER|Ir'revrykal +5
OHREYEB|Eyes of the Beholder
OHRGEM01|Shadow Gem
OHRGROG|Meems's Special Grog
OHRHELM1|Headband of the Devout
OHRING12|Nemphre's Onyx Ring
OHRING16|Angel the Cat's Angel Skin Ring
OHRINGWI|Reaching Ring
OHRKEY01|Temple Key
OHRKEY02|Intricate Key
OHRKEY03|Holding Pen Key
OHRNOT01|Scrap of Paper
OHRNOT03|Torn Map
OHRPAMPH|Worn Pamphlet
OHRRING1|Ring of Duplication
OHRROPE1|Rope
OHRSALT|Rock Salt
OHRSCRL1|Gem of Seeing
OHRSLNG1|Lupine Sling +2
OHRSW1H1|Hawksight +2
OHRWHEEL|Wheel of Obliteration
OHSHLD50|Buckler +2
OHSHLD51|Buckler +3
OHSW1H51|Wakizashi +2
OHSW1H52|Wakizashi +3
OHSW1H53|Ninjatō +2
OHSW1H54|Ninjatō +3
OHSW1H55|Scimitar +2
PALHELM|Helm of the Noble +1
PALRING|Ring
PHANBLAD|Phantom Blade
PLAT02J|Ka'rashur's Heart
PLAT24|The Magma Bulwark +2
PLOT01A|Ritual Scroll
PLOT01B|Vigil Stone
PLOT01C|Tattered Parchment
PLOT01D|Tattered Parchment
PLOT01E|Tattered Parchment
PLOT01F|Candle
PLOT01G|Holy Book
PLOT01H|Bell
PLOT01I|History of the Imprisoned One
PLOT01J|Wardstone
PLOT01K|Wardstone
PLOT01L|Tinderbox
PLOT01M|Handwritten Note
PLOT01N|Scribbled Note
PLOT01O|Key
PLOT01P|Old Slippers
PLOT01Q|Helm's Scroll
PLOT02A|Scepter of Radiance
PLOT02B|Scepter of Radiance
PLOT02C|Scepter Gem
PLOT02D|Scepter Gem
PLOT02E|Scepter Gem
PLOT02F|Madman's Journal
PLOT02G|Journal
PLOT02H|Deck of Many Things
PLOT02I|Tahazzar's Heart
PLOT02J|Ka'rashur's Heart
PLOT03A|Air Scepter
PLOT03B|Fire Scepter
PLOT03C|Slime Scepter
PLOT03D|Ice Scepter
PLOT03E|Portal Key
PLOT03F|Air Library Note
PLOT03G|Fire Library Note
PLOT03H|Slime Library Note
PLOT03I|Ice Library Note
PLOT03K|Key
PLOT04A|Blue Oil
PLOT04B|Red Oil
PLOT04C|Purple Oil
PLOT04D|Crystal Mallet
PLOT04E|Diary of Carston's Apprentice
PLOT04F|Flint and Tinder
PLOT04G|Illithid Rod
PLOT04H|Illithid Rod
PLOT04I|Illithid Rod
PLOT04J|Carston's Journal
PLOT05A|Heart Key
PLOT05B|Mind Key
PLOT05C|Spirit Key
PLOT05D|Warrior's Skull
PLOT16A|Scroll / Bounty Notice
PLOT17A|Monastery Gate Key
PLOT17B|Graveyard Key
PLOT18A|Lazarus's Teleport Scroll
PLOT18B|Lazarus's Spellbook
PLYFLIND|Halberd +1
PLYMSTAR|Morning Star
PLYSALA|Spear
POO|Wish Plot
POTN60|Potion of Persuasiveness
POTN99|Blinding Powder
PROX01|Proximity Bomb
PSTAFM0|Narbucchad's Demise +4
PSTAFM0B|Narbucchad's Demise +3
PSTAFM0C|Narbucchad's Demise +2
PSTAFM0D|Narbucchad's Demise +1
PSTAFM0E|Narbucchad's Demise +1
PSTAFM1|Narbucchad's Demise +5
PSTAFM2|Narbucchad's Demise
PULS01|Wand of Magic Missiles
PULS02|Wand of Magic Missiles
RAKRING|Rakshasa Ring
RAVAG02|Boneblade +4
REAVER|Unholy Reaver
REGHP1T|Ring
REGISAMU|Ruby Pendant of Beguiling
RESTORE|Greater Restoration / Restoration
RING19MA|Sashenstar's Ruby Ring
RING47|The Iron Thorn
RING92|Ring
RING93|Ring
RING94|Ring
RING95|Ring
RING97|Ring
RING98|Ring
RING99|Ring
RINGITF|Batalista's Passport
RINGKORA|Ring
RINGPICO|Ring of Earth Control
RNDTRE01|Random Treasure BG2EE / Random Poor Treasure
RNDTRE02|Random Treasure BG2EE / Random Average Treasure
RNDTRE03|Random Treasure BG2EE / Random Well-Off Treasure
RNDTRE04|Random Treasure BG2EE / Random Wealthy Treasure
RNDTRE05|Random Treasure BG2EE / Random Rich Treasure
RNDTRE08|Random Treasure BG2EE
RNDTRE09|Random Treasure BG2EE
RODMACE|Mace +2
RODS02A|Rod of Lordly Might
RODSPEAR|Spear +3
RODSWORD|Flaming Long Sword +1
ROSSLAND|Sandthief's Ring
ROSSRING|Edventar's Gift
RSBOOT|Moonlight Walkers
RSBRAC|Glimmering Bands
RSNOTE1|Dark Moon Note
RSNOTE2|Sorrem's Note
RSNOTE3|The Promise
S1-8M1|Give me a hug.
SAHSPEAR|Spear
SAHSTAFF|Quarterstaff
SALACOLD|Spear
SALASPER|Spear
SALGRFIR|Spear
SALGRICE|Spear
SARBONE|Rusted Amulet
SARKEY01|Outer Jail Door Key
SARKEY02|Secret Jail Door Key
SARKEY03|Key
SARKEY04|Key
SARSKEL|Incomplete Skeleton
SCALEB|Shadow Dragon Scales
SCALER|Red Dragon Scales
SCRL02|Spell Scroll
SCRL1I|Scroll: Hold Person
SCRL1J|Scroll: Invisibility, 10' Radius
SCRL1W|Fireshield (Blue)
SCRL1X|Scroll: Ice Storm
SCRL2B|Scroll: Stoneskin
SCRL3I|Scroll
SCRL5R|Andris's Journal
SCRL5T|Scroll: Protection From Electricity
SCRL5U|Scroll: Reflected Image
SCRL5X|Scroll: Greater Malison
SCRL6A|Nether Scroll
SCRL6D|Scroll: Find Familiar
SCRL6E|Scroll: Power Word, Sleep
SCRL6F|Teleport Field / Ray of Enfeeblement
SCRL6G|Scroll: Minor Spell Deflection
SCRL6H|Scroll: Protection From Fire
SCRL6I|Scroll: Protection From Cold
SCRL6J|Scroll: Spell Thrust
SCRL6K|Scroll: Detect Illusion
SCRL6L|Scroll: Hold Undead
SCRL6M|Scroll: Enchanted Weapon
SCRL6N|Fireshield (Red)
SCRL6O|Scroll: Secret Word
SCRL6P|Scroll: Minor Sequencer
SCRL6Q|Scroll: Teleport Field
SCRL6R|Scroll: Spider Spawn
SCRL6S|Scroll: Spell Immunity
SCRL6T|Scroll: Protection From Normal Weapons
SCRL6U|Scroll: Breach
SCRL6V|Scroll: Lower Resistance
SCRL6W|Scroll: Oracle
SCRL6X|Scroll: Conjure Lesser Fire Elemental
SCRL6Y|Scroll: Protection From Acid
SCRL6Z|Scroll: Phantom Blade
SCRL7B|Scroll: Conjure Lesser Air Elemental
SCRL7C|Scroll: Conjure Lesser Earth Elemental
SCRL7D|Scroll: Minor Spell Turning
SCRL7E|Scroll: Invisible Stalker
SCRL7F|Scroll: Globe of Invulnerability
SCRL7G|Scroll: Tenser's Transformation
SCRL7H|Scroll: Flesh to Stone
SCRL7I|Scroll: Death Spell
SCRL7J|Scroll: Protection From Magic Energy
SCRL7K|Scroll: Mislead
SCRL7L|Scroll: Pierce Magic
SCRL7M|Scroll: True Sight
SCRL7O|Scroll: Protection From Magical Weapons
SCRL7P|Scroll: Power Word, Silence
SCRL7Q|Scroll: Improved Haste
SCRL7R|Scroll: Death Fog
SCRL7T|Scroll: Disintegrate
SCRL7U|Scroll: Contingency
SCRL7V|Scroll: Spell Deflection
SCRL7W|Scroll: Wyvern Call
SCRL7X|Scroll: Conjure Fire Elemental
SCRL7Y|Scroll: Conjure Air Elemental
SCRL7Z|Scroll: Conjure Earth Elemental
SCRL8A|Scroll: Carrion Summons
SCRL8B|Scroll: Summon Nishruu
SCRL8C|Scroll: Stone to Flesh
SCRL8D|Scroll: Spell Turning
SCRL8E|Scroll: Protection From The Elements
SCRL8F|Scroll: Project Image
SCRL8G|Scroll: Ruby Ray of Reversal
SCRL8H|Scroll: Khelben's Warding Whip
SCRL8I|Scroll: Cacofiend
SCRL8J|Scroll: Mantle
SCRL8L|Scroll: Spell Sequencer
SCRL8M|Scroll: Sphere of Chaos
SCRL8N|Scroll: Delayed Blast Fireball
SCRL8O|Scroll: Finger of Death
SCRL8P|Scroll: Prismatic Spray
SCRL8Q|Scroll: Power Word, Stun
SCRL8R|Scroll: Mordenkainen's Sword
SCRL8S|Scroll: Summon Efreeti
SCRL8T|Scroll: Summon Djinni
SCRL8U|Scroll: Summon Hakeashar
SCRL8V|Scroll: Control Undead
SCRL8W|Scroll: Mass Invisibility
SCRL8X|Scroll: Spell Shield
SCRL8Y|Scroll: Protection From Energy
SCRL8Z|Scroll: Simulacrum
SCRL9A|Scroll: Pierce Shield
SCRL9B|Scroll: Summon Fiend
SCRL9C|Scroll: Improved Mantle
SCRL9D|Scroll: Spell Trigger
SCRL9E|Scroll: Incendiary Cloud
SCRL9F|Scroll: Symbol, Fear
SCRL9G|Scroll: Abi-Dalzim's Horrid Wilting
SCRL9H|Scroll: Maze
SCRL9J|Scroll: Power Word, Blind
SCRL9L|Scroll: Spell Trap
SCRL9M|Scroll: Spellstrike
SCRL9N|Scroll: Gate
SCRL9P|Scroll: Absolute Immunity
SCRL9Q|Scroll: Chain Contingency
SCRL9R|Scroll: Time Stop
SCRL9S|Scroll: Imprisonment
SCRL9T|Scroll: Meteor Swarm
SCRL9U|Scroll: Power Word, Kill
SCRL9V|Scroll: Wail of the Banshee
SCRL9W|Scroll: Energy Drain
SCRL9X|Scroll: Black Blade of Disaster
SCRL9Y|Scroll: Shapechange
SCRL9Z|Scroll: Freedom
SCRLA1|Scroll: Wizard Eye
SCRLA2|Scroll: Deafness
SCRLA3|Scroll: Glitterdust
SCRLA4|Scroll: Limited Wish
SCRLA5|Scroll: Melf's Minute Meteors
SCRLA6|Scroll: Spook
SCRLA7|Scroll: Remove Magic
SCRLA8|Scroll: Contagion
SCRLA9|Scroll
SCRLAA|Scroll
SCRLAB|Dradeel's Recipe Page
SCRLAC|Dradeel's Recipe Page
SCRLAD|Dradeel's Recipe Page
SCRLAE|Dradeel's Recipe Page
SCRLAF|Dradeel's Recipe Page
SCRLAG|Crom Faeyr Scroll
SCRLAI|Scroll: Ray of Enfeeblement
SCRLAJ|Scroll: Farsight
SCRLAK|Scroll: Remove Curse
SCRLAL|Scroll: Sunfire
SCRLAM|Scroll: Symbol, Death
SCRLAN|Scroll: Symbol, Stun
SCRLAO|Scroll: Symbol, Death
SCRLAP|Scroll: Symbol, Stun
SCRLAQ|Scroll: Farsight
SCRLAR|Scroll: Sunfire
SCRLAUTO|Autograph
SCRLB1|Scroll: Bigby's Clenched Fist
SCRLB2|Scroll: Bigby's Crushing Hand
SCRLB4|Scroll: Wish
SCRLDRA|Scroll
SCRLICK|Illithid Correspondence
SCRLMZ|A Note from Mazzy Fentan
SCRLSD|Restoration
SCRLZY|Summon Cow
SECRET01|Big Metal Rod
SECRET02|Pulse Ammunition
SECRET03|Frag Grenade
SECRET04|Scorcher Ammunition
SENDAI|Drow Flail +3
SENKEY01|Drow Guard's Key
SENKEY02|Drow Wardstone
SENKEY03|Sendai's Key
SERIOUS|Cause Serious Wounds
SHALT01|Ring
SHAMMR|Spiritual Hammer
SHAMMR2|Spiritual Hammer
SHAMMR3|Spiritual Hammer
SHARSWD|Bastard Sword +1
SHILLE|Shillelagh
SHLD01A|Small Shield
SHLD02A|Small Shield +1
SHLD02P|High Quality Large Shield
SHLD03A|Medium Shield
SHLD03P|High Quality Medium Shield
SHLD04A|Medium Shield +1
SHLD04P|Medium Shield
SHLD05A|Large Shield
SHLD05P|Corvyr's Blessing
SHLD06A|Large Shield +1
SHLD07A|Shield of the Falling Stars +1
SHLD07P|Sartessa's Vengeance +1
SHLD08A|Buckler
SHLD08P|Tarloc's Contingency +1
SHLD09|Buckler
SHLD09A|Buckler
SHLD09P|Shield of Devotion +1
SHLD10|Buckler
SHLD10A|Buckler
SHLD11|Small Shield
SHLD11A|Small Shield
SHLD12|Small Shield
SHLD12A|Small Shield
SHLD13|Medium Shield
SHLD13A|Medium Shield
SHLD14|Medium Shield
SHLD14A|Medium Shield
SHLD15|Large Shield
SHLD15A|Large Shield
SHLD16|Large Shield
SHLD16A|Large Shield
SHLD17A|Buckler +1
SHLD18|Large Shield
SHLD19A|Pellan's Shield +2
SHLD23A|Fortress Shield +3
SHLD24A|Reflection Shield +1
SHLD26A|Shield of the Lost +2
SHLD27A|Saving Grace +3
SHLD28A|Small Shield +2
SHLD29A|Medium Shield +2
SHLD30A|Large Shield +2
SHLD31A|Gorm's Arm +3 / Darksteel Shield +4
SHLD33|Buckley's Buckler
SHLD99|Small Shield
SKELCLUB|Club
SKELSHLD|Buckler +1
SKELWASU|Two-handed Sword +1
SLAYLIVE|Slay Living
SORB|Searing Orb
SPCL2381|Flaming Fists
SPCL2382|Flaming Fists
SPCL2383|Flaming Fists
SPCL2384|Flaming Fists
SPCL2385|Flaming Fists
SPCL2386|Flaming Fists
SPCL2387|Flaming Fists
SPCL2388|Flaming Fists
STAF25|The Ossifier
STALKER|Ring
STDEATH|The Shadow's Blade +3
SW1H05S|Long Sword +1
SW1H33A|Ras, The Dancing Blade +2
SW1H33C|Ras, The Dancing Blade +2
SW1H37|Taragarth the Bloodbrand +1
SW1H54A|Hilt of the Equalizer
SW1H54B|Blade of the Equalizer
SW1H54C|Pommel Jewel of the Equalizer
SW1H58|Short Sword of Mask +4
SW1H68A|Spectral Brand +4
SW1H68C|Spectral Brand +4
SW1H69C|Spectral Brand +5
SW1H78|Drusus +1
SW1HSEEK|Seeking Sword
SW1HWK|Sun Soulbeam
SW1P01|Viper's Edge +2
SW2H01B|Two-handed Sword
SW2H05|Two-handed Sword
SW2H07A|The World's Edge +3
SW2H13|Spider's Bane +2
SW2H15A|Silver Hilt
SW2H22|Gold Digger +1
SW2HDEAT|Two-handed Sword / Soul Reaver +4
SWUDROP|Long Sword
TASLOIIL|Spear
TBAG01|Winter Wolf Pelt
TBAG01NA|Winter Wolf Pelt
TELSWD|Long Sword +3
TOME01|Golem Manual
TOME02|Clay Golem Manual
TOME02A|Clay Golem Page
TOME03|Stone Golem Manual
TOME03A|Stone Golem Page
TOME04|Juggernaut Golem Manual
TOME04A|Juggernaut Golem Page
TROLLDIE|Girdle / No such index
TROLLIMM|Ring / Troll Immunities
TROLLREG|Troll Regneration Ring
TTAXE1|Battle Axe
TTBLUN1|Flail
TTBLUN2|Morning Star
TTBLUN3|Mace
TTBLUN4|Club
TTDAGG1|Dagger
TTHALB1|Halberd
TTHAMM1|War Hammer
TTKEY01|Treasury Key / Balance be served.
TTSCRL01|Flame Arrow
TTSCRL02|Monster Summoning I
TTSHLD01|Medium Shield +1
TTSPER1|Spear
TTSWOR10|Scimitar
TTSWORD1|Long Sword +1
TTSWORD2|Two-handed Sword
TTSWORD3|Bastard Sword
TTSWORD4|Long Sword
TTSWORD7|Katana
TTSWORD8|Wakizashi
TTSWORD9|Ninjatō
ULBOOK54|Ulcaster's Dusty History Book
VISPLAT2|Mithral Field Plate +2
WA2AMU|Sensate Amulet
WA2DAK|Dak'kon's Zerth Blade +2
WA2HARP|Harp of Pandemonium
WAFLAIL|Defender of Easthaven +3
WAMACE|Jerrod's Mace +2
WAND14|Web Sack
WAND16|Potion of Icedust
WAND17|Potion of Icedust
WAND99|Wand of Magic Missiles
WASTAR|Everard's Morning Star +2
WINGS01|Wings / Fallen Archer
WINGS01B|Wings / Fallen Archer
XBOW15|Firetooth +4
XVARTIL|Short Sword
XZARCLCK|Robe of the Evil Archmagi
ZOMSEA|Short Sword
`;

let table: Map<string, string> | null = null;

function load(): Map<string, string> {
  if (!table) {
    table = new Map();
    for (const line of RAW.split('\n')) {
      const bar = line.indexOf('|');
      if (bar > 0) table.set(line.slice(0, bar).toUpperCase(), line.slice(bar + 1).trim());
    }
  }
  return table;
}

/** Name aus der Liste der Enhanced Editions (auch für Varianten mit vorangestelltem "I"). */
export function eeItemName(resref: string): string | undefined {
  const key = resref.trim().toUpperCase();
  const t = load();
  return t.get(key) ?? (key.length > 4 && key.startsWith('I') ? t.get(key.slice(1)) : undefined);
}

/** Codes, die sich ausrüsten, tragen oder benutzen lassen (Waffen, Rüstungen, Schmuck, Tränke, Stäbe, Schriftrollen mit Zauber ...). */
const ADDABLE = /(AMUL|AROW|AX1H|BELT|BLUN|BOLT|BOOT|BOW|BRAC|BULL|CHAN|CLCK|DAGG|DART|HALB|HAMM|HELM|LEAT|PLAT|POTN|RING|ROBE|SHLD|SLNG|SPER|STAF|SW1H|SW2H|WAND|XBOW|QUIVER|BAND)/;
const NOT_ADDABLE_NAME = /(Key|Note|Journal|Letter|Body|Head|Corpse|Egg|Diary|Notes|Insignia|Portrait|Placeholder|Attack|Skull of|Wardstone)/i;

/** Weitere Gruppen: Beutel, Folianten, Instrumente, Zaubertinte-Tränke der Mods und Schriftrollen. */
const FAMILY = /^(BD)?(BAG|TOME|BRD|BRDF|SCRL)|^OHBPTN/;
/** Sonstiges (MISC): nur nutzbare oder sammelbare Dinge, keine Leichen, Briefe und Schlüssel. */
const MISC_USEFUL = /(Gem|Stone|Horn|Harp|Flute|Pipe|Statue|Statuette|Figurine|Orb|Medallion|Holy Symbol|Dust|Flask|Mantle|Circlet|Telescope|Rod|Wand|Ring|Amulet|Potion|Salve|Elixir|Antidote|Berries|Beljuril|Tome|Pendant|Helmet|Scimitar|Bottle|Boots|Armor|Dagger|Staff|Pin|Seed|Spectacles|Solvent|Ale|Wine|Water|Hide|Ore|Alloy|Claw|Idol|Bust|Cup|Goblet|Locket|Scales|Token)/;
const MISC_CODE = /^(BD)?MISC/;

/** Behälter, die die Quelle nur mit Buchstabenvarianten führt (BAG02A ... BAG02I): ein Eintrag je Art. */
const BAG_KINDS: [string, string][] = [
  ['BAG02', 'Gem Bag'],
  ['BAG03', 'Scroll Case'],
  ['BAG04', 'Bag of Holding'],
  ['BAG06', 'Potion Case'],
];

/** Gegenstände dieser Liste für die Auswahl beim Hinzufügen: Code und Name. */
export function eeAddable(): [string, string][] {
  const out: [string, string][] = [...BAG_KINDS];
  for (const [code, name] of load()) {
    if (name.startsWith('Scroll: ')) out.push([code, name]);
    else if (NOT_ADDABLE_NAME.test(name) || /Pelt/.test(name)) continue;
    else if (ADDABLE.test(code)) out.push([code, name]);
    else if (FAMILY.test(code) || (MISC_CODE.test(code) && MISC_USEFUL.test(name))) out.push([code, name]);
  }
  return out;
}

/** Anzahl der Einträge (für Tests). */
export const eeItemCount = (): number => load().size;
