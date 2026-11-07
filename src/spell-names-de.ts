/**
 * Deutsche Namen der Magier- (SPWI###) und Priester-/Druidenzauber (SPPR###) nach der deutschen Zauberliste des
 * Spiels. Die Zuordnung zu den Resrefs ist über die englischen Namen erfolgt. Die zehn BG2- und SoD-Priesterzauber ohne Eintrag in der Liste und die Klassen- und angeborenen Fähigkeiten
 * (SPCL, SPIN) sind von Hand übersetzt.
 */
const RAW = `
SPWI101 Schmieren
SPWI102 Panzer
SPWI103 Brennende Hände
SPWI104 Personen bezaubern
SPWI105 Sprühende Farben
SPWI106 Blindheit
SPWI107 Freundschaft
SPWI108 Schutz vor Versteinerung
SPWI110 Identifizieren
SPWI111 Infravision
SPWI112 Magisches Geschoß
SPWI113 Schutz vor Bösem
SPWI114 Schild
SPWI115 Schockgriff
SPWI116 Schlaf
SPWI117 Kalte Hand
SPWI118 Farbkugel
SPWI119 Entzug von Lebenskraft
SPWI120 Gespiegeltes Ebenbild
SPWI123 Vertrauten finden
SPWI125 Alp
SPWI201 Verschwimmen
SPWI202 Böses entdecken
SPWI203 Unsichtbares entdecken
SPWI206 Unsichtbarkeit
SPWI207 Klopfen
SPWI208 Gesinnung erkennen
SPWI209 Glück
SPWI210 Furcht bannen
SPWI211 Melfs Säurepfeil
SPWI212 Spiegelbild
SPWI213 Stinkende Wolke
SPWI214 Stärke
SPWI215 Netz
SPWI217 Agannazars sengender Strahl
SPWI218 Berührung eines Ghuls
SPWI219 Wortloses Zaubern
SPWI220 Wort der Macht: Schlaf
SPWI221 Strahl der Schwächung
SPWI223 Taubheit
SPWI224 Glitzerstaub
SPWI301 Hellsehen
SPWI302 Magie zerstören
SPWI303 Flammenpfeil
SPWI304 Feuerball
SPWI305 Hast
SPWI306 Personen festhalten
SPWI307 Unsichtbarkeit, 3m Radius
SPWI308 Blitzstrahl
SPWI309 Monster herbeirufen I
SPWI310 Unauffindbarkeit
SPWI311 Schutz vor normalen Geschossen
SPWI312 Verlangsamen
SPWI313 Schädelfalle
SPWI314 Vampirgriff
SPWI315 Gespensterform
SPWI316 Schreckenszauber
SPWI317 Geisterhafte Rüstung
SPWI318 Geringere Zauberabwehr
SPWI319 Schutz vor Feuer
SPWI320 Schutz vor Kälte
SPWI321 Zauberstoß
SPWI322 Illusion entdecken
SPWI324 Untote festhalten
SPWI325 Melfs Magische Meteoriten
SPWI326 Magie bannen
SPWI401 Verwirrung
SPWI402 Dimensionstor
SPWI403 Feuerschild (Blau)
SPWI404 Eissturm
SPWI405 Erweiterte Unsichtbarkeit
SPWI406 Kleinere Kugel der Unverwundbarkeit
SPWI407 Monster herbeirufen II
SPWI408 Steinhaut
SPWI409 Ansteckung
SPWI410 Fluch bannen
SPWI411 Gefühl
SPWI412 Großer Malison
SPWI413 Otilukes elastische Kugel
SPWI414 Geister-/Seelenrüstung
SPWI415 Andere verwandeln
SPWI416 Selbstverwandlung
SPWI417 Verzauberte Waffe
SPWI418 Feuerschild (Rot)
SPWI419 Geheimes Wort
SPWI421 Teleportationsfeld
SPWI423 Spinnenbrut
SPWI424 Fernsicht
SPWI425 Zauberauge
SPWI501 Tote beleben
SPWI502 Todeswolke
SPWI503 Kältekegel
SPWI504 Monster herbeirufen III
SPWI505 Phantomtor
SPWI506 Beherrschung
SPWI507 Monster festhalten
SPWI508 Chaos
SPWI509 Schwachsinn
SPWI510 Immunität gegen Zauber
SPWI511 Schutz vor Normalen Waffen
SPWI512 Schutz vor Elektrizität
SPWI513 Bresche
SPWI514 Resistenz senken
SPWI515 Orakel
SPWI516 Niederen Feuerelementar beschwören
SPWI517 Schutz vor Säure
SPWI518 Phantomklinge
SPWI519 Zauberschild
SPWI520 Niederen Luftelementar beschwören
SPWI521 Niederen Erdelementar beschwören
SPWI522 Geringere Zauber zurückwerfen
SPWI523 Sonnenfeuer
SPWI601 Unsichtbarer Pirscher
SPWI602 Kugel der Unverwundbarkeit
SPWI603 Tensers Umwandlung
SPWI604 Fleisch zu Stein
SPWI605 Todeszauber
SPWI606 Schutz vor mag. Energie
SPWI607 Ablenkung
SPWI608 Magie durchdringen
SPWI609 Wahrer Blick
SPWI611 Schutz vor mag. Waffen
SPWI612 Wort der Macht: Stille
SPWI613 Verbesserte Hast
SPWI614 Tödlicher Nebel
SPWI615 Kugelblitz
SPWI616 Auflösung
SPWI617 Notfall
SPWI618 Zauberabwehr
SPWI619 Lindwurmruf
SPWI620 Feuerelementar beschwören
SPWI621 Luftelementar beschwören
SPWI622 Erdelementar beschwören
SPWI623 Aaskriecher beschwören
SPWI624 Nishruu beschwören
SPWI625 Stein zu Fleisch
SPWI701 Zauber zurückwerfen
SPWI702 Schutz vor den Elementen
SPWI703 Projiziertes Ebenbild
SPWI704 Rubinroter Strahl der Aufhebung
SPWI705 Khelbens Parierende Peitsche
SPWI707 Caco-Scheusal
SPWI708 Schutzmantel
SPWI711 Chaossphäre
SPWI712 Spätzündender Feuerball
SPWI713 Finger des Todes
SPWI714 Regenbogenstrahlen
SPWI715 Wort der Macht: Betäubung
SPWI716 Mordenkainens Schwert
SPWI717 Ifrit beschwören
SPWI718 Dschinn beschwören
SPWI719 Hakeashar beschwören
SPWI720 Untote befehligen
SPWI721 Massenunsichtbarkeit
SPWI722 Begrenzter Wunsch
SPWI803 Schutz vor Energie
SPWI804 Abbild
SPWI805 Zauberschutz durchdringen
SPWI807 Scheusal beschwören
SPWI808 Verbesserter Schutzmantel
SPWI810 Flammende Wolke
SPWI811 Symbol der Furcht
SPWI812 Abi-Dalzims Abscheuliche Austrocknung
SPWI813 Irrgarten
SPWI815 Wort der Macht: Blindheit
SPWI816 Symbol: Betäubung
SPWI817 Symbol: Tod
SPWI902 Zauberfalle
SPWI903 Zauberschlag
SPWI905 Tor
SPWI907 Absolute Immunität
SPWI908 Kombinierter Notfall
SPWI909 Zeitstopp
SPWI910 Einkerkerung
SPWI911 Meteorschwarm
SPWI912 Wort der Macht: Tod
SPWI913 Schrei der Todesfee
SPWI915 Schwarze Klinge der Verdammnis
SPWI916 Gestaltwandlung
SPWI917 Freiheit
SPCL102 Dorn: Gesundheit absorbieren
SPCL144 Kensai-Kiai
SPCL211 Handauflegen
SPCL212 Böses entdecken (Paladin)
SPCL213 Schutz vor Bösem (Paladin)
SPCL231 Magie bannen (Inquisitor)
SPCL232 Wahrer Blick (Inquisitor)
SPCL311 Tier bezaubern (Waldläufer)
SPCL321 Berserkerwut
SPCL412 Schlingenfalle stellen
SPCL414 Spezialfalle stellen (Kopfgeldjäger)
SPCL423 Waffe vergiften (Assassine)
SPCL611 Druidenverwandlung: Braunbär
SPCL612 Druidenverwandlung: Wolf
SPCL613 Druidenverwandlung: Schwarzbär
SPIN101 Bhaalkind: Leichte Wunden heilen
SPIN102 Bhaalkind: Gift verlangsamen
SPIN103 Bhaalkind: Göttliche Macht
SPIN117 Minsc: Berserkerwut
SPIN829 Jan: Munition
SPPR150 Geisterwacht
SPPR250 Wabernder Nebel
SPPR314 Unheiliges Verderben
SPPR350 Geistige Klarheit
SPPR450 Geisterfeuer
SPPR650 Geistiges Schloss
SPPR727 Gefallenen Deva herbeizaubern
SPPR732 Erdelementar
SPPR750 Ätherpforte
SPPR751 Ätherische Vergeltung
SPPR101 Segen
SPPR102 Befehl
SPPR103 Leichte Wunden heilen
SPPR104 Böses entdecken
SPPR105 Verstricken
SPPR106 Zauberstein
SPPR107 Schutz vor Bösem
SPPR108 Furcht bannen
SPPR109 Heiligtum
SPPR110 Zauberkeule
SPPR111 Rüstung des Glaubens
SPPR113 Verderben
SPPR201 Stärkung
SPPR202 Rindenhaut
SPPR203 Gesang
SPPR204 Personen oder Säugetiere bezaubern
SPPR205 Fallen finden
SPPR206 Flammenklinge
SPPR207 Gute Beeren
SPPR208 Personen festhalten
SPPR209 Gesinnung erkennen
SPPR210 Feuer/Kälte widerstehen
SPPR211 Stille im 4,5m Radius
SPPR212 Gift verlangsamen
SPPR213 Geisterhammer
SPPR214 Göttliche Macht
SPPR301 Tote beleben
SPPR302 Blitze herbeirufen
SPPR303 Magie bannen
SPPR304 Glyphe der Abwehr
SPPR305 Tiere festhalten
SPPR306 Schutz vor Feuer
SPPR307 Fluch brechen
SPPR308 Lähmung aufheben
SPPR309 Unsichtbarkeit aufheben
SPPR310 Irreführung
SPPR311 Starres Denken
SPPR312 Stärke übertragen
SPPR313 Heiliges Zerschmettern
SPPR315 Mittelschwere Wunden heilen
SPPR317 Krankheit heilen
SPPR318 Bereich der frischen Luft
SPPR319 Insekten herbeirufen
SPPR401 Schwere Wunden heilen
SPPR402 Tiere beschwören I
SPPR403 Handlungsfreiheit
SPPR404 Gift neutralisieren
SPPR405 Geistige Beherrschung
SPPR406 Koordinierte Verteidigung
SPPR407 Schutz vor Blitzen
SPPR408 Schutz vor Bösem (r=3m)
SPPR409 Todesschutz
SPPR410 Waldgeschöpfe rufen
SPPR411 Vergiften
SPPR412 Heilige Macht
SPPR413 Schutz vor Lebenskraftentzug
SPPR414 Schwere Wunden verursachen
SPPR415 Fernsicht
SPPR416 Mantel der Furcht
SPPR417 Geringere Genesung
SPPR501 Tiere beschwören II
SPPR502 Kritische Wunden heilen
SPPR503 Flammenschlag
SPPR504 Tote erwecken
SPPR505 Wahrer Blick
SPPR506 Eisenhaut
SPPR507 Vereinte Kräfte
SPPR508 Chaotische Befehle
SPPR509 Magieresistenz
SPPR510 Kritische Wunden verursachen
SPPR511 Schneller Tod
SPPR512 Höherer Befehl
SPPR513 Gerechte Magie
SPPR514 Massenheilung
SPPR515 Untote abwehren
SPPR516 Feenstaub
SPPR517 Insektenplage
SPPR550 Ruf der Harfner
SPPR601 Luftdiener
SPPR602 Tiere beschwören III
SPPR603 Klingenbarriere
SPPR604 Tiere herbeirufen
SPPR605 Feuerelementar beschwören
SPPR606 Feuerfrüchte
SPPR607 Heilung
SPPR608 Leid
SPPR609 Falscher Sonnenaufgang
SPPR610 Schmerzhafter Verfall
SPPR611 Wundersames Erinnerungsvermögen
SPPR612 Strahl des Ruhms
SPPR613 Materiespiegel
SPPR614 Sols sengende Kugel
SPPR701 Schild der Archonen
SPPR702 Erdelementar beschwören
SPPR703 Tor
SPPR704 Natürliche Schönheit
SPPR705 Feuersturm
SPPR706 Symbol: Furcht
SPPR707 Sonnenstrahl
SPPR708 Finger des Todes
SPPR709 Verwirrung
SPPR710 Heiliges Wort
SPPR711 Regeneration
SPPR712 Auferstehung
SPPR713 Genesung
SPPR715 Unheiliges Wort
SPPR717 Kriechender Tod
SPPR718 Symbol: Betäubung
SPPR719 Symbol: Tod
SPPR720 Erbeben
SPPR721 Energieklingen
SPPR722 Sturm der Vergeltung
SPPR723 Elementarschwarm
SPPR724 Elementarschwarm, Höherer
SPPR725 Klingenkugel
SPPR726 Deva herbeizaubern
SPPR728 Implosion
SPPR729 Massenerweckung
SPPR730 Aura des Flammenden Todes
SPPR731 Feuerelementar
`;

