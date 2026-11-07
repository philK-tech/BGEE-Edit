/**
 * Deutsche Gegenstandsnamen (Waffen, Munition, Rüstungen, Schmuck, Stäbe, Taschen, Tränke und sonstige magische
 * Gegenstände) nach der deutschen Gegenstandsliste des Spiels. Nur Codes und Namen sind übernommen, keine
 * Eigenschaftstexte oder Preise. Die englischen Namen stehen weiter in item-names.ts (dort hängt die Symbolwahl an
 * englischen Stichwörtern), diese Datei dient der Anzeige und der Suche. Ein "+N" steht immer hinter dem Namen. Fehlt ein Code hier, gilt der englische Name.
 *
 * Format: "CODE Name". Doppelte Codes der Quelle (z. B. PLAT20) sind einmal aufgeführt.
 */
const RAW = `
AEGIS2 Aegis Fang +3
AMUL01 Geschoßhalskette
AMUL13CO Colquetles Familienamulett
AMUL14 Schutzamulett +1
AMUL15 Schildamulett
AMUL16 Amulett des Metazaubereinflusses
AMUL17 Grünsteinamulett
AMUL19 Amulett der Magieresistenz
AMUL20 Kalliguns
AMUL21 Amulett der Macht
AMUL22 Schutzperidot gegen Gift
AMUL23 Peridot des Lebens
AMUL24 Amulett der Gestaltwahrung
AMUL25 Amulett des Zauberschutzes
AMUL26 Amulett der Gepardengeschwindigkeit
AMUL27 Amulett der Seldarine
AMUL28 Amulett des Meisterharfners
AROW01 Pfeile
AROW02 Pfeile +1
AROW03 Todespfeil
AROW04 Säurepfeile
AROW05 Beißende Pfeile
AROW06 Pfeile der Detonation
AROW07 Pfeile des Zauberbruchs
AROW08 Feuerpfeile
AROW09 Eispfeile
AROW10 Pfeile der Durchbohrung
AROW11 Pfeile +2
AROW15 Pfeile +3
AURSTAF Stab des Widders +4
AX1H02 Streitaxt +1
AX1H04 Wurfbeil
AX1H05 Wurfbeil +2
AX1H08 Hangards Axt +2
AX1H09 Spaltenheimer +3
AX1H10 Azurklinge +3
AX1H11 Streitaxt +2
AX1H12 Steinfeuer +3
AX1H13 Frostschnitter +3
AX1H14 Streitaxt der Unnachgiebigkeit +3
AX1H15 Streitaxt der Unnachgiebigkeit +5
AX1H16 K'logarath +4
AX1H17 Streitaxt +3
AX1H18 Beruels Erwiderung +1
AX1H19 Goldene Axt +1
BAG02 Edelsteinbeutel
BAG03 Schriftrollenbehälter
BAG04 Nimmervoller Beutel
BAG05 Munitionsgürtel
BAG06 Tränketasche
BAG19 Nimmervoller Beutel 2
BAND01 Stirnreif
BAND02 Silberner Stirnreif
BAND03 Eilistraees Segen +1
BAND04 Stirnreif der Erzmagier
BARING Barrityls Bürde
BDAMUL01 Amulett des Flüsterns
BDAMUL02 Augen des Bogenschützen
BDAMUL03 Amulett der außerordentlich großartigen Ankheg-Beschwörung
BDAMUL04 Siegel des Bhaal
BDAMUL05 Geistermedaillon
BDAMUL06 Spange des Helm
BDAMUL07 Medaillon der Umarmung
BDAMUL08 Modronherz
BDAMUL09 Amulett des Hüters der Geheimnisse unter dem Berg
BDAMUL10 Kendras Kette
BDAMUL11 Lons Amulett
BDAMUL12 Das Geschenk
BDAMUL21 Das verlorene Geschenk
BDAMUL24 Schutzamulett +1
BDAMUL25 Schutzamulett +2
BDAMUL26 Herz des Berges
BDAROW01 Pfeil der Antimagie +1
BDAROW02 Pfeil mit Leerenspitze +3
BDAROW03 Flammender Pfeil
BDAROW04 Pfeile +3
BDAX1H02 Axt des Kruntur +2
BDAX1H03 Frostaxt +2
BDAX1H04 Wurfbeil +1
BDAX1H05 Grubdoublers Axt +1
BDBELT01 Kleeblatt
BDBELT02 Gürtel der geschickten Klinge
BDBELT03 Gürtel des gerissenen Schurken
BDBELT04 Beschützer der Unwürdigen
BDBELT12 Goldener Gürtel
BDBELT13 Gürtel der Stumpfheit
BDBELT14 Gürtel der Durchbohrung
BDBLUN01 Moselas Knüppel +2
BDBLUN02 Montgomers Knüppel +1
BDBLUN04 Morgenstern des Märtyrers +2
BDBLUN05 Die Hydra +2
BDBLUN06 Der unverfluchte Stab +1
BDBLUN07 Rückenklopfer +2
BDBLUN08 Hoffnungsschimmer +2
BDBOLT01 Feuerbolzen +1
BDBOLT02 Eisbolzen +1
BDBOLT03 Bolzen +3
BDBOOT01 Weiche Füße
BDBOOT02 Protzige Stiefel
BDBOOT03 Sternenübersäte Stiefel
BDBOOT04 Anderthalb Stiefel der Geschwindigkeit
BDBOOT05 Geschwindigkeitsstiefel (Siege of Dragonspear)
BDBOOT11 Die Pfoten des Geparden
BDBOOT12 Ausweichpantoffeln
BDBOW01 Lichtbringer +1
BDBOW02 Corinths Bogen +2
BDBOW03 Fleischreißer +2
BDBOW04 Bogen der Banshee +2
BDBOW05 Wilder Kurzbogen +2
BDBOW06 Corwins Bogen +1
BDBRAC01 Armschienen des geschlossenen Lids
BDBRAC02 Armschienen des Narren
BDBRAC03 Flinkfingerhandschuhe
BDBRAC04 Handschuhe des Zupackens
BDBRAC05 Pirschhandschuhe
BDBRAC09 Handschuhe der Waffenfertigkeit
BDBRAC10 Handschuhe der Waffenkunst
BDBRAC13 Abwehrarmbänder (RK=6)
BDBRAC14 Abwehrarmbänder (RK=5)
BDBRAC15 Armschienen der Ausdauer
BDBULL02 Kugel der Dunkelheit +3
BDBULL03 Kugel +3
BDCHAN02 Kruntur-Rüstung +3
BDCHAN03 Kreuzfahreruniform
BDCHAN04 Kettenhemd des Kommandanten +3
BDCHAN05 Corwins Rüstung +2
BDCHAN06 Standhafte Schuppen +2
BDCHANCA Kettenhemd des geweihten Helden +3
BDCLCK02 Zobelumhang
BDCLCK03 Crommus' Kapuzenmantel
BDCLCK04 Umhang der Beluir-Wache
BDCLCK05 Umhang des Gargylen
BDCLCK06 Umhang der kleinen Arkana
BDCLCKGH Robe des Schurken
BDDAGG01 Zorn der Elemente +2
BDDAGG02 Dolch der Trollbekämpfung +1
BDDAGG03 Edelsteinklinge +1
BDDAGG04 Wurfdolch +1
BDDAGG05 Säuregeätzter Dolch +2
BDDAGG07 Wurfdolch +1
BDDAGG3A Edelsteinklinge +2
BDDART01 Beißer +2
BDHALB01 Sturmpike +2
BDHALB02 Eiternder Speer +1
BDHALB03 Kältefuror +2
BDHAMM01 Zerschmetterer +3
BDHAMM02 Leerenhammer +3
BDHAMM03 Wurfhammer
BDHAMM04 Wurfhammer +1
BDHAMM06 Hammer des Grauens +2
BDHELM01 Krone der Lügen
BDHELM02 Helm von hoher Qualität
BDHELM04 Der Wächterteufel
BDHELM05 Kampfkrug
BDHELM06 Pfauenkappe
BDHELM07 Helm des Equus
BDHELM09 Helm des Dumathoin
BDHELM10 Helm der unerschütterlichen Entschlossenheit
BDHELM11 Barden-Hut
BDHELM12 Zauberer-Hut
BDHELM16 Stirnreif der verlorenen Seelen
BDHELM17 Voghilns Helm
BDHELMCA Stirnreif der Zielscheibe
BDLEAT01 Rache des Cornugon +2
BDLEAT02 Goblin-Fellrüstung +2
BDLEAT03 Prunkgewand des Erzählers +2
BDLEAT04 Weste des Wechselbalgs
BDLEAT05 Drachenschuppenrüstung
BDLEAT06 Goblin-Lederrüstung +1
BDLEAT07 Umarmung der Nacht +3
BDPLAT01 Daeros' Prunkharnisch +1
BDPLAT03 Blutiger Knochenpanzer +2
BDPLAT04 Nashornkäferpanzer
BDPOTN01 Gift des Schreckens
BDPOTN02 Vipergift
BDPOTN06 Heilmittel gegen Schleimkrankheit
BDPOTN07 Lauer Krug Bier
BDRING01 Ring des winzigen Unholds
BDRING02 Lexas Ring
BDRING03 Ring des Kreuzzugs
BDRING04 Dreons Siegelring
BDRING06 Schutzring +1
BDRING07 Schutzring +2
BDRING08 Ring der Zauberei
BDRING09 Ring der Handlungsfreiheit
BDRING10 Ring der Reinheit
BDRING12 Ring des Feuerwiderstands
BDROBE01 Robe der arkanen Begabung
BDROBE02 Robe von Netheril
BDROBE03 Robe der Geistträumer
BDROBE04 Klerikergewand
BDROBE05 Robe der roten Flammen
BDSHLD01 Tartsche der Faust +2
BDSHLD02 Der Sonnenfänger +2
BDSHLD03 Schild des Egons +2
BDSHLD04 Nashornkäferschild +2
BDSHLD05 Drachenschuppenschild +3
BDSHLD06 Standhaft +2
BDSHLD07 M'Khiins Tartsche +2
BDSHLD08 Der blutige Wächter +2
BDSHLDCA Sonnenaegis +3
BDSLNG01 Glühwürmchen +2
BDSPER01 Schattenspeer +2
BDSTAF01 Brevins Kampfstab +1
BDSTAF02 Stab des Seelenhirten +2
BDSTAF03 Echo des Unholds +3
BDSW1H01 Purpurmorgen +2
BDSW1H02 Säurezunge +3
BDSW1H03 Eadros Klinge +1
BDSW1H04 Bartlebys Wakizashi +1
BDSW1H05 Gabe des Dämons +5
BDSW1H06 Leerenschwert +3
BDSW1H07 Pritchards Familienstilett +2
BDSW1H08 Derwischsichel +2
BDSW1H09 Herdrins Kurzschwert +2
BDSW1H14 Fraktalklinge +3
BDSW1H20 Ophyllis' Kurzschwert +2
BDSW1H21 Verdruss +2
BDSW1H22 Trennung +2
BDSW1H25 Zauberbrecher +2
BDSW1HCA Asters Schneide +3
BDSW1HDA Halbverdautes Schwert
BDSW1HX5 Gabe des Dämons +1
BDSW2H01 Drachenklinge +3
BDSW2H02 Schwert der Trollenthauptung +1
BDSW2H03 Schwert des Verderbens +2
BDWAND01 Stab der Wasserelementarbeschwörung
BDXBOW01 Astrale Armbrust +2
BDXBOW02 Harold +2
BELT02 Goldriemen
BELT03 Gürtel der Wucht
BELT04 Gürtel der Durchdringung
BELT05 Gürtel der Männ-/Weiblichkeit (verfl.)
BELT06 Gürtel der Hügelriesenstärke
BELT07 Gürtel der Steinriesenstärke
BELT08 Gürtel der Frostriesenstärke
BELT09 Gürtel der Zähigkeit
BELT10 Gürtel der Trägheitssperre
BELT11 Gürtel der Feuerriesenstärke
BELT15 Gürtel des Fäustlings
BELT16 Gürtel des Frostwiderstands
BELTBW Heiliges Symbol des Baervan Wildwanderer
BELTSH Heiliges Symbol der Shar
BELTTY Heiliges Symbol des Tyr
BLUN03 Flegel +1
BLUN05 Streitkolben +1
BLUN07 Morgenstern +1
BLUN10 Wurzel allen Übels +1/+3
BLUN12 Streitkolben der Zerschlagung +1
BLUN13 Flegel +2
BLUN14 Flegel der Zeitalter +3
BLUN14D Flegel der Zeitalter +2
BLUN14E Flegel der Zeitalter +2
BLUN14F Flegel der Zeitalter +2
BLUN14G Flegel der Zeitalter +1
BLUN14H Flegel der Zeitalter +1
BLUN14I Flegel der Zeitalter +1
BLUN15 Morgenstern +2
BLUN16 Der Schläfer +2
BLUN17 Lindwurmschwanz +2
BLUN18 Schädelschmetterer +3
BLUN19 Streitkolben des Fleischers +2
BLUN20 Ardulias Fall +1
BLUN21 Streitkolben +2
BLUN22 Schwarzblut +3
BLUN23 Knochenkeule +2/+3
BLUN24 Beißer +2
BLUN25 Streitkolben der Zerschlagung +2
BLUN26 Keule der Detonation +3
BLUN27 Keule der Detonation +5
BLUN28 Sturmstern +3
BLUN29 Sturmstern +5
BLUN30 Flegel der Zeitalter +5
BLUN30C Flegel der Zeitalter +4
BLUN31 Keule +3
BLUN32 Flegel +3
BLUN33 Streitkolben +3
BLUN34 Morgenstern +3
BLUN37 Mächtige Eiche +2
BLUN38 Nachtkeule +1
BLUN39 Der Drescher +2
BLUN40 Chansers Fisch +2
BLUN41 Der Betäuber +1
BLUN42 Krotans Schädelbrecher +2
BOLT01 Bolzen
BOLT02 Bolzen +1
BOLT03 Gewitterbolzen
BOLT04 Beißender Bolzen
BOLT06 Bolzen +2
BOLT07 Jans Monsterverscheucher
BOLT08 Bolzen, Gesegneter (+1)
BOLT09 Bolzen +3
BOOK68 Geschichte der Nether-Schriftrollen
BOOT01 Siebenmeilenstiefel
BOOT02 Stiefel der Diebeskunst
BOOT02ZH Getragene Flüstersohlen
BOOT03 Stiefel des Hohen Nordens
BOOT04 Stiefel der Vermeidung
BOOT05 Stiefel der Bodenhaftung
BOOT07 Flimmerstiefel (verfl.)
BOOT08 Elfenstiefel
BOOT10 Geschwindigkeitsstiefel
BOOT11 Ätherstiefel
BOOT12 Gargylenstiefel
BOW02 Kompositbogen +1
BOW04 Langbogen +1
BOW06 Kurzbogen +1
BOW07 Langbogen +2 der Treffsicherheit
BOW08 Kurzbogen +2, Adlerbogen
BOW09 Kompositbogen +2, Schlitzer
BOW10 Kompositbogen +3, Herzsucher
BOW11 Kompositbogen +2, Starker Arm
BOW12 Langbogen +3 des Elfenhofs
BOW13 Langbogen +4, Manabogen
BOW14 Kurzbogen +1 der Tuigan
BOW15 Kurzbogen +3, Tansherons
BOW16 Kompositbogen +2
BOW17 Langbogen +2
BOW18 Kurzbogen +2
BOW19 Kurzbogen +4, Gesens
BOW19A Gesen-Bogenschaft
BOW19B Gesen-Bogensehne
BOW20 Kurzbogen +4, Dunkelfeuer
BOW21 Kurzbogen +5, Dunkelfeuer
BOW22 Langbogen +4, Taralash
BOW23 Langbogen +5, Taralash
BOW24 Kompositbogen +3
BOW25 Langbogen +3
BOW26 Kurzbogen +3
BRAC01 Abwehrarmbänder (RK=8)
BRAC02 Abwehrarmbänder (RK=7)
BRAC03 Abwehrarmbänder (RK=6)
BRAC04 Armbänder der Bogenschützen
BRAC06 Ogerkrafthandschuhe
BRAC07 Handschuhe der Geschicklichkeit
BRAC08 Handschuhe der Ungeschicklichkeit (verfl.)
BRAC09 Handschuhe der Waffenfertigkeit
BRAC10 Handschuhe der Waffenkunst
BRAC11 Armbänder der Fesselung (verfl.)
BRAC13 Abwehrarmbänder (RK=5)
BRAC14 Abwehrarmbänder (RK=4)
BRAC15 Abwehrarmbänder (RK=3)
BRAC16 Armbänder des blendenden Schlags
BRAC17 Handschuhe des Taschendiebstahl
BRAC18 Fanghandschuhe
BRAC19 Schmetterhandschuhe
BRAC20 Heilungshandschuhe
BRAC21 Handschuhe der außergew. Fertigkeit
BRAC22 Paladin-Armschienen
BRAC23 Gesegnete Armreifen
BRAC25 Wundersame Handschuhe
BRAC26 Tzu-Zans Armreifen
BRUENPLA Bruenors Mithril-Panzer +2
BULL01 Kugel
BULL02 Kugel +1
BULL03 Kugel +2
BULL04 Sonnenstein-Kugeln (+1)
BULL05 Kugel +3
BULL06 Kugel +4
BULL07 Feuerkugel +1
BULL08 Eiskugel +1
BULL09 Blitzkugel +1
CDSW2H07 Vorbote +3
CHAN02 Kettenhemd +1
CHAN03 Kettenhemd +2 (des Todes)
CHAN05 Schienenpanzer +1
CHAN06 Mithril Kettenhemd +4
CHAN07 Kettenhemd +3
CHAN09 Dunkelkettenhemd +3
CHAN10 Kettenhemd des Narren +4
CHAN11 Blutrotes +5
CHAN13 Elfenkettenhemd +1
CHAN14 Elfenkettenhemd +2
CHAN15 Elfenkettenhemd +3, Melodisches
CHAN16 Kettenhemd Klingensängers +4
CHAN17 Schuppenpanzer der Asche +2
CHAN18 Glaubensrüstung +3
CHAN19 Aslyferunds +5
CHAN20 Weiße Drachenschuppen +7
CLCK01 Schutzumhang +1
CLCK03 Versetzungsumhang
CLCK04 Wolfsumhang
CLCK06 Umhang der Unauffindbarkeit
CLCK07 Nymphen-Umhang
CLCK09 Kälteschutzrobe
CLCK10 Feuerschutzrobe
CLCK11 Elektrizitätsschutzrobe
CLCK12 Schurkenrobe
CLCK13 Robe des Reisenden
CLCK14 Robe des Abenteurers
CLCK16 Robe des neutralen Erzmagiers
CLCK17 Robe des bösen Erzmagiers
CLCK19 Robe des guten Erzmagiers
CLCK20 Umhang des Schildes
CLCK23 Elfenumhang
CLCK24 Umhang des Zurückwerfens
CLCK25 Sternenmantel
CLCK26 Spiegelumhang
CLCK27 Kanalisationsumhang
CLCK29 Robe der Zauberlehrlinge
CLCK30 Umhang der Tapferkeit
CLCK31 Schutzumhang +2, verbes.
CLCK32 Montolios Umhang
COMPON05 Roranachs Horn
CUTAROW1 Eispfeil
DAGG02 Dolch +1
DAGG03 Dolch +2, 'Herz des Golems'
DAGG04 Langzahn +2
DAGG05 Wurfdolch
DAGG11 Bumerangdolch +2
DAGG12 Feuerzahn +3
DAGG13 Feenkoboldstich +3
DAGG14 Knochenklinge +4
DAGG15 Dolch +2
DAGG16 Wurfdolch, vergifteter
DAGG17 Stilett der Demarchess +2
DAGG18 Wurfdolch der Schattendiebe
DAGG19 Dolch des CHARNAME
DAGG20 Vampirdolch +4
DAGG21 Sternendolch +4
DAGG22 Sternendolch +5
DAGG23 Ixils Dorn +2
DAGG24 Dolch +3
DAGG25 Wurfdolch
DART01 Wurfpfeil
DART02 Wurfpfeil +1
DART03 Wurfpfeil der Betäubung
DART04 Wurfpfeil der Verletzung
DART05 Wurfpfeil +1, Natternnest
DART06 Riesenfelsen
DART08 Wurfpfeil +3: Blutroter
DART09 Feuerwurfpfeil +1
DART10 Eiswurfpfeil +1
DART11 Säurewurfpfeil +1
DASBOOT Die Pfoten des Geparden
DWBLUN01 Drow-Flegel +3
DWCLCK01 Drow-Piwafwi
DWDART01 Drow-Wurfpfeil des Schlafes +1
DWPLAT01 Drow-Prunkharnisch +3 / Drow-Prunkharnisch +5
FAMCAT Katze (Vertrauter)
FAMCAT25 Katze (Vertrauter)
FAMDUS25 Staubmephit (Vertrauter)
FAMDUST Staubmephit (Vertrauter)
FAMFAI25 Feendrache (Vertrauter)
FAMFAIR Feendrache (Vertrauter)
FAMFER Frettchen (Vertrauter)
FAMFER25 Frettchen (Vertrauter)
FAMIMP Imp (Vertrauter)
FAMIMP25 Imp (Vertrauter)
FAMMY Ring der Unsichtbarkeit
FAMPSD Pseudodrache (Vertrauter)
FAMPSD25 Pseudodrache (Vertrauter)
FAMQUA25 Quasit (Vertrauter)
FAMQUAS Quasit (Vertrauter)
FAMRAB Kaninchen (Vertrauter)
FAMRAB25 Kaninchen (Vertrauter)
FIGRING1 Normale Hast
FIGRING2 Farbwechsel
FIGRING3 Unsichtbarkeit
FIRERING Ring des Sanddiebs
FREERING Edventars Geschenk
HALB02 Hellebarde +1
HALB03 Klinge von Suryris +2
HALB04 Drachenbann +3/+6
HALB05 Drachenodem +4
HALB06 Schwarznebel +4
HALB07 Hellebarde +2
HALB08 Düsterklinge +2
HALB09 Welle +4
HALB09A Wellenschaft
HALB09B Wellenklinge
HALB10 Wüter +4
HALB11 Wüter +6
HALB12 Hellebarde +3
HALB13 Der Chesley-Zerschmetterer +2
HAMM02 Kriegshammer +1
HAMM03 Ashideena +2
HAMM04 Kriegshammer +1/+4 gg. Riesenartige
HAMM05 Boroks Faust +2
HAMM06 Zwergenwerfer +3
HAMM07 Hammer der Blitze +3
HAMM08 Kriegshammer +2
HAMM09 Crom Faeyr +5
HAMM10 Runenhammer +4
HAMM11 Runenhammer +5
HAMM12 Kriegshammer +3
HAMM13 Hammer der Morgenröte +1
HELM03 Helm des Ruhmes (des Edlen)
HELM04 Abwehrhelm (des Friedens)
HELM05 Infravisionshelm
HELM06 Helm zum Schutz vor Bezauberung
HELM07 Helm von Balduran
HELM16 Intelligenzhelm
HELM17 Todesschädel
HELM18 Ionenstein, perlmuttfarben
HELM19 Ionenstein, mattrosa
HELM20 Ionenstein, hellgrün
HELM21 Drachenhelm
HELM23 Ionenstein, golden
HELM24 Ionenstein, Obsidian
HELM25 Ionenstein, silbern
HELM26 Ionenstein, lavendelfarben
HELM27 Ionenstein, bronzen
HELM28 Stirnreif von Nesseril
HELM30 Diebeskapuze
HELM31 Felshelm
HELM32 Felshelm (verbessert)
HELM34 Ionenstein, Wong-Feis
HELM35 Spiegelhelm
HELMNOAN Unablegbarer Helm ohne Animation
KUOBOLT Kuo Toa Bolzen
LEAT02 Lederwams +1
LEAT03 Beschützer der Zweiten +2
LEAT05 Beschlagener Wams +1
LEAT06 Geschoß anziehend +2 (verfl.)
LEAT07 Beschlagener Wams +2
LEAT08 Schattenrüstung +3
LEAT09 Karajahs +3
LEAT10 Lederrüstung
LEAT11 Lederwams +2
LEAT12 Lederwams +3
LEAT13 Haut des Ghuls +4
LEAT14 Geschenk der Nacht +5
LEAT16 Ork'sche Lederrüstung +3
LEAT17 Tiefster Nacht +4
LEAT18 Rüstung der Viper +5
LEAT19 Schattendrachen Schuppen +6
LEAT20 Aegers Haut +3
LEAT21 Waffe des Fleisches +5
LEAT23 Rüstung der Dornen +6
LEAT24 Großmeister +6
LEAT25 Raue Lederrüstung +2
LOPOTN20 Lothanders Gegengift
MAGE05 Edventars Geschenk
MDK2BULL Kugel
MDK2RING Große Kanone
MISC3A Buch der Zahllosen Zauber
MISC3D Goldene Löwenstattuete
MISC3E Schwarze Spinnenstatuette
MISC3F Jadehund
MISC3H Schmetterhorn
MISC3I Silbernes Odins-Horn
MISC3J Bronzenes Odins-Horn
MISC3K Eisernes Odins-Horn
MISC3L Horn der Stille
MISC3M Streitharfe
MISC3N Azlaers Harfe
MISC3O Methilds Harfe
MISC3P Identifizierungsbrille
MISC3T Mondhundstatuette
MISC48 Idol
MISC78 Einladung
MISCBC Schwarzschnitter +3
MONHP1 Mindest-TP-Amulett
NEBDAG Nebs widerl. Schnitter +2
NEBELT01 Adoys Gürtel
NERING01 Rilsas Ring
NPARM Jansens Abenteurerkleidung
NPBOW Kurzbogen +2 von Arvoreen
NPCHAN Kettenhemd der Corthalas +3
NPCLCK Umhang des Hochwaldes
NPMISC2 Jansens Techno...
NPPLAT Prunkharnisch der Firecams +1
NPSHLD Schild der Delryns +1
NPSTAF Stab des Hochwaldes +2
NPSW01 Kurzschwert von Arvoreen +2
NPSW02 Yoshimos +1
NPSW03 Geheiligter Rächer +2
NPSW04 Katana der Corthalas +2
NPSW05 Entropie +2
NPSW06 Chaosklinge +2
OHAMUL13 Arkions Blutsteinamulett
OHAROW50 Pfeile +4
OHBBLUN1 Marduuks Hammer +3
OHBBRAC1 Vollstreckerarmschienen
OHBCLCK1 Umhang des Lich
OHBDAGG1 Verzierter Dolch
OHBOLT50 Bolzen +4
OHBRING1 Stannel Eibors Ring
OHBRING2 Ring der Familie Dal
OHBSHLD1 Kazrahs Schild +4
OHBSTAF1 Stirvs Zügler +2
OHDART50 Wurfpfeil +2
OHDART51 Wurfpfeil +3
OHDPOTN1 Trank der Hellsicht
OHDSW2HA Abgrundklinge
OHDSW2HB Abgrundklinge
OHDSW2HC Abgrundklinge
OHDSW2HD Abgrundklinge
OHDWAND1 Stab des Glitzerstaubs
OHNAMUL1 Talisman des Herdfeuers
OHNAMUL2 Halskette mit Holzpferd
OHNHAMM1 Der Ziegel +2
OHNHELM1 Thayanischer Stirnreif
OHNPOTN1 Grüner Drachentrank
OHNROBE1 Robe des Goodman Hayes
OHNROBE2 Robe der Anrufung
OHNROBE3 Tunika des Blindeye
OHNSHLD1 Schild des Fyrus Khal +2
OHNSLNG1 Wilde Schleuder +1
OHNWAND1 Stab der Peitschen
OHRAMUL1 Brosche der wandernden Klingen
OHRAX1H1 Hojars Ruhm +1
OHRBELT1 Ochsenschwanzgürtel
OHRBELT2 Gürtel der geringen Unverwundbarkeit
OHRBOOT1 Nachtwandler
OHRBRAC1 Handschuhe des Aln Zekk
OHRCLCK1 Kapuze der Sterne
OHRCLCK2 Umhang der unfehlbaren Schläge
OHRCLCK3 Umhang der Buße
OHRCLCK4 Umhang des Dunklen Mondes
OHRING12 Nemphres Onyxring
OHRING16 Engelshautring von Angel der Katze
OHRINGWI Reichweitenring
OHRRING1 Ring der Verdopplung
OHRSLNG1 Wolfsschleuder +2
OHRSW1H1 Falkenblick +2
OHSW1H53 Ninjatō +2
OHSW1H54 Ninjatō +3
PALHELM Helm des Edlen +1
PLAT02J Ka'rashurs Herz
PLAT05 Prunkharnisch +1
PLAT06 Ankheg Panzer +2
PLAT08 Die prakt. Verteidigung +3
PLAT10 Plattenpanzer +1
PLAT11 Delvers +2
PLAT12 Verdammnis +3
PLAT13 Gorgonen +4
PLAT15 Stolz der Legion +2
PLAT16 Rüstung des Hirsches +3
PLAT17 T'rahcies +5 (verfl.)
PLAT18 Rote Drachenschuppen +4
PLAT19 Prunkharnisch +2
PLAT20 Blaue Drachenschuppen +4
PLAT21 Enkidus +3
PLAT22 Shuruppaks +5
PLAT24 Das Magmabollwerk +2
POTN02 Feuerschutz-Trank
POTN03 Trank der Hügelriesenstärke
POTN04 Trank der Frostriesenstärke
POTN05 Trank der Feuerriesenstärke
POTN06 Trank der Wolkenriesenstärke
POTN07 Trank der Sturmriesenstärke
POTN08 Heiltrank
POTN09 Helden-Trank
POTN10 Unsichtbarkeits-Trank
POTN11 Unverwundbarkeits-Trank
POTN12 Trank der Steinriesenstärke
POTN14 Schnelligkeitsöl
POTN15 Roter Trank
POTN17 Heilungselixier
POTN18 Absorbtions-Trank
POTN19 Wendigkeits-Trank
POTN20 Gegengift
POTN21 Trank der Klarheit
POTN22 Trank des Widerstands gg. Kälte
POTN24 Abwehr-Trank
POTN26 Explosions-Trank
POTN27 Trank des Feuerodems
POTN28 Trank der Lebenskraft
POTN29 Trank der Schöpferkraft
POTN30 Infravisions-Trank
POTN31 Trank der Geschützheit
POTN33 Magiebabwehr-Trank
POTN34 Magiewiderstands-Trank
POTN35 Trank des magischen Schildes
POTN36 Trank der Meisterdiebeskunst
POTN37 Konzentrations-Trank
POTN38 Trank der Spiegelaugen
POTN39 Wahrnehmungs-Trank
POTN41 Trank der Macht
POTN42 Regenerationstrank
POTN43 Trank der Einsicht
POTN45 Trank der Freiheit
POTN46 Trank der Steinform
POTN52 Heiltrank, konzentriert
POTN55 Heiltrank, extrastark
POTN60 Trank der Überzeugungskraft
POTN99 Blendpulver
PSTAFM0 Narbucchads Untergang +4
PSTAFM0B Narbucchads Untergang +3
PSTAFM0C Narbucchads Untergang +2
PSTAFM0D Narbucchads Untergang +1
PSTAFM0E Narbucchads Untergang +1
PSTAFM1 Narbucchads Untergang +5
PSTAFM2 Narbucchads Untergang
QUIVER01 Immervoller Köcher +1
QUIVER02 Immervolle Bolzenschachtel +1
QUIVER03 Immervoller Köcher +2
QUIVER04 Immervolle Bolzenschachtel +2
QUIVER05 Immervoller Beutel +1
QUIVER06 Immervoller Beutel +2
RAKRING Rakshasa-Ring
RING02 Feuerschutzring
RING03 Ring der Tierfreundschaft
RING04 Ungeschicklichkeitsring
RING05 Ring der Unsichtbarkeit
RING06 Schutzring +1
RING07 Schutzring +2
RING08 Zauberring
RING09 Ring der Handlungsfreiheit
RING19MA Sashensters Rubinring
RING20 Energiering (Der Sieger)
RING21 Infravisionsring
RING22 Ring der Heiligkeit (von Sune)
RING23 Tölpelring
RING26 Dschinniring
RING27 Ring der Feuerbeherrschung
RING28 Ring der Luftbeherrschung
RING29 Ring der Erdbeherrschung
RING30 Beeinflussungsring
RING31 Regenerationsring
RING33 Rammbockring
RING34 Zauberwende-Ring
RING35 Ring der Dietriche
RING36 Ring des Sechsten Sinnes
RING39 Ring von Gaxx
RING40 Ring der Klugheit
RING41 Schutzring +3
RING43 Eichenring
RING44 Herzholzring
RING46 Gegengiftring
RING47 Der Eisendorn
RINGITF Batalistas Passierschein
RINGPICO Ring der Erdbeherrschung
RODS01 Zepter der Absorbtion
RODS02 Stab der herrschaftlichen Macht
RODS03 Zepter der Auferstehung
RODS04 Zerschmett. Zepter +3
RODS05 Zepter des Schreckens +3
RODS06 Aufhebungszepter
ROSSRING Edventars Geschenk
RSBOOT Rasaads Stiefel
RSBRAC Schimmernde Bänder
SCRL03 Schriftrolle: Schutz vor Säure
SCRL04 Schriftrolle: Schutz vor Kälte
SCRL05 Schriftrolle: Schutz vor Elektrizität
SCRL06 Schriftrolle: Schutz vor Feuer
SCRL07 Schriftrolle: Schutz vor Magie
SCRL08 Schriftrolle: Schutz vor Gift
SCRL09 Schriftrolle: Schutz vor Untoten
SCRL10 Verfluchte Schriftrolle: Schwäche
SCRL11 Verfluchte Schriftrolle: Ungeschicklichkeit
SCRL12 Verfluchte Schriftrolle: Torheit
SCRL13 Verfluchte Schriftrolle: Hässlichkeit
SCRL14 Verfluchte Schriftrolle: Monster herbeirufen
SCRL15 Schriftrolle: Schutz vor Versteinerung
SCRL16 Verfluchte Schriftrolle: Versteinerung
SCRL17 Verfluchte Schriftrolle: Gebrechen
SCRL18 Verfluchte Schriftrolle: Dummheit
SCRL1B Schriftrolle: Agannazars sengender Strahl
SCRL1C Schriftrolle: Berührung eines Ghuls
SCRL1D Schriftrolle: Hellsehen
SCRL1E Schriftrolle: Magie bannen
SCRL1F Schriftrolle: Flammenpfeil
SCRL1G Schriftrolle: Feuerball
SCRL1H Schriftrolle: Hast
SCRL1I Schriftrolle: Personen festhalten
SCRL1J Schriftrolle: Unsichtbarkeit, 3m Radius
SCRL1K Schriftrolle: Blitzstrahl
SCRL1L Schriftrolle: Monster herbeirufen I
SCRL1M Schriftrolle: Unauffindbarkeit
SCRL1N Schriftrolle: Schutz vor normalen Geschossen
SCRL1O Schriftrolle: Verlangsamen
SCRL1P Schriftrolle: Schädelfalle
SCRL1Q Schriftrolle: Vampirgriff
SCRL1R Schriftrolle: Gespensterform
SCRL1S Schriftrolle: Schreckenszauber
SCRL1T Schriftrolle: Geisterhafte Rüstung
SCRL1U Schriftrolle: Verwirrung
SCRL1V Schriftrolle: Dimensionstor
SCRL1X Schriftrolle: Eissturm
SCRL1Y Schriftrolle: Erweiterte Unsichtbarkeit
SCRL1Z Schriftrolle: Kleinere Kugel der Unverwundbarkeit
SCRL2A Schriftrolle: Monster herbeirufen II
SCRL2B Schriftrolle: Steinhaut
SCRL2D Schriftrolle: Tote beleben
SCRL2E Schriftrolle: Todeswolke
SCRL2F Schriftrolle: Kältekegel
SCRL2G Schriftrolle: Monster herbeirufen III
SCRL2H Schriftrolle: Phantomtor
SCRL2K Brief
SCRL2L Brief
SCRL2M Brief
SCRL2R Brief
SCRL3F Sarevoks Tagebuch
SCRL3G Schriftrolle: Wortloses Zaubern
SCRL3H Schriftrolle: Schutz vor Bösem
SCRL3Z Gorions Schriftrolle
SCRL56 Schriftrolle: Schwere Wunden heilen
SCRL58 Schriftrolle: Handlungsfreiheit
SCRL59 Schriftrolle: Gift neutralisieren
SCRL5A Schriftrolle: Geistige Beherrschung
SCRL5B Schriftrolle: Koordinierte Verteidigung
SCRL5C Schriftrolle: Schutz vor Blitzen
SCRL5D Schriftrolle: Schutz vor Bösem (r=3m)
SCRL5E Schriftrolle: Vereinte Kräfte
SCRL5F Schriftrolle: Chaotische Befehle
SCRL5G Schriftrolle: Fluch bannen
SCRL5H Schriftrolle: Gefühl
SCRL5I Schriftrolle: Großer Malison
SCRL5J Schriftrolle: Otilukes elastische Kugel
SCRL5K Schriftrolle: Geister-/Seelenrüstung
SCRL5L Schriftrolle: Andere verwandeln
SCRL5M Schriftrolle: Selbstverwandlung
SCRL5N Schriftrolle: Beherrschung
SCRL5O Schriftrolle: Monster festhalten
SCRL5P Schriftrolle: Chaos
SCRL5Q Schriftrolle: Schwachsinn
SCRL5T Schriftrolle: Schutz vor Elektrizität
SCRL5U Schriftrolle: Gespiegeltes Ebenbild
SCRL5X Schriftrolle: Großer Malison
SCRL5Y Schriftrolle: Großer Malison
SCRL61 Schriftrolle: Kritische Wunden heilen
SCRL62 Schriftrolle: Flammenschlag
SCRL63 Schriftrolle: Tote erwecken
SCRL66 Schriftrolle: Schmieren
SCRL67 Schriftrolle: Panzer
SCRL68 Schriftrolle: Brennende Hände
SCRL69 Schriftrolle: Personen bezaubern
SCRL6D Schriftrolle: Vertrauten finden
SCRL6E Schriftrolle: Wort der Macht: Schlaf
SCRL6G Schriftrolle: Geringere Zauberabwehr
SCRL6H Schriftrolle: Schutz vor Feuer
SCRL6I Schriftrolle: Schutz vor Kälte
SCRL6J Schriftrolle: Zauberstoß
SCRL6K Schriftrolle: Illusion entdecken
SCRL6L Schriftrolle: Untote festhalten
SCRL6M Schriftrolle: Verzauberte Waffe
SCRL6O Schriftrolle: Geheimes Wort
SCRL6P Schriftrolle: Geringerer Kettenzauber
SCRL6Q Schriftrolle: Teleportationsfeld
SCRL6R Schriftrolle: Spinnenbrut
SCRL6S Schriftrolle: Immunität gegen Zauber
SCRL6T Schriftrolle: Schutz vor Normalen Waffen
SCRL6U Schriftrolle: Bresche
SCRL6V Schriftrolle: Resistenz senken
SCRL6W Schriftrolle: Orakel
SCRL6X Schriftrolle: Niederen Feuerelementar beschwören
SCRL6Y Schriftrolle: Schutz vor Säure
SCRL6Z Schriftrolle: Phantomklinge
SCRL70 Schriftrolle: Sprühende Farben
SCRL71 Schriftrolle: Blindheit
SCRL72 Schriftrolle: Freundschaft
SCRL75 Schriftrolle: Identifizieren
SCRL76 Schriftrolle: Infravision
SCRL77 Schriftrolle: Magisches Geschoß
SCRL79 Schriftrolle: Schild
SCRL7B Schriftrolle: Niederen Luftelementar beschwören
SCRL7C Schriftrolle: Niederen Erdelementar beschwören
SCRL7D Schriftrolle: Geringere Zauber zurückwerfen
SCRL7E Schriftrolle: Unsichtbarer Pirscher
SCRL7F Schriftrolle: Kugel der Unverwundbarkeit
SCRL7G Schriftrolle: Tensers Umwandlung
SCRL7H Schriftrolle: Fleisch zu Stein
SCRL7I Schriftrolle: Todeszauber
SCRL7J Schriftrolle: Schutz vor mag. Energie
SCRL7K Schriftrolle: Ablenkung
SCRL7L Schriftrolle: Magie durchdringen
SCRL7M Schriftrolle: Wahrer Blick
SCRL7O Schriftrolle: Schutz vor mag. Waffen
SCRL7P Schriftrolle: Wort der Macht: Stille
SCRL7Q Schriftrolle: Verbesserte Hast
SCRL7R Schriftrolle: Tödlicher Nebel
SCRL7S Schriftrolle: Kugelblitz
SCRL7T Schriftrolle: Auflösung
SCRL7U Schriftrolle: Notfall
SCRL7V Schriftrolle: Zauberabwehr
SCRL7W Schriftrolle: Lindwurmruf
SCRL7X Schriftrolle: Feuerelementar beschwören
SCRL7Y Schriftrolle: Luftelementar beschwören
SCRL7Z Schriftrolle: Erdelementar beschwören
SCRL80 Schriftrolle: Schockgriff
SCRL81 Schriftrolle: Schlaf
SCRL82 Schriftrolle: Kalte Hand
SCRL83 Schriftrolle: Farbkugel
SCRL84 Schriftrolle: Entzug von Lebenskraft
SCRL85 Schriftrolle: Verschwimmen
SCRL86 Schriftrolle: Böses entdecken
SCRL87 Schriftrolle: Unsichtbares entdecken
SCRL89 Schriftrolle: Horror
SCRL8A Schriftrolle: Aaskriecher beschwören
SCRL8B Schriftrolle: Nishruu beschwören
SCRL8C Schriftrolle: Stein zu Fleisch
SCRL8D Schriftrolle: Zauber zurückwerfen
SCRL8E Schriftrolle: Schutz vor den Elementen
SCRL8F Schriftrolle: Projiziertes Ebenbild
SCRL8G Schriftrolle: Rubinroter Strahl der Aufhebung
SCRL8H Schriftrolle: Khelbens Parierende Peitsche
SCRL8I Schriftrolle: Caco-Scheusal
SCRL8J Schriftrolle: Schutzmantel
SCRL8L Schriftrolle: Kettenzauber
SCRL8M Schriftrolle: Chaossphäre
SCRL8N Schriftrolle: Spätzündender Feuerball
SCRL8O Schriftrolle: Finger des Todes
SCRL8P Schriftrolle: Regenbogenstrahlen
SCRL8Q Schriftrolle: Wort der Macht: Betäubung
SCRL8R Schriftrolle: Mordenkainens Schwert
SCRL8S Schriftrolle: Ifrit beschwören
SCRL8T Schriftrolle: Dschinn beschwören
SCRL8U Schriftrolle: Hakeashar beschwören
SCRL8V Schriftrolle: Untote befehligen
SCRL8W Schriftrolle: Massenunsichtbarkeit
SCRL8X Schriftrolle: Zauberschild
SCRL8Y Schriftrolle: Schutz vor Energie
SCRL8Z Schriftrolle: Abbild
SCRL90 Schriftrolle: Unsichtbarkeit
SCRL91 Schriftrolle: Klopfen
SCRL92 Schriftrolle: Gesinnung erkennen
SCRL93 Schriftrolle: Glück
SCRL94 Schriftrolle: Furcht bannen
SCRL95 Schriftrolle: Melfs Säurepfeil
SCRL96 Schriftrolle: Spiegelbild
SCRL97 Schriftrolle: Stinkende Wolke
SCRL98 Schriftrolle: Stärke
SCRL99 Schriftrolle: Netz
SCRL9A Schriftrolle: Zauberschutz durchdringen
SCRL9B Schriftrolle: Scheusal beschwören
SCRL9C Schriftrolle: Verbesserter Schutzmantel
SCRL9D Schriftrolle: Zauberauslöser
SCRL9E Schriftrolle: Flammende Wolke
SCRL9F Schriftrolle: Symbol: Furcht
SCRL9G Schriftrolle: Abi-Dalzims Abscheuliche Austrocknung
SCRL9H Schriftrolle: Irrgarten
SCRL9J Schriftrolle: Wort der Macht: Blindheit
SCRL9L Schriftrolle: Zauberfalle
SCRL9M Schriftrolle: Zauberschlag
SCRL9N Schriftrolle: Tor
SCRL9P Schriftrolle: Absolute Immunität
SCRL9Q Schriftrolle: Kombinierter Notfall
SCRL9R Schriftrolle: Zeitstopp
SCRL9S Schriftrolle: Einkerkerung
SCRL9T Schriftrolle: Meteorschwarm
SCRL9U Schriftrolle: Wort der Macht: Tod
SCRL9V Schriftrolle: Schrei der Todesfee
SCRL9W Schriftrolle: Energieentzug
SCRL9X Schriftrolle: Schwarze Klinge der Verdammnis
SCRL9Y Schriftrolle: Gestaltwandlung
SCRL9Z Schriftrolle: Freiheit
SCRLA1 Schriftrolle: Zauberauge
SCRLA2 Schriftrolle: Taubheit
SCRLA3 Schriftrolle: Glitzerstaub
SCRLA4 Schriftrolle: Begrenzter Wunsch
SCRLA5 Schriftrolle: Melfs Magische Meteoriten
SCRLA6 Schriftrolle: Alp
SCRLA7 Schriftrolle: Magie zerstören
SCRLA8 Schriftrolle: Ansteckung
SCRLAI Schriftrolle: Strahl der Schwächung
SCRLAJ Schriftrolle: Fernsicht
SCRLAK Schriftrolle: Fluch brechen
SCRLAL Schriftrolle: Sonnenfeuer
SCRLAM Schriftrolle: Symbol: Tod
SCRLAN Schriftrolle: Symbol: Betäubung
SCRLAO Schriftrolle: Symbol: Tod
SCRLAP Schriftrolle: Symbol: Betäubung
SCRLAQ Schriftrolle: Fernsicht
SCRLAR Schriftrolle: Sonnenfeuer
SCRLB1 Schriftrolle: Bigbys geballte Faust
SCRLB2 Schriftrolle: Bigbys zermalmende Hand
SCRLB4 Schriftrolle: Wunsch
SCRLJALA Schriftrolle: Geas aufheben
SCRLPET Schriftrolle: Stein zu Fleisch
SCRLZHA Schriftrolle
SCRLZZ Schriftrolle: Kuh beschwören
SHAMMR Geisterhammer
SHAMMR2 Geisterhammer
SHAMMR3 Geisterhammer
SHLD02 Kleiner Schild +1
SHLD02P Großer Schild von hoher Qualität
SHLD03P Mittlerer Schild von hoher Qualität
SHLD04 Mittlerer Schild +1
SHLD05P Corvyrs Segen
SHLD06 Langschild +1
SHLD07 Schild +1/+4 gg. Geschosse
SHLD07A Schild der fallenden Sterne +1
SHLD07P Sartessas Rache +1
SHLD08P Tarlocs Vorsorge +1
SHLD09P Schild der Hingabe +1
SHLD17 Tartsche +1
SHLD19 'Großer Schild' +2
SHLD19A Pellans Schild +2
SHLD20 Kiels Tartsche
SHLD21 Drachenschuppen +2
SHLD22 Wächter +4
SHLD23 Festungsschild +3
SHLD23A Festungsschild +3
SHLD24 Reflektierender Schild +1
SHLD24A Reflektierender Schild +1
SHLD25 Schild der Harmonie +2
SHLD26 Schild der Verlorenen +2
SHLD26A Schild der Verlorenen +2
SHLD27 Gnadenretter +3
SHLD27A Gnadenretter +3
SHLD28 Kleiner Schild +2
SHLD29 Mittlerer Schild +2
SHLD31 Schwarzstahl +4
SHLD31A Gorms Arm +3 / Schwarzstahlschild +4
SHLD32 Schild der Rechtschaffenheit +4
SHLD33 Buckleys Tartsche
SLNG02 Schleuder +1
SLNG03 Schleuder +3
SLNG04 Schleuder +2
SLNG05 Schleuder +3, Arlas Drachenbann
SLNG06 Schleuder +4, von Arvoreen
SLNG07 Schleuder +2, zielsuchende
SLNG08 Schleuder +4, Erinnye-
SLNG09 Schleuder +5, Erinnye-
SLNG11 Schleuder der unfehlbaren Treffsicherheit +1
SPER02 Speer +1
SPER03 Wendespeer +3 (verfl.)
SPER05 Speer +2
SPER06 Speer +3
SPER07 Einhornspeer +2
SPER08 Aufspießer +3
SPER09 Halycon +1
SPER10 Speer des Verdorrens +4
SPER11 Ixils Nagel +4
SPER12 Ixils Dorn +6
STAF02 Kampfstab +1
STAF05 Schlagstecken +3
STAF06 Stab-Streitkolben +2
STAF07 Stabsspeer +2
STAF08 Kampfstab 'Aules Stab' +3
STAF09 Stab der Beherrschung +2
STAF10 Heilstecken +1
STAF11 Stab der Magister +1
STAF12 Stab der Macht +2
STAF13 Gewitterstecken +2
STAF14 Stecken der Wälder +4
STAF15 Luftstecken +2
STAF16 Erdstecken +2
STAF17 Feuerstecken +2
STAF18 Kampfstab +2
STAF19 Klerikerstecken +3
STAF20 Rynns Stab +4
STAF21 Widderstecken +4
STAF22 Widderstecken +6
STAF23 Schlangenschaft +2
STAF25 Der Verknöcherer
STAFN1 Neeras Stab +1
STARDART Wurfpfeil +5
SW1H02 Bastardschwert +1
SW1H03 Bastardschwert Kondar +1/3
SW1H05 Langschwert +1
SW1H06 Rancor +2
SW1H08 Kurzschwert +1
SW1H10 Kurzschwert der Heimtücke +3
SW1H15 Drizzts Frostbrand +3
SW1H16 Drizzts Verteidiger +3
SW1H22 Krummsäbel +1
SW1H23 Rashads Klaue +2
SW1H24 Flammenzunge +1/+n
SW1H25 Kundane +2
SW1H26 Ilbratha +1
SW1H27 Arabanes Schwert +2
SW1H28 Gurgelschlitzer +4
SW1H29 Kurzschwert +2
SW1H30 Belm +2
SW1H31 Tagesstern +2/+4
SW1H32 Drachentöter +2
SW1H33 Ras +2 (tanzendes Schw.)
SW1H33A Ras, das tanzende Schwert +2
SW1H33C Ras, das tanzende Schwert +2
SW1H34 Albruin +1
SW1H35 Adjatha der Trinker +2
SW1H36 Namarra +2
SW1H37 Taragarth +1
SW1H38 Jhor der Aderlasser +2
SW1H39 Klinge der Versengens +3
SW1H40 Rosenklinge +3
SW1H41 Langschwert +2
SW1H42 Bastardschwert +2
SW1H45 Malakar +2
SW1H47 Wakizashi +1
SW1H49 Ninja-To +1
SW1H50 Shazzellim +1
SW1H51 Göttliche Rage +3
SW1H52 Krummsäbel +3
SW1H53 Flammenschwert +1
SW1H54 Der Ausgleicher +3
SW1H54A Heft des Ausgleichers
SW1H54B Klinge des Ausgleichers
SW1H54C Knaufjuwel des Ausgleichers
SW1H55 Katana +1
SW1H58 Kurzschwert des Mask +4
SW1H59 Kurzschwert des Mask +5
SW1H60 Angurvadal +4
SW1H61 Angurvadal +5
SW1H62 Feindbann +3
SW1H63 Feindbann +5
SW1H64 Läuterer +4
SW1H65 Läuterer +5
SW1H66 Ninja-To +4, Yamato
SW1H67 Ninja-To +4, Usonos
SW1H68 Ninja-To +4, Spektralfeuer
SW1H68A Spektralfeuer +4
SW1H68C Spektralfeuer +4
SW1H69 Ninja-To +5, Spektralfeuer
SW1H69C Spektralfeuer +5
SW1H70 Hindos Verdammnis +3
SW1H71 Hindos Verdammnis +4
SW1H72 Bastardschwert +3
SW1H73 Langschwert +3
SW1H74 Kurzschwert +3
SW1H75 Katana +3
SW1H77 Der Beantworter +4
SW1H78 Drusus +1
SW1H79 Harrower +1, +3 gegen Untote
SW1HSEEK Suchendes Schwert
SW1HWK Sonnenseelenstrahl
SW2H02 Zweihänder +1
SW2H03 Berserkerschwert +3 (verfl.)
SW2H07 Schnitter +3
SW2H07A Kante der Welt +3
SW2H08 Seelenschnitter +4
SW2H09 Kriegsklinge +4
SW2H10 Carsomyr +5
SW2H11 Zweihänder +2
SW2H12 Flamme des Nordens +2
SW2H14 Lilarcor +3
SW2H15 Silberschwert +3
SW2H15A Silbergriff
SW2H16 Chaosschwert +2
SW2H17 Gram +5
SW2H18 Gram +5
SW2H19 Carsomyr +6
SW2H20 Zweihänder +3
SW2H21 Psi-Klinge +5
SW2H22 Goldgräber +1
SW2HD1 Rancor +1
SW2HDEAT Zweihänder / Seelenschnitter +4
TOME01 Leitfaden d. Golemkonstruktion
VISPLAT2 Mithril-Prunkharnisch +2
WA2AMU Amulett der Sinnsaten
WA2DAK Dak'kons Zertklinge +2
WA2HALB Harmonium +3
WA2HARP Pandämoniumharfe
WA2HELM Vhailors Helm
WA2PLAT Baldurans +2
WA2RING Ring der Gnadentöter
WA2ROBE Vecnas Robe
WA2S1H Baldurans +2
WA2SHIEL Baldurans Schild +3
WAAXE Hrothgars Axt +3
WAFLAIL Osthafens Verteidiger +3
WAMACE Jerrods +2/+5
WAND02 Stab der Furcht
WAND03 Stab der magischen Geschosse
WAND04 Stab der Lähmung
WAND05 Stab des Feuers
WAND06 Stab des Frostes
WAND07 Stab der Blitze
WAND08 Stab des Schlafes
WAND09 Stab der Verwandlung
WAND10 Stab der Monsterherbeirufung
WAND11 Stab des Himmels
WAND12 Stab der Überraschungen
WAND13 Stab der Todeswolke
WAND14 Netzsack
WAND15 Stab der Zauberlehrlinge
WAND16 Trank des Eisstaubs
WAND17 Trank des Eisstaubs
WAND18 Stecken des Zauberschlags
WAND19 Fluchstecken
WAND99 Stab der magischen Geschosse
WANINJA Ninja-To +3, Scharlachrotes
WAS2H Jorils Dolch +3
WASLING Schleuder +5, Everards
WASPEAR Kuldaharspeer +3
WASTAFF Arundels Stecken +3
WASTAR Everards Morgenstern +2
WAWAK Wakizashi +3, Kachikos
XBOW02 Schwere Armbrust +1
XBOW03 Schwere Armbrust, Scharfschützen
XBOW05 Leichte Armbrust +1
XBOW06 Leichte Armbrust +1, Schnellschuss
XBOW07 Schwere Armbrust +2
XBOW08 Schwere Armbrust +3, Riesenhaar-
XBOW09 Leichte Armbrust +2
XBOW10 Leichte Armbrust +3, Necaradans
XBOW12 Leichte Armbrust, Blitzbombenwerfer
XBOW13 Leichte Armbrust +4 der Heimsuchung
XBOW14 Schwere Armbrust +1 des Versengens
XBOW15 Leichte Armbrust +4, Feuerzahn
XBOW16 Leichte Armbrust +5, Feuerzahn
XBOW17 Schwere Armbrust +3
XBOW18 Leichte Armbrust +3
XZARCLCK Robe des bösen Erzmagiers
`;

