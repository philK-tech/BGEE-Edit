/**
 * Eigenschaften der Gegenstände nach der deutschen Gegenstandsliste des Spiels (Waffen, Munition, Rüstungen, Schilde,
 * Helme, Schmuck, Stäbe, Taschen, Tränke, sonstige magische Gegenstände). Sie ergänzt die Werte, die der Editor selbst
 * rechnet (item-stats.ts), um das, was die Liste über einen Gegenstand sagt: Schaden oder Rüstungsklasse, besondere
 * Eigenschaften, Klassenangabe, Herkunft und durchschnittlichen Verkaufspreis. Nur was in der Liste steht, keine Werte
 * aus dem Spiel. Fehlt ein Code, gibt es keinen Eintrag.
 *
 * Format je Zeile: CODE|Schaden/RK/Dauer|Eigenschaften|Klassenangabe|Spiel|Preis
 * Klassenangabe: Kürzel der Liste (Ma, Kl, Dr, Pa, Mö, Wa, Ba, Kr, Käm, Dieb, upi, upgrade ...). Spiel: BG2, TdB (Thron
 * des Bhaal) oder bon (Bonusgegenstand aus BG:EE).
 */
const RAW = `
AEGIS2|4-7|MinST=18||BG2|1.250
AMUL01||6..36 TP d. Feuerball auf 15m r=9m (1/2 TP bei RW gg Magie)||BG2|2.500
AMUL14||RK-1, RW+1||BG2|1.500
AMUL15||RK=4 und RK-2 gg Geschosse für 50 Rd||BG2|1.250
AMUL16||Anz. Zauber 2. Grades +1||BG2|900
AMUL17||Schutz vor Bezauberung/Verwirrung/Furcht für 10 Rd||BG2|7.500
AMUL19||W+5 gg Magie||BG2|900
AMUL20||W+10 gg Magie||BG2|900
AMUL21||W+5 gg Magie, Imm. gg Energieverlust, Initiative-1 beim Zaubern, 'Wortloses Zaubern'|Kä|BG2|250
AMUL22||Imm. gg Gift, 1x/Tag 'Gift neutralisieren'||BG2|1.250
AMUL23||RW+3 gg Todesmagie||BG2|900
AMUL24||RW+5 gg Verwandlung||BG2|900
AMUL25||RW+2 gg Magie||BG2|900
AMUL26||Bewegungstempo+2, 1x/Tag 'Verbesserte Hast'||TdB|
AMUL27||RW+1; W+10 gg Magie||BG2|
AMUL28||Fallen finden und Schlösser öffnen +20%; Imm. gg Stille|Di, Ba|TdB|
AROW01|1-6||||
AROW02|2-7|ETW0 -1||BG2|5
AROW03|1-6|tötet Oger-Magier bei Berührung||BG2|8
AROW04|2-7|ETW0 -1; +2..12 TP d. Säure||BG2|10
AROW05|1-6|Treffer vergiften das Ziel (30% der akt. LP in 20s), wenn ihm kein RW gg Tod gelingt||BG2|75
AROW06|1-6|+6..36 TP d. Explosion beim Auftreffen (bei RW gg Zauber die Hälfte)||BG2|
AROW07|1-6|bannt auf dem Ziel liegende Zauber||BG2|150
AROW08|1-6|ETW0 -2; +1..2 TP d. Feuer, wenn RW gg Magie misslingt||BG2|8
AROW09|1-6|+1..2 TP d. Kälte (kein RW)||BG2|8
AROW10|1-6|ETW0 -4; +6 TP d. Spitze, wenn dem Ziel ein RW gg Tod misslingt||BG2|25
AROW11|3-8|ETW0 -2||BG2|7
AROW15|1-6|ETW0 -3||TdB|10
AX1H02|2-9||||750
AX1H04|2-7||||1
AX1H05|4-9|kehrt zurück||BG2|1.250
AX1H08|3-8|kehrt zurück, Fern-/Nahkampf||BG2|1.250
AX1H09|4-9|kehrt zurück, Fern-/Nahkampf||BG2|
AX1H10|1-6|kehrt zurück, Fern-/Nahkampf, vernichtet Untote wenn ihnen ein RW-4 gg Tod misslingt oder +5..10 TP|gut|BG2|1.750
AX1H11|3-10||||1.500
AX1H12|4-11|+2 TP d. Feuer||BG2|2.390
AX1H13|4-11|+1 TP d. Kälte und +1 TP d. Säure||BG2|2.350
AX1H14|4-11|RK-1; regeneriert 1 LP/Rd|upi|TdB|2.350
AX1H15|6-13|RK-1; KO+1; regeneriert 3 LP/Rd; 10% der Treffer töten den Gegner durch Enthauptung|upgrade|TdB|
AX1H16|5-19|kehrt zurück, Fern-/Nahkampf; misslingt dem Ziel ein RW gg Tod, wird es zurückgeworfen und erleidet zusätzlich 2..12 TP||BG2|
AX1H17|4-11||||2.000
BAG02||nimmt 20 Edelsteine oder Schmuckteile auf||BG2|100
BAG03||nimmt 20 Spruchrollen auf||BG2|100
BAG04||nimmt beliebige Gegenstände auf (ohne Gewicht)||BG2|250
BAG05||nimmt bis zu 2.000 Pfeile / Bolzen / Schleuderkugeln auf||TdB|100
BAG06||nimmt bis zu 100 Flaschen auf||TdB|100
BAG19||nimmt beliebige Gegenstände auf (ohne Gewicht)||TdB|250
BELT02||RK-3 gg Klinge||BG2|750
BELT03||RK-4 gg Wucht||BG2|750
BELT04||RK-3 gg Stich- und Geschosswaffen||BG2|750
BELT05||wechselt das Geschlecht|verfl|BG2|100
BELT06||Stärke=19||BG2|5.000
BELT07||Stärke=20||BG2|6.250
BELT08||Stärke=21||BG2|6.500
BELT09||1x/Tag Konstitution=18 für 8 Stunden||BG2|3.300
BELT10||RW+5 gg Odem, W+25 gg Geschosse, W+50 gg magischen Schaden||BG2|6.250
BELT11||Stärke=22||TdB|
BLUN03|3-8||||1.000
BLUN05|3-8||||750
BLUN07|3-9||||900
BLUN10|2-7|+3 Waffe gg Untote, +1 TP d. Säure||BG2|
BLUN12|3-8|vernichtet Untote (RW-4 gg Tod, sonst 6-16 TP), Upgrade auf +2 möglich|upi|BG2|2.250
BLUN13|4-9||||1.500
BLUN14|5-10|+ je 1 TP d. Feuer/Kälte/Säure; wirkt Verlangsamung für 20 Rd (kein RW)|upi|BG2|2.250
BLUN15|4-10||||1.250
BLUN16|4-10|'Schlaf' für 18s (Mensch/Halbmensch, RW+4 gg Gift)||BG2|1.750
BLUN17|4-10|+5 TP d. Gift, wenn dem Gegner kein RW gg Gift gelingt||BG2|1.750
BLUN18|5-10|+2 TP gg humanoide Wesen||BG2|2.500
BLUN19|4-9|ST=18||BG2|1.750
BLUN20|3-8|verlangsamt für 12s (RW+3 gg Magie)||BG2|1.500
BLUN21|4-9||||1.250
BLUN22|4-9|+3 TP d. Säure||BG2|5.000
BLUN23|3-8|+3 Waffe gg Untote||BG2|500
BLUN24|3-8|+2 TP/Rd d. stechende Splitter (max. 4 Rd)||BG2|500
BLUN25|4-9|vernichtet Untote (RW-4 gg Tod, sonst 6-16 TP), Imm. gg Entzug von Lebensenergie|upgrade|BG2|3.750
BLUN26|4-9|+3 TP d. Feuer; 20% der Treffer verursachen +10 TP d. Feuer; 7% wirken 'Feuerball'|upi|TdB|5.000
BLUN27|6-11|+5 TP d. Feuer; 30% der Treffer verursachen +15 TP d. Feuer; 5% wirken 'Feuerball'|upgrade|TdB|
BLUN28|5-10|+1..6 TP d. Elektrizität|upi|TdB|1.750
BLUN29|7-12|+1..6 TP d. Elektrizität; 5% aller Treffer wirken 'Kugelblitz' auf den Gegner; W+20 gg Elektrizität|upgrade|TdB|
BLUN30|7-12|+ je 2 TP d. Feuer/Kälte/Säure/Gift/Elektrizität; [33%] der Treffer verlangsamen den Gegner (kein RW), Handlungsfreiheit|upgrade|TdB|
BLUN30C|6-11|+ je 1 TP d. Feuer/Kälte/Säure/Gift; [33%] der Treffer verlangsamen den Gegner (kein RW)|upgrade|TdB|
BLUN31|4-9||||
BLUN32|5-10||||
BLUN33|5-10||||
BLUN34|5-11||||
BOLT01|1-8||||
BOLT02|1-8|ETW0 -1||BG2|3
BOLT03|1-8|+4-16 TP d. Elektrizität (1/2 TP bei RW gg Odem)||BG2|15
BOLT04|1-8|vergiften (2 TP/Rd für 15s), wenn dem Opfer kein RW gg Tod gelingt||BG2|38
BOLT06|1-8|ETW0 -2||BG2|8
BOLT07|2-3|Betäubung für 2 Rd (RW gg Magie, nur Jan)|rpc|BG2|5
BOLT08|2-9|ETW0 -1; vernichtet Rakshasas bei Berührung||BG2|60
BOLT09|1-8|ETW0 -3||TdB|8
BOOT01||doppelte Geschwindigkeit||BG2|1.150
BOOT02||Verbergen+15, Leise+20|Dieb|BG2|750
BOOT03||W+50 gg Kälte||BG2|450
BOOT04||RK-5 gg Geschosse||BG2|1.250
BOOT05||W+50 gg Elektrizität||BG2|450
BOOT07||RK-2, Träger wird alle 12s zu einem Feind in Sichtweite versetzt|Dieb|BG2|1.250
BOOT08||Leise+30|Ma|BG2|1.250
BOOT10||doppelte Geschwindigkeit plus Hast, der Träger kann nicht angreifen/zaubern||BG2|5.000
BOOT11||1x/Tag für 30s Immunität gegen normale Waffen||BG2|2.500
BOOT12||Imm. gg hinterhältige Angriffe; 2x/Tag 'Steinhaut'||TdB|
BOW02|M+1|ETW0 -1||BG2|1.250
BOW04|M|ETW0 -1||BG2|800
BOW06|M|ETW0 -1|||175
BOW07|M|ETW0 -2||BG2|2.750
BOW08|M|ETW0 -2||BG2|2.250
BOW09|M+2|ETW0 -1||BG2|1.850
BOW10|M+2|ETW0 -3; 1x/Tag zusätzlich ETW0-7 für 9 Sek||BG2|3.900
BOW11|M+3|ETW0 -2; Mindeststärke=19||BG2|2.570
BOW12|M|ETW0 -3||BG2|1.250
BOW13|M|ETW0 -4; W+20 gg Magie||TdB|1.750
BOW14|M+1|ETW0 -1; Ang/Rd=3||BG2|1.750
BOW15|1-6|ETW0 -3; benötigt keine Pfeile||BG2|2.500
BOW16|M+1|ETW0 -2||BG2|1.375
BOW17|M|ETW0 -1||BG2|1.000
BOW18|M|ETW0 -2||BG2|1.100
BOW19|2|ETW0 -4; benötigt keine Pfeile, TP+1-8 d. Elektrizität, W+20 gg Elektrizität|upgrade|BG2|3.750
BOW20|2|ETW0 -4; W+5% gg Feuer/Kälte; 1x/Tag 'Verbesserte Hast'|upi|TdB|
BOW21|2|ETW0 -5; W+5% gg Feuer/Kälte; 1x/Tag 'Verbesserte Hast'|upgrade|TdB|
BOW22|M|ETW0 -4; Bewegungstempo des Trägers +2|upi|TdB|1.850
BOW23|M|ETW0 -5; Bewegungstempo des Trägers +2|upgrade|TdB|
BOW24|M+1|ETW0 -4||TdB|
BOW25|M|ETW0 -3||TdB|
BOW26|M|ETW0 -3||TdB|
BRAC01||RK=8||BG2|500
BRAC02||RK=7||BG2|1.250
BRAC03||RK=6||BG2|1.500
BRAC04||ETW0-2 für Fernkampf|Ma, Kl|BG2|2.000
BRAC06||Stärke=18/00|Kä|BG2|4.500
BRAC07||Geschick=18||BG2|3.500
BRAC08||ETW0+10, Geschick-2|verfl|BG2|1
BRAC09||ETW0-1||BG2|2.000
BRAC10||ETW0-1, TP+2||BG2|3.000
BRAC11||ETW0+5, TP-5, Zaubern=25%|verfl|BG2|150
BRAC13||RK=5||BG2|1.800
BRAC14||RK=4||BG2|2.500
BRAC15||RK=3||BG2|3.750
BRAC16||1x/Tag 'Verbesserte Hast' für 20s||BG2|3.500
BRAC17||Diebstahl+20||BG2|2.500
BRAC18||RK-2 gg Geschosse|Ma, Kl|BG2|2.500
BRAC19||ETW0-4 und TP+4 bei Angriff mit Fäusten||BG2|2.500
BRAC20||1x/Tag 'Heilung' von 10 LP und 'Gift neutralisieren'|Ma, Kl|BG2|2.500
BRAC21||ETW0-1, TP+2, Ang/Rd+1/2|Kr|TdB|4.500
BRAC22||LPmax+10|upi, Pa|TdB|4.500
BRAC23||LPmax+10; 1x/Tag 'Auferstehung', 1x/Tag 'Kritische Wunden heilen'|upgrade, Pa|TdB|
BRAC25||max. Anzahl Zauber des 2., 3. und 4. Grades +1; RK-1; ETW0-1|upgrade, Ba|TdB|
BRAC26||RK-1; LPmax+15||TdB|
BRUENPLA|RK=-1|nur RK-1 gg Stich/Geschosse, RK-2 gg Klinge (Begleiter Drizzts)||BG2|4.500
BULL01|2-5|Wuchtschaden||BG2|
BULL02|3-6|ETW0 -1; Wuchtschaden||BG2|4
BULL03|4-7|ETW0 -2; Wuchtschaden||BG2|8
BULL04|3-6|ETW0 -1; +2 TP d. Feuer; Wuchtschaden||BG2|4
BULL05|5-8|ETW0 -3; Wuchtschaden||TdB|10
BULL06|6-9|ETW0 -4; Wuchtschaden||TdB|12
CHAN02|RK=4||||800
CHAN03|RK=3||||2.500
CHAN05|RK=3||||1.000
CHAN06|RK=1|Zaubern=100 (Drizzts Rüstung)||BG2|4.725
CHAN07|RK=2||||3.250
CHAN09|RK=2|W+20 gg Feuer||BG2|3.250
CHAN10|RK=1||||3.500
CHAN11|RK=0||||6.250
CHAN13|RK=4||||3.750
CHAN14|RK=3||||3.850
CHAN15|RK=2||Barde|BG2|5.000
CHAN16|RK=1||||15.000
CHAN17|RK=2||||1.250
CHAN18|RK=1|RW+1|||1.750
CHAN19|RK=0|Imm. gg normale Waffen|upgrade|TdB|
CHAN20|RK=-2|W+50 gg Kälte, 3x/Tag 'Kältekegel'|upgrade|TdB|
CLCK01||RK-1, RW+1||BG2|2.500
CLCK03||RK-4 gg Geschosse, RW+2 gg Tod/Odem/Stäbe||BG2|1.750
CLCK04||verwandelt in einen Wolf||BG2|2.000
CLCK06||schützt vor Entdeckungszaubern||BG2|500
CLCK07||Charisma+2||BG2|750
CLCK09||W+20 gg Kälte|Ma|BG2|150
CLCK10||W+20 gg Feuer|Ma|BG2|150
CLCK11||W+20 gg Elektrizität|Ma|BG2|150
CLCK12||RK-1 gg Klinge, RW+1 gg Tod|Ma|BG2|300
CLCK13||RK-1 gg Geschosse, RW+1 gg Odem|Ma|BG2|300
CLCK14||RK-1 gg Wucht, RW+1 gg Verwandlung|Ma|BG2|300
CLCK16|RK=5|RW+1, W+5 gg Magie|Ma, neut|BG2|10.250
CLCK17|RK=5|RW+1, W+5 gg Magie|Ma, böse|BG2|5.250
CLCK19|RK=5|RW+1, W+5 gg Magie|Ma, gut|BG2|10.250
CLCK20||RK-1 und RK-5 gg Geschosse für 1 Rd||BG2|1.250
CLCK23||List+50||BG2|3.750
CLCK24||reflektiert Schaden d. Elektrizität auf den Angreifer||BG2|2.750
CLCK25||1x/Tag 6 Wurfpfeile +5 erschaffen||BG2|3.250
CLCK26||reflektiert magischen Schaden auf den Angreifer||BG2|3.750
CLCK27||RK-1, 1x/Tag: Träger kann sich in Ratte, Troll oder Senfgallerte verwandeln||BG2|2.000
CLCK29|RK=3||Ma|BG2|300
CLCK30||Imm. gg Furcht und Panik (Questgegenstand)||BG2|150
CLCK31||RK-2; RW+2; 1x/Tag 'Hast', 1x/Tag 'Erweiterte Unsichtbarkeit'|upgrade|TdB|
CLCK32||RK-1; RW+1; ETW0-2 für Zweithand|upgrade, Wa|TdB|
COMPON05||W+50 gg Wuchtwaffen|upi|TdB|
DAGG02|2-5||||150
DAGG03|3-6||||1.000
DAGG04|3-8||||2.000
DAGG05|1-4|Ang/Rd=2|||1
DAGG11|4-10|Ang/Rd+1, kehrt in die Hand zurück||BG2|1.750
DAGG12|5-11|Ang/Rd+1, kehrt in die Hand zurück, +1..2 TP d. Feuer||BG2|2.750
DAGG13|4-7|'Schlaf' für 2 Rd (RW gg Gift)||BG2|1.500
DAGG14|5-8||||3.000
DAGG15|3-6||||1.000
DAGG16|1-4|Ang/Rd=2, +2 TP/s d. Gift für max. 10s (RW gg Gift)||BG2|1
DAGG17|3-6|20% der Treffer halten den Gegner für 2 Rd fest, wenn ihm kein RW gg Tod gelingt||BG2|1.000
DAGG18|1-4|Ang/Rd=2|||5
DAGG20|5-8|15% der Treffer entziehen Lebenskraft||BG2|3.000
DAGG21|5-8|5% der Treffer machen den Träger für 60s unsichtbar|upi|TdB|3.000
DAGG22|6-9|5% der Treffer verursachen +1..8 TP d. Feuer und +1..8 TP d. Elektrizität; 15% der Treffer machen den Träger für 60s unsichtbar|upgrade|TdB|
DAGG23|3-6||upi|TdB|1.000
DAGG24|4-7||||
DART01|1-3||||
DART02|2-4|ETW0 -1||BG2|4
DART03|1-3|Betäubung für 7 Rd (RW gg Magie)||BG2|50
DART04|1-3|+1 TP/s d. Gift für 20s (RW gg Tod)||BG2|25
DART05|2-4|ETW0 -1; +1 TP/3s d. Gift für 40s||BG2|75
DART08|4-6|ETW0 -3; kehrt in die Hand des Werfers zurück||TdB|625
DWCLCK01||List+75, RW+6 gg Drachenodem||BG2|238
HALB02|2-11||||1.000
HALB03|3-12||||1.750
HALB04|4-13|+6 Waffe gg Drachen||BG2|2.750
HALB05|1-10|+ je 1 TP d. Kälte/Feuer/Elektrizität/Säure und Gift||BG2|3.250
HALB06|5-14|3x/Tag 'Blindheit' im Umkreis von 3m um die Waffe (RW gg Magie)||BG2|5.750
HALB07|3-12||||1.750
HALB08|3-12|+2 TP d. Kälte||BG2|1.750
HALB09|5-14|15% der Treffer verursachen +15 TP d. Entzug von Körperflüssigkeit; vernichtet Feuerelementare, Ifriti und Salamander|upgrade|BG2|3.750
HALB10|5-14|2x/Tag 'Mantel der Furcht'|upi|TdB|
HALB11|7-16|+3..18 TP d. Gift, wenn dem Ziel kein RW gg Gift gelingt; 10% der Treffer 'köpfen' den Gegner (kein RW); 2x/Tag 'Mantel der Furcht'|upgrade|TdB|
HALB12|4-13||||
HAMM02|3-6||||750
HAMM03|4-7|+1 TP d. Elektrizität||BG2|1.500
HAMM04|3-6|+4 Waffe gg große Humanoide||BG2|1.790
HAMM05|4-7|+1 TP d. Elektrizität||BG2|
HAMM06|5-11|+8 TP gg Riesen und Oger (Nah-/Fernkampf)|nur Zwerge|BG2|6.000
HAMM07|5-11|MinST=18, upgradefähig zum 'Crom Faeyr'|upi|BG2|5.000
HAMM08|4-7||||1.500
HAMM09|5-11|ST=25; +5 TP d. Elektrizität; vernichtet Stein-/Tongolems, Ettins und Trolle|upgrade|BG2|7.750
HAMM10|6-12|Imm. gg Lebenskraftentzug; Untote werden bei Treffer vernichtet bzw. erleiden bei gelungenem RW-4 gg Tod 12..24 TP|upi|TdB|
HAMM11|7-13|Imm. gg Lebenskraftentzug und Furcht; Untote werden bei Treffer vernichtet bzw. erleiden bei gelungenem RW-4 gg Tod 14..26 TP; 1x/Tag 'Feuerriesenstärke', 1x/Tag 'Massenheilung'|upgrade|TdB|
HAMM12|5-8||||
HELM03|RK-1|Charisma+1||BG2|1.750
HELM04||RW+1, W+20 gg Kälte/Feuer/Elektrizität||BG2|1.000
HELM05||Nachtsicht bis zu 36m||BG2|400
HELM06||Imm. gg Bezauberungen||BG2|400
HELM07|RK-1|RW+1, TW-1, Lmax+5||BG2|3.500
HELM16||Imm. gg Feuer, 1x/Tag 'Feuerball', 'Regenbogenstrahlen', 'Sonnenstrahl'||BG2|3.945
HELM17||1x/Tag 'Todeszauber'||BG2|2.500
HELM18||regeneriert 2 LP/Min||BG2|2.500
HELM19|RK-1|||BG2|2.500
HELM20||LPmax+10%, ETW0-1||BG2|2.500
HELM21||W+25 gg Feuer/Kälte/Elektrizität||BG2|2.500
HELM23||IN+1||TdB|
HELM24||KO+1||TdB|
HELM25||WE+1||TdB|
HELM26|RK-1|RW gg Tod +4||TdB|
HELM27||max. Anzahl Zauber des 7. Grades +1|Ma|TdB|
HELM28||LPmax+10; max. Anzahl Zauber des 7. und 8. Grades +1|upgrade, Ma|TdB|
HELM30||Imm. gg hinterhältige Angriffe und Gift; 3x/Tag 'Wahrer Blick'|Di|TdB|
HELM31||W+25 gg Feuer, Kälte, Gift, Säure und Elektrizität|upi, Kr|TdB|2.500
HELM32||W+25 gg Feuer, Kälte, Gift, Säure und Elektrizität; 1x/Tag 'Aura der Ehrfurcht' (alle Feinde, denen ein RW-2 gg Zauber misslingt, fliehen in Panik)|upgrade, Kr|TdB|
HELM34|RK-1|LPmax+15; regeneriert 1 LP/6s|Kä|TdB|
KUOBOLT|2-12|betäuben für 4 Rd, wenn dem Opfer kein RW gg Gift gelingt||BG2|
LEAT02|RK=7||||500
LEAT03|RK=6||||1.750
LEAT05|RK=6||||750
LEAT06|RK=5|RK=15 gg Fernkampfwaffen|verfl|BG2|1.250
LEAT07|RK=5||||2.250
LEAT08|RK=4|List+15|Dieb|BG2|5.250
LEAT09|RK=5||||2.750
LEAT10|RK=6|List-20, Öffnen u. Fallen-10, Diebstahl-30||BG2|4
LEAT11|RK=6||||1.750
LEAT12|RK=5||||2.750
LEAT13|RK=4|RW+3 gg Lähmung und Gift||BG2|3.500
LEAT14|RK=3|List+20||BG2|4.250
LEAT16|RK=4|W+10 gg Geschosse, aber Charisma-1||BG2|2.500
LEAT17|RK=3|||BG2|5.000
LEAT18|RK=2|RW-2 gg Lähmung und Gift||BG2|3.500
LEAT19|RK=1|W+50 gg Säure|upgrade|BG2|500
LEAT20|RK=3|Imm. gg Verwirrung, W+15 gg Kälte/Feuer/Säure, RK-2 gg Stich/Geschosse||BG2|4.500
LEAT21|RK=3|List+20, W+20 gg Magie, RW+4|upgrade, böse|BG2|1
LEAT23|RK=1|wird der Träger getroffen, erleidet der Angreifer 1..4 TP d. Feuer||TdB|
LEAT24|RK=1|erhöht das Bewegungstempo wie Siebenmeilenstiefel||TdB|
MISC3A||1x/Tag wirkt den gerade aufgeschlagenen Zauber|upi|BG2|
MISC3D||1x/Tag beschwört Löwen für 5 Min||BG2|1.000
MISC3E||1x/Tag beschwört Jagdspinne für 5 Min, Fähigkeiten: Angriffe mit Gift, 'Phasentor' und 'Netz' für 2 Rd (RW gg Magie)||BG2|1.000
MISC3F||1x/Tag beschwört Astralhund für 5 Min, Fähigkeiten: Angriffe mit 2-8 TP plus Entzug von 20% Lebensenergie und 20% Verlangsamung||BG2|1.000
MISC3H||1x/Tag 'Lähmung' für 2 Rd und 2-20 TP d. Schockwelle (1/2 TP bei RW gg Lähmung)||BG2|
MISC3I||1x/Tag beschwört Berserker der 5. Stufe für 1 Min|upi|BG2|500
MISC3J||1x/Tag beschwört Berserker der 7. Stufe für 1 Min|upgrade|BG2|1.500
MISC3K||1x/Tag beschwört Berserker der 9. Stufe für 1 Min|upgrade|BG2|2.500
MISC3L||wirkt 'Stille' in Hörweite für 1 Min (RW gg Odem)||BG2|
MISC3M||3x/Tag 'Verwirrung' für alle Wesen in Hörweite (RW gg Magie)|Ba|BG2|500
MISC3N||3x/Tag 'Furcht bannen' r=9m|Ba|BG2|500
MISC3O||3x/Tag bannen von Festhaltezauber und ähnlichen Effekten|Ba|BG2|
MISC3P||3x/Tag 'Identifizierung'||BG2|1.000
MISC3T||1x/Tag beschwört Cerebus für 5 Min, 1x Mondhundgeheul, 1x Heilender Speichel (heilt 8 TP/Blindheit/Taubheit/Krankheit, Vergiftung), 1x Mondhundsicht (bannt Illusionen und Unsichtbarkeit, Böses und Fallen entdecken), 1x 'Verbesserte Unsichtbarkeit', 3x 'Spiegelbild'|Wa|BG2|
MISCBC|4-11|15% der Treffer entziehen dem Gegner 4 Stufen Lebenskraft, wodurch der Träger um 20 LP geheilt wird, für 20s von 'Hast' betroffen ist und Stärke+3 erhält||BG2|5.000
NEBDAG|3-6|+2 TP/s d. Gift (RW gg Gift, max. 10 TP), Verlangsamen für 2 Rd|böse|BG2|500
NPARM|RK=9|W+25 gg alle Waffen, RK-5 gg Geschosse (nur Jan)|rpc|BG2|3
NPBOW|M|ETW0 -2; kann nur von Halblingen verwendet werden|rpc|BG2|50
NPCHAN|RK=2|W+25 gg Feuer/Säure/Magie, Imm. gg Bezauberung (nur Valygar)|rpc|BG2|50
NPCLCK||RK-1, RW+1 (nur Cernd)|rpc|BG2|50
NPMISC2||Diebstahl+20, Öffnen+20 (nur Jan)|rpc|BG2|
NPPLAT|RK=0|gewährt Handlungsfreiheit, RW+1 (nur Keldorn)|rpc|BG2|50
NPSHLD|RK-2|W+30 gg Kälte/Feuer, 2x/Tag Schutz gg normale Geschosse (trägt Anomen)||BG2|
NPSTAF|3-8|regeneriert 1 LP/12s (nur Cernd)|rpc|BG2|500
NPSW01|3-8|Imm. gg Verlangsamung und Betäubung, verlangsamt für 45s (RW gg Stäbe) (nur Halblinge, Mazzy)|rpc|BG2|5
NPSW02|2-11|kann nur von Yoshimo verwendet werden|rpc|BG2|50
NPSW03|3-12|Jeder, der den Träger trifft, erleidet 5 TP d. Magie (nur Keldorn)|rpc|BG2|2.125
NPSW04|3-12|+2 TP/Rd d. Gift für 2 Rd (nur Valygar)|rpc|BG2|10
NPSW05|3-8|+3 TP d. Gift (RW gg Gift) (nur Tieflinge, Haer Daelis)|rpc|BG2|375
NPSW06|3-8|Gegner GE-2 für 30s (nur Tieflinge, Haer Daelis)|rpc|BG2|375
PLAT05|RK=0||||8.500
PLAT06|RK=1|RK-1 gg Stich/Geschosse|upgrade|BG2|2.500
PLAT08|RK=0||||4.400
PLAT10|RK=2||||2.500
PLAT11|RK=1|RW+2 gg Magie||BG2|3.000
PLAT12|RK=0||||3.300
PLAT13|RK=-1|W+15 gg Feuer/Säure, RK-6 gg Klinge||BG2|3.750
PLAT15|RK=-1||||5.000
PLAT16|RK=-2||||6.250
PLAT17|RK=-2|Charisma-5, Stärke-2|verfl|BG2|4.250
PLAT18|RK=-1|W+50 gg Feuer|upgrade|BG2|6.250
PLAT19|RK=-1|durch Zauber 'Begrenzter Wunsch' geschaffen||BG2|50
PLAT20|RK=-1|W+90 gg Elektrizität|upgrade|TdB|
PLAT21|RK=-2|W+5 gg Magie, Imm. gg hinterhältige Angriffe||TdB|
PLAT22|RK=-2|W+20 gg Feuer, GE+1||BG2|
POTN02|10 Rd|W+50% gg Feuer|||200
POTN03|10 Rd|Stärke=19|Krieger||150
POTN04|10 Rd|Stärke=21|Krieger||375
POTN05|10 Rd|Stärke=22|Krieger||500
POTN06|10 Rd|Stärke=23|Krieger||625
POTN07|10 Rd|Stärke=24|Krieger||750
POTN08||heilt bis zu 9 LP (auch als trüber Trank)|||38
POTN09|10 Rd|LPmax+10%, ETW0-10%, Schaden+2|Käm||400
POTN10|12 Std|Unsichtbarkeit (solange nicht gekämpft wird)|||125
POTN11|50 Rd|RK=0, RW+5 (auch als trüber Trank)|Krieger||600
POTN12|10 Rd|Stärke=20|Krieger||250
POTN14|50 Rd|verdoppelt Bewegungs- und Kampfgeschwindigkeit (auch als trüber Trank)|||250
POTN15|24 Std|IN=25, W+50% gg Magie, aber ST und WE=3|||250
POTN17||heilt bis zu 10 LP, Vergiftung und Krankheit|||125
POTN18|100 Rd|W+100% gg Elektrizität, RK-10 gg Wucht|||300
POTN19|150 Rd|Geschick=18|||150
POTN20||verlangsamt/heilt Vergiftungen|||50
POTN21||wirkt gg 'Schwachsinn' und 'starres Denken'|||350
POTN22|100 Rd|W+50% gg Kälte|||125
POTN24|100 Rd|RK-5|||350
POTN26||geworfen: 6..36 TP d. Feuerball, r=12m (1/2 TP bei RW gg Magie)|||225
POTN27||6..60 TP d. Feuerkegel (1/2 TP bei RW gg Odem)|||125
POTN28|150 Rd|Konstitution=18|||250
POTN29|150 Rd|IN+4 (max. 25)|||150
POTN30|200 Rd|Nachtsicht bis zu 36m|||50
POTN31|100 Rd|W+50% gg Elektrizität|||85
POTN33|50 Rd|Imm. gg Magie des 1..5. Grades|||750
POTN34|100 Rd|W+50% gg Magie|||500
POTN35|3 Rd|W+50% gg Magie/Kälte/Feuer/Säure/Elektrizität, RW+20|||625
POTN36|3 Std|Öffnen und Diebstahl+40%|Dieb||200
POTN37|12 Std|IN und GE+3|||250
POTN38|10 Rd|Imm. vor Versteinerung/Verwandlung|||200
POTN39|6 Std|alle Diebesfähigkeiten+20%|Dieb||175
POTN41|4 Rd|LPmax+20%, ETW0-20%, alle Diebesfähigkeiten+20%|||850
POTN42|30 Rd|regeneriert 2 LP/Rd (max. 60 TP)|||250
POTN43|6 Std|Weisheit=18|||150
POTN45|100 Rd|Imm. gg Einschränkungen der Bewegungsfreiheit|||125
POTN46|50 Rd|RK=0, RW+3, aber GE-3|||250
POTN52||heilt bis zu 27 LP|||90
POTN55||heilt bis zu 40 LP|tdb||305
QUIVER01||enthält eine unbegrenzte Anzahl von Pfeilen +1|upi|TdB|1.000
QUIVER02||enthält eine unbegrenzte Anzahl von Bolzen +1|upi|TdB|1.000
QUIVER03||enthält eine unbegrenzte Anzahl von Pfeilen +2|upgrade|TdB|
QUIVER04||enthält eine unbegrenzte Anzahl von Bolzen +2|upgrade|TdB|
QUIVER05||enthält eine unbegrenzte Anzahl von Schleudersteinen +1|upi|TdB|
QUIVER06||enthält eine unbegrenzte Anzahl von Schleudersteinen +2|upgrade|TdB|
RING02||W+40 gg Feuer||BG2|750
RING03||'Tiere bezaubern' für 100 Rd||BG2|2.500
RING04||GE und LI-50%, Zaubern=25%|verfl|BG2|25
RING05||1x/Tag Unsichtbarkeit||BG2|10.000
RING06||RK-1, RW+1||BG2|1.500
RING07||RK-2, RW+2||BG2|3.500
RING08||Anz. Zauber 5.-7. Grades +1|Ma|BG2|3.500
RING09||Imm. gg alle Bewegungseinschränkungen||BG2|2.750
RING20||2..12 TP d. Odem (kein RW, Reichweite 36m, 1 Ziel)||BG2|2.500
RING21||Nachtsicht auf 36m||BG2|375
RING22||Anz. Zauber 1-4. Grades +1 (Klerikerquest 2)|Kl, Dr|BG2|5.000
RING23||IN=3, WE=3|verfl|BG2|50
RING26||1x/Tag 'Dschinn beschwören' (nur wenn man sich für Bodhi gegen die Schattendiebe wendet)||BG2|1.000
RING27||W+50 gg Feuer, Feuerelementare bezaubern (RW+2), 1x/Tag 'Brennende Hände' und 'Flammenschlag'||BG2|1.500
RING28||Luftelementar bezaubern (RW+2), 1x/Tag 'Verbesserte Unsichtbarkeit' für 10 Rd||BG2|1.500
RING29||RK-1, Erdelementar bezaubern für 45s (RW+2), 1x/Tag 'Stein zu Fleisch'||BG2|1.500
RING30||Charisma=18, 1x/Tag 'Personen bezaubern'||BG2|2.250
RING31||regeneriert 1 LP/6 Sek||BG2|2.000
RING33||1x/Tag 5-30 TP und Zurückwerfen (1 Ziel)||BG2|2.250
RING34||1x/Tag 'Geringere Zauber zurückwerfen'||BG2|3.750
RING35||Öffnen+25||BG2|1.500
RING36||Fallen finden+25||BG2|1.500
RING39||regeneriert 3 LP/s, RK-2, RW+2, W+10 gg Magie, Imm. gg Krankheit/Gift, 1x/Tag 'Unsichtbarkeit', 3x/Tag 'Verbesserte Hast'||BG2|2.000
RING40||Anz. Zauber 2-4. Grades +1||BG2|2.000
RING41||RK-3, RW+3||BG2|
RING43||Eichenring|upi, Dr|TdB|
RING44||max. Anzahl Zauber des 6. und 7. Grades +1|upgrade, Dr|TdB|
RING46||Imm. gg Gift||TdB|
RODS01||absorbiert Magie für 24s|Ma, Kl|BG2|1.250
RODS02||kann in jede der folgenden Waffen verwandelt werden: (1) Streitkolben +2: Furcht für 4 Rd (RW+5 gg Magie), (2) Langschwert +1: Festhalten für 5 Rd (RW+5 gg Magie), (3) Speer +3: TP+2-8 d. Magie (RW+6 gg Magie)|Dr, Kl|BG2|2.500
RODS03||wirkt den Zauber 'Auferstehung'|Dr, Kl|BG2|4.000
RODS04|4-11|vernichtet Golems (RW gg Tod, sonst 11..18 TP)|Kl, Ma|BG2|4.950
RODS05|4-9|Panik für 4 Rd (RW+4 gg Magie), aber [20%] CH-1 für Anwender||BG2|2.750
RODS06||Ladungen: Rubinroter Strahl der Aufhebung|Kr|TdB|
SHLD02|RK-2||||500
SHLD04|RK-2||||750
SHLD06|RK-2||||1.000
SHLD07|RK-2|RK-4 gg Geschosse||BG2|1.750
SHLD17|RK-2|kein Schutz vor Stichwaffen||BG2|125
SHLD19|RK-3||||1.750
SHLD20|RK-1|Geschick+1, kein Schutz vor Stichwaffen||BG2|1.000
SHLD21|RK-3|W+25 gg Kälte/Feuer/Elektrizität||BG2|1.250
SHLD22|RK-5||||5.000
SHLD23|RK-4|RK-7 gg Geschosse||BG2|4.500
SHLD24|RK-2|reflektiert Geschosse auf den Angreifer||BG2|1.250
SHLD25|RK-3|RK-2 gg Geschosse, Imm. gg Bezauberung/Verwirrung/Beherrschung und 'Personen festhalten'||BG2|2.500
SHLD26|RK-3|W+5 gg Magie||BG2|1.375
SHLD27|RK-4||||2.500
SHLD28|RK-3||||1.250
SHLD29|RK-3||||1.250
SHLD31|RK-5|W+10% gg Feuer, Kälte, Säure, Gift||BG2|
SHLD32|RK-5|RW+1||BG2|
SLNG02|M+1|ETW0 -1||BG2|50
SLNG03|M+3|ETW0 -3||BG2|350
SLNG04|M+2|ETW0 -2||BG2|375
SLNG05|M+3|ETW0 -3||BG2|750
SLNG06|M+4|ETW0 -4; 1x/Tag Schallangriff, Ziel ist für 3 Rd benommen, wenn ihm kein RW gg Magie gelingt||BG2|1.250
SLNG07|M+2|ETW0 -2; plus Schadensmodifikator für hohe Stärke||BG2|900
SLNG08|M+4|ETW0 -4; 1x/Tag 5 Schleuderkugeln +4 erzeugen|upi|TdB|1.250
SLNG09|M+5|ETW0 -5; 1x/Tag 5 Schleuderkugeln +4 erzeugen|upgrade|TdB|
SPER02|2-7||||500
SPER03|4-9|Treffer fügen dem Benutzer 3 TP zu|verfl|BG2|1.000
SPER05|3-8||||750
SPER06|4-9||||1.000
SPER07|3-8|Imm. gg Bezauberung und Festhalten, RW+3 gg Tod||BG2|750
SPER08|4-9|+10 TP d. Stich||BG2|1.000
SPER09|2-7|+1 TP d. Elektrizität||BG2|1.650
SPER10|5-10|+4 TP d. Gift||BG2|4.950
SPER11|5-10||upi|TdB|4.950
SPER12|7-12|gelingt dem Gegner kein RW gg Magie, wird er für 3 Rd festgehalten und erleidet +6..11 TP/Rd; Handlungsfreiheit|upgrade|TdB|
STAF02|2-7||||250
STAF05|10-15|begrenzte Anzahl an Ladungen, verschwindet||BG2|1.250
STAF06|4-10|wird einhändig als Streitkolben verwendet|Mö|BG2|1.450
STAF07|4-11|Schaden d. Stich|Mö|BG2|2.000
STAF08|4-9||||2.750
STAF09|3-8|1x/Tag 'Beherrschung'|Mö|BG2|1.250
STAF10|2-7|RK-2, RW+2 gg Tod, 1x/Ladung: Heilung von 6..21 LP, Krankheit und Gift|Kl|BG2|1.250
STAF11|2-7|RK-2, RW+2, gewährt 'Unsichtbarkeit' und 'Schutz vor Bösem', Imm. gg Bezauberung, bannt Magie bei Treffer, 3x/Tag 'Feuerball' kombiniert mit 'Blitzstrahl', 1x/Tag 'Zauberfalle' für 8 Std (gilt als +5 Waffe)|Ma|BG2|20.000
STAF12|3-8|RK-2, RW+2, 1x/Tag 'Kugel der Unverwundbarkeit', 'Blitzstrahl der Lähmung'|Ma|BG2|1.250
STAF13|3-8|10% der Treffer betäuben (RW gg Magie), 1x/Tag Blitzstrahl, Betäubung und 'Blitze herbeirufen'|Kl, Dr|BG2|1.250
STAF14|5-10|RK-3, Rindenhaut (RK=3), 1x/Tag 'Watschelnden Komposthaufen beschwören' und 'Verbessertes Tiere bezaubern' für 5 Min|Dr, Wa|BG2|11.666
STAF15|3-8|vernichtet Luftelementare (RW gg Magie), 1x/Tag 'Luftelementar beschwören' für 1 Std und 'Schlafgas-Wolke'||BG2|1.250
STAF16|3-8|vernichtet Erdelementare (RW gg Magie), 1x/Tag 'Erdelementar beschwören' für 1 Std und 'Stein zu Fleisch'||BG2|7.500
STAF17|3-8|vernichtet Feuerelementare (RW gg Magie), 1x/Tag 'Feuerelementar beschwören' und 'Feuerschild Rot'||BG2|1.250
STAF18|3-8||||1.250
STAF19|4-9||||2.750
STAF20|5-10||Dr|BG2|6.750
STAF21|11-16|10% der Treffer werfen den Gegner zurück und betäuben ihn|upi|TdB|
STAF22|13-18|+1..4 TP d. Spitze; [15%] der Treffer werfen den Gegner zurück und betäuben ihn|upgrade|TdB|
STAF23|3-8|50% der Treffer vergiften (2 TP/s für 1 Rd), wenn dem Gegner kein RW gg Gift gelingt|upi|TdB|
STARDART|6-8|ETW0 -5; sind maximal 4 Std. verfügbar||BG2|13
SW1H02|3-9||||1.250
SW1H03|3-9|+3 Waffe gg Gestaltenwandler||BG2|2.000
SW1H05|2-9||||625
SW1H06|3-10|+1 TP d. Kälte||BG2|2.125
SW1H08|2-7||||400
SW1H10|4-9||||3.500
SW1H15|4-11|W+50 gg Feuer||BG2|3.775
SW1H16|4-11|RK-2 (gilt als +5 Waffe)|gut|BG2|5.500
SW1H22|2-9||||650
SW1H23|3-10||||1.400
SW1H24|2-9|+2 Waffe gg regenerierende Wesen, +3 Waffe gg Kälte einsetzende Wesen, +4 Waffe gg Untote||BG2|2.375
SW1H25|3-8|Ang/Rd+1||BG2|2.000
SW1H26|2-7|1x/Tag 'Spiegelbild'||BG2|3.750
SW1H27|3-8|Imm. gg 'Personen festhalten', 1x/Tag 'Hast' für 12s||BG2|5.000
SW1H28|5-10||||5.500
SW1H29|3-8||||2.000
SW1H30|3-10|Ang/Rd+1||BG2|1.500
SW1H31|3-10|+4 Waffe gg böse Wesen; 2fach Schaden gg Untote; 1x/Tag 'Sonnenstrahl'||BG2|5.000
SW1H32|3-10|Imm. gg Furcht, regeneriert 1 LP/10 Rd, 2fach Schaden gg Drachen, 1x/Tag 'Unsichtbares entdecken'||BG2|6.250
SW1H33|3-10|kann 4 Rd angreifen, ohne geführt zu werden||BG2|6.250
SW1H34|5-11|Imm. gg Gift, 1x/Tag 'Unsichtbares entdecken'||BG2|5.000
SW1H35|3-10|Imm. gg Bezauberung und Beherrschung, Treffer heilen 1 LP||BG2|1.750
SW1H36|5-12|3x/Tag 'Stille'||BG2|5.000
SW1H37|3-9|W+50 gg Feuer, Träger ist 'Unauffindbar'||BG2|11.000
SW1H38|4-10|+2 TP/Rd d. Gift für 10 Rd||BG2|5.500
SW1H39|5-11|+1 TP d. Feuer||BG2|5.000
SW1H40|4-11|CH+2||BG2|3.500
SW1H41|3-10||||2.125
SW1H42|4-10||||2.500
SW1H45|3-12|RK-2 gg Klingenwaffen||BG2|1.250
SW1H47|2-9||||750
SW1H49|2-9||||500
SW1H50|3-10|gewährt 'Wortloses Zaubern', tötet Barden (RW-4 gg Magie)||BG2|1.500
SW1H51|4-13|betäubt den Gegner, wenn ihm kein RW gg Magie gelingt, 5% der Treffer verursachen +20 TP d. Elektrizität, 1x/Tag 'Blitzschlag', 'Blindheit'||BG2|3.900
SW1H52|4-11||||3.775
SW1H53|2-9|+1 TP d. Feuer||BG2|2.375
SW1H54|1-8|Imm. gg Bezauberung und Verwirrung, Eigenschaften abhängig von der Gesinnung des Gegners (gilt in jedem Fall als +3 Waffe): TW-0, TP+0 gg absolut Neutral; TW-1, TP+2 gg sonstig Neutral; TW-2, TP+4 gg Neutral Gut/Böse; TW-3, TP+6 gg alle sonstigen|upi|BG2|7.500
SW1H55|3-12||||1.100
SW1H58|5-10|15% der Treffer verstricken den Gegner für 24s (kein RW)|upi|TdB|
SW1H59|6-11|15% der Treffer verstricken den Gegner für 24s (kein RW); 15% der Treffer entziehen ihm 1 Stufe Lebenskraft|upgrade|TdB|
SW1H60|5-12|+1 TP d. Feuer; 1x/Tag ST=22 für 60s|upi|TdB|3.875
SW1H61|6-13|+1 TP d. Feuer; ST=22; Imm. gg Lebenskraftverlust|upgrade|TdB|
SW1H62|5-11|+6 Waffe gg Untote, Gestaltwandler und Externare (Dämonen, Planetare ...)|upi|TdB|2.750
SW1H63|7-13|+6 gg Untote, Gestaltwandler und Externare; RW+1; alle Treffer wirken 'Larlorchs geringerer Lebenskraftentzug' (kein RW)|upgrade|TdB|
SW1H64|6-12|+4 TP gg chaotisch-böse Gegner|upi, Pa|TdB|4.750
SW1H65|7-13|+5 TP gg chaotisch-böse Gegner; W+30 gg Magie; 2x/Tag 'Magie bannen', 1x/Tag 'Massenheilung'|upgrade, Pa|TdB|
SW1H66|5-12|RK-1||TdB|
SW1H67|5-12|10% der Treffer verursachen +2..10 TP d. Elektrizität (1/2 bei gelungenem RW)||TdB|3.000
SW1H68|5-12|+1..4 TP d. Kälte; 1x/Tag 'Spektralklinge' (Hilfe durch beschworenes Schwert mit 4..11 TP für 4 Rd)|upi|TdB|4.775
SW1H69|6-13|+1..6 TP d. Kälte; Imm. gg Lebenskraftentzug; 1x/Tag 'Durchdringender Schlag' (ETW0-10 für 3 Rd), 1x/Tag 'Spektralklinge' (beschworenes Schwert mit 4..11 TP für 4 Rd)|upgrade|TdB|
SW1H70|4-13|1x/Tag 'Geringere Genesung'|upi|TdB|1.750
SW1H71|5-14|W+10 gg Magie; Imm. gg Todesmagie; 1x/Tag 'Genesung'|upgrade|TdB|
SW1H72|4-10||||
SW1H73|4-11||||
SW1H74|4-9||||
SW1H75|4-13||||
SW1H77|5-12|Treffer senken die Magieresistenz des Ziels um 15% und verschlechtern seine RK um +2||TdB|
SW2H02|2-11||||450
SW2H03|4-13|wirkt 'Berserkerwut' auf Träger|verfl|BG2|500
SW2H07|4-13|5% der Treffer wirken einen Feuerball mit 10..60 TP aufs Ziel. Versteinert Oger, wenn ihnen kein RW gg Magie gelingt||BG2|5.000
SW2H08|5-14|verschlechtert additiv den ETW0 des Gegners um 2 für max. 20 Rd|gut|BG2|6.250
SW2H09|5-16|||TdB|8.750
SW2H10|6-17|+5 TP gg chaotisch-böse Gegner; W+50 gg Magie, wirkt 'Magie bannen' bei Treffer, Träger kann Magie bannen wirken (beliebig oft)|Pa|BG2|10.000
SW2H11|3-12||||1.500
SW2H12|3-12|+2 TP gg chaotisch böse Feinde, W+10 gg Magie||BG2|2.500
SW2H14|4-13|Imm. gg Bezauberung und Verwirrung||BG2|1.500
SW2H15|4-13|25% der Treffer töten den Gegner, wenn ihm kein RW-2 gg Tod gelingt||BG2|1.000
SW2H16|3-12|entzieht dem Gegner zusätzlich 1 LP und heilt den Träger||BG2|1.500
SW2H17|6-15|10% der Treffer verursachen +2..12 TP d. Gift|upi|TdB|
SW2H18|6-15|10% der Treffer verursachen +2..10 TP d. Gift; Treffer entziehen 1 Stufe Lebenskraft (wenn RW gg Tod scheitert); W+5 gg Magie|upgrade|TdB|
SW2H19|7-16|+6 TP gg chaotisch-böse Gegner; W+50 gg Magie; jeder Treffer wirkt Magie bannen auf den Gegner; 3x/Tag 'Magie bannen'|upgrade, Pa|TdB|
SW2H20|4-13||||
SW2H21|6-15|Imm. gg Verwirrung und alle PSI-Angriffe||TdB|
TOME01||1x/Tag beschwört Golem für 60s|Ma|TdB|
WA2AMU||LPmax+5, CH+2, auf den Träger wirkt 'Schutz vor Bösem'||bon|7.000
WA2DAK|3-12|RK-1, Anz. Zauber 1..4. Grades: +1||bon|9.500
WA2HALB|4-13|ST+1, aber IN-1 und WE-1||bon|5.000
WA2HARP||3x/Tag Feinde werden für 3 Rd verwirrt und zurückgeschleudert (RW gg Magie)|Ba|bon|7.000
WA2HELM|RK-1|1x/Tag 'Abbild'||bon|10.500
WA2PLAT|RK=-1|LPmax+4, Charisma+1||bon|17.500
WA2RING||Fallen stellen und List+20|Dieb|bon|5.000
WA2ROBE|RK=5|W+10 gg Magie, Initiative-4 beim Wirken von Zaubern|Ma|bon|10.000
WA2S1H|3-10|W+10 gg Magie, Sagenkunde+10||bon|7.000
WA2SHIEL|RK-4|reflektiert magische Angriffe von Betrachtern, aber ST-1||bon|8.000
WAAXE|4-11|CH+1, WE+1||bon|13.375
WAFLAIL|5-10|RK-1, W+20 gg Klinge/Stich/Wucht||bon|15.000
WAMACE|4-9|+5 Waffe gg Dämonen||bon|8.750
WAND02||'Furcht' für 90s, r=6m|Ma, Kl, Ba|BG2|5.000
WAND03||2..5 TP je Geschoss, Anzahl der Geschosse stufenabhängig||BG2|2.500
WAND04||'Betäubung' für 60s (RW-4)|Ma|BG2|6.250
WAND05||6..36 TP d. Feuerball (r=10m) oder 12..42 TP durch Feuerstrahl (1/2 TP bei RW gg Stäbe) (max. 50 Ladungen)|Ma|BG2|11.000
WAND06||8..48 TP d. Kältestrahl (1/2 TP bei RW gg Stäbe)|Ma|BG2|7.500
WAND07||6..36 TP d. zuckenden elektrischen Blitz (1/2 TP bei RW gg Stäbe)|Ma|BG2|10.000
WAND08||'Schlaf' für 12s r=6m||BG2|3.750
WAND09||verwandelt Ziel in ein Eichhörnchen|Ma|BG2|7.500
WAND10||beschwört Monster der 12. Stufe für 120s|Ma|BG2|12.500
WAND11||6..48 TP d. Flammensäule (1/2 TP bei RW gg Magie) (max. 100 Ladungen)|Dr, Kl|BG2|7.500
WAND12||zufällige Auswirkung|Ma|BG2|5.000
WAND13||wirkt den Zauber 'Todeswolke' (max. 50 Ladungen)|Ma|BG2|4.500
WAND15||wirkt einen von 3 Zaubern (zufällig ausgewählt)|Ma|BG2|4.500
WAND18||6/5 Ladungen: entweder 'Magische Bresche' oder 'Magie durchdringen'|Ma, Ba|TdB|4.500
WAND19||8 Ladungen: kombiniert Blindheit, Taubheit und Stille auf ein Ziel (RW möglich)||TdB|2.500
WANINJA|4-11|Ang/Rd+1, +6 TP/Rd d. Gift für 2 Rd, wenn dem Gegner kein RW gg Gift gelingt|Mö|bon|10.000
WAS2H|4-13|+1 TP d. Kälte, [25%] Verwirrung für 3 Rd (RW gg Magie)||bon|11.500
WASLING|3-6|ETW0 -5; benötigt keine Munition||bon|12.500
WASPEAR|4-9|LPmax+8||bon|6.000
WASTAFF|4-9|W+10 gg Feuer/Kälte, Zauber 5-6. Grades +1 (MinGE=9)|Dr|bon|10.000
WASTAR|4-10|50% der Treffer bewirken, dass der Gegner einen eingeprägten Zauber vergisst||bon|7.500
WAWAK|4-11|WE-2 für 2 Rd (RW gg Tod)||bon|12.500
XBOW02|M+3|ETW0 -1||BG2|1.500
XBOW03|M+2|ETW0 -5||BG2|3.800
XBOW05|M+1|ETW0 -1||BG2|1.250
XBOW06|M+1|ETW0 -1; Ang/Rd+1||BG2|4.000
XBOW07|M+4|ETW0 -2||BG2|2.250
XBOW08|M+5|ETW0 -3||BG2|4.500
XBOW09|M+2|ETW0 -2||BG2|1.500
XBOW10|M+3|ETW0 -3||BG2|2.250
XBOW12|M|ETW0 -1; kann nur von Jan verwendet werden|rpc|BG2|
XBOW13|M+4|ETW0 -4; Stärke-2||BG2|
XBOW14|M+3|ETW0 -1; [50] +2 TP d. Feuer||BG2|3.500
XBOW15|5-12|ETW0 -4; benötigt keine Munition, verschießt Feuerbolzen +2|upi|TdB|6.625
XBOW16|6-13|ETW0 -5; benötigt keine Munition, verschießt Feuerbolzen +2|upgrade|TdB|
XBOW17|M+5|ETW0 -3||TdB|
XBOW18|M+3|ETW0 -3||TdB|1.500
`;