let table: Map<string, string> | null = null;

/** Deutscher Zaubername oder undefined. */
export function spellNameDe(resref: string): string | undefined {
  if (!table) {
    table = new Map();
    for (const line of RAW.split('\n')) {
      const sp = line.indexOf(' ');
      if (sp > 0) table.set(line.slice(0, sp), line.slice(sp + 1).trim());
    }
  }
  return table.get(resref.trim().toUpperCase());
}

export function germanSpellCount(): number {
  spellNameDe('');
  return table!.size;
}

/**
 * Zauberschulen der Magierzauber (Kürzel wie in der deutschen Zauberliste: Illus, Verän, Nekro, Hervo, Bezau,
 * Erken, Besch, Bann). Dient dem Hinweis auf Gegenschulen von Spezialisten.
 */
const SCHOOL_RAW = `
SPWI101 Hervo
SPWI102 Besch
SPWI103 Verän
SPWI104 Bezau
SPWI105 Verän
SPWI106 Illus
SPWI107 Bezau
SPWI108 Bann
SPWI110 Erken
SPWI111 Erken
SPWI112 Hervo
SPWI113 Bann
SPWI114 Hervo
SPWI115 Verän
SPWI116 Bezau
SPWI117 Nekro
SPWI118 Hervo
SPWI119 Nekro
SPWI120 Illus
SPWI123 Besch
SPWI125 Illus
SPWI201 Illus
SPWI202 Erken
SPWI203 Erken
SPWI206 Illus
SPWI207 Verän
SPWI208 Erken
SPWI209 Bezau
SPWI210 Bann
SPWI211 Hervo
SPWI212 Illus
SPWI213 Hervo
SPWI214 Verän
SPWI215 Hervo
SPWI217 Hervo
SPWI218 Nekro
SPWI219 Verän
SPWI220 Bezau
SPWI221 Bezau
SPWI223 Illus
SPWI224 Besch
SPWI301 Erken
SPWI302 Bann
SPWI303 Besch
SPWI304 Hervo
SPWI305 Verän
SPWI306 Bezau
SPWI307 Illus
SPWI308 Hervo
SPWI309 Besch
SPWI310 Bann
SPWI311 Bann
SPWI312 Verän
SPWI313 Nekro
SPWI314 Nekro
SPWI315 Illus
SPWI316 Bezau
SPWI317 Besch
SPWI318 Bann
SPWI319 Bann
SPWI320 Bann
SPWI321 Bann
SPWI322 Erken
SPWI324 Nekro
SPWI325 Verän
SPWI326 Bann
SPWI401 Bezau
SPWI402 Verän
SPWI403 Verän
SPWI404 Hervo
SPWI405 Illus
SPWI406 Bann
SPWI407 Besch
SPWI408 Verän
SPWI409 Nekro
SPWI410 Bann
SPWI411 Bezau
SPWI412 Bezau
SPWI413 Verän
SPWI414 Nekro
SPWI415 Verän
SPWI416 Verän
SPWI417 Bezau
SPWI418 Verän
SPWI419 Bann
SPWI421 Verän
SPWI423 Besch
SPWI424 Erken
SPWI425 Verän
SPWI501 Nekro
SPWI502 Hervo
SPWI503 Hervo
SPWI504 Besch
SPWI505 Illus
SPWI506 Bezau
SPWI507 Bezau
SPWI508 Bezau
SPWI509 Bezau
SPWI510 Bann
SPWI511 Bann
SPWI512 Bann
SPWI513 Bann
SPWI514 Bann
SPWI515 Erken
SPWI516 Besch
SPWI517 Bann
SPWI518 Hervo
SPWI519 Bann
SPWI520 Besch
SPWI521 Besch
SPWI522 Bann
SPWI523 Hervo
SPWI601 Besch
SPWI602 Bann
SPWI603 Verän
SPWI604 Verän
SPWI605 Nekro
SPWI606 Bann
SPWI607 Illus
SPWI608 Bann
SPWI609 Erken
SPWI611 Bann
SPWI612 Besch
SPWI613 Verän
SPWI614 Hervo
SPWI615 Hervo
SPWI616 Verän
SPWI617 Hervo
SPWI618 Bann
SPWI619 Besch
SPWI620 Besch
SPWI621 Besch
SPWI622 Besch
SPWI623 Besch
SPWI624 Besch
SPWI625 Verän
SPWI701 Bann
SPWI702 Bann
SPWI703 Illus
SPWI704 Verän
SPWI705 Bann
SPWI707 Besch
SPWI708 Bann
SPWI711 Verän
SPWI712 Hervo
SPWI713 Nekro
SPWI714 Besch
SPWI715 Besch
SPWI716 Hervo
SPWI717 Besch
SPWI718 Besch
SPWI719 Besch
SPWI720 Nekro
SPWI721 Illus
SPWI722 Besch
SPWI803 Bann
SPWI804 Illus
SPWI805 Bann
SPWI807 Besch
SPWI808 Bann
SPWI810 Hervo
SPWI811 Besch
SPWI812 Nekro
SPWI813 Besch
SPWI815 Besch
SPWI816 Besch
SPWI817 Besch
SPWI902 Bann
SPWI903 Bann
SPWI905 Besch
SPWI907 Bann
SPWI908 Hervo
SPWI909 Verän
SPWI910 Bann
SPWI911 Hervo
SPWI912 Besch
SPWI913 Nekro
SPWI915 Hervo
SPWI916 Verän
SPWI917 Bann
`;

let schools: Map<string, string> | null = null;

export function spellSchool(resref: string): string | undefined {
  if (!schools) {
    schools = new Map();
    for (const line of SCHOOL_RAW.split('\n')) {
      const sp = line.indexOf(' ');
      if (sp > 0) schools.set(line.slice(0, sp), line.slice(sp + 1).trim());
    }
  }
  return schools.get(resref.trim().toUpperCase());
}