/**
 * Übersetzung nach englischem Namen für Gegenstände, deren Code die deutsche Liste nicht führt (Standardwaffen,
 * Edelsteine, Halsketten, benannte Waffen u. a.). Gilt für jeden Code mit diesem englischen Namen, auch für Varianten
 * und Aliase. Format: "English|Deutsch". Von Hand übersetzt und abgesegnet, nicht aus dem Spiel gelesen.
 */
const BY_ENGLISH = `
A Historical Treatise of Dragonspear Castle|Eine historische Abhandlung über Burg Drachenspeer
A Note from Mazzy Fentan|Eine Notiz von Mazzy Fentan
A Philosophical Treatise on the Nature of Lichdom|Eine philosophische Abhandlung über das Wesen des Lichtums
A Pile of Gravel|Ein Haufen Kies
Abazigal's Wardstone|Abazigals Schutzstein
Abela the Nymph|Abela die Nymphe
Acorn of Yarrow|Eichel von Yarrow
Acorns|Eicheln
Activation Stone|Aktivierungsstein
Adamantine Dust|Adamantitstaub
Aegis Fang|Aegis Fang
Aerie's Baby|Aeries Baby
Aerie's Body|Aeries Leiche
Agathor's Near-Universal Solvent|Agathors beinahe universelles Lösungsmittel
Agni Mani Necklace|Agni-Mani-Halskette
Air Elemental Statue|Luftelementar-Statue
Air Library Note|Notiz der Luftbibliothek
Air Scepter|Luftzepter
Akanna's Journal|Akannas Tagebuch
Albruin +1|Albruin +1
Algernon's Cloak|Algernons Umhang
Alorgoth's Journal|Alorgoths Tagebuch
Alveus Note 01|Alveus-Notiz 1
Alveus Note 02|Alveus-Notiz 2
Alveus Note 03|Alveus-Notiz 3
Alveus Note 04|Alveus-Notiz 4
Alveus Note 05|Alveus-Notiz 5
Alveus Note 06|Alveus-Notiz 6
Alveus Note 07|Alveus-Notiz 7
Am-si's Key|Am-sis Schlüssel
Amuana's Bones|Amuanas Knochen
Amulet|Amulett
Anarg's Cup|Anargs Becher
Ancient Armor|Uralte Rüstung
Ancient Key|Uralter Schlüssel
Andar Gem|Andar-Edelstein
Andris's Journal|Andris' Tagebuch
Angel Skin Ring|Engelshautring
Ankheg Shell|Ankheg-Panzer
Ankheg Whistle|Ankheg-Pfeife
Annotated Map|Kommentierte Karte
Anomen's Body|Anomens Leiche
ANTIWEB Amulet|Anti-Netz-Amulett
Aquamarine Gem|Aquamarin
Arcane Scroll of Impactful Doom|Arkane Schriftrolle des wuchtigen Verderbens
Armor of the Hart +3|Rüstung des Hirsches +3
Arrow of Fire|Feuerpfeil
Ashideena +2|Ashideena +2
Autograph|Autogramm
Bag of Holding|Nimmervoller Beutel
Bala's Axe|Balas Axt
Balduran's Logbook|Baldurans Logbuch
Balor's Claw|Balorklaue
Bandit Scalp|Banditenskalp
Bannor's Journal|Bannors Tagebuch
Bard's Gloves|Handschuhe des Barden
Barl's Antidote|Barls Gegengift
Barl's Flail|Barls Flegel
Barrel of Bwoosh!|Fass Bwoosh!
Barrel of Ruby Wine|Fass Rubinwein
Barrel of Wine|Fass Wein
Basilisk Claw|Basiliskenklaue
Bassilus's Holy Symbol|Bassilus' Heiliges Symbol
Bastard Sword|Bastardschwert
Battle Axe +2|Streitaxt +2
Battle Axe|Streitaxt
Battle Standard|Schlachtstandarte
Beastmaster Key|Schlüssel des Tiermeisters
Beating Heart|Schlagendes Herz
Beholder Eye|Betrachterauge
Beljuril|Beljuril
Belladonna Flowers|Tollkirschenblüten
Belladonna|Tollkirsche
Bell|Glocke
Berserk / No such index|Berserker
Bhaal Research|Bhaal-Forschung
Big Gun|Große Kanone
Big Metal Rod|Große Metallstange
Big Metal Unit|Große Metalleinheit
Black Blade of Disaster|Schwarze Klinge des Unheils
Black Opal|Schwarzer Opal
Black Pits Flyer|Flugblatt der Schwarzen Gruben
Blackthorn Bark Cure|Schwarzdorn-Rindenheilmittel
Blade of Searing +3|Klinge des Versengens +3
Blood of a Silver Dragon|Blut eines Silberdrachen
Blood of Quallo's Friend|Blut von Quallos Freund
Blood Red Ioun Stone|Blutroter Ioun-Stein
Blood Wardstone|Blutschutzstein
Bloodied Tunic of Hayes|Blutige Tunika des Hayes
Bloodsoaked Minutes|Blutgetränktes Protokoll
Bloodstone Amulet|Blutsteinamulett
Bloodstone Gem|Blutstein
Bloodstone Ring|Blutsteinring
Blue Dragon Scales|Blaue Drachenschuppen
Blue Globe|Blaue Kugel
Blue Oil|Blaues Öl
Bluestone Necklace|Blausteinhalskette
Bodhi's Black Heart|Bodhis schwarzes Herz
Bolt of Polymorphing|Bolzen der Verwandlung
Bone Dagger|Knochendolch
Bone Wardstone|Knochenschutzstein
Boneblade +4|Knochenklinge +4
Book of Infinite Spells|Buch der Zahllosen Zauber
Book of King Strohm III|Buch von König Strohm III.
Book of Rituals|Buch der Rituale
Boots of the West|Stiefel des Westens
Boots|Stiefel
Boo|Boo
Bottle of Wine|Flasche Wein
Bowl of Water Elemental Control|Schale der Wasserelementarbeherrschung
Bowstring of Gond|Bogensehne des Gond
Bow|Bogen
Bracers|Armschienen
Brage's Body|Brages Leiche
Branson's Key|Bransons Schlüssel
Breath Potion|Atemtrank
Brine Potion|Salzlaketrank
Bronze Pantalettes|Bronzene Pluderhose
Brother Ellraish's Poison|Bruder Ellraishs Gift
Brun's Dead Son|Bruns toter Sohn
Buckler|Tartsche
Bullet|Kugel
Burned-Out Torch|Ausgebrannte Fackel
Bust of Sune|Büste der Sune
Butter Knife of Balduran|Buttermesser des Balduran
Cabinet Key|Schrankschlüssel
Candle|Kerze
Carrion Crawler Egg|Aaskriecher-Ei
Carsomyr +5|Carsomyr +5
Carston's Journal|Carstons Tagebuch
Carston's Note|Carstons Notiz
Casque of Dragomir|Helm des Dragomir
Casque of Entrapment|Helm der Gefangenschaft
Cat Food|Katzenfutter
Cause Critical Wounds|Kritische Wunden verursachen
Cause Serious Wounds|Schwere Wunden verursachen
Cell Key|Zellenschlüssel
Ceremonial Ale|Zeremonienbier
Cernd's Baby|Cernds Baby
Chain Key|Kettenschlüssel
Chain Mail +2|Kettenhemd +2
Chain Mail|Kettenhemd
Chaos Tome|Chaos-Foliant
Chapel Key|Kapellenschlüssel
CHARNAME's Tankard|Krug des CHARNAME
Charred Journal|Verkohltes Tagebuch
Chelak's Body / Chelak's body|Chelaks Leiche
Chest Key|Truhenschlüssel
Chew Toy|Kauspielzeug
Chicken|Huhn
Child's Body|Kinderleiche
Chill Touch|Kalte Hand
Chorster's Head|Chorsters Kopf
Chrysoberyl Gem|Chrysoberyll
Chunk of Illithium Alloy|Brocken Illithium-Legierung
Circlet of Netheril|Stirnreif von Nesseril
Claw of Kazgaroth|Kralle von Kazgaroth
Clay Golem Manual|Tongolem-Handbuch
Clay Golem Page|Tongolem-Seite
Cloak of Balduran|Umhang von Balduran
Cloak of Dragomir|Umhang des Dragomir
Cloak of Protection +2|Schutzumhang +2
Cloak of the Strange Beast|Umhang des seltsamen Tiers
Cloak|Umhang
Club|Keule
Coal|Kohle
Cobalt Moss|Kobaltmoos
Cold Stone|Kalter Stein
Coldhearth Phylactery|Kaltherd-Phylakterium
Collar Bell|Halsbandglocke
Compass Wardstone|Kompass-Schutzstein
Composite Longbow|Kompositbogen
Conjur Ota Servanta|Conjur Ota Servanta
Contact's Note|Notiz des Kontakts
Contaminated Iron|Verseuchtes Eisen
Contract|Vertrag
Control Circlet|Kontrollreif
Cook's Special Dumplings|Spezialknödel des Kochs
Coroniir|Coroniir
Corrupted Tadpoles|Verdorbene Kaulquappen
Corthala Tax Notice|Corthala-Steuerbescheid
Crom Faeyr Scroll|Crom-Faeyr-Schriftrolle
Crusader Pamphlet|Kreuzfahrer-Pamphlet
Crusader Tract|Kreuzfahrer-Traktat
Crystal Mallet|Kristallhammer
Cult Key|Kultschlüssel
Cursed Enchanted Seed|Verfluchter verzauberter Samen
D'Arnisse Signet Ring|D'Arnisses Siegelring
Dagger of Venom|Dolch des Giftes
Dagger|Dolch
Damp Note|Feuchte Notiz
Dancing Lights|Tanzende Lichter
Dark Elven Chain|Dunkelelfen-Kettenhemd
Dark Justice +5|Dunkle Gerechtigkeit +5
Dark Moon Note|Notiz des Dunklen Mondes
Darkfire Bow +4|Dunkelfeuerbogen +4
Darkfire Bow +5|Dunkelfeuerbogen +5
Darkness, 15' Radius|Dunkelheit, 4,5m Radius
Dawn Ring|Ring der Morgenröte
Dawn's Light Symbol|Symbol des Morgenlichts
De'Tranion's Baalor Ale|De'Tranions Baalor-Ale
Dea Vampir Becomos|Dea Vampir Becomos
Dead Cat|Tote Katze
Deck of Many Things|Kartenspiel der vielen Dinge
Deed to the Windspear Hills|Urkunde der Windspeerhügel
Deirex's Gems|Deirex' Edelsteine
Delorna's Spellbook|Delornas Zauberbuch
Delryn Family Ring|Ring der Familie Delryn
Demin's Note|Demins Notiz
Demon Heart|Dämonenherz
Dennaton's Journal|Dennatons Tagebuch
Dennis's Mother's Gong|Gong von Dennis' Mutter
Despana Treasury Key|Schlüssel der Despana-Schatzkammer
Diamond|Diamant
Diary of Carston's Apprentice|Tagebuch von Carstons Lehrling
Diary of Vicross|Tagebuch des Vicross
Dings|Dings
Disintegrated Item|Zersetzter Gegenstand
Distilled Alcohol|Destillierter Alkohol
Djinni Painting|Dschinn-Gemälde
Dog Bones|Hundeknochen
Dog Meat|Hundefleisch
Dog Stew|Hundeeintopf
Doppelganger Wardstone|Doppelgänger-Schutzstein
Draconis's Head|Draconis' Kopf
Dradeel's Recipe Page|Dradeels Rezeptseite
Dradeel's Spellbook|Dradeels Zauberbuch
Dragomir's Respite|Dragomirs Rast
Dragon Claw|Drachenklaue
Dragon Eggs|Drachenier
Dragon Scales|Drachenschuppen
Dragonspear Vault Key|Schlüssel zum Drachenspeer-Gewölbe
Drawbridge Key|Zugbrückenschlüssel
Drow Adamantine Chain +5|Drow-Adamantit-Kettenhemd +5
Drow Bolt +1|Drow-Bolzen +1
Drow Bolt of Sleep|Drow-Bolzen des Schlafes
Drow Bolt of Stunning|Drow-Bolzen der Betäubung
Drow Crossbow of Speed|Drow-Armbrust der Schnelligkeit
Drow Elven Chain +3|Drow-Elfenkettenhemd +3
Drow Flail +3|Drow-Flegel +3
Drow Guard's Key|Schlüssel der Drow-Wache
Drow Halberd +3|Drow-Hellebarde +3
Drow Lance +3|Drow-Lanze +3
Drow Long Sword +3|Drow-Langschwert +3
Drow Scimitar +3|Drow-Krummsäbel +3
Drow Shield +3|Schild der Drow +3
Drow Wardstone|Drow-Schutzstein
Drowbasla|Drowbasla
Duke Eltan's Body|Herzog Eltans Leiche
Durlag's Goblet BG1 / Blood of Quallo's Friend BG2|Durlags Kelch / Blut von Quallos Freund
Dusk Ritual|Abendritual
Dusty Book|Staubiges Buch
Dusty Chicken|Staubiges Huhn
Dwarven Pickaxe +1|Zwergen-Spitzhacke +1
Dwarven Rune Wardstone / Dwarven Rune 1 Wardstone|Zwergenrunen-Schutzstein / Zwergenrunen-Schutzstein 1
Dwarven Rune Wardstone / Dwarven Rune 2 Wardstone|Zwergenrunen-Schutzstein / Zwergenrunen-Schutzstein 2
Edventar's Gift|Edventars Geschenk
Edwin's Amulet|Edwins Amulett
Edwin's Documents|Edwins Dokumente
Efreeti Bottle|Efreeti-Flasche
Elder Brain Blood|Blut des Ältestenhirns
Elminster's Ecologies: Appendix IIIa|Elminsters Ökologien: Anhang IIIa
Elven Chain Mail|Elfenkettenhemd
Elven Holy Water|Elfisches Weihwasser
Elven Priest Stone|Stein des Elfenpriesters
Embarl's Dagger|Embarls Dolch
Emerald|Smaragd
Empty Bottle Case|Leeres Flaschenetui
Empty Breath Potion Flask|Leere Odemtrankflasche
Empty Casket|Leerer Sarg
Empty Potion Bottle|Leere Tränkeflasche
Empty Wineskin|Leerer Weinschlauch
Enchanted Seed|Verzauberter Samen
Energy Blade|Energieklinge
Energy Cells|Energiezellen
Entangle|Verstricken
Equipment and Weapons|Ausrüstung und Waffen
Essence of Clarity|Essenz der Klarheit
Ettin Club +1|Ettin-Keule +1
Ettin Skin Scroll|Ettinhaut-Schriftrolle
Evan's Body|Evans Leiche
Exotic Hide|Exotisches Fell
Eye of Tyr|Auge des Tyr
Eyes of the Beholder|Augen des Betrachters
Eyestalk of an Elder Orb|Augenstiel eines Ältesten Betrachters
Faces of Evil: Volume XIII|Gesichter des Bösen: Band XIII
Faerie Fire|Feenfeuer
Failed Phylactery|Misslungenes Phylakterium
Fairy Dust|Feenstaub
Fake Dragon Eggs (Phaere's)|Falsche Drachenier (Phaeres)
Fake Dragon Eggs (Solaufein's)|Falsche Drachenier (Solaufeins)
Fake Rebel's Heart|Falsches Rebellenherz
Farthing's Dolly|Farthings Püppchen
Feather from a Planetar's Wing|Feder aus dem Flügel eines Planetaren
Feldrak's Poison|Feldraks Gift
Female Body / Raissa's Skin|Weibliche Leiche / Raissas Haut
Festule the Alchemist's Potion|Trank von Festule dem Alchemisten
Fflar's Scabbard|Fflars Scheide
Fil's Summoning Stone|Fils Beschwörungsstein
Fine Bearskin|Feines Bärenfell
Fire Agate Gem|Feuerachat
Fire Library Note|Notiz der Feuerbibliothek
Fire Opal Ring|Feueropalring
Fire Scepter|Feuerzepter
Fire Seed|Feuersamen
Fireshield (Blue)|Feuerschild (Blau)
Fireshield (Red)|Feuerschild (Rot)
Firkraag Prison Key|Schlüssel zu Firkraags Gefängnis
Firkraag's Challenge|Firkraags Herausforderung
First Journal of Jon Irenicus|Erstes Tagebuch des Jon Irenicus
First Stone Fragment|Erstes Steinfragment
Flail Head (Acid)|Flegelkopf (Säure)
Flail Head (Cold)|Flegelkopf (Kälte)
Flail Head (Electric)|Flegelkopf (Elektrizität)
Flail Head (Fire)|Flegelkopf (Feuer)
Flail Head (Poison)|Flegelkopf (Gift)
Flail|Flegel
Flame Arrow|Flammenpfeil
Flame Blade|Flammenklinge
Flame of the North|Flamme des Nordens
Flame Wardstone|Flammenschutzstein
Flamedance Ring|Flammentanzring
Flamethrower|Flammenwerfer
Flaming Fists|Flammende Fäuste
Flaming Long Sword +1|Flammendes Langschwert +1
Flint and Tinder|Feuerstein und Zunder
Flute of the Immaculate Breeze|Flöte der makellosen Brise
Foebane +3|Feindbann +3
Foebane +5|Feindbann +5
Frag Grenade|Splittergranate
Fragmentation Skull|Splitterschädel
Free Action / No such index|Handlungsfreiheit
Free Action|Handlungsfreiheit
Fuernebol Wardstone|Fuernebol-Schutzstein
Full Plate Mail +2|Prunkharnisch +2
Full Plate Mail|Prunkharnisch
Full Wineskin|Voller Weinschlauch
Gaal's Key|Gaals Schlüssel
Galvena's Key|Galvenas Schlüssel
Galvena's Medallion|Galvenas Medaillon
Garnet Gem|Granat
Gauth Eyestalk|Gauth-Augenstiel
Gem Bag|Edelsteinbeutel
Gem of Seeing|Edelstein des Sehens
Gentrus's Hand Mirror|Gentrus' Handspiegel
Gezzthemin's Poison|Gezzthemins Gift
Ghost Effects|Geistereffekte
Ghost Jar|Geisterglas
Ghoul Lord Touch|Berührung des Ghulfürsten
Ghoul Touch|Berührung eines Ghuls
Giant Spider Leg|Riesenspinnenbein
Giant Troll's Head|Kopf des Riesentrolls
Gilded Rope|Vergoldetes Seil
Girdle / No such index|Gürtel
Girdle|Gürtel
Give me a hug.|Umarm mich.
Glittering Beljuril Gemstone|Glitzernder Beljuril-Edelstein
Godsbane|Götterbann
Gold Bust|Goldbüste
Gold Horned Helm|Goldener Hörnerhelm
Gold Necklace|Goldkette
Gold Piece|Goldstück
Gold Ring|Goldring
Gold Statue|Goldstatue
Golden Arm and Leg|Goldener Arm und Bein
Golden Calf Idol|Goldenes-Kalb-Idol
Golden Circlet|Goldener Stirnreif
Golden Goblet of Life|Goldener Kelch des Lebens
Golden Goblet|Goldener Kelch
Golden Leg|Goldenes Bein
Golden Pantaloons|Goldene Pluderhose
Golden Skull|Goldener Schädel
Golden Torso|Goldener Torso
Golem Arm|Golemarm
Golem Brain|Golemhirn
Golem Head|Golemkopf
Golem-Building Book|Buch des Golembaus
Gong Mallet|Gongschlägel
Good Berry|Gute Beere
Grapes|Trauben
Graveyard Key|Friedhofsschlüssel
Greater Lacedon Touch|Berührung des Höheren Lacedon
Greater Restoration / Restoration|Genesung / Wiederherstellung
Green Globe|Grüne Kugel
Greenstone Amulet|Grünsteinamulett
Greenstone Ring|Grünsteinring
Grinning Skull|Grinsender Schädel
Guard Captain's Key|Schlüssel des Wachhauptmanns
Guild House Key|Gildenhausschlüssel
Guril Berries|Guril-Beeren
Haegan's Key|Haegans Schlüssel
Hairband|Haarband
Halberd +3: Backbiter|Hellebarde +3: Rückenbeißer
Halberd|Hellebarde
Halfling's Help|Hilfe des Halblings
Hammer Wardstone|Hammerschutzstein
Handmaiden's Mace|Streitkolben der Dienerin
Handwritten Note|Handgeschriebene Notiz
Hand|Hand
Harm|Leid
Harper Amulet|Harfner-Amulett
Harper Bird|Harfner-Vogel
Harper Pin|Harfner-Anstecknadel
Haste Ring|Hastring
Head of Cotirso|Kopf des Cotirso
Headband of Focus|Stirnband der Konzentration
Headband of the Devout|Stirnband der Frommen
Heart Key|Herzschlüssel
Heart of the Damned|Herz der Verdammten
Heavy Crossbow|Schwere Armbrust
Helm of Defense|Abwehrhelm
Helm of Opposite Alignment|Helm der entgegengesetzten Gesinnung
Helm's Scroll|Helms Schriftrolle
Helmet|Helm
Helshara's Artifact Fragment|Helsharas Artefaktfragment
Hentold's Dagger|Hentolds Dolch
Hephernaan's Ritual Notes|Hephernaans Ritualnotizen
Herdrin's Body|Herdrins Leiche
Hexxat's Amulet|Hexxats Amulett
Hexxat's Coffin|Hexxats Sarg
Hide Armor|Fellrüstung
Hindo's Hand|Hindos Hand
History of Amn|Geschichte von Amn
History of Calimshan|Geschichte von Calimshan
History of Cormyr|Geschichte von Cormyr
History of Dambrath|Geschichte von Dambrath
History of Durpar and Var the Golden / History of Durpar and Var|Geschichte von Durpar und dem goldenen Var / Geschichte von Durpar und Var
History of Estagund|Geschichte von Estagund
History of Gondegal the Lost King / Gondegal the Lost King|Geschichte von Gondegal, dem verlorenen König / Gondegal, der verlorene König
History of Halruaa|Geschichte von Halruaa
History of Luiren|Geschichte von Luiren
History of Sembia|Geschichte von Sembia
History of Shadowdale III|Geschichte des Schattentals III
History of Shadowdale II|Geschichte des Schattentals II
History of Shadowdale IV|Geschichte des Schattentals IV
History of Shadowdale IX|Geschichte des Schattentals IX
History of Shadowdale I|Geschichte des Schattentals I
History of Shadowdale VIII|Geschichte des Schattentals VIII
History of Shadowdale VII|Geschichte des Schattentals VII
History of Shadowdale VI|Geschichte des Schattentals VI
History of Shadowdale V|Geschichte des Schattentals V
History of Shadowdale XIII|Geschichte des Schattentals XIII
History of Shadowdale XII|Geschichte des Schattentals XII
History of Shadowdale XI|Geschichte des Schattentals XI
History of Shadowdale X|Geschichte des Schattentals X
History of Tethyr|Geschichte von Tethyr
History of the Bell in the Depths|Geschichte der Glocke in der Tiefe
History of the Chosen of Mystra|Geschichte der Auserwählten der Mystra
History of the Dales and the Elven Court|Geschichte der Täler und des Elfenhofs
History of the Dead Three|Geschichte der Toten Drei
History of the Dragon Coast|Geschichte der Drachenküste
History of the Drow II|Geschichte der Drow II
History of the Drow I|Geschichte der Drow I
History of the Fateful Coin|Geschichte der schicksalhaften Münze
History of the Imprisoned One|Geschichte des Eingekerkerten
History of the Last March of the Giants / Last March of the Giants|Geschichte des letzten Marschs der Riesen / Der letzte Marsch der Riesen
History of the Moonsea|Geschichte des Mondmeers
History of the North III|Geschichte des Nordens III
History of the North II|Geschichte des Nordens II
History of the North IV|Geschichte des Nordens IV
History of the North IX|Geschichte des Nordens IX
History of the North I|Geschichte des Nordens I
History of the North VIII|Geschichte des Nordens VIII
History of the North VII|Geschichte des Nordens VII
History of the North VI|Geschichte des Nordens VI
History of the North V|Geschichte des Nordens V
History of the North X|Geschichte des Nordens X
History of the Red Ravens|Geschichte der Roten Raben
History of the Ulgarth|Geschichte von Ulgarth
History of the Unicorn Run|Geschichte des Einhornlaufs
History of the Valley of the Gods|Geschichte des Tals der Götter
History of the Vast|Geschichte der Weite
History of the Western Heartlands / History of the Western Heartland|Geschichte der westlichen Kernlande
History of the Zhentarim|Geschichte der Zhentarim
History of Waterdeep III|Geschichte von Wassertiefe III
History of Waterdeep II|Geschichte von Wassertiefe II
History of Waterdeep IV|Geschichte von Wassertiefe IV
History of Waterdeep I|Geschichte von Wassertiefe I
History of Waterdeep VI|Geschichte von Wassertiefe VI
History of Waterdeep V|Geschichte von Wassertiefe V
Holding Pen Key|Schlüssel zum Verlies
Holy Book|Heiliges Buch
Holy Cloak|Heiliger Umhang
Holy Long Sword of Tyr +3|Heiliges Langschwert des Tyr +3
Holy Sword|Heiliges Schwert
Holy Symbol of Helm|Heiliges Symbol des Helm
Holy Symbol of Lathander|Heiliges Symbol des Lathander
Holy Symbol of Talos|Heiliges Symbol des Talos
Horn Coral Gem|Hornkoralle
Horn of Kazgaroth|Horn von Kazgaroth
Horn|Horn
Hourglass|Sanduhr
House Catanzaro Insignia|Wappen des Hauses Catanzaro
House Ryrrl Insignia|Wappen des Hauses Ryrrl
Hull's Long Sword|Hulls Langschwert
Human Flesh|Menschenhaut
Ice Library Note|Notiz der Eisbibliothek
Ice Scepter|Eiszepter
Ice Star|Eisstern
Ihtafeer's Head|Ihtafeers Kopf
Illithid Correspondence|Illithiden-Korrespondenz
Illithid Rod|Illithiden-Stab
Illithid Serum|Illithiden-Serum
Illithid's Runestone|Runenstein des Illithiden
Illithium Ore|Illithium-Erz
Imoen's Belt|Imoens Gürtel
Incomplete Skeleton|Unvollständiges Skelett
Ink and Sand|Tinte und Sand
Inspector's Body|Leiche des Inspektors
Intricate Key|Kunstvoller Schlüssel
Invisibility / Sandthief's Ring|Unsichtbarkeit / Ring des Sanddiebs
Invulnerable|Unverwundbar
Iol Gem|Iol-Edelstein
Ir'revrykal +5|Ir'revrykal +5
Iron Rod|Eisenstab
Isaea's Financial Statements|Isaeas Finanzaufstellungen
Isaea's Signet Ring|Isaeas Siegelring
Isaea's Slavery Document|Isaeas Sklavereidokument
Islanne Wardstone|Islanne-Schutzstein
Ithmeera's Statue|Ithmeeras Statue
Jade Ring|Jadering
Jae'llat Wardstone|Jae'llat-Schutzstein
Jaheira's Body|Jaheiras Leiche
Jaheira's Note for <CHARNAME>|Jaheiras Notiz für <CHARNAME>
Jaheira's Note|Jaheiras Notiz
Jail Cell Key|Zellenschlüssel
Jail Key|Gefängnisschlüssel
Jamven's Head|Jamvens Kopf
Jansen Spectroscopes|Jansens Spektroskope
Jar of Water|Wasserkrug
Jasper Gem|Jaspis
Jegg's Leathers +2|Jeggs Lederrüstung +2
Jhor the Bleeder +2|Jhor der Aderlasser +2
Joia's Flamedance Ring|Joias Flammentanzring
Jon's Key|Jons Schlüssel
Joseph's Greenstone Ring|Josephs Grünsteinring
Journal of Boldcam Deepstone|Tagebuch des Boldcam Tiefenstein
Journal of Gurn Coldhearth|Tagebuch des Gurn Kaltherd
Journal of Ithtaerus|Tagebuch des Ithtaerus
Journal of Umolex the Far-Eyed|Tagebuch des Umolex Weitauge
Journal|Tagebuch
Juggernaut Golem Manual|Moloch-Golem-Handbuch
Juggernaut Golem Page|Moloch-Golem-Seite
Junk|Plunder
Ka'rashur's Heart|Ka'rashurs Herz
Kanaglym: The Abandoned City|Kanaglym: Die verlassene Stadt
Katana|Katana
Keep Key|Burgschlüssel
Keepsake Locket|Erinnerungsmedaillon
Keherrem's Badge|Keherrems Abzeichen
Kendra's Body|Kendras Leiche
Key of Scholars|Schlüssel der Gelehrten
Key of the Master's Crypt|Schlüssel zur Gruft des Meisters
Key Ring|Schlüsselring
Key to Aran's Lair|Schlüssel zu Arans Versteck
Key to Frennedan's Room|Schlüssel zu Frennedans Zimmer
Key to River Plug|Schlüssel zum Flussstöpsel
Key to the Hunters' Lounge|Schlüssel zum Jägersalon
Key|Schlüssel
Kiel Wardstone|Kiel-Schutzstein
Kiel's Helmet|Kiels Helm
Kiel's Morning Star|Kiels Morgenstern
King's Tears|Tränen des Königs
Kondar +1|Kondar +1
Korkorran's Cowl|Korkorrans Kapuze
Korlasz's Journal|Korlasz' Tagebuch
Korlasz's Key|Korlasz' Schlüssel
Koveras' Ring of Protection|Koveras' Schutzring
Kuo-toa's Blood|Blut des Kuo-Toa
Kurtulmak's Crystal Shard|Kurtulmaks Kristallsplitter
Kylee's Dagger|Kylees Dolch
Laboratory Key|Laborschlüssel
Lacedon Touch|Berührung des Lacedon
Laeral's Tear Necklace|Laerals Tränenkette
Lamp of Oil|Öllampe
Lanneth's Journal|Lanneths Tagebuch
Lanthorn|Laterne
Large Shield|Langschild
Large Tree of Life Nut|Große Nuss des Lebensbaums
Laser|Laser
Lavok's Tome|Lavoks Foliant
Lazarus's Spellbook|Lazarus' Zauberbuch
Lazarus's Teleport Scroll|Lazarus' Teleport-Schriftrolle
Leather Armor|Lederwams
Lellyn's Journal|Lellyns Tagebuch
Lens 1|Linse 1
Lens 2|Linse 2
Lens 3|Linse 3
Lens Piece|Linsenstück
Letter of Transfer|Überweisungsschreiben
Letter to Kryll|Brief an Kryll
Level 1 Exit Wardstone|Ausgangs-Schutzstein Ebene 1
Level 2 Exit Wardstone|Ausgangs-Schutzstein Ebene 2
Lexa's Body|Lexas Leiche
Lich's Tooth|Zahn des Lich
Light Crossbow|Leichte Armbrust
Light Gem|Lichtedelstein
Lightstone Symbol|Lichtstein-Symbol
Liquid Mercury|Flüssiges Quecksilber
Lit Torch (purple)|Brennende Fackel (violett)
Lit Torch (red)|Brennende Fackel (rot)
Lit Torch (yellow)|Brennende Fackel (gelb)
Littleman the Stuffed Bear|Kleinmann der Stoffbär
Lium's Journal of Malevolent Magicks|Liums Tagebuch der bösartigen Magie
Lock of Hair from Kirinhale / Lock of hair from Kirinhale|Haarlocke von Kirinhale
Lock of Jaheira's Hair|Haarlocke von Jaheira
Lock of Nymph's Hair|Haarlocke einer Nymphe
Long Sword|Langschwert
Longbow|Langbogen
Lord Tombelthen's Note|Lord Tombelthens Notiz
Lotus Root|Lotuswurzel
Lucky Boots|Glücksstiefel
Lynx Eye Gem|Luchsauge
Mace +2: Krotan's Skullcrusher BG1 / Mace BG2|Streitkolben +2: Krotans Schädelbrecher / Streitkolben +2
Mace / Mace of Disruption +2|Streitkolben / Streitkolben der Zerschlagung +2
Mace of Disruption +2|Streitkolben der Zerschlagung +2
Mace|Streitkolben
Madman's Journal|Tagebuch des Wahnsinnigen
Mae'Var's Letter|Mae'Vars Brief
Mae'Var's Strongbox Key|Schlüssel zu Mae'Vars Tresor
Magic Flute|Zauberflöte
Magical Book|Magisches Buch
Magical Entrapments|Magische Fallen
Magical Rope|Magisches Seil
Magical Sword|Magisches Schwert
Male Body|Männliche Leiche
Malla's Soul Stone|Mallas Seelenstein
Mallet Handle|Hammerstiel
Mallet Head|Hammerkopf
Mantle of Waukeen|Mantel der Waukeen
Manual of Bodily Health|Handbuch der körperlichen Gesundheit
Manual of Gainful Exercise|Handbuch der nützlichen Übungen
Manual of Quickness of Action|Handbuch der Schnelligkeit
Marek's Potion of Antidote|Mareks Gegengift
Mask of King Strohm III|Maske von König Strohm III.
Mastery Orb|Meisterkugel
Mechanical Bird|Mechanischer Vogel
Medal of Valor|Tapferkeitsmedaille
Medium Shield|Mittlerer Schild
Meems's Special Grog|Meems' Spezialgrog
Mekrath's Mirror|Mekraths Spiegel
Melf's Minute Meteor|Melfs Magischer Meteorit
Melicamp the Chicken|Melicamp das Huhn
Merella's Journal|Merellas Tagebuch
Mimic's Blood|Blut eines Mimics
Mind Amplification Device|Gedankenverstärker
Mind Flayer Painting|Gemälde eines Gedankenschinders
Mind Key|Geistschlüssel
Minimum HP Ring/Amulet|Mindest-TP-Ring/Amulett
Minotaur Horn|Minotaurenhorn
Mirror Image|Spiegelbild
Mirror Shard|Spiegelscherbe
Mirror|Spiegel
Mithral Field Plate Armor|Mithril-Prunkharnisch
Mithral Medallion|Mithril-Medaillon
Mithral Token|Mithril-Marke
Molotov Cocktail|Molotowcocktail
Monastery Gate Key|Schlüssel zum Klostertor
Monster Summoning I|Monster herbeirufen I
Montaron's Body|Montarons Leiche
Montolio's Clasp|Montolios Spange
Moon Dog Figurine|Mondhundstatuette
Moonbar Gem|Mondbarren
Moonblade|Mondklinge
Moonstone Gem|Mondstein
Mordenkainen's Sword|Mordenkainens Schwert
Morn Ritual|Morgenritual
Morning Report|Morgenbericht
Morning Star|Morgenstern
Mortal to Lich Notes|Notizen: Vom Sterblichen zum Lich
Mug of Ale|Humpen Bier
Mulahey's Holy Symbol|Mulaheys Heiliges Symbol
Myconid Bloom-Sac|Myconiden-Blütensack
Myconid Soup|Myconiden-Suppe
Nathan's Corpse|Nathans Leiche
Neb's Head|Nebs Kopf
Neb's Nasty Cutter +2|Nebs widerlicher Schnitter +2
Necklace of Talos|Halskette des Talos
Necklace|Halskette
Nester's Dagger|Nesters Dolch
Nether Scroll|Nether-Schriftrolle
Ninja-To|Ninja-To
Ninjatō|Ninja-To
Noontide Ritual|Mittagsritual
Normal Book|Gewöhnliches Buch
Noser Uniform|Noser-Uniform
Note from Imnesvale|Notiz aus Imnesvale
Note from Krancor|Notiz von Krancor
Note to Order|Notiz an den Orden
Notes on a Failed Experiment|Notizen zu einem misslungenen Experiment
Nymph's Tear|Träne der Nymphe
Oak Bark|Eichenrinde
Odd-looking Key|Seltsam aussehender Schlüssel
Of Simulacrum and Sanity|Von Trugbild und Verstand
Ogre Morning Star|Ogermorgenstern
Oil of Fiery Burning|Öl des Feuerbrandes
Old Slippers|Alte Pantoffeln
Onyx Ring|Onyxring
Opal Stone|Opalstein
Orcish Cookbook|Orkisches Kochbuch
Orders from Korlasz|Befehle von Korlasz
Ordinary Boots|Gewöhnliche Stiefel
Ornate Headpiece|Verzierter Kopfschmuck
Outer Jail Door Key|Schlüssel zur äußeren Gefängnistür
Page from Sarevok's Notes|Seite aus Sarevoks Notizen
Paralytic Bolt|Lähmender Bolzen
Parchment|Pergament
Patrol Leader's Helmet|Helm des Patrouillenführers
Pearl Necklace|Perlenkette
Pearl|Perle
Peladan|Peladan
Pendant|Anhänger
Perdue's Short Sword|Perdues Kurzschwert
Phantom Blade|Phantomklinge
Piece of Burial Mask|Stück der Totenmaske
Piece of Red Cloth|Stück roter Stoff
Piece of Silk|Stück Seide
Piece of the Concocter|Stück des Zusammenbrauers
Pile of Ash|Aschehaufen
Pipe|Pfeife
Pirate Horn|Piratenhorn
Plain Ring|Schlichter Ring
Planar Key|Ebenenschlüssel
Planar Prison Cell Key|Schlüssel zur Ebenengefängniszelle
Planar Stone|Ebenenstein
Planetar Feather|Planetarenfeder
Plate Mail +1|Plattenpanzer +1
Plate Mail|Plattenpanzer
Playhouse Deed|Urkunde des Schauspielhauses
Poisoned Arrow|Giftpfeil
Portal Gem|Portaledelstein
Portal Key|Portalschlüssel
Portrait (item)|Porträt
Potion of Barkskin|Trank der Rindenhaut
Potion of Invulnerability|Unverwundbarkeits-Trank
Potion of Power (Priest)|Trank der Macht (Priester)
Potion of Power (Rogue)|Trank der Macht (Dieb)
Potion of Power (Warrior)|Trank der Macht (Krieger)
Potion of Power (Wizard)|Trank der Macht (Magier)
Potion of Squirrel Change|Trank der Eichhörnchenverwandlung
Potion of Strength|Stärketrank
Powdered Funguswood|Gepulvertes Pilzholz
Powdered Quartz|Gepulverter Quarz
Pride of the Legion +2|Stolz der Legion +2
Protector of the Dryads +2|Beschützer der Dryaden +2
Proximity Bomb|Annäherungsbombe
Pulse Ammunition|Pulsmunition
Purification Stone|Reinigungsstein
Purifier +4|Läuterer +4
Purifier +5|Läuterer +5
Purple Crystal|Violetter Kristall
Purple Globe|Violette Kugel
Purple Oil|Violettes Öl
Qilue's Brain|Qilues Gehirn
Quarterstaff +3|Kampfstab +3
Quarterstaff|Kampfstab
Quataris's Confession|Quataris' Geständnis
Rabbit Ring|Hasenring
Rabbit's Foot|Hasenpfote
Rainbow Obsidian Necklace|Regenbogenobsidian-Halskette
Random Treasure BG2EE / Random Average Treasure|Zufälliger Schatz / Zufälliger durchschnittlicher Schatz
Random Treasure BG2EE / Random Poor Treasure|Zufälliger Schatz / Zufälliger armseliger Schatz
Random Treasure BG2EE / Random Rich Treasure|Zufälliger Schatz / Zufälliger reicher Schatz
Random Treasure BG2EE / Random Wealthy Treasure|Zufälliger Schatz / Zufälliger üppiger Schatz
Random Treasure BG2EE / Random Well-Off Treasure|Zufälliger Schatz / Zufälliger wohlhabender Schatz
Random Treasure BG2EE|Zufälliger Schatz
Ransom Note|Lösegeldforderung
Rat Droppings|Rattenkot
Rat Poison|Rattengift
Rebel's Heart|Rebellenherz
Rebel's Orb|Rebellenkugel
Red Dragon Scales|Rote Drachenschuppen
Red Globe|Rote Kugel
Red Oil|Rotes Öl
Reed of Echoes|Rohr der Echos
Remains|Überreste
Renfeld's Body|Renfelds Leiche
Restoration|Wiederherstellung
Rhino Beetle Shell|Nashornkäferpanzer
Rift Device Part (first part)|Spaltgerät-Teil (erster Teil)
Rift Device Part (second part)|Spaltgerät-Teil (zweiter Teil)
Rift Device|Spaltgerät
Ring / Troll Immunities|Ring / Trollimmunitäten
Ring of Improved Invisibility|Ring der Erweiterten Unsichtbarkeit
Ring of Invisibility|Ring der Unsichtbarkeit
Ring of Regeneration|Regenerationsring
Ring|Ring
Ritual Room Key|Schlüssel zum Ritualraum
Ritual Scroll|Ritual-Schriftrolle
Robe of the Good Archmagi|Robe des guten Erzmagiers
Rock Salt|Steinsalz
Rod of Lordly Might|Zepter der herrschaftlichen Macht
Rod of Shadowstep|Zepter des Schattenschritts
Rod of Smiting|Zepter des Zerschmetterns
Rogue Stone|Schurkenstein
Rogue's Potion of Frost Giant Strength|Trank der Frostriesenstärke (Dieb)
Rope|Seil
Rose Petals|Rosenblätter
Rubbish|Abfall
Ruby Pendant of Beguiling|Rubinanhänger der Verführung
Ruby Ring|Rubinring
Ruby Stone|Rubinstein
Rune of Clangeddin|Rune des Clangeddin
Rune of Imprisonment|Rune der Einkerkerung
Rusted Amulet|Rostiges Amulett
Rusty Key|Rostiger Schlüssel
Sack of Grain|Sack Getreide
Sahuagin Scribe's Notes|Notizen des Sahuagin-Schreibers
Sahuagin Treasury Key|Schlüssel zur Sahuagin-Schatzkammer
Salve of Senile Serenity|Salbe der senilen Gelassenheit
Samia's Key|Samias Schlüssel
Samuel|Samuel
Sanctified Shards|Geweihte Splitter
Sandthief's Ring|Ring des Sanddiebs
Sapphire Stone|Saphirstein
Scepter Gem|Zepteredelstein
Scepter of Radiance|Zepter des Glanzes
Scimitar|Krummsäbel
Scorcher Ammunition|Versenger-Munition
Scrap of Paper|Papierfetzen
Screaming Bagpipes|Kreischender Dudelsack
Scribbled Note|Gekritzelte Notiz
Scroll / Bounty Notice|Schriftrolle / Kopfgeldbescheid
Scroll Case|Schriftrollenbehälter
Scroll of Reversal|Schriftrolle der Umkehrung
Scroll of Spirit Transference|Schriftrolle der Geistübertragung
Scroll|Schriftrolle
Sea Charts|Seekarten
Seal of Caelar|Siegel der Caelar
Searing Orb|Sengende Kugel
Second Journal of Jon Irenicus|Zweites Tagebuch des Jon Irenicus
Second Stone Fragment|Zweites Steinfragment
Secret Jail Door Key|Schlüssel zur geheimen Gefängnistür
Seditious Letter|Aufrührerischer Brief
Sekolah's Tooth|Sekolahs Zahn
Selune's Blade|Selunes Klinge
Sendai's Key|Sendais Schlüssel
Sentinel +4|Wächter +4
Sewage Golem Key|Schlüssel des Abwassergolems
Sewer Key|Kanalisationsschlüssel
Shadow Dragon Scales|Schattendrachenschuppen
Shadow Dragon Wardstone|Schattendrachen-Schutzstein
Shadow Gem|Schattenedelstein
Shadow Prison Key|Schlüssel zum Schattengefängnis
Shadow Thief Cellar Key|Kellerschlüssel der Schattendiebe
Shadow Thief Cloak|Umhang der Schattendiebe
Shadow Thief Prison Key|Gefängnisschlüssel der Schattendiebe
Shakti Figurine|Shakti-Figur
Shaman's Staff|Schamanenstab
Shandalar's Cloak|Shandalars Umhang
Shandalar's Wardstone|Shandalars Schutzstein
Shandon Gem|Shandon-Edelstein
Shillelagh|Zauberkeule
Short Sword +2: The Whistling Sword|Kurzschwert +2: Das Pfeifende Schwert
Short Sword +4|Kurzschwert +4
Short Sword|Kurzschwert
Shortbow of Gesen|Kurzbogen des Gesen
Shortbow|Kurzbogen
Shroud of the Unproved|Leichentuch des Unbewiesenen
Sigil of Tyr|Siegel des Tyr
Silver Apple|Silberner Apfel
Silver Blade|Silberklinge
Silver Dagger: Werebane|Silberdolch: Werwolfbann
Silver Dragon Scales|Silberdrachenschuppen
Silver Dragon Scale|Silberdrachenschuppe
Silver Necklace|Silberkette
Silver Pantaloons|Silberne Pluderhose
Silver Ring|Silberring
Silver Scepter|Silberzepter
Silver Sword|Silberschwert
Skull Key|Schädelschlüssel
Skull of Kereph|Schädel des Kereph
Skull of the Lich|Schädel des Lich
Skull Wardstone|Schädelschutzstein
Skydrop Gem|Himmelstropfen
Slave Pen Key|Schlüssel zum Sklavenpferch
Slave Ring|Sklavenring
Slay Living|Schneller Tod
Sleeping Draught|Schlaftrunk
Slime Library Note|Notiz der Schleimbibliothek
Slime Scepter|Schleimzepter
Sling|Schleuder
Small Box|Kleine Schachtel
Small Shield|Kleiner Schild
Small Tree of Life Nut|Kleine Nuss des Lebensbaums
Smuggled Shipment|Geschmuggelte Lieferung
Solik Berries|Solik-Beeren
Sorrem's Note|Sorrems Notiz
Soultaker Dagger|Seelenräuber-Dolch
Spear|Speer
Spectacles of Spectacle|Brille des Spektakels
Spectral Harpist hand weapon|Waffe des Geisterharfners
Speedily Stolen Slaves' Salve|Schnell gestohlene Sklavensalbe
Spell Scroll|Zauberschriftrolle
Spellbook|Zauberbuch
Sphene Gem|Sphen
Spider Body|Spinnenleiche
Spider Egg|Spinnenei
Spider Silk|Spinnenseide
Spider's Bane|Spinnenbann
Spirit Key|Geistschlüssel
Splint Mail|Schienenpanzer
Staff|Stab
Star Diopside Gem|Sterndiopsid
Star Medallion|Sternenmedaillon
Star Sapphire|Sternsaphir
Starfall Ore|Sternenfall-Erz
Statue of Selûne|Statue der Selûne
Statuette of Lathander|Statuette des Lathander
Stone Ally|Steinverbündeter
Stone Dowser|Steinwünschelrute
Stone Golem Manual|Steingolem-Handbuch
Stone Golem Page|Steingolem-Seite
Stone Harp|Steinharfe
Stone Horn|Steinhorn
Stoneshape Scroll|Steinformung-Schriftrolle
Storm Ring|Sturmring
Studded Leather Armor|Beschlagener Wams
Studded Necklace with Zios Gems|Besetzte Halskette mit Zios-Edelsteinen
Sulfurous Poison|Schwefelgift
Summon Cow|Kuh beschwören
Sun Gem|Sonnenedelstein
Sun Medallion|Sonnenmedaillon
Sun Ray Symbol|Sonnenstrahl-Symbol
Sundial|Sonnenuhr
Sunstone Gem|Sonnenstein
Supplies|Vorräte
Supply Chest Key|Schlüssel zur Vorratstruhe
Switch for an Engine|Schalter für eine Maschine
Sword Medallion|Schwertmedaillon
Sword of Balduran|Baldurans Schwert
Sword of Chaos|Chaosschwert
Symbol of Amaunator|Symbol des Amaunator
Tabby Cat|Getigerte Katze
Tahazzar's Heart|Tahazzars Herz
Tainted Dragon Eggs|Verdorbene Drachenier
Tale of the Prophet Unproved|Erzählung vom unbewiesenen Propheten
Talisman of Rillifane|Talisman des Rillifane
Tangled Strings|Verhedderte Saiten
Tanner's Letter|Brief des Gerbers
Tansheron's Bow +3|Tansherons Bogen +3
Taragarth the Bloodbrand +1|Taragarth der Blutbrand +1
Tattered Parchment|Zerfleddertes Pergament
Tchazar Gem|Tchazar-Edelstein
Tears of Bhaal|Tränen des Bhaal
Teera's Earnings|Teeras Einnahmen
Teleport Field / Ray of Enfeeblement|Teleportationsfeld / Strahl der Schwächung
Teleportation Wardstone|Teleportations-Schutzstein
Telescope|Fernrohr
Telwyn's Note|Telwyns Notiz
Temple Key|Tempelschlüssel
Terrece's Note|Terreces Notiz
Thassk's Journal|Thassks Tagebuch
The Book of Kaza|Das Buch von Kaza
The Brass Blade +5|Die Messingklinge +5
The Candle|Die Kerze
The Captive Audience|Das gefesselte Publikum
The Claw of the Black Leopard|Die Klaue des Schwarzen Leoparden
The Concocter's Poison|Das Gift des Zusammenbrauers
The Dream Potion|Der Traumtrank
The Forest Queen's Benediction|Der Segen der Waldkönigin
The Fountain of Nepenthe|Der Brunnen des Nepenthes
The Fugue Plane|Die Fugenebene
The Gagged Man|Der geknebelte Mann
The Genie's Flask|Die Flasche des Dschinns
The Hand of Dace|Die Hand des Dace
The Jade Fang|Der Jadefang
The Journal of Fadell Ironeye|Das Tagebuch des Fadell Eisenauge
The Journal of Geldorf Tinbasher|Das Tagebuch des Geldorf Blechbrecher
The Journal of Saemon Havarian|Das Tagebuch des Saemon Havarian
The Lover's Ring|Ring der Liebenden
The MDK2 Spell|Der MDK2-Zauber
The Nine Hells: Avernus|Die Neun Höllen: Avernus
The Nine Hells: Dis|Die Neun Höllen: Dis
The Nine Hells: Minauros|Die Neun Höllen: Minauros
The Nine Hells|Die Neun Höllen
The Ogre's Sword|Das Schwert des Ogers
The Promise|Das Versprechen
The Recipes and Ruminations of One Dradeel of Tethyr|Die Rezepte und Grübeleien eines gewissen Dradeel aus Tethyr
The Secret Revealed|Das enthüllte Geheimnis
The Shadow's Blade +3|Klinge des Schattens +3
The Troll-Tender's Journal|Das Tagebuch des Trollhüters
The Vampire's Revenge|Rache des Vampirs
The Vampiricus Omnibus: Unabridged|Das Vampiricus-Omnibus: Ungekürzt
The Visage|Das Antlitz
The Winged's Gauntlet|Der Handschuh des Geflügelten
Thieves' Hood|Diebeskapuze
Third Journal of Jon Irenicus|Drittes Tagebuch des Jon Irenicus
Thrall Collar|Sklavenhalsband
Ti'Vael's Head|Ti'Vaels Kopf
Tiger Cowrie Shell Necklace|Tigerkauri-Halskette
Tinderbox|Zunderbüchse
Tizzak's Journal|Tizzaks Tagebuch
Token of Faith|Zeichen des Glaubens
Tomb Key|Gruftschlüssel
Tombelthen's Journal (2nd half)|Tombelthens Tagebuch (zweite Hälfte)
Tombelthen's Journal (first half)|Tombelthens Tagebuch (erste Hälfte)
Tome of Amaunator|Foliant des Amaunator
Tome of Ancient Knowledge|Foliant des uralten Wissens
Tome of Clear Thought|Foliant des klaren Denkens
Tome of Leadership and Influence|Foliant der Führung und des Einflusses
Tome of Understanding|Foliant des Verstehens
Torn Map|Zerrissene Karte
Trademeet Tomb Key|Schlüssel zur Gruft von Handelstreff
Traitor's Letter|Brief des Verräters
Trash|Müll
Treasure Key|Schatzschlüssel
Treasury Key / Balance be served.|Schatzkammerschlüssel / Das Gleichgewicht sei gewahrt.
Treasury Note|Schatzkammernotiz
Tristian's Holy Symbol|Tristians Heiliges Symbol
Troll Painting|Trollgemälde
Troll Pen Key|Schlüssel zum Trollpferch
Troll Regneration Ring|Troll-Regenerationsring
Troll Shackles|Trollfesseln
Trollblood Ioun Stone|Trollblut-Ioun-Stein
Tsolak's Scroll|Tsolaks Schriftrolle
Tuigan Bow +1|Tuigan-Bogen +1
Turquoise Gem|Türkis
Two-handed Sword|Zweihänder
Ulcaster's Dusty History Book|Ulcasters staubiges Geschichtsbuch
Umar Witch Project Journal|Tagebuch des Umar-Hexenprojekts
Umber Hulk Painting|Gemälde eines Umbers
Unholy Reaver|Unheiliger Räuber
Valygar's Body|Valygars Leiche
Vampire Stake|Vampirpflock
Varscona +2|Varscona +2
Vial of Devil Blood|Phiole mit Teufelsblut
Vial of Mysterious Liquid|Phiole mit geheimnisvoller Flüssigkeit
Viconia's Body|Viconias Leiche
Vigil Stone|Wachstein
Violet Potion|Violetter Trank
Viper's Edge +2|Viperschneide +2
Voghiln's Love Letter|Voghilns Liebesbrief
Voidstone Shards|Leerenstein-Splitter
Volume MCXII of the History of the Netherese Empire|Band MCXII der Geschichte des Netherese-Reiches
Wakizashi|Wakizashi
Wand of Activation|Stab der Aktivierung
Wand of Cloudkill Key|Schlüssel des Stabs der Todeswolke
Wand of Fire Key|Schlüssel des Stabs des Feuers
Wand of Frost Key|Schlüssel des Stabs des Frostes
Wand of Lightning Key|Schlüssel des Stabs der Blitze
Wand of Lightning|Stab der Blitze
Wand of Magic Missiles|Stab der magischen Geschosse
Wand of Missiles Key|Schlüssel des Stabs der Geschosse
Wand of Summoning Key|Schlüssel des Stabs der Beschwörung
Wand of the Heavens|Stab der Himmel
War Hammer|Kriegshammer
Warden's Note|Notiz des Wärters
Wardstone for Asylum|Schutzstein für das Asyl
Wardstone Forgery|Schutzstein-Fälschung
Wardstone|Schutzstein
Warrior's Skull|Schädel des Kriegers
Water Opal|Wasseropal
Waterstar Gem|Wasserstern
Wheel of Obliteration|Rad der Auslöschung
White Dragon Scales|Weiße Drachenschuppen
White Dragon Scale|Weiße Drachenschuppen
Wilhelmina's Miracle Turnip Juice|Wilhelminas Wunder-Rübensaft
Wine Vinegar|Weinessig
Wings / Fallen Archer|Flügel / Gefallener Bogenschütze
Winter Wolf Pelt|Winterwolffell
Winterbrook's Summoning Stone|Winterbachs Beschwörungsstein
Wish Plot|Wunsch-Handlung
Wolfsbane Charm|Wolfswurz-Talisman
Wooden Staff|Holzstab
Wooden Stake|Holzpflock
Worn Out Boots|Abgetragene Stiefel
Worn Pamphlet|Abgegriffenes Pamphlet
Worn-out Boots|Abgetragene Stiefel
Writ of Innocence|Unschuldsbescheinigung
Wyrm Tooth|Lindwurmzahn
Wyvern Head|Lindwurmkopf
Xachrimos's Summoning Stone|Xachrimos' Beschwörungsstein
Xan's Moonblade|Xans Mondklinge
Yaga-Shura's Heart|Yaga-Shuras Herz
Yaga-Shura's Journal|Yaga-Shuras Tagebuch
Yago's Book of Curses|Yagos Buch der Flüche
Yellow Dragon Eggs|Gelbe Drachenier
Ymori's Body|Ymoris Leiche
Ymori's Head|Ymoris Kopf
Yoshimo's Heart|Yoshimos Herz
Ziatar's Journal|Ziatars Tagebuch
Ziose Gem|Ziose-Edelstein
Zircon Gem|Zirkon
`;