export interface ItemInfo {
  /** Schaden (Waffen, z. B. "3-10"), Rüstungsklasse ("RK=7", "RK-2") oder Wirkdauer (Tränke). */
  value: string;
  /** Besondere Eigenschaften laut Liste. */
  properties: string;
  /** Kürzel der Klassenangabe, aufgelöst in classNotes(). */
  note: string;
  /** Herkunft: BG2, TdB oder bon. */
  origin: string;
  /** Durchschnittlicher Verkaufspreis in Gold, wie in der Liste. */
  price: string;
}

let table: Map<string, ItemInfo> | null = null;

function load(): Map<string, ItemInfo> {
  if (table) return table;
  table = new Map();
  for (const line of RAW.split('\n')) {
    const p = line.split('|');
    if (p.length < 6) continue;
    table.set(p[0]!.toUpperCase(), { value: p[1]!, properties: p[2]!, note: p[3]!, origin: p[4]!, price: p[5]! });
  }
  return table;
}

/** Eintrag der Liste zu einem Gegenstandscode (auch für Varianten mit vorangestelltem "I"). */
export function itemInfo(resref: string): ItemInfo | undefined {
  const key = resref.trim().toUpperCase();
  const t = load();
  return t.get(key) ?? (key.length > 4 && key.startsWith('I') ? t.get(key.slice(1)) : undefined);
}

/** Anzahl der Einträge (für Tests). */
export const itemInfoCount = (): number => load().size;

const CLASS_ABBR: Record<string, string> = {
  Ma: 'Magier', Mg: 'Magier', Kl: 'Kleriker', Dr: 'Druide', Pa: 'Paladin', 'Mö': 'Mönch', Wa: 'Waldläufer', Ba: 'Barde',
  Kr: 'Krieger', 'Kä': 'Kämpfer', 'Käm': 'Kämpfer', Dieb: 'Dieb', Di: 'Dieb', 'Mö.': 'Mönch',
};

/** Löst die Klassenangabe der Liste auf: Klassen, Hinweise (aufrüstbar, verflucht, nur Begleiter) und Gesinnung. */
export function classNotes(note: string): { classes: string[]; remarks: string[] } {
  const classes: string[] = [];
  const remarks: string[] = [];
  for (const part of note.split(',').map((s) => s.trim()).filter(Boolean)) {
    if (CLASS_ABBR[part]) classes.push(CLASS_ABBR[part]!);
    else if (part === 'upi') remarks.push('aufrüstbar');
    else if (part === 'upgrade') remarks.push('Ergebnis einer Aufrüstung');
    else if (part === 'rpc') remarks.push('nur für einen bestimmten Begleiter');
    else if (part === 'verfl') remarks.push('verflucht');
    else if (part === 'gut') remarks.push('nur für gute Gesinnung');
    else if (part === 'böse') remarks.push('nur für böse Gesinnung');
    else if (part === 'neut') remarks.push('nur für neutrale Gesinnung');
    else if (part === 'tdb') remarks.push('Thron des Bhaal');
    else remarks.push(part);
  }
  return { classes, remarks };
}