let byEnglish: Map<string, string> | null = null;

/** Deutscher Name zu einem englischen Gegenstandsnamen (Groß-/Kleinschreibung egal) oder undefined. */
export function itemNameDeByEnglish(en: string): string | undefined {
  if (!byEnglish) {
    byEnglish = new Map();
    for (const line of BY_ENGLISH.split('\n')) {
      const k = line.indexOf('|');
      if (k > 0) byEnglish.set(line.slice(0, k).toLowerCase(), line.slice(k + 1).trim());
    }
  }
  const key = en.trim().toLowerCase();
  const hit = byEnglish.get(key);
  if (hit) return hit;
  // "<Grundname> +N": Grundname übersetzen, die Stufe hinten anhängen ("Two-handed Sword +1" → "Zweihänder +1").
  const m = /^(.*?)\s*\+(\d+)$/.exec(key);
  if (m) {
    const base = byEnglish.get(m[1]!.trim());
    if (base && !/\+\d+/.test(base)) return `${base} +${m[2]}`;
  }
  return undefined;
}

let table: Map<string, string> | null = null;

function load(): Map<string, string> {
  if (!table) {
    table = new Map();
    for (const line of RAW.split('\n')) {
      const sp = line.indexOf(' ');
      if (sp > 0) table.set(line.slice(0, sp), line.slice(sp + 1).trim());
    }
  }
  return table;
}

/** Deutscher Gegenstandsname oder undefined. */
export function itemNameDe(resref: string): string | undefined {
  const key = resref.trim().toUpperCase();
  const hit = load().get(key);
  if (hit) return hit;
  // Die Quelle führt jede Variante mit vorangestelltem "I" unter demselben Namen (IAX1H01 = AX1H01).
  if (key.length > 4 && key.startsWith('I')) return load().get(key.slice(1));
  return undefined;
}

/** Alle Codes mit deutschem Namen (für Tests und die Auswahlliste). */
export function germanItemEntries(): [string, string][] {
  return [...load()];
}
