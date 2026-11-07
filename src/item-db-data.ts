/**
 * Gegenstandsdaten aus den Spieldateien (BG:EE und BG2:EE): Spiele, Art (ITM-Typ), deutscher Name, Verzauberung,
 * Stapelgröße, Verwendbarkeit und Flags. Erzeugt von tools/build_item_db.py aus den Exporten von items_exportieren.py.
 * Zeile: Code, Spiele (1, 2 oder 12), Art, Name, Verzauberung, Stapel, Verwendbarkeit, Flags (getrennt durch Tabulator).
 */
export const ITEM_DB_RAW = `ABAZRING	1	10	Ring	0	1	0	104	101:0:175;101:0:210;101:0:217;101:0:109;101:0:157;101:0:154;101:0:216;101:0:222;101:0:23;101:0:43;101:0:24;101:0:39;101:0:45;101:0:55;101:0:128;101:0:211;101:0:213;101:0:106			0,0,0,0,0,0,0	0,0,0,0
ABAZRING	2	10	Ring	0	1	0	104	101:0:210;101:0:217;101:0:109;101:0:157;101:0:154;101:0:216;101:0:222;101:0:23;101:0:43;101:0:24;101:0:39;101:0:45;101:0:55;101:0:128;101:0:211;101:0:213;101:0:106			0,0,0,0,0,0,0	0,0,0,0
ABISRED1	1	0	Angreifen	3	1	0	32		1/4/1/1/1/3		0,0,0,0,0,0,0	0,0,0,0
ABISRED1	2	0	Schädel	3	1	0	32		1/4/1/1/1/3		0,0,0,0,0,0,0	0,0,0,0
ACIDBL	12	0	Kaputter Schild	0	1	0	32		2/4/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ACIDMIST	12	0		0	1	3758096320	32		2/4/4/0/4/4		0,0,0,0,0,0,0	0,0,0,0
ACIDOOZ1	12	0	Kaputter Schild	0	1	3758096320	32		2/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ACIDOOZ2	12	0	Kaputter Schild	0	1	3758096320	32		2/4/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ACIDOOZ3	12	0	Kaputter Schild	0	1	3758096320	32		2/4/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ACIDOOZ4	12	0	Kaputter Schild	0	1	3758096320	32		1/2/0/0/0/2		0,0,0,0,0,0,0	0,0,0,0
AEGIS	2	21	Aegis-Fang +3	0	1	1082128320	104		2/4/2/5/5/4		0,18,0,0,0,0,0	0,0,0,0
AEGIS2	2	21	Aegis-Fang +3	0	1	1615597568	108		1/4/2/3/3/2		0,18,0,0,0,0,0	0,2,0,0
AERIEBAB	2	0	Aeries Baby	0	1	0	105				0,0,0,0,0,0,0	0,0,0,0
AIFAST	2	10	Ring	0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
ALDETH	12	10	Edventars Geschenk	0	1	0	104	101:0:210;101:0:175;101:0:40;101:0:45;101:0:109;101:0:158;101:0:157;101:0:154			0,0,0,0,0,0,0	0,0,0,0
AMSOUL01	2	7	Mallas Seelenstein	0	1	4	33554540	15:1:0;10:1:0		1/3/2048/	0,0,0,0,0,0,0	0,0,0,0
AMUL01	12	1	Das verlorene Geschenk	0	1	0	108			25/1/512/	0,0,0,0,0,0,0	0,0,0,2
AMUL02	12	1	Halskette	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL04	12	1	Zios-besetzte Halskette	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL05	12	1	Blaustein-Halskette	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL06	12	1	Agni-Mani-Halskette	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL07	12	1	Regenbogenobsidian-Halskette	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL08	12	1	Tigerkaurischneckenhaus-Kette	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL09	12	1	Silberkette	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL10	12	1	Goldkette	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL11	12	1	Perlenkette	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL12	12	1	Halskette der Träne Laerals	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL13	12	1	Blutsteinamulett	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL13CO	1	1	Colquetles Familienamulett	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
AMUL14	12	1	Der Beschützer +1	0	1	0	108	0:1:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,2
AMUL15	1	1	Schildamulett	0	1	0	108			50/1/0/	0,0,0,0,0,0,0	0,0,0,2
AMUL15	2	1	Schildamulett	0	1	0	108			50/1/0/SPWI114	0,0,0,0,0,0,0	0,0,0,2
AMUL16	12	1	Der Steigerer	0	1	1618108032	108	42:1:2			0,0,0,0,0,0,0	64,0,0,2
AMUL17	12	1	Grünsteinamulett	0	1	0	108			50/1/0/	0,0,0,0,0,0,0	0,0,0,2
AMUL18	12	1	Wolfsbannamulett	0	1	0	364				0,0,0,0,0,0,0	0,0,0,2
AMUL19	2	1	Amulett des Magiewiderstands	0	1	0	364	166:5:0			0,0,0,0,0,0,0	0,0,0,2
AMUL20	2	1	Kaliguns Amulett des Magiewiderstands	0	1	0	364	166:10:0			0,0,0,0,0,0,0	0,0,0,2
AMUL21	12	1	Amulett der Macht	0	1	541198336	364	166:5:0;101:0:216;169:0:59;101:0:38;169:0:34;169:0:43			0,0,0,0,0,0,0	64,0,0,2
AMUL22	12	1	Schutzamulett gegen Gift	0	1	0	108	169:0:137;173:100:0;101:0:25;169:0:6		1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
AMUL23	12	1	Amulett des Lebens	0	1	0	364	33:3:0			0,0,0,0,0,0,0	0,0,0,2
AMUL24	12	1	Halskette der Gestaltwahrung	0	1	0	364	35:5:0			0,0,0,0,0,0,0	0,0,0,2
AMUL25	12	1	Amulett des Zauberschutzes	0	1	0	364	37:2:0			0,0,0,0,0,0,0	0,0,0,2
AMUL26	2	1	Amulett der Gepardengeschwindigkeit	0	1	536870912	364	126:2:0		1/3/2048/SPWI613	0,0,0,0,0,0,0	0,0,0,2
AMUL27	2	1	Amulett der Seldarine	0	1	0	108	166:10:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,2
AMUL28	2	1	Amulett des Meisterharfners	0	1	1614085504	364	101:0:38;169:0:34;91:20:0;90:20:0;0:3:0			0,0,0,0,0,0,0	64,0,0,2
ANGAROW	1	5	Feuerpfeil +2	0	80	536870912	104		2/6/1/2/2/4		0,0,0,0,0,0,0	0,0,0,0
ANGAROW	2	5	Feuerpfeil	0	80	0	104		2/6/1/2/2/4		0,0,0,0,0,0,0	0,0,0,0
ANKACID	12	0		0	1	0	32		2/6/5/0/4/4		0,0,0,0,0,0,0	0,0,0,0
ANKHEG1	12	0		0	1	3758096320	32		2/4/4/0/4/4		0,0,0,0,0,0,0	0,0,0,0
ANKHEG2	12	0		3	1	3758096320	96		1/6/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ANTIWEB	12	1		0	1	4294967232	32	83:0:319			0,0,0,0,0,0,0	0,0,0,0
AROW01	1	5	Pfeil	0	80	537188224	44		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW01	2	5	Pfeil	0	80	317312	44		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW02	1	5	Pfeil +1	1	80	537188224	108		2/6/1/1/1/4		0,0,0,0,0,0,0	0,0,0,0
AROW02	2	5	Pfeil +1	1	80	317312	108		2/6/1/0/1/4		0,0,0,0,0,0,0	0,0,0,0
AROW03	1	5	Todespfeil	0	80	537188224	108		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW03	2	5	Todespfeil	0	80	317312	108		2/6/1/0/15/4		0,0,0,0,0,0,0	0,0,0,0
AROW04	1	5	Säurepfeil +1	1	80	537188224	108		2/6/1/1/1/4		0,0,0,0,0,0,0	0,0,0,0
AROW04	2	5	Säurepfeil +1	1	80	317312	108		2/6/1/1/1/4		0,0,0,0,0,0,0	0,0,0,0
AROW05	1	5	Beißender Pfeil	0	80	537188224	108		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW05	2	5	Beißender Pfeil	0	80	317312	108		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW06	1	5	Pfeil der Detonation	0	80	537188224	108		2/6/1/0/32767/4		0,0,0,0,0,0,0	0,0,0,0
AROW06	2	5	Pfeil der Detonation	0	80	317312	108		2/2/0/0/32767/4		0,0,0,0,0,0,0	0,0,0,0
AROW07	1	5	Pfeil des Zauberbruchs	0	80	537188224	108		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW07	2	5	Pfeil des Zauberbruchs	0	80	317312	108		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW08	1	5	Feuerpfeil +2	2	80	537188224	108		2/6/1/2/2/4		0,0,0,0,0,0,0	0,0,0,0
AROW08	2	5	Feuerpfeil	0	80	317312	108		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW09	1	5	Eispfeil	0	80	537188224	108		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW09	2	5	Eispfeil	0	80	317312	108		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW10	1	5	Pfeil der Durchbohrung +1	1	80	537188224	108		2/6/1/0/4/4		0,0,0,0,0,0,0	0,0,0,0
AROW10	2	5	Pfeil der Durchbohrung +1	1	80	317312	108		2/6/1/0/4/4		0,0,0,0,0,0,0	0,0,0,0
AROW11	1	5	Pfeil +2	2	80	537188224	108		2/6/1/2/2/4		0,0,0,0,0,0,0	0,0,0,0
AROW11	2	5	Pfeil +2	2	80	317312	108		2/6/1/0/2/4		0,0,0,0,0,0,0	0,0,0,0
AROW12	1	5	Beißender Pfeil	0	80	537188224	104		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW12	2	5	Beißender Pfeil	0	80	317312	104		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW13	1	5		0	1	2684354560	32		2/2/0/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW13	2	0		0	1	2147483648	32		2/2/0/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW14	12	5	Vergifteter Pfeil	0	80	939523989	108		2/6/1/0/0/4		0,0,0,0,0,0,0	64,0,0,0
AROW15	1	5	Eispfeil	3	80	537188224	104		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW15	2	5	Pfeil +3	3	80	317312	108		2/6/1/0/3/4		0,0,0,0,0,0,0	0,0,0,0
AROW16	1	5	Eispfeil	0	80	537188224	104		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW16	2	5	Eispfeil	0	80	317312	104		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
AROW1A	1	5	Pfeil +2	2	80	537188224	108		2/6/1/2/2/1		0,0,0,0,0,0,0	0,0,0,0
AROW1A	2	5	Pfeil +2	2	80	317312	108		2/6/1/2/2/1		0,0,0,0,0,0,0	0,0,0,0
AROWKC	1	5	Feuerpfeil +2	0	80	537188224	104		2/6/1/2/2/4		0,0,0,0,0,0,0	0,0,0,0
AROWKC	2	5	Feuerpfeil	0	80	317312	104		2/6/1/2/2/4		0,0,0,0,0,0,0	0,0,0,0
ARROPHE2	1	5	Feuerpfeil +2	0	80	537188224	104		2/6/1/2/2/4		0,0,0,0,0,0,0	0,0,0,0
ARROPHE2	2	5	Feuerpfeil	0	80	317312	104		2/6/1/2/2/4		0,0,0,0,0,0,0	0,0,0,0
ARROPHEO	12	15	Kurzschwert +1	0	1	1074059136	226		2/6/0/0/32767/1		0,5,0,0,0,0,0	0,0,0,0
AURSTAF	2	26	Widderstecken +4	3	1	536870912	106	83:0:55;83:0:297;83:0:283;83:0:4;83:0:9;83:0:14;83:0:19;83:0:26;83:0:34	1/10/1/3/3/2		0,5,0,0,0,0,0	0,0,0,0
AVATAR	2	10		0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
AX1H01	12	25	Streitaxt	0	1	541906816	44		1/8/1/0/0/3		0,10,0,0,0,0,0	0,2,0,0
AX1H01Q	1	25	Qualitätsstreitaxt	0	1	541906816	44		1/8/1/0/0/3		0,10,0,0,0,0,0	0,2,0,0
AX1H02	12	25	Streitaxt +1	1	1	541906816	108		1/8/1/1/1/3		0,10,0,0,0,0,0	0,2,0,0
AX1H03	12	25	Streitaxt von Mauletar +2	2	1	541906816	108		1/8/1/2/2/3		0,10,0,0,0,0,0	0,2,0,0
AX1H04	12	25	Wurfaxt	0	40	541906816	44		2/6/1/1/0/4		0,4,0,0,0,0,0	0,2,0,0
AX1H05	12	25	Wurfaxt +2	2	1	541906816	108		2/6/1/3/2/4		0,4,0,0,0,0,0	0,2,0,0
AX1H06	1	25	Rhytes letzter Pfeil +2	2	1	541906816	108		2/6/1/3/2/4		0,4,0,0,0,0,0	0,2,0,0
AX1H06	2	25	Wurfaxt +2	2	1	541906816	108		1/6/1/2/2/3		0,4,0,0,0,0,0	0,2,0,0
AX1H07	12	25	Magierschlächter	0	1	541906816	108		1/8/1/0/0/3	1/3/2048/SPPR303	0,10,0,0,0,0,0	0,2,0,0
AX1H08	2	25	Hangards Axt +2	2	1	541906816	108		2/6/1/2/2/4		0,4,0,0,0,0,0	0,2,0,0
AX1H09	2	25	Spaltenheimer Axt +3	3	1	541906816	108		2/6/1/3/3/4		0,4,0,0,0,0,0	0,2,0,0
AX1H10	2	25	Azurklinge +3	3	1	541906826	876		2/6/1/0/0/4		0,4,0,0,0,0,0	0,2,0,0
AX1H11	2	25	Streitaxt +2	2	1	541906816	108		1/8/1/2/2/3		0,10,0,0,0,0,0	0,2,0,0
AX1H12	2	25	Steinfeuer +3	3	1	541906816	108		1/8/1/3/3/3		0,10,0,0,0,0,0	0,2,0,0
AX1H13	2	25	Frostschnitter +3	3	1	541906816	108		1/8/1/3/3/3		0,10,0,0,0,0,0	0,2,0,0
AX1H14	2	25	Axt der Unnachgiebigkeit +3	3	1	541906816	108	0:1:0;98:6:3	1/8/1/3/3/3		0,10,0,0,0,0,0	0,2,0,0
AX1H15	2	25	Axt der Unnachgiebigkeit +5	5	1	541906816	108	0:1:0;98:2:3;10:1:0	1/8/1/5/5/3		0,10,0,0,0,0,0	0,2,0,0
AX1H16	12	25	K'logarath +4	4	1	541906816	108		2/6/1/4/4/4		0,4,0,0,0,0,0	0,2,0,0
AX1H17	12	25	Streitaxt +3	3	1	541906816	108		1/8/1/3/3/3		0,10,0,0,0,0,0	0,2,0,0
AX1H18	1	25	Beruels Konter +1	1	10	541906816	108		2/6/1/2/1/4		0,4,0,0,0,0,0	0,2,0,0
AX1H19	1	25	Goldene Axt +1	1	1	541906816	108		1/8/1/1/1/3		0,10,0,0,0,0,0	0,2,0,0
B1-10	1	0	Angreifen	0	1	0	32		1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-10	2	0	Schädel	0	1	0	32		1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-10M2	2	0	Angriff	2	1	0	96		1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-12	1	0	Angreifen	0	1	0	32		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-12	2	0	Angriff	0	1	0	32		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-12M3	1	0	Angreifen	3	1	0	96		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-12M3	2	0	Angriff	3	1	0	96		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-12M4	2	0	Schädel	4	1	0	96		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-2	1	0	Angreifen	0	1	0	32		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-2	2	0	Schädel	0	1	0	32		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-20	1	0	Angreifen	0	1	0	32		1/20/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-20	2	0	Schädel	0	1	0	32		1/20/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-20M3	1	0		3	1	0	96		1/20/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-20M3	2	0	Angriff	3	1	0	96		1/20/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-20M4	1	0		4	1	0	96		1/20/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-20M4	2	0	Angriff	4	1	0	96		1/20/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-3	1	0	Angreifen	0	1	0	32		1/3/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-3	2	0	Schädel	0	1	0	32		1/3/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-4	1	0	Angreifen	0	1	0	32		1/4/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-4	2	0	Schädel	0	1	0	32		1/4/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-6	1	0	Angreifen	0	1	0	32		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-6	2	0	Angriff	0	1	0	32		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-8	1	0	Angreifen	0	1	0	32		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-8	2	0	Angriff	0	1	0	32		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-8M1	2	0	Angriff	1	1	0	96		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B1-8M2	2	0	Schädel	2	1	0	96		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B2-16	1	21	Angreifen	0	1	0	32		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B2-16	2	21	Angriff	0	1	0	32		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B2-16M3	2	21	Schädel	3	1	0	96		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B2-24M3	1	21	Angreifen	3	1	0	96		1/12/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B2-24M3	2	21	Schädel	3	1	0	96		1/12/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B2-8	2	0	Schädel	0	1	0	32		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B3-12	2	0		0	1	0	32		1/4/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B3-18M3	2	0		3	1	0	96		1/6/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B3-24	1	0		0	1	0	32		1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B3-24	2	0	Angriff	0	1	0	32		1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B3-30	2	0		0	1	0	32		1/10/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B4-32	1	0	Angreifen	0	1	0	32		1/8/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B4-32	2	0	Angriff	0	1	0	32		1/8/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B4-32M3	2	0	Angriff	3	1	0	96		1/8/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B4-32M4	1	0		4	1	0	96		1/8/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B4-32M4	2	0	Angriff	4	1	0	96		1/8/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
B4-40	2	0		0	1	0	32		1/10/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BAG01	2	36	Winterwolfspelz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG02	12	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG02B	2	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG02C	2	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG02D	2	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG02E	2	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG02F	2	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG02G	12	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG02H	12	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG02I	12	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG03	12	36	Schriftrollenbehälter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG03B	2	36	Schriftrollenbehälter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG03C	2	36	Schriftrollenbehälter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG03D	2	36	Schriftrollenbehälter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG03E	2	36	Schriftrollenbehälter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG03F	2	36	Schriftrollenbehälter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG03G	12	36	Schriftrollenbehälter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG03H	12	36	Schriftrollenbehälter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG03I	12	36	Schriftrollenbehälter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG04	2	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG05	12	36	Munitionsgürtel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG06	12	36	Tränketasche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG06B	12	36	Tränketasche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG06C	12	36	Tränketasche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG06D	12	36	Tränketasche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG19	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG19A	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG19B	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG19C	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG19D	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG19E	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG20	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG21	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG22	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG23	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG24	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG25	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG26	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG27	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG27A	2	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG28	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG29	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG30	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAG31	12	36	Nimmervoller Beutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BALOR	1	0	Angreifen	4	1	0	96		1/6/2/0/0/3		0,0,0,0,0,0,0	0,0,0,0
BALOR	2	0	Schädel	4	1	0	96		1/6/2/0/0/3		0,0,0,0,0,0,0	0,0,0,0
BAND01	1	7	Diadem	0	1	0	33554476				0,0,0,0,0,0,0	0,0,0,0
BAND02	1	7	Silbernes Diadem	0	1	0	33554540	37:1:0;36:1:0;35:1:0;34:1:0;33:1:0			0,0,0,0,0,0,0	0,0,0,0
BAND03	1	7	Eilistraees Gnade +1	0	1	0	33554540	37:1:0;36:1:0;35:1:0;34:1:0;33:1:0;166:10:0			0,0,0,0,0,0,0	0,0,0,0
BAND04	1	7	Diadem der Erzmagier	0	1	1618108096	33554540	19:1:0;37:1:0;36:1:0;35:1:0;34:1:0;33:1:0;0:1:0			0,0,0,0,0,0,0	64,0,0,0
BAPOTION	1	9	Stibitzter, Scharlachrot Schimmernder Stärkungstrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
BARING	1	10	Barrityls Bürde	0	1	0	104			1/3/2048/	0,0,0,0,0,0,0	0,0,0,0
BARLFL	2	23	Flegel	3	1	1078726656	104	173:100:0;101:0:25	1/6/1/3/3/2		0,13,0,0,0,0,0	0,0,0,0
BASIGAZE	12	0		0	1	0	32		2/6/0/0/4/4		0,0,0,0,0,0,0	0,0,0,0
BASILG1	12	0	Angriff	0	1	3758096320	32		2/2/0/0/32767/2		0,0,0,0,0,0,0	0,0,0,0
BASILG2	12	0	Angriff	4	1	3758096320	96		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BASILG3	12	0	Angriff	4	1	3758096320	96		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
BASILL1	12	0	Angriff	2	1	3758096320	96		2/2/0/0/32767/2		0,0,0,0,0,0,0	0,0,0,0
BASILL2	12	0	Angriff	2	1	3758096320	96		1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BAZPATRG	1	10	Ring	0	1	0	104	101:0:175;101:0:109;101:0:40;101:0:158;101:0:157;101:0:154;166:100:1;101:0:216;86:100:1;87:100:1;88:100:0;89:100:1;0:-20:16;27:100:0;28:100:0;29:100:0;30:100:0;31:100:0;101:0:222;101:0:23;101:0:20;101:0:43;173:100:0;101:0:25;101:0:24;101:0:106			0,0,0,0,0,0,0	0,0,0,0
BAZPATRG	2	10	Ring	0	1	0	104	101:0:109;101:0:40;101:0:158;101:0:157;101:0:154;166:100:1;101:0:216;86:100:1;87:100:1;88:100:0;89:100:1;0:-20:16;27:100:0;28:100:0;29:100:0;30:100:0;31:100:0;101:0:222;101:0:23;101:0:20;101:0:43;173:100:0;101:0:25;101:0:24;101:0:106			0,0,0,0,0,0,0	0,0,0,0
BAZPLO01	2	0	Abazigals Schlüsselstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAZPLO02	2	0	Draconis' Kopf	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAZPLO03	2	0	Gelbe Dracheneier	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAZPLO04	2	9	Atmungstrank	0	0	0	108				0,0,0,0,0,0,0	0,0,0,2
BAZPLO05	2	0	Seil	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAZPLO06	2	37	Schriftrolle der Aufhebung	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAZPLO07	2	9	Leeres Fläschchen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BAZPLO08	2	0	Augenstiel eines Gauths	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BDAMUL02	2	1	Augen des Bogenschützen	0	1	0	108	15:1:0			0,0,0,0,0,0,0	0,0,0,14
BDAMUL26	2	1	Herz des Berges	0	1	0	108	0:2:0			0,0,0,0,0,0,0	0,0,0,0
BDBELT02	2	3	Gürtel der geübten Klinge	0	1	0	108				0,0,0,0,0,0,0	0,0,0,2
BDBRD03	2	0	Verknäulte Saiten	0	1	1619001216	108			2/3/2048/BDBRD03	0,0,0,0,0,0,0	0,0,0,0
BDDART01	2	24	Ätzer +2	2	0	51072	108		2/3/1/2/2/4		0,0,0,0,0,0,0	0,0,0,12
BDDUMPL	2	13	Des Kochs beste Knödel	0	24	0	44			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
BDHAMM02	2	21	Hammer der Auslöschung +3	3	1	1615597568	108	44:-1:0	1/0/0/0/3/2		0,9,0,0,0,0,0	0,2,0,0
BDHELM09	2	7	Helm von Dumathoin	0	1	541851712	108	86:3:0;87:3:0;88:3:0;89:3:0;10:1:0			0,0,0,0,0,0,0	0,0,0,4
BDHELM11	2	72	Bardenhut	0	1	1619001216	33554540	101:0:38;101:0:80;169:0:34;169:0:112			0,0,0,0,0,0,0	0,0,0,0
BDHELM16	2	7	Reif der verlorenen Seelen	0	1	0	33554540	54:2:0			0,0,0,0,0,0,0	0,0,0,0
BDROBE05	2	2	Robe der Roten Flammen	0	1	1618108096	108	30:30:0			0,0,0,0,0,0,0	64,0,0,0
BDSHA01A	12	0	Angriff	1	1	0	96		1/3/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BDSHA01B	12	0	Angriff	1	1	0	96		1/2/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BDSHA01C	12	0	Angriff	1	1	0	96		1/3/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BDSHA06A	12	0	Angriff	2	1	0	96		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
BDSHA06B	12	0	Angriff	2	1	0	96		1/4/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
BDSHA06C	12	0	Angriff	2	1	0	96		1/3/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BDSHA12A	12	0	Angriff	3	1	0	96		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BDSHA12B	12	0	Angriff	3	1	0	96		1/10/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
BDSHA12C	12	0	Angriff	3	1	0	96		1/6/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BDSHA18A	12	0	Angriff	4	1	0	96		1/3/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BDSHA18B	12	0	Angriff	4	1	0	96		1/12/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
BDSHA18C	12	0	Angriff	4	1	0	96		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BDSHLD01	2	12	Beschützer der Faust +2	2	1	537133056	108	0:3:0;0:-3:2;0:-3:4			0,4,0,0,0,0,0	0,0,0,4
BDSPIRIM	12	7		0	1	0	40	173:100:0;101:0:25;169:0:6;101:0:78;169:0:7			0,0,0,0,0,0,0	0,0,0,0
BDSPNAIM	12	7		0	1	0	40	173:100:0;101:0:25;169:0:6;101:0:78;169:0:7			0,0,0,0,0,0,0	0,0,0,0
BDSW1H06	2	20	Schwert der Auslöschung +3	3	1	1074059136	108	44:-1:0	1/0/0/0/3/3		0,6,0,0,0,0,0	0,2,0,0
BDSW2H01	2	20	Drachenklinge +3	3	1	1615648640	366		1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
BEARBR	2	0	Schädel	0	1	0	32		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BEARCA	2	0	Schädel	0	1	0	32		1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BEARPO	2	0	Schädel	3	1	0	96		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BEARSPIR	12	28	Angriff	3	1	0	104	126:8:1	1/10/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
BEHHIV01	1	0	Angreifen	3	1	0	96		1/4/5/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BEHHIV01	2	0	Schädel	3	1	0	96		1/4/5/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BEHOLD	1	0	Angreifen	3	1	0	96		1/4/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BEHOLD	2	0	Schädel	3	1	0	96		1/4/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BEHOLDER	1	10	Ring	0	1	0	104	126:100:2;101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175			0,0,0,0,0,0,0	0,0,0,0
BEHOLDER	2	10	Ring	0	1	0	104	101:0:210;101:0:40;101:0:45;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175			0,0,0,0,0,0,0	0,0,0,0
BELT01	12	3	Gürtel	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BELT02	12	3	Goldriemen von Urnst	0	1	0	108	0:3:8			0,0,0,0,0,0,0	0,0,0,2
BELT03	12	3	Zerstörer der Hügel	0	1	0	108	0:4:1			0,0,0,0,0,0,0	0,0,0,2
BELT04	12	3	Fluch der Elfen	0	1	0	108	0:3:4;0:3:2			0,0,0,0,0,0,0	0,0,0,2
BELT05	12	3	Gürtel der Umwandlung	0	1	0	124				0,0,0,0,0,0,0	0,0,0,2
BELT06	12	3	Gürtel der Hügelriesenstärke	0	1	0	108	44:19:1			0,0,0,0,0,0,0	0,0,0,2
BELT07	12	3	Gürtel der Steinriesenstärke	0	1	0	108	44:20:1			0,0,0,0,0,0,0	0,0,0,2
BELT08	2	3	Gürtel der Frostriesenstärke	0	1	0	108	44:21:1			0,0,0,0,0,0,0	0,0,0,2
BELT09	2	3	Gürtel der Zähigkeit	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
BELT10	12	3	Gürtel der Trägheitssperre	0	1	0	108	36:5:0;31:50:0;89:25:0			0,0,0,0,0,0,0	0,0,0,2
BELT11	2	3	Gürtel der Feuerriesenstärke	0	1	0	108	44:22:1			0,0,0,0,0,0,0	0,0,0,2
BELT12	2	10	Heiliges Symbol des Lathander	0	1	1618950210	108	62:1:32;62:1:64;166:5:0;44:1:0			0,0,0,0,0,0,0	64,0,0,0
BELT13	2	10	Heiliges Symbol des Helm	0	1	1618950209	108	62:1:32;62:1:64;166:5:0;44:1:0			0,0,0,0,0,0,0	64,0,0,0
BELT14	2	10	Heiliges Symbol des Talos	0	1	1618950228	108	62:1:32;62:1:64;166:5:0;44:1:0			0,0,0,0,0,0,0	64,0,0,0
BELT15	1	3	Großfäustiger Gürtel	0	1	0	124	19:6:1;44:19:1			0,0,0,0,0,0,0	0,0,0,2
BELT16	1	3	Gürtel der Gegensätze	0	1	0	108	30:-100:0;28:100:0			0,0,0,0,0,0,0	0,0,0,2
BELTBW	2	10	Heiliges Symbol von Baervan Wildwanderer	0	1	0	108	62:1:32;62:1:64;166:5:0;44:1:0			0,0,0,0,0,0,0	0,0,0,0
BELTSH	2	10	Heiliges Symbol von Shar	0	1	0	108	62:1:32;62:1:64;166:5:0;44:1:0			0,0,0,0,0,0,0	0,0,0,0
BELTTY	2	10	Heiliges Symbol des Tyr	0	1	1618950211	108	62:1:32;62:1:64;166:5:0;44:1:0			0,0,0,0,0,0,0	64,0,0,0
BERSERK	2	10		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
BHAALHP1	12	3		0	1	0	40	101:0:210;101:0:134;101:0:135;101:0:217;101:0:39;101:0:13;101:0:55;101:0:211;101:0:5;101:0:24;101:0:216;101:0:24;101:0:3;101:0:209;101:0:238;101:0:5;169:0:14;169:0:0;169:0:1;169:0:6;173:100:0;101:0:25;101:0:45;169:0:55;101:0:109;169:0:13;101:0:185;101:0:175;101:0:157;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
BHAALIMM	12	3		0	1	0	40	101:0:210;101:0:134;101:0:135;101:0:217;101:0:39;101:0:13;101:0:55;101:0:211;101:0:5;101:0:24;101:0:216;101:0:24;101:0:3;101:0:209;101:0:238;101:0:5;169:0:14;169:0:0;169:0:1;169:0:6;173:100:0;101:0:25;101:0:45;169:0:55;101:0:109;169:0:13;101:0:185;101:0:175;101:0:157;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
BL3-12M4	12	0		4	1	0	96		1/4/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BLAKBLAD	12	20	Schwarze Klinge der Verdammnis	6	1	0	96		1/12/2/5/5/3		0,0,0,0,0,0,0	0,0,0,0
BLUN01	12	17	Keule	0	1	262144	44		1/6/1/0/0/2		0,5,0,0,0,0,0	0,0,0,0
BLUN02	12	23	Flegel	0	1	1615597568	44		1/6/1/1/0/2		0,13,0,0,0,0,0	0,2,0,0
BLUN02Q	1	23	Qualitätsflegel	0	1	1615597568	44		1/6/1/1/0/2		0,13,0,0,0,0,0	0,2,0,0
BLUN03	12	23	Flegel +1	1	1	1615597568	108		1/6/1/2/1/2		0,13,0,0,0,0,0	0,2,0,0
BLUN04	12	17	Streitkolben	0	1	1615597568	44		1/6/1/1/0/2		0,10,0,0,0,0,0	0,2,0,0
BLUN04Q	1	17	Qualitätsstreitkolben	0	1	1615597568	44		1/6/1/1/0/2		0,10,0,0,0,0,0	0,2,0,0
BLUN05	12	17	Streitkolben +1	1	1	1615597568	108		1/6/1/2/1/2		0,10,0,0,0,0,0	0,2,0,0
BLUN06	12	22	Morgenstern	0	1	1615597568	44		1/4/2/0/0/2		0,11,0,0,0,0,0	0,2,0,0
BLUN06Q	1	22	Qualitätsmorgenstern	0	1	1615597568	44		1/4/2/0/0/2		0,11,0,0,0,0,0	0,2,0,0
BLUN07	12	22	Morgenstern +1	1	1	1615597568	108		1/4/2/1/1/2		0,11,0,0,0,0,0	0,2,0,0
BLUN08	1	23	Flegel	0	1	1615597568	40		1/6/1/1/0/2		0,13,0,0,0,0,0	0,2,0,0
BLUN08	2	23	Flegel	0	1	1615597568	44		1/6/1/1/0/2		0,13,0,0,0,0,0	0,2,0,0
BLUN09	12	22	Kiels Morgenstern +3	3	1	1615597568	124		1/4/2/3/3/2		0,10,0,0,0,0,0	0,2,0,0
BLUN10	1	17	Die Wurzel allen Übels +1	1	1	262144	108		1/6/1/1/1/2		0,3,0,0,0,0,0	0,0,0,0
BLUN10	2	17	Die Wurzel allen Übels +1	1	1	262144	108		1/6/1/1/1/2		0,5,0,0,0,0,0	0,0,0,0
BLUN11	12	17	Krotans Schädelmalmer +2	2	1	1615597568	108		1/6/1/3/2/2		0,10,0,0,0,0,0	0,2,0,0
BLUN12	2	17	Streitkolben der Zerschlagung +1	3	1	1615597568	108		1/6/1/2/1/2		0,10,0,0,0,0,0	0,2,0,0
BLUN13	12	23	Flegel +2	2	1	1615597568	108		1/6/1/3/2/2		0,13,0,0,0,0,0	0,2,0,0
BLUN14	2	23	Flegel der Zeitalter +3	3	1	1615597568	109		1/6/1/4/3/2		0,13,0,0,0,0,0	0,2,0,0
BLUN14A	2	0	Flegelkopf (Kälte)	0	1	1615597568	109				0,13,0,0,0,0,0	0,2,0,0
BLUN14B	2	0	Flegelkopf (Feuer)	0	1	1615597568	109				0,13,0,0,0,0,0	0,2,0,0
BLUN14C	2	0	Flegelkopf (Säure)	0	1	1615597568	109				0,13,0,0,0,0,0	0,2,0,0
BLUN14D	2	23	Flegel der Zeitalter +2	2	1	1615597568	109		1/6/1/3/2/2		0,13,0,0,0,0,0	0,2,0,0
BLUN14E	2	23	Flegel der Zeitalter +2	2	1	1615597568	109		1/6/1/3/2/2		0,13,0,0,0,0,0	0,2,0,0
BLUN14F	2	23	Flegel der Zeitalter +2	2	1	1615597568	109		1/6/1/3/2/2		0,13,0,0,0,0,0	0,2,0,0
BLUN14G	2	23	Flegel der Zeitalter +1	1	1	1615597568	109		1/6/1/2/1/2		0,13,0,0,0,0,0	0,2,0,0
BLUN14H	2	23	Flegel der Zeitalter +1	1	1	1615597568	109		1/6/1/2/1/2		0,13,0,0,0,0,0	0,2,0,0
BLUN14I	2	23	Flegel der Zeitalter +1	1	1	1615597568	109		1/6/1/2/1/2		0,13,0,0,0,0,0	0,2,0,0
BLUN15	12	22	Morgenstern +2	2	1	1615597568	108		1/4/2/2/2/2		0,11,0,0,0,0,0	0,2,0,0
BLUN16	2	22	Der Schläfer +2	2	1	1615597568	108		1/4/2/2/2/2		0,11,0,0,0,0,0	0,2,0,0
BLUN17	2	22	Lindwurmschwanz +2	2	1	1615597568	108		1/4/2/2/2/2		0,11,0,0,0,0,0	0,2,0,0
BLUN18	2	17	Schädelschmetterer +3	3	1	1615597568	108		1/6/1/4/3/2		0,10,0,0,0,0,0	0,2,0,0
BLUN19	2	17	Waffe des Fleischers +2	2	1	1615597568	108	44:18:1	1/6/1/3/2/2		0,0,0,0,0,0,0	0,2,0,0
BLUN20	2	17	Ardulias Fall +1	1	1	1615597568	108		1/6/1/2/1/2		0,10,0,0,0,0,0	0,2,0,0
BLUN21	12	17	Streitkolben +2	2	1	1615597568	108		1/6/1/3/2/2		0,10,0,0,0,0,0	0,2,0,0
BLUN22	2	17	Schwarzblut +3	3	1	262144	108		1/6/1/3/3/2		0,5,0,0,0,0,0	0,0,0,0
BLUN23	2	17	Knochenkeule +2, +3 gegen Untote	2	1	262144	108		1/6/1/2/2/2		0,5,0,0,0,0,0	0,0,0,0
BLUN24	2	17	Beißer +2	2	1	262144	108		1/6/1/2/2/2		0,5,0,0,0,0,0	0,0,0,0
BLUN25	2	17	Streitkolben der Zerschlagung +2	5	1	1615597568	108	169:0:59;101:0:216	1/6/1/3/2/2		0,10,0,0,0,0,0	0,2,0,0
BLUN26	2	17	Keule der Detonation +3	3	1	262144	108		1/6/1/3/3/2		0,5,0,0,0,0,0	0,0,0,0
BLUN27	2	17	Keule der Detonation +5	5	1	262144	108		1/6/1/5/5/2		0,5,0,0,0,0,0	0,0,0,0
BLUN28	2	17	Sturmstern +3	3	1	1615597568	108		1/6/1/4/3/2		0,10,0,0,0,0,0	0,2,0,0
BLUN29	2	17	Sturmstern +5	5	1	1615597568	108	29:20:0	1/6/1/6/5/2		0,10,0,0,0,0,0	0,2,0,0
BLUN30	2	23	Flegel der Zeitalter +5	5	1	1615597568	109	169:0:145;169:0:144;126:100:2;101:0:16;166:5:0;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;169:0:13;101:0:126;169:0:41;101:0:175;101:0:175;169:0:38;169:0:129	1/6/1/6/5/2		0,13,0,0,0,0,0	0,2,0,0
BLUN30A	2	0	Flegelkopf (Gift)	0	1	1615597568	109				0,13,0,0,0,0,0	0,2,0,0
BLUN30B	2	0	Flegelkopf (Elektrizität)	0	1	1615597568	109				0,13,0,0,0,0,0	0,2,0,0
BLUN30C	2	23	Flegel der Zeitalter +4	4	1	1615597568	109		1/6/1/5/4/2		0,13,0,0,0,0,0	0,2,0,0
BLUN30D	2	23	Flegel der Zeitalter +4	4	1	1615597568	109		1/6/1/5/4/2		0,13,0,0,0,0,0	0,2,0,0
BLUN31	2	17	Keule +3	3	1	262144	108		1/6/1/3/3/2		0,5,0,0,0,0,0	0,0,0,0
BLUN32	2	23	Flegel +3	3	1	1615597568	108		1/6/1/4/3/2		0,13,0,0,0,0,0	0,2,0,0
BLUN33	2	17	Streitkolben +3	3	1	1615597568	108		1/6/1/4/3/2		0,10,0,0,0,0,0	0,2,0,0
BLUN34	2	22	Morgenstern +3	3	1	1615597568	108		1/4/2/3/3/2		0,11,0,0,0,0,0	0,2,0,0
BLUN35	2	22	Eisstern +4	4	1	1615597568	108	30:20:0	1/4/2/4/4/2		0,11,0,0,0,0,0	0,2,0,0
BLUN36	1	17	Keule +1	1	1	262144	108		1/6/1/1/1/2		0,5,0,0,0,0,0	0,0,0,0
BLUN37	1	17	Mächtige Eiche +2	2	1	262144	108		1/6/1/2/2/2		0,5,0,0,0,0,0	0,0,0,0
BLUN38	1	17	Nachtschlag +1	2	1	262144	108		1/6/1/1/1/2		0,5,0,0,0,0,0	0,0,0,0
BLUN39	1	23	Der Drescher +2	2	1	1615597568	108		1/6/1/3/2/2		0,13,0,0,0,0,0	0,2,0,0
BLUN40	1	17	Chanservs Fisch +2	2	1	262144	108		1/6/1/2/2/2		0,5,0,0,0,0,0	0,0,0,0
BLUN41	1	17	Der Bestürzer +1	1	1	1615597568	108		1/6/1/2/1/2		0,10,0,0,0,0,0	0,2,0,0
BLUN42	1	17	Krotans Schädelmalmer +2	2	1	1615597568	108		1/6/1/3/2/2		0,10,0,0,0,0,0	0,0,0,0
BODHI	2	0		4	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BOLT01	1	31	Bolzen	0	80	1610930048	44		2/8/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
BOLT01	2	31	Bolzen	0	80	1074059136	44		2/8/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
BOLT02	1	31	Bolzen +1	1	80	1610930048	108		2/8/1/1/1/4		0,0,0,0,0,0,0	0,0,0,0
BOLT02	2	31	Bolzen +1	1	80	1074059136	108		2/8/1/0/1/4		0,0,0,0,0,0,0	0,0,0,0
BOLT03	1	31	Gewitterbolzen	0	80	1610930048	108		2/8/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
BOLT03	2	31	Gewitterbolzen	0	80	1074059136	108		2/8/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
BOLT04	1	31	Beißender Bolzen	0	80	1610930048	108		2/8/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
BOLT04	2	31	Beißender Bolzen	0	80	1074059136	108		2/8/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
BOLT05	1	31	Verwandlungsbolzen	0	80	1610930048	108		2/8/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
BOLT05	2	31	Verwandlungsbolzen	0	80	1074059136	108		2/8/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
BOLT06	1	31	Bolzen +2	2	80	1610930048	108		2/8/1/2/2/4		0,0,0,0,0,0,0	0,0,0,0
BOLT06	2	31	Bolzen +2	2	80	1074059136	108		2/8/1/0/2/4		0,0,0,0,0,0,0	0,0,0,0
BOLT07	2	31	Bemerkenswerter blitzfreudiger Monsterverscheucher	1	80	1875378102	108		2/2/1/1/1/4		0,0,9,0,0,0,0	64,0,0,0
BOLT08	2	31	Gesegneter Bolzen	1	80	1074059136	108		2/8/1/1/1/4		0,0,0,0,0,0,0	0,0,0,0
BOLT09	2	31	Bolzen +3	3	80	1074059136	108		2/8/1/0/3/4		0,0,0,0,0,0,0	0,0,0,0
BONEDAG	1	20	So ist's nun mal mit dem Wahnsinn des Kleinen Riesen. Was vernünftige Leute bewegen mag, ihre Familie zu verlassen und durch den Wald zu wandern, kann ich einfach nicht verstehen! Trotzdem wünsche ich Euch viel Glück auf Euren Wegen!	2	1	0	96		1/4/1/2/0/3		0,0,0,0,0,0,0	0,0,0,0
BONEDAG	2	20	Mordenkainens Schwert	2	1	0	96		1/4/1/2/0/3		0,0,0,0,0,0,0	0,0,0,0
BONEFD	1	0	Angreifen	4	1	0	32		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BONEFD	2	0	Schädel	4	1	0	96		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
BONEGOLE	2	0	Schädel	3	1	0	96		1/8/3/0/0/3		0,0,0,0,0,0,0	0,0,0,0
BOOK01	1	0	Magisches Buch	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
BOOK01	2	37	Magisches Buch	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
BOOK02	1	0	Zauberbuch	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
BOOK02	2	37	Zauberbuch	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
BOOK03	12	0	Handbuch der Gesundheit	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
BOOK04	12	0	Handbuch der körperlichen Ertüchtigung	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
BOOK05	12	0	Handbuch des schnellen Handelns	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
BOOK06	12	0	Leitfaden des klaren Denkens	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
BOOK07	12	0	Leitfaden der Führungsstärke und Einflussnahme	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
BOOK08	12	0	Leitfaden der Einsicht	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
BOOK09	1	0	Einfaches Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK09	2	37	Einfaches Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK10	1	0	Die Geschichte von Calimshan	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK10	2	37	Die Geschichte von Calimshan	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK11	1	0	Die Geschichte von Cormyr	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK11	2	37	Die Geschichte von Cormyr	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK12	1	0	Die Geschichte von Dambras	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK12	2	37	Die Geschichte von Dambras	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK13	1	0	Die Geschichte von Durpar und dem Goldenen Var	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK13	2	37	Die Geschichte von Durpar und Var	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK14	1	0	Die Geschichte von Estagund	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK14	2	37	Die Geschichte von Estagund	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK15	1	0	Die Geschichte von Gondegal, dem Verschwundenen König	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK15	2	37	Die Geschichte von Gondegal, dem Verschwundenen König	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK16	1	0	Die Geschichte von Halruaa	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK16	2	37	Die Geschichte von Halruaa	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK17	1	0	Die Geschichte von Luiren	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK17	2	37	Die Geschichte von Luiren	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK18	1	0	Die Geschichte von Sembia	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK18	2	37	Die Geschichte von Sembia	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK19	1	0	Die Geschichte des Schattentals I	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK19	2	37	Die Geschichte des Schattentals I	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK20	1	0	Die Geschichte des Schattentals II	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK20	2	37	Die Geschichte des Schattentals II	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK21	1	0	Die Geschichte des Schattentals III	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK21	2	37	Die Geschichte des Schattentals III	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK22	1	0	Die Geschichte des Schattentals IV	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK22	2	37	Die Geschichte des Schattentals IV	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK23	1	0	Die Geschichte des Schattentals V	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK23	2	37	Die Geschichte des Schattentals V	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK24	1	0	Die Geschichte des Schattentals VI	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK24	2	37	Die Geschichte des Schattentals VI	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK25	1	0	Die Geschichte des Schattentals VII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK25	2	37	Die Geschichte des Schattentals VII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK26	1	0	Die Geschichte des Schattentals VIII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK26	2	37	Die Geschichte des Schattentals VIII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK27	1	0	Die Geschichte des Schattentals IX	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK27	2	37	Die Geschichte des Schattentals IX	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK28	1	0	Die Geschichte des Schattentals X	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK28	2	37	Die Geschichte des Schattentals X	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK29	1	0	Die Geschichte des Schattentals XI	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK29	2	37	Die Geschichte des Schattentals XI	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK30	1	0	Die Geschichte des Schattentals XII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK30	2	37	Die Geschichte des Schattentals XII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK31	1	0	Die Geschichte des Schattentals XIII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK31	2	37	Die Geschichte des Schattentals XIII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK32	1	0	Die Geschichte von Tethyr	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK32	2	37	Die Geschichte von Tethyr	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK33	1	0	Die Geschichte von den Glocken der Tiefe	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK33	2	37	Die Geschichte von den Glocken der Tiefe	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK34	1	0	Die Geschichte der Auserwählten Mystras	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK34	2	37	Die Geschichte der Auserwählten Mystras	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK35	1	0	Die Geschichte der Täler und des Elfenhofs	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK35	2	37	Die Geschichte der Täler und des Elfenhofs	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK36	1	0	Die Geschichte der Toten Drei	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK36	2	37	Die Geschichte der Toten Drei	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK37	1	0	Die Geschichte der Drachenküste	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK37	2	37	Die Geschichte der Drachenküste	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK38	1	0	Die Geschichte der Drow I	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK38	2	37	Die Geschichte der Drow I	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK39	1	0	Die Geschichte der Drow II	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK39	2	37	Die Geschichte der Drow II	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK40	1	0	Die Geschichte der Schicksalsmünze	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK40	2	37	Die Geschichte der Schicksalsmünze	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK41	1	0	Die Geschichte vom Letzten Marsch der Riesen	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK41	2	37	Die Geschichte vom Letzten Marsch der Riesen	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK42	1	0	Die Geschichte des Mondsees	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK42	2	37	Die Geschichte des Mondsees	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK43	1	0	Die Geschichte des Nordens I	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK43	2	37	Die Geschichte des Nordens I	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK44	1	0	Die Geschichte des Nordens II	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK44	2	37	Die Geschichte des Nordens II	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK45	1	0	Die Geschichte des Nordens III	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK45	2	37	Die Geschichte des Nordens III	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK46	1	0	Die Geschichte des Nordens IV	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK46	2	37	Die Geschichte des Nordens IV	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK47	1	0	Die Geschichte des Nordens V	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK47	2	37	Die Geschichte des Nordens V	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK48	1	0	Die Geschichte des Nordens VI	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK48	2	37	Die Geschichte des Nordens VI	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK49	1	0	Die Geschichte des Nordens VII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK49	2	37	Die Geschichte des Nordens VII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK50	1	0	Die Geschichte des Nordens VIII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK50	2	37	Die Geschichte des Nordens VIII	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK51	1	0	Die Geschichte des Nordens IX	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK51	2	37	Die Geschichte des Nordens IX	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK52	1	0	Die Geschichte des Nordens X	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK52	2	37	Die Geschichte des Nordens X	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK53	1	0	Die Geschichte der Roten Raben	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK53	2	37	Die Geschichte der Roten Raben	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK54	1	0	Die Geschichte der Schwestern von Licht und Dunkelheit	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK54	2	37	Die Geschichte der Schwestern von Licht und Dunkelheit	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK55	1	0	Die Geschichte des Einhornlaufs	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK55	2	37	Die Geschichte des Einhornlaufs	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK56	1	0	Die Geschichte des Tals der Götter	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK56	2	37	Die Geschichte des Tals der Götter	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK57	1	0	Die Geschichte der Weiten Küste	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK57	2	37	Die Geschichte der Weiten Küste	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK58	1	0	Die Geschichte der Westlichen Herzlande	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK58	2	37	Die Geschichte der Westlichen Herzlande	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK59	1	0	Die Geschichte der Zentarim	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK59	2	37	Die Geschichte der Zentarim	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK60	1	0	Die Geschichte von Ulgarth	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK60	2	37	Die Geschichte von Ulgarth	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK61	1	0	Die Geschichte von Amn	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK61	2	37	Die Geschichte von Amn	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK62	1	0	Die Geschichte von Tiefwasser I	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK62	2	37	Die Geschichte von Tiefwasser I	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK63	1	0	Die Geschichte von Tiefwasser II	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK63	2	37	Die Geschichte von Tiefwasser II	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK64	1	0	Die Geschichte von Tiefwasser III	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK64	2	37	Die Geschichte von Tiefwasser III	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK65	1	0	Die Geschichte von Tiefwasser IV	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK65	2	37	Die Geschichte von Tiefwasser IV	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK66	1	0	Die Geschichte von Tiefwasser V	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK66	2	37	Die Geschichte von Tiefwasser V	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK67	1	0	Die Geschichte von Tiefwasser VI	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK67	2	37	Die Geschichte von Tiefwasser VI	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK68	1	0	Die Geschichte der Schriftrollen von Nesseril	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BOOK68	2	37	Die Geschichte der Schriftrollen von Nesseril	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK70	1	0	Yagos Buch der Flüche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK70	2	37	Yagos Buch der Flüche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK71	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK71	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK72	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK72	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK73	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK73	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK74	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK74	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK75	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK75	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK76	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK76	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK77	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK77	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK78	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK78	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK79	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK79	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK80	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK80	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK81	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK81	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK82	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK82	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK83	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK83	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK84	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK84	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK85	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK85	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK86	1	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK86	2	37	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK87	1	0	Baldurans Logbuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK87	2	37	Baldurans Logbuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK88	1	0	Dradeels Rezeptbuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK88	2	37	Dradeels Rezeptbuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BOOK89	2	37	Das Buch von Kaza	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK90	2	37	Buch der Golems	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BOOK91	2	37	Amaunators Almanach	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BOOK92	2	37	Merellas Tagebuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BOOK93	2	37	Orkisches Kochbuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BOOK94	2	37	Almanach „De Rei Vampirici“: Ungekürzte Ausgabe	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BOOK95	2	37	Dea Vampir Becomos	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BOOK96	2	37	Conjur Ota Servanta	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BOOK97	2	37	Lellyns Tagebuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOK98	2	37	Buch von König Strohm III.	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
BOOKEE	2	37	Elminsters „Das Leben in den Reichen“: Anhang IIIa	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOT01	12	4	Die Pranken des Geparden	0	1	0	108	126:200:5			0,0,0,0,0,0,0	0,0,0,0
BOOT02	12	4	Leises Flüstern	0	1	1075116480	108				0,0,0,0,0,0,0	64,0,0,0
BOOT02ZH	1	4	Leises Flüstern	0	1	1075116480	108				0,0,0,0,0,0,0	64,0,0,0
BOOT03	12	4	Die frostige Umarmung	0	1	0	108	28:50:0			0,0,0,0,0,0,0	0,0,0,0
BOOT04	12	4	Sinne der Katze	0	1	0	108	0:5:2			0,0,0,0,0,0,0	0,0,0,0
BOOT05	12	4	Talos' Geschenk	0	1	0	108	29:50:0			0,0,0,0,0,0,0	0,0,0,0
BOOT06	1	4	Abgetragene Stiefel	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BOOT06	2	4	Abgetragene Stiefel	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
BOOT07	2	4	Elfenstiefel	0	1	1075116480	108				0,0,0,0,0,0,0	64,0,0,0
BOOT08	12	4	Flimmerstiefel	0	1	262144	124	0:2:0			0,0,0,0,0,0,0	32,0,0,0
BOOT09	2	4	Stiefel	0	1	0	108			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
BOOT10	2	4	Geschwindigkeitsstiefel	0	1	0	108	126:30:1			0,0,0,0,0,0,0	0,0,0,0
BOOT11	12	4	Ätherstiefel	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,0
BOOT12	12	4	Gargylenstiefel	0	1	0	108			2/3/2048/	0,0,0,0,0,0,0	0,0,0,0
BOOTDRIZ	1	4	Die Pranken des Geparden	0	1	0	104	126:120:5			0,0,0,0,0,0,0	0,0,0,0
BOOTDRIZ	2	4	Die Pranken des Geparden	0	1	0	104	126:9:1			0,0,0,0,0,0,0	0,0,0,0
BOTSMITH	12	0	Ifritflasche	0	1	0	108			0/3/0/	0,0,0,0,0,0,0	0,0,0,2
BOW01	1	15	Komposit-Langbogen	0	1	1615648704	174		4/6/0/2/1/4		0,18,0,0,0,0,0	0,0,0,12
BOW01	2	15	Komposit-Langbogen	0	1	1615648704	174		4/6/0/1/1/4		0,18,0,0,0,0,0	0,0,0,12
BOW02	1	15	Komposit-Langbogen +1	1	1	1615648704	238		4/6/0/3/2/4		0,18,0,0,0,0,0	0,0,0,12
BOW02	2	15	Komposit-Langbogen +1	1	1	1615648704	238		4/6/0/1/2/4		0,18,0,0,0,0,0	0,0,0,12
BOW03	12	15	Langbogen	0	1	1615648640	174		4/6/0/0/1/1		0,6,0,0,0,0,0	0,0,0,12
BOW04	1	15	Langbogen +1	1	1	1615648640	238		4/6/0/1/2/4		0,6,0,0,0,0,0	0,0,0,12
BOW04	2	15	Langbogen +1	1	1	1615648640	238		4/6/0/0/2/4		0,6,0,0,0,0,0	0,0,0,12
BOW05	1	15	Kurzbogen	0	1	537188224	174		4/6/0/0/0/1		0,6,0,0,0,0,0	0,0,0,12
BOW05	2	15	Kurzbogen	0	1	537188224	174		4/6/0/0/0/1		0,3,0,0,0,0,0	0,0,0,12
BOW06	1	15	Kurzbogen +1	1	1	537188224	238		4/6/0/1/1/4		0,6,0,0,0,0,0	0,0,0,12
BOW06	2	15	Kurzbogen +1	1	1	537188224	238		4/6/0/0/1/1		0,3,0,0,0,0,0	0,0,0,12
BOW07	1	15	Der Todesschuss +2	2	1	1615648640	238		4/6/0/2/3/4		0,6,0,0,0,0,0	0,0,0,12
BOW07	2	15	Der Todesschuss +2	2	1	1615648640	238		4/6/0/0/3/4		0,6,0,0,0,0,0	0,0,0,12
BOW08	1	15	Beschützer der Dryaden +2	2	1	537188224	238		4/6/0/2/2/4		0,6,0,0,0,0,0	0,0,0,12
BOW08	2	15	Beschützer der Dryaden +2	2	1	537188224	238		4/6/0/0/2/4		0,6,0,0,0,0,0	0,0,0,12
BOW09	1	15	Langbogen	2	1	1615648704	234		4/6/0/0/1/1		0,6,0,0,0,0,0	0,0,0,12
BOW09	2	15	Schlitzer +2	2	1	1615648704	238		4/6/0/2/3/4		0,18,0,0,0,0,0	0,0,0,12
BOW10	2	15	Herzsucher +3	3	1	1615648704	238		4/6/0/2/4/4	1/3/2048/	0,18,0,0,0,0,0	0,0,0,12
BOW11	2	15	Starker Arm +2	2	1	1615648704	238		4/6/0/3/3/4		0,19,0,0,0,0,0	0,0,0,12
BOW12	2	15	Bogen des Elfenhofs +3	3	1	1615648640	238		4/6/0/0/4/4		0,6,0,0,0,0,0	0,0,0,12
BOW13	2	15	Manabogen +4	4	1	1615648640	238	31:20:0	4/6/0/0/5/4		0,6,0,0,0,0,0	0,0,0,12
BOW14	2	15	Bogen der Tuigan +1	1	1	537188224	238		4/6/0/1/1/4		0,6,0,0,0,0,0	0,0,0,12
BOW15	2	15	Tansherons Bogen +3	3	1	537188224	238		2/6/1/0/3/4		0,6,0,0,0,0,0	0,0,0,12
BOW16	1	15	Komposit-Langbogen +2	2	1	1615648704	238		4/6/0/4/3/4		0,18,0,0,0,0,0	0,0,0,12
BOW16	2	15	Komposit-Langbogen +2	2	1	1615648704	238		4/6/0/1/3/4		0,18,0,0,0,0,0	0,0,0,12
BOW17	1	15	Langbogen +2	2	1	1615648640	238		4/6/0/2/3/4		0,6,0,0,0,0,0	0,0,0,12
BOW17	2	15	Langbogen +2	2	1	1615648640	238		4/6/0/0/3/4		0,6,0,0,0,0,0	0,0,0,12
BOW18	1	15	Kurzbogen +2	2	1	537188224	238		4/6/0/2/2/4		0,3,0,0,0,0,0	0,0,0,12
BOW18	2	15	Kurzbogen +2	2	1	537188224	238		4/6/0/0/2/4		0,3,0,0,0,0,0	0,0,0,12
BOW19	2	15	Gesens Kurzbogen	4	1	537188224	238	29:20:0	2/6/0/2/4/1		0,3,0,0,0,0,0	0,0,0,12
BOW19A	2	0	Gesens Bogenschaft	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
BOW19B	2	0	Gesens Bogensehne	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
BOW20	2	15	Dunkelfeuerbogen +4	4	1	537188224	238	28:5:0;30:5:0	4/6/0/0/4/4	1/3/2048/SPWI613	0,3,0,0,0,0,0	0,0,0,12
BOW21	2	15	Dunkelfeuerbogen +5	5	1	537188224	238	28:5:0;30:5:0	4/6/0/0/5/4	1/3/2048/SPWI613	0,3,0,0,0,0,0	0,0,0,12
BOW22	2	15	Taralash +4	4	1	1615648640	238	126:2:0	4/6/0/0/5/4		0,6,0,0,0,0,0	0,0,0,12
BOW23	2	15	Taralash +5	5	1	1615648640	238	126:2:0	4/6/0/0/6/4		0,6,0,0,0,0,0	0,0,0,12
BOW24	2	15	Komposit-Langbogen +3	3	1	1615648704	238		4/6/0/1/4/4		0,18,0,0,0,0,0	0,0,0,12
BOW25	2	15	Langbogen +3	3	1	1615648640	238		4/6/0/0/4/4		0,6,0,0,0,0,0	0,0,0,12
BOW26	2	15	Kurzbogen +3	3	1	537188224	238		4/6/0/0/3/4		0,3,0,0,0,0,0	0,0,0,12
BOW98	2	15	Komposit-Langbogen	0	1	1078777792	1007		4/4/2/2/2/4		0,1,0,0,0,0,0	0,0,0,0
BOW99	1	15	Beschützer der Dryaden +2	0	1	317312	226		4/3/0/2/2/4		0,6,0,0,0,0,0	0,0,0,12
BOW99	2	15	Beschützer der Dryaden +2	0	1	317312	226		4/3/0/2/2/4		0,6,0,0,0,0,0	0,0,0,0
BOWNON	1	15	Langbogen	0	1	1615648640	170		4/6/0/0/1/0		0,6,0,0,0,0,0	0,0,0,0
BOWNON	2	15	Langbogen	0	1	1078777728	170		4/6/0/0/1/1		0,6,0,0,0,0,0	0,0,0,0
BOWPHEO	12	15	Kurzschwert +1	0	1	317312	226		4/6/0/0/0/1		0,5,0,0,0,0,0	0,0,0,0
BPNOTE1	1	11	Nachricht von Krankor	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BPRNG1	1	10	Sklavenring	0	1	0	40	101:0:55			0,0,0,0,0,0,0	0,0,0,0
BRAC01	12	6	Abwehrarmschützer RK 8	0	1	0	108	0:8:16			0,0,0,0,0,0,0	0,0,0,6
BRAC02	12	6	Abwehrarmschützer RK 7	0	1	0	108	0:7:16			0,0,0,0,0,0,0	0,0,0,6
BRAC03	12	6	Panzerung bis zum Tod	0	1	0	108	0:6:16			0,0,0,0,0,0,0	0,0,0,6
BRAC04	12	6	Der Beschützer des Tals	0	1	1074059136	108	167:2:0			0,0,0,0,0,0,0	0,0,0,6
BRAC05	12	6	Armschützer	0	1	0	44				0,0,0,0,0,0,0	0,0,0,4
BRAC06	12	6	Hände von Takkok	0	1	4980736	108	44:18:1;97:100:1			0,0,0,0,0,0,0	0,0,0,6
BRAC07	12	6	Die Kämpferhände	0	1	0	108	15:18:1			0,0,0,0,0,0,0	0,0,0,6
BRAC08	12	6	Elanders Handschuhe der Verwechslung	0	1	0	124	15:-2:0;54:-10:0			0,0,0,0,0,0,0	0,0,0,6
BRAC09	12	6	Der zweite Schwertarm des Xarrnous	0	1	0	108	54:1:0			0,0,0,0,0,0,0	0,0,0,6
BRAC10	12	6	Vermächtnis der Meister	0	1	0	108	54:1:0;73:2:0			0,0,0,0,0,0,0	0,0,0,6
BRAC11	1	6	Handschuhe der Fesselung	0	1	0	124	54:-5:0;73:-5:0			0,0,0,0,0,0,0	0,0,0,6
BRAC11	2	6	Armschützer der Fesselung	0	1	0	124	54:-5:0;73:-5:0			0,0,0,0,0,0,0	0,0,0,6
BRAC12	2	6	Armschützer	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
BRAC13	2	6	Abwehrarmschützer RK 5	0	1	0	108	0:5:16			0,0,0,0,0,0,0	0,0,0,6
BRAC14	2	6	Abwehrarmschützer RK 4	0	1	0	108	0:4:16			0,0,0,0,0,0,0	0,0,0,6
BRAC15	12	6	Abwehrarmschützer RK 3	0	1	0	108	0:3:16			0,0,0,0,0,0,0	0,0,0,6
BRAC16	2	6	Armschützer des Blitzangriffs	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,6
BRAC17	2	6	Handschuhe des Taschendiebstahls	0	1	1614085504	108	92:20:0			0,0,0,0,0,0,0	64,0,0,6
BRAC18	12	6	Fanghandschuhe	0	1	1074059136	108	0:2:2			0,0,0,0,0,0,0	0,0,0,6
BRAC19	12	6	Schmetterhandschuhe	0	1	0	108				0,0,0,0,0,0,0	0,0,0,6
BRAC20	12	6	Heilungshandschuhe	0	1	1074004096	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,6
BRAC21	2	6	Handschuhe der außergewöhnlichen Fertigkeit	0	1	1615594432	108	54:1:0;73:2:0			0,0,0,0,0,0,0	0,192,0,6
BRAC22	2	6	Paladin-Armschützer	0	1	1617952706	108	18:10:3			0,0,0,0,0,0,0	64,0,0,0
BRAC23	2	6	Gesegnete Armschützer	0	1	1617952706	108	18:10:3		1/3/2048/SPPR712;1/3/2048/SPPR502	0,0,0,0,0,0,0	64,0,0,0
BRAC24	2	6	Bardenhandschuhe	0	1	1619001216	108				0,0,0,0,0,0,0	64,0,0,0
BRAC25	2	6	Wundersame Handschuhe	0	1	1619001216	108	54:1:0;0:1:0;42:1:2;42:1:4;42:1:8			0,0,0,0,0,0,0	64,0,0,0
BRAC26	12	6	Tzu-Zans Armschützer	0	1	1082130368	108	0:1:0;18:15:3			0,0,0,0,0,0,0	64,0,0,0
BRBLP	1	28	Angriff	1	1	0	16777320		1/4/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BRBLP	2	28	Angriff	1	1	0	16785512		1/4/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BRBRP	1	28	Angriff	2	1	0	16777320		1/6/1/2/0/3		0,0,0,0,0,0,0	0,0,0,0
BRBRP	2	28	Angriff	2	1	0	16785512		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
BRBRP1	1	28	Angriff	2	1	0	16777320		1/8/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
BRDFLUT1	2	35	Magische Flöte	0	1	1619001216	108			1/3/0/	0,0,9,0,0,0,0	64,0,0,0
BRDFLUT2	2	35	Magische Flöte	0	1	1619001216	108			1/3/0/SPWI602	0,0,9,0,0,0,0	64,0,0,0
BRDFLUT3	2	35	Magische Flöte	0	1	1619001216	108			3/3/512/SPWI712	0,0,9,0,0,0,0	64,0,0,0
BRDFLUTE	2	35	Magische Flöte	0	1	1619001216	108			1/3/0/;1/3/0/SPWI602;3/3/512/SPWI712	0,0,9,0,0,0,0	64,0,0,0
BRUENAXE	2	25	Streitaxt +3	3	1	541906816	108		1/8/1/3/3/3		0,10,0,0,0,0,0	0,2,0,0
BRUENPLA	2	2	Mithril-Feldharnisch +2	2	1	1615593536	44	0:-1:16;0:2:8;0:1:4;0:1:2			0,15,0,0,0,0,0	112,3,128,4
BTEST1	2	9	Unverwundbarkeitstrank	0	5	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
BULL01	12	14	Kugel	0	80	0	44		2/4/1/1/0/4		0,0,0,0,0,0,0	0,0,0,0
BULL02	12	14	Kugel +1	1	80	0	108		2/4/1/2/1/4		0,0,0,0,0,0,0	0,0,0,0
BULL03	12	14	Kugel +2	2	80	0	108		2/4/1/3/2/4		0,0,0,0,0,0,0	0,0,0,0
BULL04	12	14	Sonnenstein-Kugel +1	1	80	0	108		2/4/1/2/1/4		0,0,0,0,0,0,0	0,0,0,0
BULL05	2	14	Kugel +3	3	80	0	108		2/4/1/4/3/4		0,0,0,0,0,0,0	0,0,0,0
BULL06	2	14	Kugel +4	4	80	0	108		2/4/1/5/4/4		0,0,0,0,0,0,0	0,0,0,0
BULL07	1	14	Feuerkugel +1	1	80	0	108		2/4/1/1/0/4		0,0,0,0,0,0,0	0,0,0,0
BULL08	1	14	Eiskugel +1	1	80	0	108		2/4/1/1/0/4		0,0,0,0,0,0,0	0,0,0,0
BULL09	1	14	Blitzkugel +1	1	80	0	108		2/4/1/1/0/4		0,0,0,0,0,0,0	0,0,0,0
BUMPRING	12	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
C6LANTHO	2	0	Lanthorne	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
C6LENS	2	0	Linsenteil	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
C6LENS1	2	0	Linse 1	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
C6LENS2	2	0	Linse 2	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
C6LENS3	2	0	Linse 3	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
CAMBION	2	1		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
CARRIO	12	28	Ghulpranke	0	1	3758096383	32		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
CARRIO1	12	0	Angriff	0	1	3758096320	32		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
CARSOMYR	2	20	Carsomyr +5	5	1	1081081792	878	166:50:0	1/10/1/5/5/3	0/1/512/	0,13,0,0,0,0,0	64,0,0,0
CATJAG	12	0	Angriff	1	1	0	96		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
CATLIO	12	0	Angriff	1	1	0	96		1/12/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
CATLIS	2	0	Schädel	2	1	0	96		1/12/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
CATRING	1	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
CATTAC1	12	20	Zweihänder	0	1	1078777728	42		1/10/1/0/0/3		0,14,0,0,0,0,0	0,0,0,0
CATTIBOW	2	15	Tansherons Bogen +3	3	1	537188224	238		2/6/1/0/3/4		0,6,0,0,0,0,0	0,0,0,12
CATTIG	2	0	Schädel	1	1	0	96		1/10/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
CDBAG02I	2	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
CDBAG02J	2	36	Edelsteinbeutel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
CDBRBRP	2	28	Angriff	2	1	0	16785512		1/6/1/2/0/3		0,0,0,0,0,0,0	0,0,0,0
CDBRBRP2	2	28	Angriff	2	1	0	16785512	98:2:3	1/8/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
CDFAMPSD	12	0	Angriff	0	1	0	32		1/3/1/0/4/1		0,0,0,0,0,0,0	0,0,0,0
CDGOLIRO	2	0	Angriff	4	1	0	16785504		1/10/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
CDHGTRL	2	10	Ring	0	1	0	104	98:3:2			0,0,0,0,0,0,0	0,0,0,0
CDHLYSYM	2	0		0	1	4294967295	33				0,0,0,0,0,0,0	255,255,255,255
CDMINDFL	2	0	Angriff	2	1	0	16785504		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
CDNEBDAG	2	16	Nebs widerlicher Schnitter +2	2	1	51084	108		1/4/1/2/2/1		0,3,0,0,0,0,0	0,2,0,0
CDRNGCHR	2	10		0	1	0	40	120:0:2;101:0:5;101:0:76;101:0:128;101:0:135;101:0:24;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
CDSQUIRP	2	28	Angriff	0	1	0	8232	0:10:16	1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
CDSW2H07	2	20	Schnitter +3	3	1	1615648640	110		1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
CDTORGAL	2	10	Ring	0	1	0	104	98:2:2			0,0,0,0,0,0,0	0,0,0,0
CDTRLBLZ	2	10	Ring	0	1	0	104	98:6:2			0,0,0,0,0,0,0	0,0,0,0
CDWOLFM	1	28	Angriff	1	1	0	16777320	15:17:1;44:18:1	1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
CDWOLFM	2	28	Angriff	1	1	0	16777256	15:17:1;44:18:1	1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
CHAINS	2	4	Abgetragene Stiefel	0	1	0	40	126:0:5			0,0,0,0,0,0,0	0,0,0,0
CHALARM	2	2	Stolz der Legion +2	2	1	1615593536	104	0:-1:16;0:4:8;0:3:4;0:3:2;166:50:1			0,15,0,0,0,0,0	112,3,128,4
CHALCY1	12	19	Die Klinge des Schattens +3	5	1	1074059136	108		1/6/1/5/5/1		0,5,0,0,0,0,0	0,2,0,0
CHALCY2	12	19	Die Klinge des Schattens +3	5	1	1074059136	108		1/6/1/5/5/1		0,5,0,0,0,0,0	0,2,0,0
CHALCY3	1	1	Grünsteinamulett	0	1	0	108	169:0:48;101:0:210;169:0:55;169:0:14;101:0:217;169:0:43;169:0:1;169:0:0;169:0:36;169:0:13;169:0:47;169:0:3;169:0:2;101:0:5;101:0:39;101:0:175;101:0:128;101:0:109;101:0:76;101:0:24;101:0:115;101:0:45;101:0:175;166:50:1;101:0:23;101:0:106		50/1/0/	0,0,0,0,0,0,0	0,0,0,0
CHALCY3	2	1	Grünsteinamulett	0	1	0	108	101:0:210;169:0:55;169:0:14;101:0:217;169:0:43;169:0:1;169:0:0;169:0:36;169:0:13;169:0:47;169:0:3;169:0:2;101:0:5;101:0:39;101:0:175;101:0:128;101:0:109;101:0:76;101:0:24;101:0:115;101:0:45;101:0:175;166:50:1;101:0:23;101:0:106		50/1/0/	0,0,0,0,0,0,0	0,0,0,0
CHALHELM	12	7	Geschenk des Friedens	0	1	541851712	108	28:50:0;29:50:0;30:50:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,4
CHALSHLD	2	12	Wächter +4	4	1	1615593536	108	0:5:0			0,12,0,0,0,0,0	0,0,0,4
CHALSLAY	12	10	Ring	0	1	0	32	101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:216;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
CHAN01	12	2	Kettenhemd	0	1	1615593472	44	0:5:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	48,3,128,4
CHAN02	12	2	Kettenhemd +1	0	1	1615593472	108	0:4:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	48,3,128,4
CHAN03	1	2	Kettenhemd des Todes +2	0	1	1615593472	108	0:3:16;0:2:8;0:-2:1			0,7,0,0,0,0,0	48,3,128,4
CHAN03	2	2	Kettenhemd des Todes +2	0	1	1615593472	108	0:3:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	48,3,128,4
CHAN04	12	2	Schienenpanzer	0	1	1615593536	44	0:4:16;0:1:4;0:2:1;0:1:2			0,8,0,0,0,0,0	48,3,128,4
CHAN05	12	2	Schienenpanzer +1	0	1	1615593536	108	0:3:16;0:1:4;0:2:1;0:1:2			0,8,0,0,0,0,0	48,3,128,4
CHAN06	1	2	Mithril-Kettenhemd +4	0	1	1615593472	108	0:1:16;0:2:8;0:-2:1			0,5,0,0,0,0,0	48,3,128,4
CHAN06	2	2	Mithril-Kettenhemd +4	0	1	1615593472	108	0:1:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	48,3,128,4
CHAN07	1	2	Kettenhemd +3	0	1	1615593472	108	0:2:16;0:2:8;0:-2:1			0,6,0,0,0,0,0	48,3,128,4
CHAN07	2	2	Kettenhemd +3	0	1	1615593472	108	0:2:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	48,3,128,4
CHAN08	12	2	Kettenhemd +2	0	1	1615593472	108	0:3:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	48,3,128,4
CHAN09	2	2	Dunkelkettenhemd +3	3	1	1615593472	108	0:2:16;0:2:8;0:-2:1;30:20:0			0,8,0,0,0,0,0	48,3,128,4
CHAN10	2	2	Kettenhemd des Narren +4	4	1	1615593472	108	0:1:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	48,3,128,4
CHAN11	2	2	Blutrotes Kettenhemd +5	5	1	1615593472	108	0:0:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	48,3,128,4
CHAN12	1	2	Elfenkettenhemd	0	1	1610874880	44	0:5:16;0:2:8;0:-2:1;90:-5:0;91:-5:0;92:-20:0			0,5,0,0,0,0,0	48,3,128,4
CHAN12	2	2	Elfenkettenhemd	0	1	1610874880	108	0:5:16;0:2:8;0:-2:1;90:-5:0;91:-5:0;92:-20:0			0,5,0,0,0,0,0	48,3,128,4
CHAN13	2	2	Elfenkettenhemd +1	1	1	1610874880	108	0:4:16;0:2:8;0:-2:1;90:-5:0;91:-5:0;92:-20:0			0,5,0,0,0,0,0	48,3,128,4
CHAN14	2	2	Waldelfen-Kettenhemd +2	2	1	1610874880	108	0:3:16;0:2:8;0:-2:1;90:-5:0;91:-5:0;92:-20:0			0,5,0,0,0,0,0	48,3,128,4
CHAN15	2	2	Melodisches Kettenhemd +3	3	1	1619001216	108	0:2:16;0:2:8;0:-2:1;90:-5:0;91:-5:0;92:-20:0			0,5,0,0,0,0,0	80,3,128,0
CHAN16	2	2	Klingensängers Kettenhemd +4	4	1	1610874880	108	0:1:16;0:2:8;0:-2:1;90:-5:0;91:-5:0;92:-20:0			0,5,0,0,0,0,0	48,3,128,4
CHAN17	2	2	Schuppenpanzer der Asche +2	2	1	1615593536	108	0:2:16;0:1:4;0:2:1;0:1:2			0,8,0,0,0,0,0	48,3,128,4
CHAN18	2	2	Glaubensrüstung +3	3	1	1615593536	108	0:1:16;0:1:4;0:2:1;0:1:2;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,8,0,0,0,0,0	48,3,128,4
CHAN19	2	2	Aslyferunds Elfenkettenpanzer +5	5	1	1610874880	108	0:0:16;0:2:8;0:-2:1;90:-5:0;91:-5:0;92:-20:0;120:0:2			0,5,0,0,0,0,0	48,3,128,4
CHAN20	2	2	Weißer Drachenschuppenpanzer	3	1	537133056	108	0:-2:16;0:1:4;0:2:1;0:1:2;28:50:0		3/3/2560/SPWI503	0,8,0,0,0,0,0	48,0,0,4
CHAN21	2	2	Kettenhemd +3	0	1	1615593472	108	0:2:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	48,3,128,4
CHEVIL10	2	19	Flamme des Nordens +2	2	1	1615648640	104	166:10:0	1/10/1/2/2/3		0,14,0,0,0,0,0	0,2,0,0
CHILLT	12	28	Kalte Hand	6	1	0	104		1/2/1/0/0/5		0,0,0,0,0,0,0	0,0,0,0
CHWRAITH	2	10		0	1	0	32	101:0:217;101:0:5;101:0:39;101:0:109;101:0:175;101:0:24;101:0:25;101:0:93;101:0:134;101:0:128;101:0:3;173:100:0;101:0:55;101:0:216;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
CLCK01	12	32	Schutzumhang +1	0	1	0	108	0:1:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,2
CLCK02	12	32	Der Geistesschild +2	0	1	0	108	0:2:0;33:2:0;34:2:0;35:2:0;36:2:0;37:2:0			0,0,0,0,0,0,0	0,0,0,2
CLCK03	12	32	Versetzungsumhang	0	1	0	108	33:2:0;34:2:0;36:2:0;0:4:2			0,0,0,0,0,0,0	0,0,0,2
CLCK04	12	32	Der Fehler von Relair	0	1	0	108			0/1/0/	0,0,0,0,0,0,0	0,0,0,2
CLCK05	12	32	Baldurans Umhang	0	1	0	108	0:1:0;33:1:0;34:1:0;35:1:0;37:1:0;36:1:0;166:25:0			0,0,0,0,0,0,0	0,0,0,2
CLCK06	12	32	Flüstern der Stille	0	1	0	108				0,0,0,0,0,0,0	0,0,0,2
CLCK07	1	32	Nymphenumhang	0	1	0	108	6:2:0		100/3/512/	0,0,0,0,0,0,0	0,0,0,2
CLCK07	2	32	Nymphenumhang	0	1	0	108	6:2:0		1/3/2560/	0,0,0,0,0,0,0	0,0,0,2
CLCK08	1	32	Algernons Umhang	0	1	0	108	6:2:0		1/3/2560/	0,0,0,0,0,0,0	0,0,0,2
CLCK08	2	32	Algernons Umhang	0	1	0	108	6:2:0			0,0,0,0,0,0,0	0,0,0,2
CLCK09	12	2	Kälteschutzrobe	0	1	1618108096	108	28:20:0			0,0,0,0,0,0,0	64,0,0,0
CLCK10	12	2	Feuerschutzrobe	0	1	1618108096	108	30:20:0			0,0,0,0,0,0,0	64,0,0,0
CLCK11	12	2	Blitzschutzrobe	0	1	1618108096	108	29:20:0			0,0,0,0,0,0,0	64,0,0,0
CLCK12	12	2	Schurkenrobe	0	1	1618108096	108	0:1:8;33:1:0			0,0,0,0,0,0,0	64,0,0,0
CLCK13	12	2	Robe des Reisenden	0	1	1618108096	108	0:1:2;36:1:0			0,0,0,0,0,0,0	64,0,0,0
CLCK14	12	2	Robe des Abenteurers	0	1	1618108096	108	0:1:1;35:1:0			0,0,0,0,0,0,0	64,0,0,0
CLCK15	12	2	Robe der guten Erzmagier	0	1	1618108106	108	0:5:16;166:5:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	64,0,0,0
CLCK16	12	2	Robe der neutralen Erzmagier	0	1	1618108102	108	0:5:16;166:5:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	64,0,0,0
CLCK17	12	2	Robe der bösen Erzmagier	0	1	1618108108	108	0:5:16;166:5:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	64,0,0,0
CLCK18	12	2	Schurkenrobe	0	1	1618108096	104				0,0,0,0,0,0,0	0,0,0,0
CLCK19	12	2	Robe der guten Erzmagier	0	1	1618108106	104				0,0,0,0,0,0,0	0,0,0,0
CLCK20	12	32	Umhang des Schildes	0	1	0	108			50/1/0/	0,0,0,0,0,0,0	0,0,0,2
CLCK21	1	32	Heiliger Umhang	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
CLCK21	2	32	Heiliger Umhang	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
CLCK22	1	32	Shandalars Umhang	0	1	0	109				0,0,0,0,0,0,0	0,0,0,2
CLCK22	2	32	Shandalars Umhang	0	1	1082130368	109				0,0,0,0,0,0,0	64,0,0,2
CLCK23	2	32	Elfenumhang	0	1	0	108				0,0,0,0,0,0,0	0,0,0,2
CLCK24	12	32	Umhang des Zurückwerfens	0	1	0	108	29:100:1			0,0,0,0,0,0,0	0,0,0,2
CLCK25	2	32	Sternenmantel	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
CLCK26	2	32	Spiegelumhang	0	1	0	108				0,0,0,0,0,0,0	0,0,0,2
CLCK27	2	32	Kanalisationsumhang	0	1	0	108	0:1:0		1/3/2048/SPWI491;1/3/2048/SPWI491;1/3/2048/SPWI491	0,0,0,0,0,0,0	0,0,0,2
CLCK28	2	32	Umhang der Schattendiebe	0	1	0	109				0,0,0,0,0,0,0	0,0,0,2
CLCK29	2	2	Robe der Zauberlehrlinge	0	1	1618108096	108	0:3:16			0,0,0,0,0,0,0	64,0,0,0
CLCK30	12	32	Mantel der Tapferkeit	0	1	0	108	169:0:36;101:0:24;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,2
CLCK31	12	32	Verbesserter Schutzumhang +2	2	1	0	108	0:2:0;33:2:0;34:2:0;35:2:0;36:2:0;37:2:0		1/3/2048/SPWI613;1/3/2048/SPWI405	0,0,0,0,0,0,0	0,0,0,2
CLCK32	2	32	Montolios Umhang	0	1	1616903104	109	0:1:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	64,0,0,0
CLOLTH	2	2	Dunkelelfen-Kettenhemd +1	1	1	1610874892	108	0:4:16;0:2:8;0:-2:1;90:-5:0;91:-5:0;92:-20:0			0,5,0,0,0,0,0	48,3,128,4
CLOWN	12	32		0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
COMPB05	1	15	Kurzbogen	0	1	537188224	170		4/6/0/0/0/1		0,6,0,0,0,0,0	0,0,0,12
COMPB05	2	15	Kurzbogen	0	1	537188224	170		4/6/0/0/0/1		0,3,0,0,0,0,0	0,0,0,12
COMPB06	1	15	Kurzbogen +1	1	1	537188224	234		4/6/0/1/1/4		0,6,0,0,0,0,0	0,0,0,12
COMPB06	2	15	Kurzbogen +1	1	1	537188224	234		4/6/0/0/1/1		0,3,0,0,0,0,0	0,0,0,12
COMPB08	1	15	Beschützer der Dryaden +2	2	1	537188224	234		4/6/0/2/2/4		0,6,0,0,0,0,0	0,0,0,12
COMPB08	2	15	Beschützer der Dryaden +2	2	1	537188224	234		4/6/0/0/2/4		0,6,0,0,0,0,0	0,0,0,12
COMPB14	2	15	Bogen der Tuigan +1	1	1	537188224	234		4/6/0/1/1/4		0,6,0,0,0,0,0	0,0,0,12
COMPB15	2	15	Tansherons Bogen +3	3	1	537188224	234		2/6/1/0/3/4		0,6,0,0,0,0,0	0,0,0,12
COMPB18	12	15	Kurzbogen +2	2	1	537188224	234		4/6/0/0/2/4		0,3,0,0,0,0,0	0,0,0,12
COMPB19	2	15	Gesens Kurzbogen	4	1	537188224	234	29:20:0	2/6/0/2/4/1		0,3,0,0,0,0,0	0,0,0,12
COMPB20	2	15	Dunkelfeuerbogen +4	4	1	537188224	234	28:5:0;30:5:0	4/6/0/0/4/4	1/3/2048/SPWI613	0,3,0,0,0,0,0	0,0,0,12
COMPB21	2	15	Dunkelfeuerbogen +5	5	1	537188224	234	28:5:0;30:5:0	4/6/0/0/5/4	1/3/2048/SPWI613	0,3,0,0,0,0,0	0,0,0,12
COMPB26	2	15	Kurzbogen +3	3	1	537188224	234		4/6/0/0/3/4		0,3,0,0,0,0,0	0,0,0,12
COMPON01	2	0	Flüssiges Quecksilber	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
COMPON02	2	0	Auge des Tyr	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
COMPON03	2	0	Fflars Scheide	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
COMPON04	2	0	Balor-Klaue	0	1	0	124				0,0,0,0,0,0,0	0,0,0,0
COMPON05	2	7	Roranachs Horn	0	1	541851712	45	87:50:0			0,0,0,0,0,0,0	0,0,0,4
COMPON06	2	0	Schädel des Leichnams	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
COMPON07	2	0	Hindos Hand	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
COMPON08	2	0	Meteoritenerz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
COMPON09	2	34	Clangeddins Rune	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
COMPON10	2	0	Gonds Bogensehne	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
COMPON11	2	1	Montolios Schließe	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
COMPON12	2	0	Horn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
COMPON13	2	0	Horn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
COMPON14	2	0	Nymphenträne	0	0	0	44				0,0,0,0,0,0,0	0,0,0,0
COMPON15	2	0	Herz des Verdammten	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
COMPON16	2	32	Montolios Umhang	1	1	63	108				0,0,0,0,0,0,0	0,0,0,2
COMPON17	2	7	Stirnreif von Nesseril	0	1	1618108096	33554668				0,0,0,0,0,0,0	64,0,0,0
COMPON18	2	0	Weiße Drachenschuppen	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
COMPON19	2	0	Blaue Drachenschuppen	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
COMPS01	12	20	Bastardschwert	0	1	1615648640	40		1/4/2/0/0/3		0,11,0,0,0,0,0	0,2,0,0
COMPS02	12	20	Bastardschwert +1	1	1	1615648640	104		1/4/2/1/1/3		0,11,0,0,0,0,0	0,2,0,0
COMPS03	1	20	Kondar +1	1	1	1615648640	872		1/4/2/1/1/3		0,10,0,0,0,0,0	0,2,0,0
COMPS03	2	20	Kondar +1	1	1	1615648640	872		1/4/2/1/1/3		0,11,0,0,0,0,0	0,2,0,0
COMPS18	1	20	Baldurans Schwert	1	1	1078777728	617		1/4/2/0/0/3		0,12,0,0,0,0,0	0,0,0,0
COMPS18	2	20	Baldurans Schwert	1	1	1615648640	617		1/4/2/0/0/3		0,12,0,0,0,0,0	0,2,0,0
COMPS34	2	20	Albruin +1	1	1	1615648640	360	169:0:137;173:100:0;101:0:25;169:0:6	1/4/2/3/1/3	1/3/2560/	0,11,0,0,0,0,0	0,2,0,0
COMPS37	2	20	Taragarth der Wundbrand +1	1	1	1615648640	104	30:50:0	1/4/2/1/1/3		0,11,0,0,0,0,0	0,2,0,0
COMPS38	2	20	Jhor der Aderlasser +2	2	1	1615648640	104		1/4/2/2/2/3		0,11,0,0,0,0,0	0,2,0,0
COMPS39	2	20	Klinge des Versengens +3	3	1	1615648640	104		1/4/2/3/3/3		0,11,0,0,0,0,0	0,2,0,0
COMPS42	12	20	Bastardschwert +2	2	1	1615648640	104		1/4/2/2/2/3		0,11,0,0,0,0,0	0,2,0,0
COMPS62	2	20	Feindbann +3	3	1	1615648640	104		1/4/2/3/3/3		0,11,0,0,0,0,0	0,2,0,0
COMPS63	2	20	Feindbann +5	5	1	1615648640	104	33:1:0;34:1:0;35:1:0;36:1:0;37:1:0	1/4/2/5/5/3		0,11,0,0,0,0,0	0,2,0,0
COMPS64	2	20	Läuterer +4	4	1	1617952704	104	166:20:0	1/4/2/4/4/3		0,11,0,0,0,0,0	0,0,0,0
COMPS65	2	20	Läuterer +5	5	1	1617952704	104	166:30:0	1/4/2/5/5/3	1/3/2560/SPPR514;2/3/2048/SPPR303	0,11,0,0,0,0,0	0,0,0,0
COMPS72	2	20	Bastardschwert +3	3	1	1615648640	104		1/4/2/3/3/3		0,11,0,0,0,0,0	0,2,0,0
CORNUGON	1	0	Angreifen	3	1	0	96		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
CORNUGON	2	0	Schädel	3	1	0	96		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
CRITICAL	12	28	Kritische Wunden verursachen	6	1	0	872		1/6/0/0/2/2		0,5,0,0,0,0,0	0,0,0,0
CSIREN	2	10		0	1	0	32	120:0:2;120:1:0;120:2:0			0,0,0,0,0,0,0	0,0,0,0
CUTAROW1	1	5	Eispfeil	0	80	317312	2161575016		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
DAGG01	12	16	Dolch	0	1	51072	44		1/4/1/0/0/1		0,3,0,0,0,0,0	0,2,0,0
DAGG01Q	1	16	Qualitätsdolch	0	1	51072	44		1/4/1/0/0/1		0,3,0,0,0,0,0	0,2,0,0
DAGG02	12	16	Dolch +1	1	1	51072	108		1/4/1/1/1/1		0,3,0,0,0,0,0	0,2,0,0
DAGG03	12	16	Herz des Golems +2	2	1	51072	108		1/4/1/2/2/1		0,3,0,0,0,0,0	0,2,0,0
DAGG04	1	16	Die Todesklinge +2	2	1	51072	108		1/6/1/2/2/1		0,4,0,0,0,0,0	0,2,0,0
DAGG04	2	16	Die Todesklinge +2	2	1	51072	108		1/6/1/2/2/1		0,3,0,0,0,0,0	0,2,0,0
DAGG05	12	16	Wurfdolch	0	40	51072	44		2/4/1/0/0/4		0,3,0,0,0,0,0	0,2,0,0
DAGG06	12	16	Nesters Dolch	0	1	51072	44		1/4/1/0/0/1		0,3,0,0,0,0,0	0,2,0,0
DAGG07	12	16	Kylees Dolch	0	1	51072	44		1/4/1/0/0/1		0,3,0,0,0,0,0	0,2,0,0
DAGG08	12	16	Hentolds Dolch	0	1	51072	44		1/4/1/0/0/1		0,3,0,0,0,0,0	0,2,0,0
DAGG09	12	16	Werwolffluch +1	1	1	51072	877		1/4/1/1/1/1		0,3,0,0,0,0,0	0,2,0,0
DAGG10	1	16	Seelenräuberdolch	0	1	51072	45		1/4/1/0/0/1		0,3,0,0,0,0,0	0,2,0,0
DAGG10	2	16	Seelenräuberdolch	0	1	51072	44		1/4/1/0/0/1		0,3,0,0,0,0,0	0,2,0,0
DAGG11	2	16	Bumerangdolch +2	2	1	51072	108		2/4/2/2/2/4		0,3,0,0,0,0,0	0,2,0,0
DAGG12	2	16	Feuerzahn +3	3	1	51072	108		2/4/2/3/3/4		0,3,0,0,0,0,0	0,2,0,0
DAGG13	2	16	Feenkoboldstich +3	3	1	51072	108		1/4/1/3/3/1		0,3,0,0,0,0,0	0,2,0,0
DAGG14	2	16	Knochenklinge +4	4	1	51072	108		1/4/1/4/4/1		0,3,0,0,0,0,0	0,2,0,0
DAGG15	2	16	Dolch +2	2	1	51072	108		1/4/1/2/2/1		0,3,0,0,0,0,0	0,2,0,0
DAGG16	2	16	Vergifteter Wurfdolch	0	40	51072	44		2/4/1/0/0/4		0,3,0,0,0,0,0	0,2,0,0
DAGG17	2	16	Stilett der Demarchess +2	2	1	51072	108		1/4/1/2/2/1		0,3,0,0,0,0,0	0,2,0,0
DAGG18	2	16	Dolch der Schattendiebe	0	0	51072	45		1/4/1/0/0/1		0,3,0,0,0,0,0	0,2,0,0
DAGG19	2	16	Dolch von <CHARNAME>	1	1	51072	108		1/4/1/1/1/1		0,3,0,0,0,0,0	0,2,0,0
DAGG20	2	16	Vampirdolch +4	4	1	51072	108		1/4/1/4/4/1		0,3,0,0,0,0,0	0,2,0,0
DAGG21	2	16	Sternendolch +4	4	1	51072	108		1/4/1/4/4/1		0,3,0,0,0,0,0	0,2,0,0
DAGG22	2	16	Sternendolch +5	5	1	51072	108		1/4/1/5/5/1		0,3,0,0,0,0,0	0,2,0,0
DAGG23	2	16	Ixils Dorn	2	1	51072	108		1/4/1/2/2/1		0,3,0,0,0,0,0	0,2,0,0
DAGG24	2	16	Dolch +3	3	1	51072	108		1/4/1/3/3/1		0,3,0,0,0,0,0	0,2,0,0
DAGG25	1	16	Wurfdolch	0	40	51072	44		2/4/1/1/1/4		0,3,0,0,0,0,0	0,2,0,0
DAGGSHIT	12	16	Dolch	0	1	51072	40		1/2/1/-1/0/1		0,3,0,0,0,0,0	0,0,0,0
DART01	12	24	Wurfpfeil	0	80	51072	44		2/3/1/0/0/4		0,0,0,0,0,0,0	0,0,0,12
DART02	12	24	Wurfpfeil +1	1	80	51072	108		2/3/1/1/1/4		0,0,0,0,0,0,0	0,0,0,12
DART03	12	24	Betäubungspfeil	0	80	51072	108		2/3/1/0/0/4		0,0,0,0,0,0,0	0,0,0,12
DART04	12	24	Verletzungspfeil	0	80	51072	108		2/3/1/0/0/4		0,0,0,0,0,0,0	0,0,0,12
DART05	1	24	Natternnest +1	1	40	51072	108		2/3/1/1/1/4		0,0,0,0,0,0,0	0,0,0,12
DART05	2	24	Natternnest +1	1	80	51072	108		2/3/1/1/1/4		0,0,0,0,0,0,0	0,0,0,12
DART06	2	24	Riesiger Felsen	0	1	0	44		2/10/2/0/0/4		0,19,0,0,0,0,0	0,0,0,0
DART07	2	24		0	1	0	32		2/2/1/0/32767/4		0,19,0,0,0,0,0	0,0,0,0
DART08	2	24	Blutroter Wurfpfeil +3	3	0	51072	108		2/3/1/3/3/4		0,0,0,0,0,0,0	0,0,0,12
DART09	1	24	Feuerwurfpfeil +1	1	80	51072	108		2/3/1/1/1/4		0,0,0,0,0,0,0	0,0,0,12
DART10	1	24	Eiswurfpfeil +1	1	80	51072	108		2/3/1/1/1/4		0,0,0,0,0,0,0	0,0,0,12
DART11	1	24	Säurewurfpfeil +1	1	80	51072	108		2/3/1/1/1/4		0,0,0,0,0,0,0	0,0,0,12
DARTMEL	2	24	Knochendolch	4	80	0	104		2/4/1/4/4/4		0,0,0,0,0,0,0	0,0,0,0
DASBOOT	12	4	Die Pranken des Geparden	0	1	0	108	90:200:1;92:200:1;91:200:1			0,0,0,0,0,0,0	0,0,0,0
DAX1H01	2	25	Streitaxt	1	1	5035904	104		1/8/1/1/1/3		0,10,0,0,0,0,0	0,0,0,0
DECK	2	0	Schicksalskarten	0	0	0	109			0/3/0/	0,0,0,0,0,0,0	0,0,0,0
DECK622	1	0	Angreifen	5	1	0	96		1/8/3/5/5/3		0,0,0,0,0,0,0	0,0,0,0
DECK622	2	0	Schädel	5	1	0	96		1/8/3/5/5/3		0,0,0,0,0,0,0	0,0,0,0
DEFROST	1	11	taut auf	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
DEMABI01	1	0	Angreifen	3	1	0	32		1/4/1/1/1/3		0,0,0,0,0,0,0	0,0,0,0
DEMABI01	2	0	Schädel	3	1	0	32		1/4/1/1/1/3		0,0,0,0,0,0,0	0,0,0,0
DEMCOR01	1	0	Angreifen	4	1	0	96		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
DEMCOR01	2	0	Schädel	4	1	0	96		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
DEMILICH	2	10	Ring	0	1	0	104	101:0:217;101:0:175;101:0:39;101:0:109;101:0:135;101:0:238;101:0:55;29:100:0;28:100:0;120:0:2;120:1:0;120:2:0;120:3:0			0,0,0,0,0,0,0	0,0,0,0
DEMLORD	2	0	Schädel	5	1	0	96		1/10/2/5/5/2		0,0,0,0,0,0,0	0,0,0,0
DEMMAU01	1	0	Angreifen	3	1	0	96		1/6/1/8/0/3		0,0,0,0,0,0,0	0,0,0,0
DEMMAU01	2	0	Schädel	3	1	0	96		1/6/1/8/0/3		0,0,0,0,0,0,0	0,0,0,0
DEMOGORG	12	23		5	1	0	96	101:0:210;173:100:78;101:0:175;101:0:5;101:0:24;101:0:25;101:0:39;101:0:45;101:0:55;101:0:76;101:0:78;101:0:109;101:0:128;101:0:134;101:0:135;101:0:209;101:0:211;101:0:213;101:0:216;101:0:217;101:0:222;101:0:235;101:0:238;101:0:13;101:0:23;101:0:106	1/6/1/5/4/2		0,0,0,0,0,0,0	0,0,0,0
DEMOSUM4	1	20	Danke für Eure … äh … Hilfe. Lebt wohl.	5	1	0	98		1/10/1/4/4/3		0,14,0,0,0,0,0	0,0,0,0
DEMOSUM4	2	20	Zweihänder +2	5	1	0	98		1/10/1/4/4/3		0,14,0,0,0,0,0	0,0,0,0
DEMSUC01	12	0		2	1	0	96		1/3/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
DEVA	1	20	Streitkolben	3	1	0	104	101:0:216	1/6/3/3/3/2		0,0,0,0,0,0,0	0,0,0,0
DEVA	2	20	Streitkolben der Zerschlagung +2	3	1	0	104	101:0:216	1/6/3/3/3/2		0,0,0,0,0,0,0	0,0,0,0
DEVAEVIL	1	20		3	1	0	104		1/10/2/3/3/3		0,0,0,0,0,0,0	0,0,0,0
DEVAEVIL	2	20	Silberschwert	3	1	0	104		1/10/2/3/3/3		0,0,0,0,0,0,0	0,0,0,0
DEVMON01	12	0		3	1	0	96		1/6/3/3/3/2		0,0,0,0,0,0,0	0,0,0,0
DHELM01	2	7	Helm	0	1	4980800	40				0,0,0,0,0,0,0	0,0,0,0
DIMRING	1	10	Ring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
DLEAT10	2	2	Lederharnisch	0	1	262144	40	0:4:16;0:-2:4;0:-2:2;90:-10:0;91:-10:0;92:-30:0			0,9,0,0,0,0,0	0,0,0,0
DMGEM1	2	34	Spitzbubenstein	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
DNNOTE	1	11	Brief an Kryll	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
DOGWAWP	2	0	Angriff	0	1	0	32		1/4/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
DOPPLE	2	0	Schädel	1	1	0	96		1/12/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
DOPPLEG	2	0	Schädel	3	1	0	96		1/12/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
DR1-6S	2	0	Schädel	5	1	0	352		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
DRAGBLAW	2	0	Schädel	5	1	0	96		1/6/3/0/0/1		0,0,0,0,0,0,0	0,0,0,0
DRAGBLUE	1	0		4	1	3758096383	352		1/8/1/10/0/3		0,0,0,0,0,0,0	0,0,0,0
DRAGBLUE	2	0	Drachenklaue	4	1	3758096383	352		1/8/1/10/0/3		0,0,0,0,0,0,0	0,0,0,0
DRAGBROW	1	0		4	1	3758096383	352		1/6/1/10/0/3		0,0,0,0,0,0,0	0,0,0,0
DRAGBROW	2	0	Drachenklaue	4	1	3758096383	352		1/6/1/10/0/3		0,0,0,0,0,0,0	0,0,0,0
DRAGGRE1	1	0		2	1	3758096383	352		1/10/1/8/0/3		0,0,0,0,0,0,0	0,0,0,0
DRAGGRE1	2	0	Drachenklaue	2	1	3758096383	352		1/10/1/8/0/3		0,0,0,0,0,0,0	0,0,0,0
DRAGRED1	2	0	Drachenklaue	2	1	3758096383	352		1/12/1/12/0/3		0,0,0,0,0,0,0	0,0,0,0
DRAGRING	2	10	Ring	0	1	0	32	83:0:55;83:0:297;83:0:283;101:0:109;101:0:40;101:0:154;101:0:157;101:0:158;83:0:4;83:0:9;83:0:14;83:0:19;83:0:26;83:0:34;101:0:5;101:0:45;101:0:175;101:0:185;101:0:235;101:0:39;101:0:210;101:0:217;101:0:109;101:0:38			0,0,0,0,0,0,0	0,0,0,0
DRAGSHA1	2	0	Drachenklaue	2	1	3758096383	96		1/6/1/12/0/3		0,0,0,0,0,0,0	0,0,0,0
DRAGSIL1	2	0	Drachenklaue	5	1	3758096383	96		1/8/1/12/0/3		0,0,0,0,0,0,0	0,0,0,0
DRIZZTS	1	20	Angreifen	5	1	0	96		1/8/1/5/5/3		0,0,0,0,0,0,0	0,0,0,0
DRIZZTS	2	20	Schädel	5	1	0	96		1/8/1/5/5/3		0,0,0,0,0,0,0	0,0,0,0
DRUEAR	1	0	Angriff	4	1	0	16777312	120:0:2;0:-5:16;54:2:1	1/10/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
DRUEAR	2	0	Angriff	4	1	0	16785504	120:0:2;0:-5:16;54:2:1	1/10/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
DRUFIR	1	0	Angriff	4	1	0	16777312	120:0:2;0:-5:16;54:2:1	1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
DRUFIR	2	0	Angriff	4	1	0	16785504	120:0:2;0:-5:16;54:2:1	1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
DSHLD01	2	12	Kleiner Schild	0	1	1078722624	40	0:1:0;0:-1:2			0,4,0,0,0,0,0	0,0,0,0
DWBLUN01	2	23	Drow-Flegel +3	3	1	1615597568	108		1/6/1/4/3/2		0,13,0,0,0,0,0	0,2,0,0
DWBOLT01	2	31	Drow-Bolzen des Schlafs	1	80	1074059136	108		2/8/1/1/1/4		0,0,0,0,0,0,0	0,0,0,0
DWBOLT02	2	31	Drow-Bolzen der Betäubung	1	80	1074059136	108		2/8/1/1/1/4		0,0,0,0,0,0,0	0,0,0,0
DWBOLT03	2	31	Drow-Bolzen +1	1	80	1074059136	108		2/8/1/1/1/4		0,0,0,0,0,0,0	0,0,0,0
DWCHAN01	2	2	Drow-Kettenhemd +3	3	1	1610874880	108	0:2:16;0:2:8;0:-2:1;166:5:0;90:-5:0;91:-5:0;92:-20:0			0,5,0,0,0,0,0	48,3,128,4
DWCHAN02	2	2	Drow-Adamantitkettenhemd +5	5	1	1610874880	108	0:0:16;0:0:8;0:-4:1;91:-5:0;90:-5:0;92:-20:0			0,5,0,0,0,0,0	48,3,128,4
DWCLCK01	2	32	Drow-Piwafwi	0	1	0	108	36:6:0			0,0,0,0,0,0,0	0,0,0,2
DWDUST	2	0	Adamantitstaub	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
DWHALB01	2	30	Drow-Hellebarde +3	3	1	1615648640	110		1/10/1/3/3/7		0,13,0,0,0,0,0	0,2,0,0
DWPLAT01	2	2	Drow-Prunkharnisch +5	5	1	1615593536	108	0:-4:16;0:3:8;0:3:4;0:3:2			0,15,0,0,0,0,0	112,3,128,4
DWSHLD01	2	12	Drow-Schild +3	3	1	1615593536	108	0:4:0			0,12,0,0,0,0,0	0,0,0,4
DWSPER01	2	29	Drow-Lanze +3	3	1	541902720	110		1/6/1/3/3/1		0,5,0,0,0,0,0	0,2,0,0
DWSW1H01	2	20	Drow-Krummsäbel +3	3	1	313216	108		1/8/1/4/3/3		0,10,0,0,0,0,0	0,2,0,0
DWSW1H02	2	20	Drow-Langschwert +3	3	1	1074059136	108		1/8/1/3/3/3		0,6,0,0,0,0,0	0,2,0,0
DWWHIP	2	0	Schädel	0	1	0	96		1/6/1/6/6/2		0,0,0,0,0,0,0	0,0,0,0
DWWHIP01	2	0	Schädel	0	1	0	96		1/6/1/6/6/2		0,0,0,0,0,0,0	0,0,0,0
DWXBOW01	2	27	Drow-Schnellschussarmbrust +3	3	1	1610930048	110		4/6/0/3/3/4		0,8,0,0,0,0,0	0,0,0,12
EARTHRN	1	0	Angreifen	4	1	0	16777312	120:2:0	1/8/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
EARTHRN	2	0	Angriff	4	1	0	16785504	120:2:0	1/8/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
EDWINKEY	2	0	Mae'Vars Safeschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
ELAIR	2	0	Schädel	4	1	0	96		1/20/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELAIRL	2	0	Angriff	3	1	0	96		1/20/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEAR	1	0	Angreifen	4	1	0	96		1/8/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEAR	2	0	Schädel	4	1	0	96		1/8/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEARL	2	0	Schädel	3	1	0	96		1/8/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMCHAN	1	0	Angreifen	3	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMCHAN	2	0	Schädel	3	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMCRYO	1	0	Angreifen	3	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMCRYO	2	0	Schädel	3	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMHYDR	1	0	Angreifen	3	1	0	96		1/12/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMHYDR	2	0	Schädel	3	1	0	96	101:0:235	1/12/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMIMIX	1	0	Angreifen	3	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMIMIX	2	0	Schädel	3	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMOGRE	1	0	Angreifen	3	1	0	96		1/10/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMOGRE	2	0	Schädel	3	1	0	96		1/10/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMPRIN	12	10		0	1	0	32	120:0:2;120:1:0;120:2:0;173:100:0;101:0:25			0,0,0,0,0,0,0	0,0,0,0
ELEMSUNN	1	0	Angreifen	3	1	0	96		1/12/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMSUNN	2	0	Schädel	3	1	0	96		1/12/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMYANC	1	0	Angreifen	3	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMYANC	2	0	Schädel	3	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMZAAM	1	0	Angreifen	3	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELEMZAAM	2	0	Schädel	3	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ELFHELM	12	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
ENEBLADE	1	24	Energieklinge	5	40	0	104		2/4/1/5/10/3		0,0,0,0,0,0,0	0,0,0,0
ENEBLADE	2	24	Energieklinge	5	80	0	8296		2/4/1/5/10/3		0,0,0,0,0,0,0	0,0,0,0
ENMACE	12	17	Streitkolben +3	3	1	1078726656	108		1/6/1/4/3/2		0,10,0,0,0,0,0	0,0,0,0
ENMORN	12	22	Morgenstern +3	3	1	1078726656	108		1/4/2/3/3/2		0,11,0,0,0,0,0	0,0,0,0
ENSTAFF	12	26	Kampfstab +3	3	1	0	110		1/6/1/3/3/2		0,5,0,0,0,0,0	0,0,0,0
ENSW1H01	12	20	Langschwert +3	3	1	1074059136	108		1/8/1/3/3/3		0,6,0,0,0,0,0	0,0,0,0
ENSW1H02	12	19	Kurzschwert +3	3	1	1074059136	108		1/6/1/3/3/1		0,5,0,0,0,0,0	0,0,0,0
ENSW2H	12	25	Streitaxt +3	3	1	5035904	108		1/8/1/3/3/3		0,0,0,0,0,0,0	0,0,0,0
ETTERC	12	28	Ghulpranke	0	1	3758096383	32		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
ETTERC1	1	0		1	1	3758096320	96		1/3/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
ETTERC1	2	0	Angriff	1	1	3758096320	96		1/3/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
ETTERC2	1	0		1	1	3758096320	96		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
ETTERC2	2	0	Angriff	1	1	3758096320	96		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
ETTIN	2	0	Schädel	2	1	0	32		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
EYEGOR01	12	0		0	1	0	32		2/6/0/0/4/4		0,0,0,0,0,0,0	0,0,0,0
FAMCAT	12	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMCAT25	1	38	Eure Beleidigungen sind mir egal. Tiax weiß, dass er eines Tages herrschen wird.	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMCAT25	2	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMDUS25	1	38	Eure Beleidigungen sind mir egal. Tiax weiß, dass er eines Tages herrschen wird.	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMDUS25	2	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMDUST	12	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMFAI25	1	38	Eure Beleidigungen sind mir egal. Tiax weiß, dass er eines Tages herrschen wird.	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMFAI25	2	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMFAIR	12	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMFER	12	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMFER25	1	38	Eure Beleidigungen sind mir egal. Tiax weiß, dass er eines Tages herrschen wird.	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMFER25	2	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMIMP	12	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMIMP25	1	38	Eure Beleidigungen sind mir egal. Tiax weiß, dass er eines Tages herrschen wird.	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMIMP25	2	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMMY	1	10	Unsichtbarkeitsring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
FAMMY	2	10	Sanddiebring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
FAMPSD	12	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMPSD25	1	38	Eure Beleidigungen sind mir egal. Tiax weiß, dass er eines Tages herrschen wird.	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMPSD25	2	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMPSDAT	2	0	Schädel	0	1	0	32		1/3/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
FAMQUA25	12	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMQUAS	12	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMRAB	12	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMRAB25	1	38	Eure Beleidigungen sind mir egal. Tiax weiß, dass er eines Tages herrschen wird.	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FAMRAB25	2	38	Vertrauter	0	1	0	105			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
FBLADE	12	19	Flammenklinge	0	1	0	32		1/4/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
FIGRING	2	10		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
FIGRING1	2	10		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
FIGRING2	2	10		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
FIGRING3	2	10		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
FIGSPID	2	0	Angriff	0	1	3758096320	32		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
FIGURE01	2	0	Shakti-Statuette	0	1	260096	109			1/3/2048/	0,0,0,0,0,0,0	64,0,0,7
FINMEL01	12	1		5	1	0	96	101:0:210;173:100:78;101:0:175;101:0:5;101:0:24;101:0:25;101:0:45;101:0:55;101:0:76;101:0:78;101:0:109;101:0:128;101:0:134;101:0:135;101:0:209;101:0:211;101:0:213;101:0:216;101:0:222;101:0:235;101:0:238;101:0:217;101:0:13;101:0:3;101:0:39;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
FINSOL01	12	15		5	1	0	226		2/6/0/0/2/1		0,6,0,0,0,0,0	0,0,0,0
FINSOL02	12	19		5	1	0	96		1/20/2/16/5/3		0,0,0,0,0,0,0	0,0,0,0
FIREELEL	2	0	Angriff	3	1	0	96		1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
FIREELEM	1	0	Angreifen	4	1	0	96		1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
FIREELEM	2	0	Angriff	4	1	0	96		1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
FIRERING	2	10	Sanddiebring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
FIRERN	1	0	Angreifen	4	1	0	16777312	120:2:0	1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
FIRERN	2	0	Angriff	4	1	0	16785504	120:2:0	1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
FIRESEED	1	24	Feuerfrucht	6	10	0	108		2/6/0/0/2/1		0,0,0,0,0,0,0	0,0,0,0
FIRESEED	2	24	Feuerfrucht	6	80	0	108		2/6/0/0/2/1		0,0,0,0,0,0,0	0,0,0,0
FIST	12	28	Faust	0	1	0	32		1/2/1/0/0/5		0,0,0,0,0,0,0	0,0,0,0
FLAM01	12	31	Flammenwerfer	0	1	0	108	30:100:1	2/6/0/0/10/1		0,0,9,0,0,0,0	0,0,0,0
FLIND1	12	20	Bastardschwert	0	1	3758096320	32		1/4/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
FLOLTH	2	23	Drow-Flegel +3	3	1	1078726656	108		1/6/1/4/3/2		0,13,0,0,0,0,0	0,0,0,0
FRAG01	12	31	Splittergranate	0	1	0	108		2/6/0/0/10/1		0,0,9,0,0,0,0	0,0,0,0
FRAGSAP	2	31	Spreng-Schädel	0	1	0	104		2/6/0/0/10/1		0,0,9,0,0,0,0	0,0,0,0
FREERING	1	10	Edventars Geschenk	0	1	0	104	126:100:2;101:0:16;101:0:175;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;169:0:13;101:0:126;169:0:41			0,0,0,0,0,0,0	0,0,0,0
FREERING	2	10	Edventars Geschenk	0	1	0	104	101:0:210;101:0:175;101:0:40;101:0:45;101:0:109;101:0:158;101:0:157;101:0:154;169:0:13;101:0:126;169:0:41			0,0,0,0,0,0,0	0,0,0,0
FROSTY	12	31	Dr. Freeze-Todesstrahl	0	1	0	108	28:100:1	2/6/0/0/10/1		0,0,9,0,0,0,0	0,0,0,0
FSSPIR	1	10	Ring	0	1	0	104	101:0:175;101:0:109;101:0:40;101:0:158;101:0:157;101:0:154;166:100:1;101:0:216;86:100:1;87:100:1;88:100:0;89:100:1;0:-20:16;27:100:0;28:100:0;29:100:0;30:100:0;31:100:0;101:0:222;101:0:23;101:0:20;101:0:43;173:100:0;101:0:25;101:0:24;101:0:106			0,0,0,0,0,0,0	0,0,0,0
FSSPIR	2	10	Ring	0	1	0	104	101:0:109;101:0:40;101:0:158;101:0:157;101:0:154;166:100:1;101:0:216;86:100:1;87:100:1;88:100:0;89:100:1;0:-20:16;27:100:0;28:100:0;29:100:0;30:100:0;31:100:0;101:0:222;101:0:23;101:0:20;101:0:43;173:100:0;101:0:25;101:0:24;101:0:106			0,0,0,0,0,0,0	0,0,0,0
GBASIL	12	28	Ghulpranke	0	1	3758096383	32		1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GBERRY	1	0	Gute Beeren	0	10	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
GBERRY	2	13	Gute Beeren	0	10	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
GENDAO	2	0		3	1	0	96		1/6/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GENDJI	2	21	Schädel	2	1	0	96		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GENDJN	2	0		4	1	0	96		1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GENEFR	2	0		4	1	0	96		1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GENSCIM	2	20	Angriff	4	1	0	96		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GHAST1	12	0	Angriff	1	1	3758096320	104		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
GHOST	12	10		0	1	2147483648	32	31:100:1			0,0,0,0,0,0,0	0,0,0,0
GHOST2	12	10		0	1	2147483648	32	31:100:1			0,0,0,0,0,0,0	0,0,0,0
GHOST3	12	10		0	1	2147483648	32	31:100:1			0,0,0,0,0,0,0	0,0,0,0
GHOSTEFF	12	10		0	1	2147483648	32				0,0,0,0,0,0,0	0,0,0,0
GHOUL1	12	0	Ghulgriff	0	1	3758096320	32		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GHOULC	12	28	Ghulpranke	0	1	3758096383	32		1/4/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
GHOULLOR	2	0	Ghulgriff	2	1	3758096320	96		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
GHOULT	1	28	Ghulgriff	6	1	0	96		1/2/1/0/0/5		0,0,0,0,0,0,0	0,0,0,0
GHOULT	2	28	Ghulgriff	6	1	0	104		1/2/1/0/0/5		0,0,0,0,0,0,0	0,0,0,0
GIAFIR	1	21	Ashideena +2	3	1	1615648640	104		1/10/2/0/3/3		0,14,0,0,0,0,0	0,2,0,0
GIAFIR	2	21	Ashideena +2	3	1	1615648640	104		1/10/2/0/3/2		0,14,0,0,0,0,0	0,2,0,0
GIAFIR2	12	25	Streitaxt von Mauletar +2	3	1	541906816	106		1/12/2/0/3/3		0,14,0,0,0,0,0	0,2,0,0
GIAFIR3	12	28		3	1	1615648640	98		1/10/2/0/3/3		0,14,0,0,0,0,0	0,2,0,0
GIANTS01	2	20	Zweihänder	0	1	1607260032	42		1/10/2/0/0/8		0,22,0,0,0,0,0	0,0,0,0
GIBBERIL	1	0	Angreifen	0	1	0	96		1/2/0/0/0/3		0,0,0,0,0,0,0	0,0,0,0
GIBBERIL	2	0	Schädel	0	1	0	32		1/2/0/0/0/3		0,0,0,0,0,0,0	0,0,0,0
GISPID	12	28	Ghulpranke	0	1	3758096383	32		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
GITH	2	20	Silberschwert	3	1	1078777728	363		1/10/1/3/3/3		0,14,0,0,0,0,0	0,0,0,0
GLOBBLU1	2	0	Blaue Kugel	0	0	0	45			1/1/512/	0,0,0,0,0,0,0	0,0,0,0
GLOBBLU2	2	0	Blaue Kugel	0	0	0	45			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
GLOBBLU3	2	0	Blaue Kugel	0	0	0	45				0,0,0,0,0,0,0	0,0,0,0
GLOBBLU4	2	0	Blaue Kugel	0	0	0	45			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
GLOBGRE1	2	0	Grüne Kugel	0	0	0	45				0,0,0,0,0,0,0	0,0,0,0
GLOBGRE2	2	0	Grüne Kugel	0	0	0	45			5/1/512/SPWI211	0,0,0,0,0,0,0	0,0,0,0
GLOBGRE3	2	0	Grüne Kugel	0	0	0	45			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
GLOBGRE4	2	0	Grüne Kugel	0	0	0	45			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
GLOBPUR1	2	0	Violette Kugel	0	0	0	45			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
GLOBPUR2	2	0	Violette Kugel	0	0	0	45			1/1/0/SPWI206	0,0,0,0,0,0,0	0,0,0,0
GLOBPUR3	2	0	Violette Kugel	0	0	0	45				0,0,0,0,0,0,0	0,0,0,0
GLOBPUR4	2	0	Violette Kugel	0	0	0	45			1/1/0/SPPR514	0,0,0,0,0,0,0	0,0,0,0
GLOBRED1	2	0	Rote Kugel	0	0	0	45			1/1/512/	0,0,0,0,0,0,0	0,0,0,0
GLOBRED2	2	0	Rote Kugel	0	0	0	45			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
GLOBRED3	2	0	Rote Kugel	0	0	0	45			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
GLOBRED4	2	0	Rote Kugel	0	0	0	45				0,0,0,0,0,0,0	0,0,0,0
GLOBRING	2	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
GOBOOM	12	1		0	1	3758096320	32			2/1/0/	0,0,0,0,0,0,0	0,0,0,0
GOBOOM2	12	1		0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
GOBOOM3	12	1		0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
GODBOW	12	15	Kurzbogen	4	1	0	238	166:100:0;0:20:0	2/6/0/99/4/6		0,3,0,0,0,0,0	0,0,0,0
GOLBRA	2	0		4	1	0	96	101:0:217;101:0:175;101:0:39;173:100:0;101:0:25;101:0:106;101:0:5;101:0:109;101:0:23;101:0:24	1/12/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GOLBUR01	1	21	Angreifen	3	1	0	96	98:1:2	1/4/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GOLBUR01	2	21	Schädel	3	1	0	96	98:1:2	1/4/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GOLCLA	1	0		4	1	0	96	101:0:217;101:0:175;101:0:39;173:100:0;101:0:25;101:0:106;101:0:5;101:0:109;101:0:23;101:0:24	1/10/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GOLCLA	2	0	Angriff	4	1	0	96	101:0:217;101:0:175;101:0:39;173:100:0;101:0:25;101:0:106;101:0:5;101:0:109;101:0:23;101:0:24	1/10/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GOLFLE	1	21	Angreifen	3	1	0	96	101:0:217;101:0:175;101:0:39;173:100:0;101:0:25;101:0:106;101:0:5;101:0:109;101:0:23;101:0:24	1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GOLFLE	2	21	Angriff	3	1	0	96	101:0:217;101:0:175;101:0:39;173:100:0;101:0:25;101:0:106;101:0:5;101:0:109;101:0:23;101:0:24	1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GOLIRO	1	0	Angreifen	4	1	0	16777312		1/10/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GOLIRO	2	0	Angriff	4	1	0	16785504		1/10/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GOLMAG01	12	0		3	1	0	96	101:0:217;101:0:175;101:0:39;173:100:0;101:0:25;101:0:106;101:0:5;101:0:109;101:0:23;101:0:24	2/10/3/0/0/4		0,0,0,0,0,0,0	0,0,0,0
GOLSTO	2	0	Angriff	4	1	0	96		1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
GOLSTONE	2	10	Ring	0	1	0	32	101:0:217;101:0:175;101:0:39;173:100:0;101:0:25;101:0:106;101:0:5;101:0:109;101:0:40;101:0:134;101:0:23;101:0:24			0,0,0,0,0,0,0	0,0,0,0
GOLTOME4	12	0	Angriff	2	1	0	96		1/8/8/2/2/2		0,0,0,0,0,0,0	0,0,0,0
GOPOOF	12	1		0	1	3758096320	32			2/1/0/	0,0,0,0,0,0,0	0,0,0,0
GORAIR	12	10	Ring	0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
GORCAMB	2	20	Zweihänder +2	5	1	0	98		1/10/1/4/4/3		0,14,0,0,0,0,0	0,0,0,0
GORCHR	1	1	Ring	0	1	0	104	101:0:175;101:0:109;101:0:40;101:0:158;101:0:157;101:0:154;101:0:216;101:0:222;101:0:23;101:0:20;101:0:43;101:0:235;98:1:2;101:0:13;101:0:55;101:0:24;101:0:106			0,0,0,0,0,0,0	0,0,0,0
GORCHR	2	1	Ring	0	1	0	104	101:0:109;101:0:40;101:0:158;101:0:157;101:0:154;101:0:216;101:0:222;101:0:23;101:0:20;101:0:43;101:0:235;98:1:2;101:0:13;101:0:55;101:0:24;101:0:106			0,0,0,0,0,0,0	0,0,0,0
GORDEM2	1	0	Angreifen	3	1	0	96		1/8/2/0/0/3		0,0,0,0,0,0,0	0,0,0,0
GORDEM2	2	0	Schädel	3	1	0	96		1/8/2/0/0/3		0,0,0,0,0,0,0	0,0,0,0
GORFIRG	12	10	Ring	0	1	0	32	101:0:210;101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:216;101:0:45;101:0:106;101:0:23			0,0,0,0,0,0,0	0,0,0,0
GORJELFU	12	10	Ring	0	1	0	32	101:0:210;101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:216;101:0:45;101:0:106;101:0:23			0,0,0,0,0,0,0	0,0,0,0
GORJELGR	12	10	Ring	0	1	0	32	101:0:210;101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:216;101:0:45;101:0:106;101:0:23			0,0,0,0,0,0,0	0,0,0,0
GORMISTI	12	10	Ring	0	1	0	32	101:0:210;101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:216;101:0:45;101:0:106;101:0:23			0,0,0,0,0,0,0	0,0,0,0
GORMISTP	12	10	Ring	0	1	0	32	101:0:25;173:100:0;101:0:55			0,0,0,0,0,0,0	0,0,0,0
GORSNAKE	12	0	Schädel	3	1	0	96		1/6/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
GORWOM1	12	0		2	1	0	96		1/8/1/0/2/3		0,0,0,0,0,0,0	0,0,0,0
GORWOM2	2	15	Bogen des Elfenhofs +3	3	1	0	226		4/6/0/0/4/4		0,6,0,0,0,0,0	0,0,0,0
GORWOM4	2	23	Drow-Flegel +3	4	1	1615597568	96		1/6/1/4/4/2		0,13,0,0,0,0,0	0,0,0,0
HALB01	12	30	Hellebarde	0	1	1615648640	46		1/10/1/0/0/7		0,13,0,0,0,0,0	0,2,0,0
HALB01Q	1	30	Qualitätshellebarde	0	1	1615648640	46		1/10/1/0/0/7		0,13,0,0,0,0,0	0,2,0,0
HALB02	12	30	Hellebarde +1	1	1	1615648640	110		1/10/1/1/1/7		0,13,0,0,0,0,0	0,2,0,0
HALB03	1	30	Klinge von Suryris +2	2	1	1615648640	110		1/10/1/2/2/7		0,11,0,0,0,0,0	0,2,0,0
HALB03	2	30	Klinge von Suryris +2	2	1	1615648640	110		1/10/1/2/2/7		0,13,0,0,0,0,0	0,2,0,0
HALB04	2	30	Drachenbann +3	3	1	1615648640	110		1/10/1/3/3/7		0,13,0,0,0,0,0	0,2,0,0
HALB05	2	30	Drachenodem +4	4	1	1615648640	110		1/10/1/0/4/7		0,13,0,0,0,0,0	0,2,0,0
HALB06	2	30	Schwarznebel +4	4	1	1615648640	110		1/10/1/4/4/7	3/3/2560/	0,13,0,0,0,0,0	0,2,0,0
HALB07	2	30	Hellebarde +2	2	1	1615648640	110		1/10/1/2/2/7		0,13,0,0,0,0,0	0,2,0,0
HALB08	2	30	Düsterklinge +2	2	1	1615648640	110		1/10/1/2/2/7		0,13,0,0,0,0,0	0,2,0,0
HALB09	2	30	Welle +4	4	1	1615648640	110		1/10/1/4/4/7		0,13,0,0,0,0,0	0,2,0,0
HALB09A	2	0	Wellenschaft	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
HALB09B	2	0	Wellenklinge	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
HALB10	2	30	Wüter +4	4	1	1615648640	110		1/10/1/4/4/7	2/3/2560/SPPR416	0,13,0,0,0,0,0	0,2,0,0
HALB11	2	30	Wüter +6	6	1	1615648640	110		1/10/1/6/6/7	3/3/2560/SPPR416	0,13,0,0,0,0,0	0,2,0,0
HALB12	2	30	Hellebarde +3	3	1	1615648640	110		1/10/1/3/3/7		0,13,0,0,0,0,0	0,2,0,0
HALB13	1	30	Der Chesley Crusher +2	2	1	1615648640	110		1/10/1/6/2/7		0,13,0,0,0,0,0	0,2,0,0
HALBRD01	1	30	Hellebarde	0	1	1615648640	46		1/10/1/0/0/7		0,13,0,0,0,0,0	0,2,0,0
HALBRD01	2	30	Hellebarde	0	1	1078777728	46		1/10/1/0/0/1		0,13,0,0,0,0,0	0,0,0,0
HALBSHA	2	30	Klinge von Suryris +2	2	1	1078777728	106		1/10/1/2/2/7		0,11,0,0,0,0,0	0,0,0,0
HAMM01	12	21	Kriegshammer	0	1	1615597568	44		1/4/1/1/0/2		0,9,0,0,0,0,0	0,2,0,0
HAMM01Q	1	21	Qualitätskriegshammer	0	1	1615597568	44		1/4/1/1/0/2		0,9,0,0,0,0,0	0,2,0,0
HAMM02	12	21	Kriegshammer +1	1	1	1615597568	108		1/4/1/2/1/2		0,9,0,0,0,0,0	0,2,0,0
HAMM03	1	21	Ashideena +2	2	1	1615597568	108		1/4/1/3/2/2		0,8,0,0,0,0,0	0,2,0,0
HAMM03	2	21	Ashideena +2	2	1	1615597568	108		1/4/1/3/2/2		0,9,0,0,0,0,0	0,2,0,0
HAMM04	12	21	Der Kniescheibenzertrümmerer +1	1	1	1615597568	108		1/4/1/2/1/2		0,10,0,0,0,0,0	0,2,0,0
HAMM05	2	21	Boroks Faust +2	2	1	1615597568	108		1/4/1/3/2/2		0,9,0,0,0,0,0	0,2,0,0
HAMM06	2	21	Zwergenwerfer +3	3	1	4278040384	108		2/4/2/3/3/4		0,9,0,0,0,0,0	0,2,0,0
HAMM07	2	21	Hammer der Blitze +3	3	1	1615597568	108		1/4/2/3/3/2		0,18,0,0,0,0,0	0,2,0,0
HAMM08	2	21	Kriegshammer +2	2	1	1615597568	108		1/4/1/3/2/2		0,9,0,0,0,0,0	0,2,0,0
HAMM09	2	21	Crom Faeyr +5	5	1	1615597568	108	44:25:1	1/4/2/3/5/2		0,0,0,0,0,0,0	0,2,0,0
HAMM10	2	21	Runenhammer +4	4	1	1615597568	108	169:0:59;101:0:216	1/4/2/4/4/2		0,16,0,0,0,0,0	0,2,0,0
HAMM11	2	21	Runenhammer +5	5	1	1615597568	108	169:0:59;101:0:216;101:0:24;169:0:36;101:0:23;101:0:106	1/4/2/5/5/2	1/3/2048/;1/3/2048/SPPR514	0,16,0,0,0,0,0	0,2,0,0
HAMM12	2	21	Kriegshammer +3	3	1	1615597568	108		1/4/1/4/3/2		0,9,0,0,0,0,0	0,2,0,0
HAMM13	1	21	Hammer der Morgendämmerung +1	1	1	1615597568	108		1/4/1/2/1/2		0,9,0,0,0,0,0	0,0,0,0
HARM	12	28	Leid	6	1	0	872		1/6/0/0/2/2		0,5,0,0,0,0,0	0,0,0,0
HASTRING	12	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
HAUNT1	12	0		0	1	0	32		1/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
HELLHO	2	0	Schädel	2	1	0	96		1/10/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
HELLHOUN	2	28	Angriff	0	1	0	40		1/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
HELM01	12	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
HELM02	12	7	Helm der Gesinnungsumkehr	0	1	541851712	124				0,0,0,0,0,0,0	0,0,0,4
HELM03	12	7	Helm des Edlen +1	0	1	541851712	108	0:1:0;6:1:0			0,0,0,0,0,0,0	0,0,0,4
HELM04	1	7	Geschenk des Friedens	0	1	541851712	108	36:1:0;28:20:0;29:20:0;30:20:0;33:1:0;34:1:0;35:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,4
HELM04	2	7	Geschenk des Friedens	0	1	541851712	108	28:20:0;29:20:0;30:20:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,4
HELM05	12	7	Die Augen der Wahrheit	0	1	541851712	108				0,0,0,0,0,0,0	0,0,0,4
HELM06	1	7	Helm zum Schutz vor Bezauberung	0	1	541851712	108	169:0:43;101:0:5;169:0:0;169:0:1			0,0,0,0,0,0,0	0,0,0,4
HELM06	2	7	Helm zum Schutz vor Bezauberung	0	1	541851712	108	101:0:5;169:0:0;169:0:1;169:0:43			0,0,0,0,0,0,0	0,0,0,4
HELM07	12	7	Baldurans Helm	0	1	541851712	108	0:1:0;18:5:3;54:1:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,4
HELM08	12	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
HELM09	12	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
HELM10	12	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
HELM11	12	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
HELM12	12	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
HELM13	1	7	Helm	0	1	541851712	40				0,0,0,0,0,0,0	0,0,0,4
HELM13	2	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
HELM14	12	7	Kiels Helm	0	1	541851712	108	169:0:36;101:0:24;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,4
HELM15	1	7	Helm	0	1	541851712	40				0,0,0,0,0,0,0	0,0,0,4
HELM15	2	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
HELM16	2	7	Intelligenzhelm	0	1	541851712	108	30:40:0		1/3/2560/SPWI304;1/3/2560/SPWI714;1/3/2560/SPPR707	0,0,0,0,0,0,0	0,0,0,4
HELM17	2	7	Schädel des Todes	0	1	541851712	108			1/3/2560/SPWI605	0,0,0,0,0,0,0	0,0,0,4
HELM18	1	72	Perlmutt-Ionenstein	0	1	0	33554540	98:30:3			0,0,0,0,0,0,0	0,0,0,0
HELM18	2	7	Perlmutt-Ionenstein	0	1	0	33554540	98:30:3			0,0,0,0,0,0,0	0,0,0,0
HELM19	1	72	Rosafarbener Ionenstein	0	1	0	33554540	0:1:0			0,0,0,0,0,0,0	0,0,0,0
HELM19	2	7	Rosafarbener Ionenstein	0	1	0	33554540	0:1:0			0,0,0,0,0,0,0	0,0,0,0
HELM20	1	72	Hellgrüner Ionenstein	0	1	0	33554540	54:1:0;18:110:5			0,0,0,0,0,0,0	0,0,0,0
HELM20	2	7	Hellgrüner Ionenstein	0	1	0	33554540	54:1:0;18:110:5			0,0,0,0,0,0,0	0,0,0,0
HELM21	2	7	Drachenhelm	0	1	541851712	108	30:25:0;28:25:0;29:25:0			0,0,0,0,0,0,0	0,0,0,4
HELM22	2	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
HELM23	2	7	Goldener Ionenstein	0	1	0	33554540	19:1:0			0,0,0,0,0,0,0	0,0,0,0
HELM24	2	7	Obsidian-Ionenstein	0	1	0	33554540	10:1:0			0,0,0,0,0,0,0	0,0,0,0
HELM25	2	7	Silberner Ionenstein	0	1	0	33554540	49:1:0			0,0,0,0,0,0,0	0,0,0,0
HELM26	2	7	Lavendelfarbener Ionenstein	0	1	0	33554540	0:1:0;33:4:0			0,0,0,0,0,0,0	0,0,0,0
HELM27	2	7	Bronzener Ionenstein	0	1	1618108032	33554540	42:1:64			0,0,0,0,0,0,0	64,0,0,0
HELM28	2	7	Stirnreif von Nesseril	0	1	1618108096	33554540	42:1:64;42:1:128;18:10:3			0,0,0,0,0,0,0	64,0,0,0
HELM29	2	7	Diebeskapuze	0	1	1614085568	33554540				0,0,0,0,0,0,0	64,0,0,0
HELM30	2	7	Diebeskapuze	0	1	1614085568	33554540	169:0:137;101:0:25;173:100:0;169:0:6		3/3/2560/SPWI609	0,0,0,0,0,0,0	64,0,0,0
HELM31	2	7	Felshelm	0	1	1618741184	108	27:25:0;28:25:0;29:25:0;30:25:0;173:25:0			0,0,0,0,0,0,0	0,0,0,4
HELM32	2	7	Felshelm	0	1	1618741184	108	27:25:0;28:25:0;29:25:0;30:25:0;173:25:0		3/3/2560/	0,0,0,0,0,0,0	0,0,0,4
HELM33	2	7	Goldener Hornhelm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
HELM34	2	7	Wong Feis Ionenstein	0	1	1081870272	33554540	0:1:0;18:15:3;98:6:3			0,0,0,0,0,0,0	64,227,128,56
HELM35	1	7	Spiegelhelm	0	1	541851712	44	83:0:64;101:0:134			0,0,0,0,0,0,0	0,0,0,4
HELM36	1	7		0	1	4290117119	108	91:20:0			0,0,0,0,0,0,0	64,0,0,4
HELMNOAN	12	7	Nicht ablegbarer Helm ohne Animation	0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
HELMSKWA	1	7	Helm	0	1	541851712	40				0,0,0,0,0,0,0	0,0,0,4
HELMSKWA	2	7	Helm	0	1	541851712	104				0,0,0,0,0,0,0	0,0,0,4
HGBER01	12	20	Zweihänder +1	5	1	1615648640	98	101:0:210;101:0:217;166:50:0;101:0:5;101:0:24;173:100:0;101:0:25;101:0:38;101:0:39;101:0:45;101:0:134;101:0:23;101:0:106	1/10/2/0/5/8		0,14,0,0,0,0,0	0,2,0,0
HGBOOK1	2	37	Yaga-Shuras Tagebuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
HGHEART	2	0	Schlagendes Herz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
HGHEART2	2	0	Yaga-Shuras Herz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
HGNYA01	12	26	Kampfstab	5	1	545255360	98	30:10:0;28:10:0;62:1:16;62:1:32	1/6/1/5/5/2		0,0,0,9,0,0,0	64,0,0,0
HGNYMPH	12	0		2	1	0	96		1/3/1/0/2/3		0,0,0,0,0,0,0	0,0,0,0
HGSALF	12	29	Speer	2	1	541902720	106		1/8/1/0/2/1		0,5,0,0,0,0,0	0,2,0,0
HGSTONE	2	34	Stein der Kälte	0	1	0	109			3/3/2048/	0,0,0,0,0,0,0	0,0,0,0
HGTRL01	12	28	Angriff	2	1	0	104		1/6/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
HGWARD01	2	0	Flammen-Schlüsselstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
HGWARD02	2	0	Schädel-Schlüsselstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
HGWARD03	2	0	Hammer-Schlüsselstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
HGWARD04	2	0	Blut-Schlüsselstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
HGWRA01	12	26	Kampfstab	0	1	0	98		1/6/1/0/0/2		0,5,0,0,0,0,0	0,0,0,0
HGWRA02	12	2	Robe der guten Erzmagier	0	1	1618108096	108	166:5:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	64,0,0,0
HLOLTH	2	17	Yochlol-Streitkolben +2	2	1	4252973132	108		1/6/1/3/2/2		0,9,0,0,0,0,0	126,226,0,56
HOLDRING	12	10	Ring	0	1	0	104	101:0:40;101:0:158;101:0:157;101:0:154;166:100:1;101:0:216;86:100:1;87:100:1;88:100:0;89:100:1;0:-20:16;27:100:0;28:100:0;29:100:0;30:100:0;31:100:0;101:0:222;101:0:23;101:0:20;101:0:43;101:0:25;101:0:235;101:0:13;101:0:55;173:100:0;101:0:24;101:0:106			0,0,0,0,0,0,0	0,0,0,0
HSLAYWPN	2	0		5	1	0	864	101:0:210;33:2:1;34:2:1;35:2:1;36:2:1;37:2:1;0:-4:16;169:0:0;101:0:45;169:0:55;169:0:53;101:0:216;169:0:43;98:6:2	1/6/1/14/0/2		0,0,0,0,0,0,0	0,0,0,0
HSPECTRE	2	0	Handwaffe eines Geisterhaften Harfenspielers	3	1	0	872		1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
HSWORD	2	20	Heiliges Schwert	0	1	262144	104		1/8/1/5/5/3		0,5,0,0,0,0,0	0,0,0,0
HUSPID	12	28	Ghulpranke	0	1	3758096383	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
IAROW01	1	5	Pfeil	0	80	537188224	44		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
IAROW01	2	5	Pfeil	0	80	317312	44		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
IAX1H01	1	25	Streitaxt	0	1	541906816	44		1/8/1/0/0/3		0,10,0,0,0,0,0	0,2,0,0
IAX1H01	2	25	Streitaxt	0	1	5035904	44		1/8/1/0/0/3		0,10,0,0,0,0,0	0,0,0,0
IBLUN04	1	17	Streitkolben	0	1	1615597568	44		1/6/1/1/0/2		0,10,0,0,0,0,0	0,2,0,0
IBLUN04	2	17	Streitkolben	0	1	1078726656	44		1/6/1/1/0/2		0,10,0,0,0,0,0	0,0,0,0
IBOW03	1	15	Langbogen	0	1	1615648640	174		4/6/0/0/1/1		0,6,0,0,0,0,0	0,0,0,12
IBOW03	2	15	Langbogen	0	1	1078777728	174		4/6/0/0/1/1		0,6,0,0,0,0,0	0,0,0,0
ICEREGEN	12	1		0	1	0	32	98:6:2			0,0,0,0,0,0,0	0,0,0,0
ICETRL	12	28	Angriff	2	1	0	104		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
ICHAN01	1	2	Kettenhemd	0	1	1615593472	44	0:5:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	48,3,128,4
ICHAN01	2	2	Kettenhemd	0	1	1078722560	44	0:5:16;0:2:8;0:-2:1			0,8,0,0,0,0,0	32,0,0,0
ICHAN04	1	2	Schienenpanzer	0	1	1615593536	44	0:4:16;0:1:4;0:2:1;0:1:2			0,8,0,0,0,0,0	48,3,128,4
ICHAN04	2	2	Schienenpanzer	0	1	1078722624	44	0:4:16;0:1:4;0:2:1;0:1:2			0,8,0,0,0,0,0	32,0,0,0
IDART01	1	24	Wurfpfeil	0	80	51072	44		2/3/1/0/0/4		0,0,0,0,0,0,0	0,0,0,12
IDART01	2	24	Wurfpfeil	0	80	51072	44		2/3/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
IHAMM01	1	21	Kriegshammer	0	1	1615597568	44		1/4/1/1/0/2		0,9,0,0,0,0,0	0,2,0,0
IHAMM01	2	21	Kriegshammer	0	1	1078726656	44		1/4/1/1/0/2		0,9,0,0,0,0,0	0,0,0,0
IHELM01	12	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
IHELM10	12	7	Helm	0	1	541851712	44				0,0,0,0,0,0,0	0,0,0,4
ILEAT04	1	2	Beschlagenes Lederwams	0	1	537133056	44	0:7:16;0:1:4;0:2:8;0:1:2			0,6,0,0,0,0,0	48,0,0,4
ILEAT04	2	2	Beschlagenes Lederwams	0	1	262144	44	0:7:16;0:1:4;0:2:8;0:1:2			0,6,0,0,0,0,0	32,0,0,0
ILLBLUR	2	10		0	1	2147483648	32				0,0,0,0,0,0,0	0,0,0,0
ILLUSION	2	0	Schädel	0	1	0	32		1/0/0/0/0/0		0,0,0,0,0,0,0	0,0,0,0
IMMCHS	12	10		0	1	0	32	101:0:5;101:0:39;101:0:109;101:0:175;101:0:185;101:0:217			0,0,0,0,0,0,0	0,0,0,0
IMMCLOUD	12	1		0	1	0	40	101:0:217;83:0:94;101:0:39;169:0:14;101:0:134;101:0:216			0,0,0,0,0,0,0	0,0,0,0
IMMUNE1	12	10		0	1	0	32	120:0:2			0,0,0,0,0,0,0	0,0,0,0
IMMUNE10	2	10		0	1	0	32	120:0:2;120:1:0;120:2:0;120:3:0;120:4:0;120:5:0;120:6:0;120:7:0;120:8:0;120:9:0;120:10:0			0,0,0,0,0,0,0	0,0,0,0
IMMUNE2	12	10		0	1	0	32	120:0:2;120:1:0			0,0,0,0,0,0,0	0,0,0,0
IMMUNE3	12	10		0	1	0	32	120:0:2;120:1:0;120:2:0			0,0,0,0,0,0,0	0,0,0,0
IMMUNE4	2	10		0	1	0	32	120:0:2;120:1:0;120:2:0;120:3:0			0,0,0,0,0,0,0	0,0,0,0
IMOENHP1	1	3		0	1	0	40	101:0:210;169:0:137;169:0:43;169:0:36;169:0:59;101:0:134;101:0:135;101:0:217;101:0:39;101:0:13;101:0:55;101:0:211;101:0:5;101:0:24;101:0:216;101:0:24;101:0:3;101:0:209;101:0:238;101:0:5;169:0:14;169:0:0;169:0:1;169:0:6;173:100:0;101:0:25;101:0:45;169:0:55;101:0:109;169:0:13;101:0:185;101:0:175;101:0:134;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
IMOENHP1	2	3	Imoens Gürtel	0	1	0	40	101:0:210;169:0:137;169:0:43;169:0:36;169:0:59;101:0:134;101:0:135;101:0:217;101:0:39;101:0:13;101:0:55;101:0:211;101:0:5;101:0:24;101:0:216;101:0:24;101:0:3;101:0:209;101:0:238;101:0:5;169:0:14;169:0:0;169:0:1;169:0:6;173:100:0;101:0:25;101:0:45;169:0:55;101:0:109;169:0:13;101:0:185;101:0:175;101:0:134;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
IMP	1	0	Angreifen	0	1	0	32		1/4/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
IMP	2	0	Angriff	0	1	0	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
IMPCLAW	12	0	Angriff	0	1	0	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
IMPINVIS	2	10	Sanddiebring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
IMPQUA	1	0	Angreifen	0	1	0	32		1/4/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
IMPQUA	2	0	Angriff	0	1	0	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
INNOC	12	10	Ring	0	1	0	32	101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:216;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
INNOC2	12	0		4	1	0	96		1/8/2/0/2/3		0,0,0,0,0,0,0	0,0,0,0
INVULNER	1	10	Ring	0	1	0	104	101:0:175;101:0:210;101:0:109;101:0:40;101:0:158;101:0:157;101:0:154;166:100:1;101:0:216;86:100:1;87:100:1;88:100:0;89:100:1;0:-20:16;27:100:0;28:100:0;29:100:0;30:100:0;31:100:0;101:0:222;101:0:23;101:0:20;101:0:43;101:0:25;101:0:235;173:100:0;101:0:45;101:0:13;101:0:55;101:0:24;101:0:106			0,0,0,0,0,0,0	0,0,0,0
INVULNER	2	10	Ring	0	1	0	104	101:0:210;101:0:109;101:0:40;101:0:158;101:0:157;101:0:154;166:100:1;101:0:216;86:100:1;87:100:1;88:100:0;89:100:1;0:-20:16;27:100:0;28:100:0;29:100:0;30:100:0;31:100:0;101:0:222;101:0:23;101:0:20;101:0:43;101:0:25;101:0:235;173:100:0;101:0:45;101:0:13;101:0:55;101:0:24;101:0:106			0,0,0,0,0,0,0	0,0,0,0
IOTYUGH	2	28	Angriff	0	1	0	40		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
IPLAT01	1	2	Plattenpanzer	0	1	1615593536	44	0:3:16;0:3:8			0,12,0,0,0,0,0	112,3,128,4
IPLAT01	2	2	Plattenpanzer	0	1	1078722624	44	0:3:16;0:3:8			0,12,0,0,0,0,0	32,0,0,0
IPOTN08	12	9	Heiltrank	0	5	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
IPSION	1	1	Grünsteinamulett	0	1	0	104	101:0:19;101:0:5;101:0:210;101:0:217;101:0:45;101:0:39;101:0:175;101:0:128;101:0:109;101:0:76;101:0:24;101:0:115;101:0:23;101:0:106		50/1/0/	0,0,0,0,0,0,0	0,0,0,2
IPSION	2	1	Grünsteinamulett	0	1	0	104	101:0:210;169:0:86;101:0:45;101:0:19;101:0:175;101:0:128;101:0:109;101:0:76;101:0:24;101:0:115;101:0:5;101:0:175;101:0:23;101:0:106		50/1/0/	0,0,0,0,0,0,0	0,0,0,2
IRENRING	2	10		0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
IRONGOL	1	10		0	1	0	32	101:0:175;101:0:106;101:0:5;101:0:109;101:0:217;173:100:0;101:0:25;101:0:39;101:0:23;101:0:24			0,0,0,0,0,0,0	0,0,0,0
IRONGOL	2	10		0	1	0	32	101:0:217;101:0:175;101:0:106;101:0:5;101:0:109;173:100:0;101:0:25;101:0:39;101:0:23;101:0:24			0,0,0,0,0,0,0	0,0,0,0
ISHLD02	1	12	Kleiner Schild +1	0	1	1615593536	108	0:-2:2;0:2:0			0,4,0,0,0,0,0	0,0,0,4
ISHLD02	2	12	Kleiner Schild +1	0	1	1615593536	108	0:-2:2;0:2:0			0,4,0,0,0,0,0	0,0,0,0
ISHLD03	1	12	Mittlerer Schild	0	1	1615593536	44	0:1:0			0,12,0,0,0,0,0	0,0,0,4
ISHLD03	2	12	Mittlerer Schild	0	1	1615593536	44	0:1:0			0,12,0,0,0,0,0	0,0,0,0
ISW1H07	12	19	Kurzschwert	0	1	1074059136	44		1/6/1/0/0/1		0,5,0,0,0,0,0	0,0,0,0
JELLGR1	1	0	Angriff	0	1	3758096320	32		1/2/0/0/0/2		0,0,0,0,0,0,0	0,0,0,0
JELLGR1	2	0	Kaputter Schild	0	1	3758096320	32		1/2/0/0/0/2		0,0,0,0,0,0,0	0,0,0,0
JELLMU1	12	0	Angriff	2	1	3758096320	96		2/4/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
JELLMU2	1	0	Angriff	0	1	3758096320	32		2/4/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
JELLMU2	2	0	Kaputter Schild	0	1	3758096320	32		2/4/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
JELLOC1	12	0	Kaputter Schild	2	1	3758096320	96		2/4/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
JONHP1	2	3		0	1	0	40	101:0:43;101:0:135;101:0:217;101:0:39;101:0:13;101:0:55;101:0:211;101:0:5;101:0:216;101:0:3;101:0:24;101:0:43;101:0:135;101:0:217;101:0:13;101:0:209;101:0:134;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
JWSUPER	1	10	Edventars Geschenk	0	1	0	108	169:0:38;126:100:2;101:0:16;169:0:129;169:0:59;169:0:145;169:0:144;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;169:0:13;101:0:126;169:0:41;101:0:175;101:0:175;166:100:1;18:100:0;101:0:216			0,0,0,0,0,0,0	0,0,0,0
JWSUPER	2	10	Edventars Geschenk	0	1	0	108	101:0:210;169:0:129;169:0:59;169:0:145;169:0:144;101:0:40;101:0:45;101:0:109;101:0:158;101:0:157;101:0:154;169:0:13;101:0:126;169:0:41;101:0:175;169:0:55;101:0:185;101:0:175;166:100:1;18:100:0;101:0:216			0,0,0,0,0,0,0	0,0,0,0
KALDW1	12	0		0	1	1610612672	32		2/6/0/0/2/1		0,0,0,0,0,0,0	0,0,0,0
KEY01	2	8	Kultschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY02	2	8	Gaals Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY03	2	8	Schlüssel der Ebenen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY04	2	8	Sonnenstrahlsymbol	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY05	2	8	Morgenlichtsymbol	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY06	2	8	Lichtsteinsymbol	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY07	2	8	Kapellenschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY08	2	8	Kettenschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY09	2	8	Firkraag-Gefängnisschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY10	2	8	Festungsschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY11	2	8	Zellenschlüssel des Dimensionsgefängnisses	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY12	2	8	Schlüssel für Arans Lagerstätte	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY13	2	8	Schlüssel für das Schattendiebgefängnis	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY14	2	8	Teil einer Totenmaske	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY15	2	8	Teil einer Totenmaske	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY16	2	8	Teil einer Totenmaske	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY17	2	8	Teil einer Totenmaske	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY18	2	8	Teil einer Totenmaske	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY19	2	8	Teil einer Totenmaske	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY20	2	7	Maske von König Strohm III.	0	1	0	33554477				0,0,0,0,0,0,0	0,0,0,0
KEY21	2	8	Samias Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY22	2	8	Schatten-Gefängnisschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY23	2	0	Symbol Amaunators	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY24	2	8	Schlüssel zum Sahuaginschatz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY25	2	8	Despanas Schatzkammerschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY26	2	0	Sekolahs Zahn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY27	2	8	Gildenschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY28	2	8	Irenicus' Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KEY29	2	8	Kanalisationsschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
KIEL1	12	0		0	1	0	32		1/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
KIEL2	12	10		0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
KILLSW01	2	20	Varscona +2	10	1	0	876	169:0:55;169:0:14;169:0:129;169:0:43;169:0:1;169:0:0;169:0:36;169:0:13;169:0:59;169:0:47;169:0:3;169:0:2;169:0:41;0:10:0;101:0:5;101:0:24;101:0:39;101:0:40;101:0:45;101:0:93;101:0:109;101:0:128;101:0:157;101:0:175;101:0:185;101:0:210;101:0:211;101:0:213;101:0:216;166:100:0;101:0:76;101:0:217;101:0:23;101:0:106	1/10/1/1000/50/2		0,5,0,0,0,0,0	0,0,0,0
KORAX01	2	25	Streitaxt +1	1	1	5035904	108		1/8/1/1/1/3		0,10,0,0,0,0,0	0,2,0,0
KUOBOLT	2	31	Kuo-Toa-Bolzen	1	80	1074059136	108		2/6/2/0/0/4		0,0,0,0,0,0,0	0,0,0,0
KUOBOLT2	2	31	Kuo-Toa-Bolzen	2	80	1074059136	108		2/6/2/0/0/4		0,0,0,0,0,0,0	0,0,0,0
KUOBOLT3	2	31	Kuo-Toa-Bolzen	3	80	1074059136	108		2/6/2/0/0/4		0,0,0,0,0,0,0	0,0,0,0
KUOBOW	2	27	Schwere Armbrust	0	1	1078777728	234		4/6/0/2/0/4		0,12,0,0,0,0,0	0,0,0,12
KUORING	2	10		0	1	0	32	101:0:109;101:0:157;31:90:1;86:33:0;87:33:0;88:33:0;89:33:0;101:0:175;101:0:158;101:0:40			0,0,0,0,0,0,0	0,0,0,0
KUOSPER	2	29	Speer	0	1	541902720	106		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
LACEDO	2	0	Angriff	0	1	3758096320	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
LACEDO02	2	0	Ghulgriff	0	1	3758096320	32		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
LASER	12	31	Laser	0	1	0	108	29:100:1	2/6/0/0/10/1		0,0,9,0,0,0,0	0,0,0,0
LEAT01	12	2	Lederrüstung	0	1	537133056	44	0:8:16;0:-2:4;0:-2:2			0,4,0,0,0,0,0	16,0,0,4
LEAT02	12	2	Lederrüstung +1	0	1	537133056	108	0:7:16;0:-2:4;0:-2:2			0,4,0,0,0,0,0	16,0,0,4
LEAT03	12	2	Beschützer der Zweiten +2	0	1	537133056	108	0:6:16;0:-2:4;0:-2:2			0,4,0,0,0,0,0	16,0,0,4
LEAT04	12	2	Beschlagenes Lederwams	0	1	537133056	44	0:7:16;0:1:4;0:2:8;0:1:2			0,6,0,0,0,0,0	48,0,0,4
LEAT05	12	2	Beschlagenes Lederwams +1	0	1	537133056	108	0:6:16;0:1:4;0:2:8;0:1:2			0,6,0,0,0,0,0	48,0,0,4
LEAT06	12	2	Lederwams der Geschossanziehung +2	0	1	537133056	124	0:5:16;0:1:4;0:2:8;0:-10:2			0,6,0,0,0,0,0	48,0,0,4
LEAT07	1	2	Telbars beschlagenes Lederwams +2	0	1	537133056	108	0:5:16;0:1:2;0:2:8;0:1:4			0,6,0,0,0,0,0	48,0,0,4
LEAT07	2	2	Beschlagenes Lederwams +2	0	1	537133056	108	0:5:16;0:1:2;0:2:8;0:1:4			0,6,0,0,0,0,0	48,0,0,4
LEAT08	1	2	Schattenrüstung +3	0	1	1614085568	108	0:4:16;0:1:4;0:2:8;0:1:2			0,6,0,0,0,0,0	64,0,0,4
LEAT08	2	2	Schattenrüstung +3	0	1	1614085568	108	0:4:16;0:1:4;0:2:8;0:1:2			0,6,0,0,0,0,0	112,0,0,4
LEAT09	12	2	Karajahs Leben und Tod +3	0	1	537133056	108	0:5:16;0:-2:4;0:-2:2			0,3,0,0,0,0,0	16,0,0,4
LEAT10	12	2	Lederharnisch	0	1	537133056	44	0:6:16;0:-2:4;0:-2:2;90:-10:0;91:-10:0;92:-10:0			0,6,0,0,0,0,0	48,0,0,4
LEAT11	12	2	Lederrüstung +2	0	1	537133056	108	0:6:16;0:-2:4;0:-2:2			0,4,0,0,0,0,0	16,0,0,4
LEAT12	2	2	Lederrüstung +3	3	1	537133056	108	0:5:16;0:-2:4;0:-2:2			0,3,0,0,0,0,0	16,0,0,4
LEAT13	2	2	Haut des Ghuls +4	4	1	537133056	108	0:4:16;0:-2:4;0:-2:2;33:3:0			0,3,0,0,0,0,0	16,0,0,4
LEAT14	2	2	Geschenk der Nacht +5	5	1	537133056	108	0:3:16;0:-2:4;0:-2:2			0,3,0,0,0,0,0	16,0,0,4
LEAT15	2	2	Beschlagenes Lederwams +2	0	1	537133056	108	0:5:16;0:1:2;0:2:8;0:1:4			0,6,0,0,0,0,0	48,0,0,4
LEAT16	2	2	Orkische Lederrüstung +3	3	1	537133056	108	0:4:16;0:1:2;0:2:8;0:1:4;6:-1:0;89:10:0			0,6,0,0,0,0,0	48,0,0,4
LEAT17	2	2	Rüstung tiefster Nacht +4	4	1	537133056	108	0:3:16;0:1:2;0:2:8;0:1:4			0,6,0,0,0,0,0	48,0,0,4
LEAT18	2	2	Rüstung der Viper +5	5	1	537133056	108	0:2:16;0:1:2;0:2:8;0:1:4;33:-2:0			0,6,0,0,0,0,0	48,0,0,4
LEAT19	2	2	Schattendrachenschuppenpanzer	6	1	537133056	108	0:1:16;0:1:2;0:2:8;0:1:4;27:50:0			0,6,0,0,0,0,0	16,0,0,4
LEAT20	2	2	Aegers Haut +3	3	1	537133056	108	169:0:47;169:0:2;0:3:16;0:-2:4;0:-2:2;28:15:0;30:15:0;27:15:0;101:0:128;169:0:3			0,6,0,0,0,0,0	48,0,0,4
LEAT21	2	2	Waffe des Fleisches +5	5	1	537133068	108	0:3:16;0:-2:4;0:-2:2;33:4:0;34:4:0;35:4:0;36:4:0;37:4:0;166:20:0			0,3,0,0,0,0,0	16,0,0,4
LEAT22	2	2	Menschliche Häute	5	1	537133068	108	0:7:16;0:-2:4;0:-2:2			0,3,0,0,0,0,0	16,0,0,4
LEAT23	2	2	Beschlagenes Lederwams der Dornen +6	6	1	537133056	108	0:1:16;0:1:2;0:2:8;0:1:4			0,6,0,0,0,0,0	48,0,0,4
LEAT24	2	2	Großmeisterrüstung +6	6	1	537133056	108	0:1:16;0:1:2;0:2:8;0:1:4;126:200:5			0,6,0,0,0,0,0	48,0,0,4
LEAT25	1	2	Steifes Leder +2	2	1	537133056	108	0:6:16;0:-2:4;0:-2:2			0,4,0,0,0,0,0	16,0,0,4
LICH	2	10	Ring	0	1	0	104	101:0:217;101:0:175;101:0:39;101:0:109;101:0:135;101:0:238;101:0:55;29:100:0;28:100:0;120:0:2			0,0,0,0,0,0,0	0,0,0,0
LICH02	2	0	Ghulgriff	4	1	3758096320	96		1/10/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
LICHEL01	12	0	Ghulgriff	4	1	3758096320	96		1/10/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
LIGHT	12	31	Stab der magischen Geschosse	0	1	0	108	29:100:1	2/6/0/0/10/1		0,0,9,0,0,0,0	0,0,0,0
LIONSPIR	12	28	Angriff	3	1	0	104	126:11:1	1/8/1/2/0/1		0,0,0,0,0,0,0	0,0,0,0
LOPOTN20	1	0	Lothanders Gegengift	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
LUM1	2	11	Handgeschriebene Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
LUM2	2	11	Handgeschriebene Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
LUM3	2	11	Handgeschriebene Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
LUM4	2	11	Handgeschriebene Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
LUM5	2	11	Handgeschriebene Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
LUM6	2	11	Handgeschriebene Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
LUM7	2	11	Handgeschriebene Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
LUM8	2	11	Handgeschriebene Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
LUM9	2	11	Carstons Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MAGE01	12	10	Sanddiebring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
MAGE02	12	10	Ring	0	1	0	104	0:6:16;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,0
MAGE03	12	10	Spiegelbild	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
MAGE04	12	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
MAGE05	12	10	Edventars Geschenk	0	1	0	104	101:0:210;101:0:175;101:0:40;101:0:45;101:0:109;101:0:158;101:0:157;101:0:154			0,0,0,0,0,0,0	0,0,0,0
MAGE06	12	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
MAGEAMUL	12	1	Halskette	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
MAGEBRAC	12	6	Armschützer	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
MAGICOLD	12	0		0	1	1610612672	32	28:100:1	2/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
MAGICONF	12	0	Ghulpranke	0	1	3758096320	32		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
MAGIDEAD	12	0		0	1	3758096320	32		1/6/0/0/0/2		0,0,0,0,0,0,0	0,0,0,0
MAGISPWR	12	0		0	1	3758096320	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
MAGIWEB	12	0		0	1	3758096320	32	101:0:175;101:0:109;101:0:157		1/1/512/	0,0,0,0,0,0,0	0,0,0,0
MAHARPER	2	10	Gegenstand der Meisterharfner	0	1	0	44	169:0:43;169:0:1;169:0:0;169:0:36;169:0:47;169:0:3;169:0:2;101:0:24;101:0:5;101:0:93;101:0:94;101:0:106;101:0:128;101:0:3;101:0:23			0,0,0,0,0,0,0	0,0,0,0
MANE01	2	10	Ring	0	1	0	32	101:0:24;101:0:128;101:0:5;101:0:76;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
MARILI	1	20	Ja, Ihr seid frei.	4	1	1074059136	864		1/8/1/0/2/3		0,6,0,0,0,0,0	0,2,0,0
MARILI	2	20	Flammenschwert +1	4	1	1074059136	864		1/8/1/0/2/3		0,6,0,0,0,0,0	0,2,0,0
MAUREZHI	2	0	Schädel	0	1	0	32		1/6/1/5/5/3		0,0,0,0,0,0,0	0,0,0,0
MDK2BUL2	2	31	Kugel	0	80	0	864		2/6/1/2/0/4		0,0,0,0,0,0,0	0,0,0,0
MDK2BULL	2	31	Kugel	0	80	0	864		2/12/1/8/0/4		0,0,0,0,0,0,0	0,0,0,0
MDK2GUN	2	27	Große Kanone	0	1	0	34	101:0:5;101:0:76;101:0:128;101:0:134;101:0:211;101:0:213;101:0:24;101:0:23;101:0:106	4/6/0/0/2/4		0,0,0,0,0,0,0	0,0,0,0
MDK2MTOV	2	24	Molotow-Cocktail	0	80	0	32		2/3/1/0/5/4		0,0,0,0,0,0,0	0,0,0,0
MDK2RING	2	10	Große Kanone	0	1	0	32	101:0:5;101:0:76;101:0:128;101:0:134;101:0:211;101:0:213;101:0:24;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
MDK2SUMM	2	11	Der MDK2-Zauber	0	5	0	108			1/1/512/MDK2SUMM	0,0,0,0,0,0,0	0,0,0,0
MDOG1	2	10		0	1	0	32	101:0:24;173:100:0;101:0:25;101:0:5;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
MEL01	2	3	Imoens Gürtel	0	1	0	40	101:0:210;101:0:134;101:0:135;101:0:217;101:0:39;101:0:13;101:0:55;101:0:211;101:0:5;101:0:24;101:0:216;101:0:24;101:0:3;101:0:209;101:0:238;101:0:5;169:0:14;169:0:0;169:0:1;169:0:6;173:100:0;101:0:25;101:0:45;169:0:55;101:0:109;169:0:13;101:0:185;101:0:175;101:0:134;101:0:213;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
MELFMET	1	24	Melfs magische Meteoriten	6	20	0	104		2/4/1/3/5/4		0,0,0,0,0,0,0	0,0,0,0
MELFMET	2	24	Melfs magische Meteoriten	6	80	0	8296		2/4/1/3/5/4		0,0,0,0,0,0,0	0,0,0,0
MEPFIR	12	0	Angriff	0	1	0	32		1/3/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MEPICE	1	0	Angreifen	0	1	0	32		1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MEPICE	2	0	Schädel	0	1	0	32		1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MEPLIG	1	0	Angreifen	0	1	0	32		1/3/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MEPLIG	2	0	Angriff	0	1	0	32		1/3/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MEPMAG	2	0	Schädel	0	1	0	32		1/2/0/1/0/3		0,0,0,0,0,0,0	0,0,0,0
MEPSAL	2	0	Schädel	0	1	0	32		1/3/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MEPSTE	2	0	Schädel	0	1	0	32		1/4/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MFIST1	12	28	Faust	0	1	0	4128		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
MFIST2	12	28	Faust	0	1	0	4128		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
MFIST3	12	28	Faust	0	1	0	4128		1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
MFIST4	12	28	Faust +1	1	1	0	4192		1/12/1/1/1/2		0,0,0,0,0,0,0	0,0,0,0
MFIST5	12	28	Faust +2	2	1	0	4192		1/12/1/2/2/2		0,0,0,0,0,0,0	0,0,0,0
MFIST6	12	28	Faust +3	3	1	0	4192		1/20/1/3/3/2		0,0,0,0,0,0,0	0,0,0,0
MFIST7	12	28	Faust +3	3	1	0	4192		1/20/1/3/3/2		0,0,0,0,0,0,0	0,0,0,0
MFIST8	12	28	Faust +4	4	1	0	4192		1/20/1/4/4/2		0,0,0,0,0,0,0	0,0,0,0
MGLOBE	2	1		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
MIHP1	1	1		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
MINDFL02	2	0	Schädel	3	1	0	96		1/6/1/4/0/1		0,0,0,0,0,0,0	0,0,0,0
MINDFLAY	1	0	Angreifen	2	1	0	16777312		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
MINDFLAY	2	0	Angriff	2	1	0	16785504		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
MINHP1	1	1		0	1	0	40	101:0:246;101:0:241;101:0:210;101:0:165;101:0:76;101:0:39;101:0:23;101:0:246;101:0:241;101:0:210;101:0:165;101:0:76;101:0:39;101:0:23;173:100:78;101:0:211;101:0:238;101:0:134;101:0:209;101:0:55;101:0:5;101:0:216;101:0:3;101:0:24;101:0:43;101:0:135;101:0:217;101:0:13;101:0:209;101:0:45;101:0:25;169:0:55;101:0:109;169:0:13;169:0:1;169:0:14;101:0:213;101:0:128;101:0:175;101:0:185;101:0:134;101:0:106;101:0:93;101:0:78;101:0:38;101:0:23			0,0,0,0,0,0,0	0,0,0,0
MINHP1	2	1		0	1	0	40	173:100:78;101:0:246;101:0:241;101:0:210;101:0:165;101:0:76;101:0:39;101:0:23;101:0:211;101:0:238;101:0:134;101:0:209;101:0:55;101:0:5;101:0:216;101:0:3;101:0:24;101:0:43;101:0:135;101:0:217;101:0:13;101:0:209;101:0:45;101:0:25;169:0:55;101:0:109;169:0:13;169:0:1;169:0:14;101:0:213;101:0:128;101:0:175;101:0:185;101:0:134;101:0:106;101:0:93;101:0:78;101:0:38			0,0,0,0,0,0,0	0,0,0,0
MINHP20	2	1		0	1	0	40	101:0:211;101:0:238;101:0:134;101:0:209;101:0:213			0,0,0,0,0,0,0	0,0,0,0
MINHP60	2	1		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
MISC01	12	0	Winterwolfspelz	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC02	12	0	Spiegel	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC03	12	0	Kleine Schachtel	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC04	12	0	Bassilus' heiliges Symbol	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC07	12	33	Gold	0	999	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC12	12	0	Ankheg-Panzer	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC13	12	0	Samuel	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC16	1	34	Feuerachat	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC16	2	34	Feuerachat	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC17	1	34	Luchsauge	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC17	2	34	Luchsauge	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC18	1	34	Sonnenstein	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC18	2	34	Sonnenstein	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC19	1	34	Türkis	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC19	2	34	Türkis	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC1A	1	56	Weinflasche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC1A	2	9	Weinflasche	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
MISC1B	12	0	Baldurans Buttermesser	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC1C	12	0	Seekarten	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC1E	1	48	Evans Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC1E	2	0	Evans Leiche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC1F	12	0	Dradeels Zauberbuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC1G	12	0	Farthings Puppe	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC1H	1	0	Gongschlägel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC1H	2	0	Gongschlägel	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC1I	12	0	Tollkirschenblüten	0	1	0	44			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC1J	12	0	Glänzender Beljuril	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC20	1	34	Blutstein	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC20	2	34	Blutstein	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC21	1	34	Himmelstropfen	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC21	2	34	Himmelstropfen	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC22	1	34	Andar	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC22	2	34	Andar	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC23	1	34	Jaspis	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC23	2	34	Jaspis	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC24	1	34	Tchazar	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC24	2	34	Tchazar	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC25	1	34	Zirkon	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC25	2	34	Zirkon	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC26	1	34	Iol	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC26	2	34	Iol	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC27	1	34	Mondstein	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC27	2	34	Mondstein	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC28	1	34	Wasserstern	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC28	2	34	Wasserstern	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC29	1	34	Zios	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC29	2	34	Zios	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC2A	12	34	Doppelgänger-Schlüsselstein	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2B	12	34	Ausgangs-Schlüsselstein Ebene 1	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2C	12	34	Islanne-Schlüsselstein	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2D	12	34	Kiel-Schlüsselstein	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2E	12	34	Fuernebol-Schlüsselstein	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2F	12	34	Teleportations-Schlüsselstein	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2G	12	34	Ausgangs-Schlüsselstein Ebene 2	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2H	1	34	Shandalars Schlüsselstein	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2I	12	34	Schlüsselstein-Fälschung	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2J	12	34	Schlüsselstein-Fälschung	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2K	12	34	Kompass-Schlüsselstein	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2L	12	34	Knochen-Schlüsselstein	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2M	12	34	Zwergenrunen-Schlüsselstein 1	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2N	12	34	Zwergenrunen-Schlüsselstein 2	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC2O	12	0	Haarlocke von Kirinhale	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC2P	1	0	Die gefangene Zuhörerschaft	0	1	1619001216	108			20/1/512/	0,0,0,0,0,0,0	64,0,0,0
MISC2P	2	0	Die gefangene Zuhörerschaft	0	1	1082130304	108			20/1/512/	0,0,0,0,0,0,0	64,0,0,0
MISC30	1	34	Chrysoberyll	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC30	2	34	Chrysoberyll	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC31	1	34	Sterndiopsid	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC31	2	34	Sterndiopsid	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC32	1	34	Shandon	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC32	2	34	Shandon	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC33	1	34	Aquamarin	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC33	2	34	Aquamarin	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC34	1	34	Granat	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC34	2	34	Granat	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC35	1	34	Koralle	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC35	2	34	Koralle	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC36	1	34	Perle	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC36	2	34	Perle	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC37	1	34	Titanit	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC37	2	34	Titanit	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC38	1	34	Schwarzer Opal	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC38	2	34	Schwarzer Opal	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC39	1	34	Wasseropal	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC39	2	34	Wasseropal	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC3A	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2560/SPWI304;0/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC3A1	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2048/SPWI206;0/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC3A2	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2048/SPWI113;0/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC3A3	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2560/SPPR505;0/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC3A4	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2048/SPWI424;0/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC3A5	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2048/SPWI701;0/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC3A6	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2048/SPWI619;0/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC3A7	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2560/SPWI213;0/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC3A8	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2560/SPWI308;0/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC3A9	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2560/SPWI103	0,0,0,0,0,0,0	0,0,0,2
MISC3AA	2	0	Buch der zahllosen Zauber	0	1	0	108			1/3/2560/SPWI304;0/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC3C	2	0	Ifritflasche	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
MISC3D	2	0	Goldene Löwenstatuette	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
MISC3E	2	0	Schwarze Spinnenstatuette	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
MISC3F	2	0	Jadehundstatuette	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
MISC3H	2	0	Schmetterhorn	0	1	0	44			1/3/3584/	0,0,0,0,0,0,0	0,0,0,2
MISC3I	2	0	Silbernes Odins-Horn	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
MISC3J	2	0	Bronzenes Odins-Horn	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
MISC3K	2	0	Eisernes Odins-Horn	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
MISC3L	2	0	Horn der Stille	0	1	0	108			3/3/3584/	0,0,0,0,0,0,0	0,0,0,2
MISC3M	2	0	Streitharfe	0	1	1619001216	108			3/3/2560/	0,0,0,0,0,0,0	64,0,0,2
MISC3N	2	0	Azlaers Harfe	0	1	1619001216	108			3/3/2048/	0,0,0,0,0,0,0	64,0,0,2
MISC3O	2	0	Methilds Harfe	0	1	1619001216	108			3/3/2048/	0,0,0,0,0,0,0	64,0,0,2
MISC3P	2	0	Identifizierungsbrille	0	1	0	44			3/3/2048/	0,0,0,0,0,0,0	0,0,0,2
MISC40	1	34	Mondriegel	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC40	2	34	Mondriegel	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC41	1	34	Sternsaphir	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC41	2	34	Sternsaphir	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC42	1	34	Diamant	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC42	2	34	Diamant	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC43	1	34	Smaragd	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC43	2	34	Smaragd	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC44	1	34	Königsträne	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC44	2	34	Königsträne	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC45	1	34	Spitzbubenstein	0	20	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC45	2	34	Spitzbubenstein	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC47	12	0	Goldene Pantalons	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC48	12	0	Idol	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC49	12	0	Melicamp, das Huhn	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC4A	2	0	Aktivierungsstein für Abwassergolem	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4B	2	8	Zellenschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4C	2	0	Luftelementarstatue	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4D	2	0	Die Flasche des Flaschengeistes	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4E	2	0	Energiezellen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4F	2	0	Ausrüstung und Waffen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4G	2	8	Portalschlüssel	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC4H	2	8	Feuerstabschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4I	2	8	Froststabschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4J	2	8	Beschwörungsstabschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4K	2	8	Blitzstabschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4L	2	8	Todeswolkenstabschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4M	2	8	Geschossstabschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4N	2	0	Eicheln	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4O	2	8	Schlüssel des Abwassergolems	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4P	2	8	Schlüssel zu Frennedans Zimmer	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4Q	2	20	Das Schwert des Ogers	0	1	1074059136	45		1/4/2/0/0/3		0,3,0,0,0,0,0	0,2,0,0
MISC4R	2	8	Haegans Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4S	2	8	Schlüssel zum Keller der Schattendiebe	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4T	2	11	Eintrittsbrief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4U	2	16	Embarls Dolch	0	1	51072	109		1/6/1/0/0/1		0,3,0,0,0,0,0	0,2,0,0
MISC4V	2	11	Mae'Vars Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4W	2	0	Edwins Dokumente	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4X	2	0	Lathanderstatuette	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4Y	2	1	Halskette des Talos	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC4Z	2	8	Schlüssel des Tiermeisters	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC50	12	0	Schädel	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC51	12	0	Haarlocke einer Nymphe	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC52	12	0	Kopf eines Lindwurms	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC53	12	0	Schale der Herrschaft über Wasserelementare	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
MISC54	1	43	Totes Kind	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC54	2	0	Totes Kind	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC55	1	48	Herzog Eltan	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC55	2	0	Herzog Eltan	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC56	12	0	Kaputte Waffe	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC57	12	0	Kaputter Schild	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC58	12	0	Kaputte Rüstung	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC59	12	0	Kaputte Gegenstände	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC5A	2	0	Teil der Dimensionsreißers	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5B	2	0	Teil der Dimensionsreißers	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5C	2	35	Dimensionsreißer	0	1	0	109			1/1/512/	0,0,0,0,0,0,0	0,0,0,0
MISC5D	2	0	Harfnervogel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5E	2	1	Harfneramulett	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5F	2	0	Renfelds Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5G	2	0	Exotische Fellrüstung	0	1	0	45	0:6:16;0:-2:4;0:-2:2;90:-10:0;91:-10:0;92:-30:0			0,9,0,0,0,0,0	0,0,0,0
MISC5H	2	0	Gurilbeeren	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5I	2	8	Am-Sis Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5J	2	37	Beweis der Unschuld	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC5K	2	0	Illithiumerz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5L	2	0	Männlein, der ausgestopfte Bär	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5M	2	0	Leiche des Leutnants	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5N	2	0	Roter Stofffetzen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5O	2	0	Silberne Pantalons	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5P	2	11	Lösegeldforderung	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5Q	2	0	Blut von Quallos Freund	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC5R	2	10	Der Ring der Liebenden	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5S	2	0	Hand	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC5T	2	26	Stecken des Schamanen	0	1	536870912	47		1/6/1/0/0/2	1/3/2048/	0,5,0,0,0,0,0	0,0,0,0
MISC5U	2	0	Montarons Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5V	2	0	Locke von Jaheiras Haar	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5W	2	1	Anhänger der Aufbewahrung	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC5X	2	1	Harfnernadel	0	1	0	109	37:5:0;29:100:1			0,0,0,0,0,0,0	0,0,0,0
MISC5Y	2	37	Jaheiras Botschaft	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC5Z	2	0	Dimensionsreißer	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC60	1	54	Spinnenkörper	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC60	2	0	Spinnenkörper	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC61	1	56	Weinflasche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC61	2	9	Weinflasche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC62	1	43	Tote Katze	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC62	2	0	Tote Katze	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC63	12	0	Kauspielzeug	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC64	12	0	Teleskop	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC65	1	48	Brages Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC65	2	0	Brages Leiche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC66	1	48	Nathens Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC66	2	0	Nathens Leiche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC67	1	48	Nathens Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC67	2	0	Nathens Leiche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC68	1	45	Abela, die Nymphe	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC68	2	0	Abela, die Nymphe	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC69	12	0	Helsharas Artefaktfragment	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC6A	2	11	Der Brief des Gerbers	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6B	2	0	Gong von Dennis' Mutter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6C	2	0	Gurilbeeren	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6D	2	0	Solikbeeren	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6E	2	0	Eichenrinde	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6F	2	37	Quataris' Geständnis	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6G	2	0	Büste Sunes	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6H	2	0	Mekraths Spiegel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6I	2	0	Anargs Kelch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6J	2	0	Golemkopf	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6K	2	0	Golemarm	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6L	2	0	Golemgehirn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6M	2	0	Dämonenherz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6N	2	34	Sonnenedelstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6O	2	34	Sonnenedelstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6P	2	0	Schattendrachen-Schlüsselstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6Q	2	0	Amuanas Knochen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6R	2	11	Brief für den Orden	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6S	2	0	Brocken Illithiumlegierung	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6T	2	34	Stein der Ebenen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6U	2	37	Firkraags Herausforderung	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6V	2	0	Geschmuggelte Lieferung	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6W	2	0	Holzpflock	0	10	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6X	2	0	Portaledelstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6Y	2	0	Nachahmerblut	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC6Z	2	34	Beljuril	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC70	12	0	Ithmeeras Statue	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC71	1	0	Delornas Zauberbuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC71	2	37	Delornas Zauberbuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC72	1	10	Die Klaue von Kazgaroth	0	1	0	124	0:1:0;33:-4:0;34:3:0;35:3:0;36:3:0;37:3:0;0:4:2;10:-2:0			0,0,0,0,0,0,0	0,0,0,2
MISC72	2	10	Die Klaue von Kazgaroth	0	1	0	124	0:1:0;33:-3:0;34:3:0;35:3:0;36:3:0;37:3:0;0:4:2;10:-2:0			0,0,0,0,0,0,0	0,0,0,2
MISC73	1	0	Das Horn von Kazgaroth	0	1	1077991296	108			30/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC73	2	0	Das Horn von Kazgaroth	0	1	1077991296	44			30/1/0/	0,0,0,0,0,0,0	0,0,0,2
MISC74	12	0	Kerze	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC75	12	16	Giftdolch +2	2	1	51072	108		1/4/1/2/2/1		0,3,0,0,0,0,0	0,0,0,0
MISC76	12	9	Traumtrank	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC77	12	0	Schädel von Kereph	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC78	1	11	Einladung	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC78	2	11	Einladung	0	1	0	45			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC79	1	48	Weibliche Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC79	2	0	Raissas Haut	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7A	2	0	Huhn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7B	2	0	Huhn	0	1	0	45			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC7C	2	11	Brief des Kontaktmanns	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7D	2	0	Barls Gegengift	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7E	2	0	Feenstaub	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7F	2	0	Ti'vaels Kopf	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7G	2	11	Jaheiras Botschaft für <CHARNAME>	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7H	2	37	Tagebuch der Umarhexe	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC7I	2	0	Leitfaden des Chaos	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7J	2	35	Aktivierungsstab	0	1	0	45		2/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
MISC7K	2	0	Cotirsos Kopf	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7L	2	0	Valygars Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7M	2	37	Corthalas Steuerschreiben	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7N	2	35	Stab der Blitze	0	1	1081237120	109			50/1/512/	0,0,9,0,0,0,0	64,0,0,0
MISC7O	2	11	Nachricht	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7P	2	37	Tombelthens Tagebuch (1. Hälfte)	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7Q	2	37	Tombelthens Tagebuch (2. Hälfte)	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7R	2	1	Mithrilmedaillon	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7S	2	11	Tombelthens Aufzeichnung	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7T	2	0	Mondhundstatuette	0	1	1616903104	109			1/3/2048/	0,0,0,0,0,0,0	0,0,0,0
MISC7U	2	0	Hundefleischeintopf	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC7V	2	0	Hundefleisch	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC7W	2	37	Lavoks Notizbuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7X	2	0	Kugel der Herrschaft	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC7Y	2	1	Sklavenhalsband	0	1	0	124				0,0,0,0,0,0,0	0,0,0,0
MISC7Z	2	0	Kohle	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC80	1	48	Männliche Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC80	2	0	Männliche Leiche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC81	12	0	Schädel von Kereph	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC82	12	0	Alte Rüstung	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC83	12	0	Schlüssel zum Flussstöpsel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC84	12	0	Boo	0	1	0	104			0/0/0/	0,0,0,0,0,0,0	0,0,0,0
MISC85	12	0	Mulaheys heiliges Symbol	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC86	1	39	Räuberskalp	0	10	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC86	2	0	Räuberskalp	0	10	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC87	12	0	Verseuchtes Eisen	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC88	1	10	Hasenpfote	0	1	0	104	0:2:0;33:2:0;34:2:0;35:2:0;36:2:0;37:2:0;91:10:0;92:10:0			0,0,0,0,0,0,0	0,0,0,0
MISC88	2	10	Hasenpfote	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
MISC89	1	1	Edwins Amulett	0	1	0	104	42:1:1;42:1:2;42:1:4;42:1:8;42:1:16;42:1:32;42:1:64;42:1:128;42:1:256			0,0,0,0,0,0,0	0,0,0,0
MISC89	2	1	Edwins Amulett	0	1	0	104	42:2:1;42:2:2;42:2:4;42:2:8;42:2:16;42:2:32;42:2:64;42:2:128;42:2:256			0,0,0,0,0,0,0	0,0,0,0
MISC8A	2	11	Nachricht	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8B	2	11	Nachricht	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8C	2	11	Morgenritual	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8D	2	11	Mittagsritual	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8E	2	11	Abendritual	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8F	2	37	Theater-Besitzurkunde	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8G	2	35	Rune der Einkerkerung	0	1	0	109			0/1/1536/	0,0,0,0,0,0,0	0,0,0,0
MISC8H	2	0	Silberdrachenblut	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISC8I	2	11	Nachricht aus Imnestal	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8J	2	4	Stiefel des Westens	0	1	0	109	169:0:7;6:1:0;101:0:78			0,0,0,0,0,0,0	0,0,0,0
MISC8K	2	0	Ihtafeers Kopf	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8L	2	1	Reif der Waukeen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8M	2	8	Schlüssel zur Gruft von Handelstreff	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8N	2	37	Isaeas Bilanz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8O	2	10	Isaeas Siegelring	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8P	2	37	Isaeas Sklavenkontrakt	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8Q	2	0	Kugel der Rebellen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8R	2	0	Falsches Rebellenherz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8S	2	0	Herz des Rebellen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8T	2	0	Cernds Kind	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8U	2	0	Silberklinge	0	1	0	364				0,0,0,0,0,0,0	0,0,0,0
MISC8V	2	0	Schlüsselstein für das Heim	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8W	2	0	Opal	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8X	2	0	Rubin	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8Y	2	0	Saphir	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC8Z	2	0	Kurtulmaks Kristallsplitter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC90	1	48	Chelaks Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC90	2	0	Chelaks Leiche	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC91	1	0	Weintrauben	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC91	2	0	Weintrauben	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
MISC92	12	0	Schalter für eine Maschine	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC93	12	0	Seltsamer Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC94	1	0	Schlägelkopf	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC94	2	0	Schlägelkopf	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC95	1	0	Schlägelgriff	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC95	2	0	Schlägelgriff	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC96	12	0	Peladan	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC97	1	56	De'Tranions Baalor-Bier	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC97	2	9	De'Tranions Baalor-Bier	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC98	1	9	Durlags Kelch	0	1	0	108			20/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC98	2	9	Blut von Quallos Freund	0	1	0	108			20/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC99	12	2	Plattenpanzer	0	1	1078722624	44			0/1/0/	0,12,0,0,0,0,0	0,0,0,0
MISC9A	2	0	Die Hand von Dace	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9B	2	0	Vampirfplock	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9C	2	37	Liums Tagebuch der heimtückischen Magie	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISC9D	2	0	Kopf eines Riesentrolls	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9E	2	0	Minotaurushorn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9F	2	0	Minotaurushorn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9G	2	0	Piratenhorn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9H	2	0	Nebs Kopf	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9I	2	11	Erstes Tagebuch von Jon Irenicus	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9J	2	11	Zweites Tagebuch von Jon Irenicus	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9K	2	11	Drittes Tagebuch von Jon Irenicus	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9L	2	37	Besitzurkunde für die Windspeerhügel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9M	2	0	Pfeife	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9N	2	1	Anhänger	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9O	2	26	Stecken	0	1	536870912	47		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
MISC9P	2	7	Helm	0	1	541851712	45				0,0,0,0,0,0,0	0,0,0,4
MISC9Q	2	20	Krummsäbel	0	1	313216	45		1/8/1/0/0/3		0,0,0,0,0,0,0	0,2,0,0
MISC9R	2	0	Lichtedelstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9S	2	1	Gedankenverstärker	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9T	2	0	Dracheneier	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9U	2	0	Phaeres gefälschte Dracheneier	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9V	2	0	Solaufeins gefälschte Dracheneier	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISC9W	2	32	Drow-Piwafwi	0	1	0	109	36:6:0			0,0,0,0,0,0,0	0,0,0,2
MISC9X	2	0	Kontrollstirnreif	0	1	0	109			2/1/512/	0,0,0,0,0,0,0	0,0,0,0
MISC9Y	2	9	Salzwassertrank	0	10	0	45			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISC9Z	2	0	Vergiftete Kaulquappen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCA1	2	0		0	1	0	41	166:90:1;98:10:2			0,0,0,0,0,0,0	0,0,0,0
MISCA2	2	0	Schwefelgift	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCA3	2	37	Buch der Rituale	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCA4	2	0	Trank der Eichhörnchengestalt	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCA5	2	11	Schriftrolle der Steinverformung	0	1	0	45			0/3/0/	0,0,0,0,0,0,0	0,0,0,0
MISCA6	2	7	Helm des Patrouillenanführers	0	1	537657408	45				0,0,0,0,0,0,0	0,0,0,0
MISCA7	2	0	Kuo-Toa-Blut	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCA8	2	0	Augenstiel eines Älteren Betrachters	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCA9	2	1	Sternenmedaillon	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAA	2	1	Goldener Stirnreif	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAB	2	0	Wasserkrug	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAC	2	0	Sonnenuhr	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAD	2	1	Sonnenmedaillon	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAE	2	1	Schwertmedaillon	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAF	2	0	Geknebelter Mann	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAG	2	0	Spiegel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAH	2	0	Stundenglas	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAI	2	4	Abgetragene Stiefel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAJ	2	0	Grinsender Schädel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAK	2	37	Nachricht des Hüters	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAL	2	0	Mithrilscheibe	0	10	0	44				0,0,0,0,0,0,0	0,0,0,0
MISCAM	2	8	Galvenas Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAN	2	1	Galvenas Medaillon	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAO	2	0	Gedankenschindergemälde	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAP	2	0	Erdkolossgemälde	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAQ	2	0	Trollgemälde	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAR	2	0	Dschinngemälde	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAS	2	0	Schlaftrank	0	10	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAT	2	0	Bierkrug	0	10	0	44				0,0,0,0,0,0,0	0,0,0,0
MISCAU	2	0	Heiliges Elfenwasser	0	5	0	45			1/1/512/	0,0,0,0,0,0,0	0,0,0,0
MISCAV	2	0	Goldener Schädel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCAW	2	0	Goldene Arm- und Beinknochen	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISCAX	2	0	Goldenes Bein	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISCAY	2	0	Goldener Torso	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISCAZ	2	0	Betrachterauge	0	10	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCB1	2	1	Rillifanes Talisman	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCB2	2	0	Goldener Kelch des Lebens	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCB3	2	0	Mondklinge	2	1	0	109				0,0,0,0,0,0,0	0,0,0,0
MISCB4	2	0	Kleine Frucht vom Baum des Lebens	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCB5	2	0	Träne Bhaals	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCB6	2	0	Träne Bhaals	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCB7	2	0	Träne Bhaals	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCB8	2	0	Träne Bhaals	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCB9	2	0	Träne Bhaals	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBA	2	0	Träne Bhaals	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBC	2	20	Schwarzschnitter +3	3	1	1074059136	109	169:0:43;169:0:1;169:0:0;169:0:36;98:5:3;101:0:24;101:0:5;101:0:23;101:0:106	1/8/1/3/3/3		0,6,0,0,0,0,0	0,2,0,0
MISCBD	2	0	Hundeknochen	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISCBE	2	0	Vergoldetes Seil	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBF	2	0	Jae'llat-Schlüsselstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBG	2	0	Deirex' Zahn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBH	2	34	Deirex' Edelsteine	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBI	2	0	Magisches Seil	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBJ	2	0	Qilues Gehirn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBK	2	0	Illithidenserum	0	10	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBL	2	0	Aeries Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBM	2	0	Anomens Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBN	2	0	Jaheiras Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBO	2	0	Viconias Leiche	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBP	2	0	Bodhis schwarzes Herz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBQ	2	0	Große Frucht vom Baum des Lebens	0	9	0	109			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
MISCBR	2	0	Steinharfe	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBS	2	0	Steinhorn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBT	2	0	Elfischer Priesterstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,2
MISCBU	2	0	Yoshimos Herz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBV	2	0	Ältestenhirnblut	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBW	2	11	Notizen des Sahuagin-Schreibers	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBX	2	11	Nachricht	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBY	2	0	Verdorbene Dracheneier	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCBZ	2	11	Tizzaks Aufzeichnung	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCCA	2	11	Demins Botschaft	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISCCB	2	0	Bronzene Unterhose	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
MISCCC	2	37	Nachricht	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
MISLEAD	2	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
MISTCD	2	0		3	1	0	32		1/10/3/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MISTHO	2	0	Schädel	3	1	0	32		1/8/2/0/0/8		0,0,0,0,0,0,0	0,0,0,0
MISTICE	1	0	Angreifen	3	1	0	32		1/8/2/0/0/8		0,0,0,0,0,0,0	0,0,0,0
MISTICE	2	0	Schädel	3	1	0	32		1/8/2/0/0/8		0,0,0,0,0,0,0	0,0,0,0
MISTPO	1	0	Angreifen	3	1	0	32		1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MISTPO	2	0	Angriff	3	1	0	32		1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MISTVA	2	0	Schädel	3	1	0	32		1/8/1/0/0/8		0,0,0,0,0,0,0	0,0,0,0
MISTVA2	1	0	Angreifen	3	1	0	32		1/4/2/0/2/3		0,0,0,0,0,0,0	0,0,0,0
MISTVA2	2	0	Schädel	3	1	0	32		1/4/2/0/2/3		0,0,0,0,0,0,0	0,0,0,0
MISTWA	2	0	Schädel	3	1	0	32		1/8/2/0/0/3		0,0,0,0,0,0,0	0,0,0,0
MONHP01	2	1		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
MONHP1	12	1		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
MONHP20	12	1		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
MONHP80	12	1		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
MORSWORD	12	20	Mordenkainens Schwert	5	1	0	104	101:0:25;173:100:0	1/4/5/4/4/3		0,0,0,0,0,0,0	0,0,0,0
MOUND	12	0		3	1	0	96		1/8/2/0/2/2		0,0,0,0,0,0,0	0,0,0,0
MOVE7	2	4	Die Pranken des Geparden	0	1	0	104	126:7:1			0,0,0,0,0,0,0	0,0,0,0
MOVRAT10	12	10	Ring	0	1	0	40	126:10:1			0,0,0,0,0,0,0	0,0,0,0
MUMGREW	2	0		0	1	3758096320	32		1/8/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
MUMMYW	2	0		0	1	3758096320	32		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
MYBOLT	2	15	Kurzschwert +1	0	1	1074059136	226		4/6/0/0/0/1		0,5,0,0,0,0,0	0,0,0,0
NEBDAG	2	16	Nebs widerlicher Schnitter +2	2	1	51084	108		1/4/1/2/2/1		0,3,0,0,0,0,0	0,2,0,0
NEBELT01	12	3	Adoys Gürtel	0	1	0	108	35:5:0			0,0,0,0,0,0,0	0,0,0,2
NEIRED	12	28	Ghulpranke	0	1	3758096383	32		1/2/1/-1/0/2		0,0,0,0,0,0,0	0,0,0,0
NERING01	1	10	Rilsas Ring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
NISHRUU	1	28		0	1	0	40		1/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
NISHRUU	2	28	Angriff	0	1	0	40		1/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
NOCIRC	2	10	Sanddiebring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
NOCIRCLE	1	10	Ring	0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
NOFEAR	2	10		0	1	0	32	101:0:24;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
NPARM	2	2	Jansens Abenteurerkleidung	0	1	4026007542	108	0:9:16;0:5:2;86:25:0;87:25:0;88:25:0;89:25:0			0,4,0,17,0,0,0	80,0,0,4
NPBOW	2	15	Bogen von Arvoreen +2	2	1	4223530944	238		4/6/0/0/2/1		0,6,0,0,0,0,0	0,0,0,4
NPCHAN	2	2	Familienrüstung der Corthalas	3	1	4158652379	108	0:2:16;0:2:8;0:-2:1;30:25:0;31:25:0;27:25:0;101:0:5;169:0:0;169:0:1;169:0:43			0,6,0,18,11,0,0	64,2,128,0
NPCLCK	2	32	Umhang des Hochwaldes +1	0	1	939524032	108	0:1:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,13,12,9,18,13,15	104,0,0,0
NPMISC1	2	7	Jansens Spektroskop	0	1	804782070	33554476	169:0:8;91:25:0;101:0:74		1/3/2560/	0,0,0,17,0,0,0	64,0,0,0
NPMISC2	2	6	Jansens Technohandschuhe	0	1	804782070	44	92:20:0;90:20:0			0,0,0,17,0,0,0	64,0,0,0
NPPLAT	2	2	Prunkharnisch der Firecams	1	1	4159700971	108	169:0:129;169:0:38;126:100:2;101:0:16;0:0:16;0:4:8;0:3:4;0:3:2;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0;101:0:157;101:0:154;101:0:158;101:0:109;101:0:175;169:0:13;169:0:144;169:0:145;101:0:40;169:0:41;101:0:126			0,15,2,0,16,17,18	80,0,0,0
NPRING01	2	10	Siegelring der de'Arnise	0	1	0	104	33:2:0;34:2:0;35:2:0;36:2:0;37:2:0;0:2:0;30:50:0			0,0,0,0,0,0,0	0,0,0,0
NPSHLD	2	12	Familienschild der Delryns	1	1	4160733154	108	0:2:0;28:30:0;30:30:0		3/3/2048/	0,14,0,0,0,0,13	64,0,0,4
NPSTAF	2	26	Stecken des Hochwaldes +2	2	1	939524032	110	98:12:3	1/6/1/2/2/2		0,13,12,9,18,13,15	104,0,0,0
NPSW01	2	19	Schwert von Arvoreen +2	2	1	4223530944	108	101:0:210;101:0:40;101:0:45;169:0:41;169:0:55	1/6/1/2/2/1		0,5,0,0,0,0,0	0,0,0,0
NPSW02	2	20	Yoshimos Katana +1	1	1	4156422103	108		1/10/1/1/1/3		0,6,0,0,0,0,0	64,20,0,7
NPSW03	2	20	Geheiligter Rächer +2	2	1	4159700971	110		1/10/1/2/2/3		0,5,12,0,0,17,18	64,0,0,40
NPSW04	2	20	Familienklinge der Corthalas	2	1	4154458075	108	0:2:8	1/10/1/2/2/3		0,17,0,18,14,16,0	64,2,128,0
NPSW05	2	19	Entropie +2	2	1	4294967168	108		1/6/1/2/2/1		0,4,0,0,0,0,0	127,223,255,255
NPSW06	2	19	Chaosklinge	2	1	4294967168	108		1/6/1/2/2/1		0,4,0,0,0,0,0	64,0,0,0
OBJRING	2	10	Ring	0	1	0	32	101:0:210;101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:216;101:0:45;101:0:154;101:0:106;101:0:23			0,0,0,0,0,0,0	0,0,0,0
OGRE	2	0	Schädel	1	1	0	96		1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
OGRE1	12	22	Angriff	1	1	3758096320	96		1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
OHAMUL13	1	1	Arkions Blutsteinamulett	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHAROW50	2	5	Pfeil +4	4	80	317312	108		2/6/1/0/4/4		0,0,0,0,0,0,0	0,0,0,0
OHBBLUN1	2	17	Marduuks Holzhammer +3	3	1	262144	108	44:1:0	1/6/1/3/3/2		0,5,0,0,0,0,0	0,0,0,0
OHBBOOK1	2	37	Das Notizbuch von Geldorf Blechschläger	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHBBOOK2	2	37	Thassks Tagebuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHBBOOK3	2	37	Bannors Tagebuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHBBOOK4	2	37	Dennatons Tagebuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHBBOOK5	2	37	Dennatons Tagebuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHBBOOK6	2	37	Dennatons Tagebuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHBBRAC1	2	6	Armschienen des Vollstreckers	0	1	4980736	108	44:20:1;15:-2:0			0,0,0,0,0,0,0	0,0,0,6
OHBBRVGR	2	0	Schädel	5	1	0	96		1/10/1/2/2/3		0,0,0,0,0,0,0	0,0,0,0
OHBBSLAY	2	0		5	1	0	864	83:0:55;83:0:297;83:0:283;101:0:210;169:0:0;101:0:45;169:0:55;169:0:53;101:0:216;169:0:43;83:0:4;83:0:9;83:0:14;83:0:19;83:0:26;83:0:34;101:0:211	1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
OHBCLCK1	2	32	Mantel des Leichnams	0	1	0	108	29:50:0;28:50:0;101:0:13;101:0:55;101:0:209;169:0:51			0,0,0,0,0,0,0	0,0,0,2
OHBCOM01	2	0	Gemahlenes Pilzholz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBCOM02	2	0	Stück des Brauers	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBCOM03	2	0	Lotuswurzel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBCOM04	2	0	Rattendreck	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBCOM05	2	0	Feder vom Flügel eines Planetars	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBCOM06	2	0	Wyrmzahn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBCOM07	2	0	Ei eines Aaskriechers	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBCOM08	2	0	Haut eines Ettins	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBCOM09	2	0	Rosenblütenblätter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBCOM10	2	0	Gemahlener Quarz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,64
OHBCOM11	2	0	Aufgelöster Gegenstand	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
OHBCOM12	2	0	Spiegelscherbe	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBDAGG1	2	16	Verzierter Dolch	2	1	51072	108		1/4/1/2/2/1		0,3,0,0,0,0,0	0,2,0,0
OHBDCORN	2	0	Angreifen	3	1	0	96		1/4/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
OHBDEVA	2	17	Streitkolben der Zerschlagung +2	5	1	0	104	169:0:59;101:0:216	1/6/3/3/3/2		0,10,0,0,0,0,0	0,0,0,0
OHBDEVA1	2	26	Zerschmetterndes Zepter	4	1	0	106		1/8/2/3/3/2		0,0,0,0,0,0,0	0,0,0,0
OHBDGELU	2	0	Speer	4	1	0	96		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
OHBDORMA	2	20	Krummsäbel	4	1	0	104		1/8/4/0/0/3		0,10,0,0,0,0,0	0,0,0,0
OHBDPITF	2	0	Angreifen	5	1	0	96		1/4/2/0/0/3		0,0,0,0,0,0,0	0,0,0,0
OHBDRAG1	2	0	Drachenklaue	5	1	0	96		1/6/2/12/0/3		0,0,0,0,0,0,0	0,0,0,0
OHBDRAKE	2	0	Drachenklaue	4	1	0	96		1/6/2/5/0/3		0,0,0,0,0,0,0	0,0,0,0
OHBDRKRG	2	10	Ring	0	1	0	96	169:0:145;169:0:144;169:0:145;101:0:109;101:0:158;101:0:157;101:0:154;169:0:13;101:0:175;101:0:175;169:0:129;101:0:39;101:0:217;169:0:130;169:0:14			0,0,0,0,0,0,0	0,0,0,2
OHBDTRAI	2	10		0	1	0	40	169:0:130;169:0:55;169:0:47;169:0:43;169:0:14;169:0:3;169:0:2;169:0:1;169:0:0;101:0:210;101:0:128;101:0:106;101:0:45;101:0:39;101:0:25;101:0:24;101:0:5;120:0:2;173:100:0			0,0,0,0,0,0,0	0,0,0,0
OHBETRAI	2	7		0	1	0	40	169:0:130;169:0:14;101:0:39;169:0:55;101:0:210;101:0:45;169:0:13;101:0:175;101:0:109;169:0:6;173:100:0;101:0:25;169:0:7;101:0:78;169:0:137;101:0:19;169:0:86			0,0,0,0,0,0,0	0,0,0,0
OHBEWWEI	2	0	Schädel	4	1	0	96		2/6/6/0/0/3		0,0,0,0,0,0,0	0,0,0,0
OHBGASIM	2	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
OHBGLOV1	2	6	Der Panzerhandschuh der Geflügelten	1	1	0	109	0:5:1;0:5:4;0:5:8			0,0,0,0,0,0,0	0,0,0,4
OHBGOL01	2	0	Angriff	4	1	0	96	101:0:217;101:0:175;101:0:39;173:100:0;101:0:25;101:0:106;101:0:5;101:0:109;101:0:23;101:0:24	1/10/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
OHBGOLAD	2	0	Angriff	4	1	0	96		1/10/4/0/0/2		0,0,0,0,0,0,0	0,0,0,0
OHBKEY01	2	8	Runenstein des Illithiden	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBKEY02	2	8	Schlüssel zum Aufenthaltsraum der Jäger	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBKEY03	2	8	Schlüssel des Wachhauptmanns	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBKEY05	2	8	Bransons Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBLUN50	2	17	Keule +1	1	1	262144	108		1/6/1/1/1/2		0,5,0,0,0,0,0	0,0,0,0
OHBLUN51	2	17	Keule +2	2	1	262144	108		1/6/1/2/2/2		0,5,0,0,0,0,0	0,0,0,0
OHBNAJIM	2	20	Krummsäbel	4	1	0	104		1/8/3/0/0/3		0,10,0,0,0,0,0	0,0,0,0
OHBNOSHU	2	2	Hochnasenuniform	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
OHBOLT50	2	31	Bolzen +4	4	80	1074059136	108		2/8/1/0/4/4		0,0,0,0,0,0,0	0,0,0,0
OHBPTN01	2	9	Trank der Rindenhaut	0	24	1078723520	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
OHBPTN02	2	0	Salbe der Senilen Seelenruhe	0	1	0	108				0,0,0,0,0,0,0	0,0,0,2
OHBPTN03	2	9	Das Gift des Brauers	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHBPTN04	2	9	Zeremonielles Bier	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHBPTN05	2	9	Gezzthemins Gift	0	1	0	109			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHBPTN06	2	9	Feldraks Gift	0	1	0	109			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHBPTN07	2	9	Bruder Ellraishs Gift	0	1	0	109			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHBPTN08	2	9	Weinessig	0	24	0	44				0,0,0,0,0,0,0	0,0,0,0
OHBPTN09	2	9	Destillierter Alkohol	0	24	0	44				0,0,0,0,0,0,0	0,0,0,0
OHBPTN10	2	9	Rattengift	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHBPTN11	2	9	Mykonidensuppe	0	5	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHBREW01	2	10	[Faulty]Schutzring gegen Böses	0	1	0	108			1/2/0/SPWI304	0,0,0,0,0,0,0	0,0,0,0
OHBREW02	2	29	[Faulty]Verderben des Abyss +4	4	1	541902720	110		1/6/1/4/4/1		0,5,0,0,0,0,0	0,2,0,0
OHBREW03	2	35	[Faulty]Stab der Irrgärten	0	1	7473152	109			1/1/512/SPWI813	0,0,0,0,0,0,0	64,0,0,2
OHBREW04	2	9	[Faulty]Sich windendes Wasser	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHBREW05	2	19	Drowbasla	3	1	1074059136	108		1/6/1/3/3/1		0,5,0,0,0,0,0	0,2,0,0
OHBREW06	2	0	Goldener Kalbsgötze	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
OHBRING1	2	10	Stannel Eibors Ring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHBRING2	2	10	Ring der Familie Dal	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHBSCRL	2	11	Schriftrolle der Seelenübertragung	0	1	1618108032	45			0/3/0/	0,0,0,0,0,0,0	64,0,0,0
OHBSCRL2	2	11	Schriftrolle der Seelenübertragung	0	1	1618108032	45			0/3/0/	0,0,0,0,0,0,0	64,0,0,0
OHBSCRL3	2	11	Gezzthemins Schriftrolle	0	1	1618108032	45			1/1/0/	0,0,0,0,0,0,0	64,0,0,0
OHBSHLD1	2	12	Kazrahs Schild +4	4	1	1615593536	44	0:5:0;29:50:0		1/3/2560/	0,12,0,0,0,0,0	0,0,0,4
OHBSTAF1	2	26	Stirvs Zähmer +2	2	1	536870912	110		1/6/1/2/2/2	1/3/2560/SPWI413	0,5,0,0,0,0,0	0,0,0,0
OHBWING	2	20	Dunkle Gerechtigkeit +5	5	1	33	366		1/10/1/5/5/3		0,14,0,0,0,0,0	0,0,0,0
OHBWING2	2	20	Dunkle Gerechtigkeit +5	10	1	0	878	169:0:55;169:0:14;169:0:129;169:0:43;169:0:1;169:0:0;169:0:36;169:0:13;169:0:59;169:0:47;169:0:3;169:0:2;169:0:41;0:10:0;101:0:5;101:0:24;101:0:39;101:0:40;101:0:45;101:0:93;101:0:109;101:0:128;101:0:157;101:0:175;101:0:185;101:0:210;101:0:211;101:0:213;101:0:216;166:100:0;101:0:76;101:0:217;101:0:23;101:0:106	1/10/1/1000/50/2		0,14,0,0,0,0,0	0,0,0,0
OHCHAN50	2	2	Schienenpanzer +2	0	1	1615593536	108	0:2:16;0:1:4;0:2:1;0:1:2			0,8,0,0,0,0,0	48,3,128,4
OHDACOR2	2	0	Achilleas Eicheln	0	1	0	109			100/3/2048/	0,0,0,0,0,0,0	0,0,0,0
OHDACORN	2	0	Achilleas Eicheln	0	1	0	109			100/0/2048/	0,0,0,0,0,0,0	0,0,0,0
OHDAPPLE	2	13	Silberner Apfel	0	10	0	44			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHDARMOR	2	2	Silberner Drachenschuppenpanzer	0	1	541851716	108	0:-2:16;0:3:8;0:1:4;0:1:2;166:15:0;6:-2:0			0,8,0,0,0,0,0	112,3,128,4
OHDART50	2	24	Wurfpfeil +2	2	80	51072	108		2/3/1/2/2/4		0,0,0,0,0,0,0	0,0,0,12
OHDART51	2	24	Wurfpfeil +3	3	80	51072	108		2/3/1/3/3/4		0,0,0,0,0,0,0	0,0,0,12
OHDCRYST	2	34	Purpurkristall	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHDGOLD	2	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
OHDHSWD	2	20	Heiliges Langschwert von Tyr +3	3	1	1074059179	108		1/8/1/3/3/3		0,6,0,0,0,0,0	0,2,0,0
OHDINK	2	0	Tinte und Sand	0	0	0	45				0,0,0,0,0,0,0	0,0,0,0
OHDJOUR	2	0	Das Tagebuch von Saemon Havarian	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHDMASK	2	7	Die Visage	0	1	541851716	44	54:1:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0;169:0:0;169:0:1;169:0:2;169:0:3;169:0:36;169:0:43;169:0:47;169:0:48;101:0:5;101:0:23;101:0:24;101:0:76;101:0:106;101:0:128		1/3/2560/OHDMASK;1/3/2560/SPWI506	0,0,0,0,0,0,0	0,0,0,4
OHDMHP1	2	1		0	1	0	40	173:100:78;101:0:246;101:0:241;101:0:210;101:0:165;101:0:76;101:0:39;101:0:23;101:0:211;101:0:238;101:0:134;101:0:209;101:0:55;101:0:5;101:0:216;101:0:3;101:0:24;101:0:43;101:0:135;101:0:217;101:0:13;101:0:209;101:0:45;101:0:25;169:0:55;101:0:109;169:0:13;169:0:1;169:0:14;101:0:213;101:0:128;101:0:175;101:0:185;101:0:134;101:0:106;101:0:93;101:0:78;101:0:38			0,0,0,0,0,0,0	0,0,0,0
OHDPOTN1	2	9	Hellsichtigkeitstrank	0	5	0	108			1/1/0/OHDPOTN1	0,0,0,0,0,0,0	0,0,0,0
OHDROD	2	35	Rute des Schattenschritts	0	1	0	108			5/1/0/SPSD02	0,0,0,0,0,0,0	0,0,0,2
OHDSCALE	2	0	Silberne Drachenschuppen	0	1	4	108				0,0,0,0,0,0,0	0,0,0,0
OHDSCRL	2	11	Telwyns Notiz	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHDSIGIL	2	1	Siegel des Tyr	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
OHDSUMS1	2	0	Winterbachs Beschwörungsstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHDSUMS2	2	0	Fils Beschwörungsstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHDSUMS3	2	0	Xachrimos' Beschwörungsstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHDSW03	2	20	Die Messingklinge +5	5	1	1615648640	620	30:50:0	1/4/2/5/5/3	1/3/2560/SPWI304	0,11,0,0,0,0,0	0,2,0,0
OHDSW2HA	2	20	Abyssklinge	3	1	1615648640	110	19:-1:0;15:1:0	1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
OHDSW2HB	2	20	Abyssklinge	3	1	1615648640	110	19:-1:0;15:1:0	1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
OHDSW2HC	2	20	Abyssklinge	3	1	1615648640	110	19:-1:0;15:1:0	1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
OHDSW2HD	2	20	Abyssklinge	3	1	1615648640	110	19:-1:0;15:1:0	1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
OHDWAND1	2	35	Stab des Glitzerstaubs	0	1	0	108			5/1/512/	0,0,9,0,0,0,0	0,0,0,2
OHHBAG	2	36	Dragomirs Ruhe	0	1	0	37				0,0,0,0,0,0,0	0,0,0,0
OHHBOOK	2	0	Die Geschichte vom Unbekannten Propheten	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHBOOK2	2	0	Vom Simulacrum und von der geistigen Klarheit	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHBOOKA	2	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHBOOKB	2	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHBOOKC	2	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHBOOKD	2	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHBOOKE	2	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHBOOKF	2	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHBOOKG	2	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHBOOKH	2	0	Verstaubtes Buch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHCASK	2	45	Leerer Sarg	0	0	0	65				0,0,0,0,0,0,0	0,0,0,0
OHHCASK2	2	45	Hexxats Sarg	0	0	0	65				0,0,0,0,0,0,0	0,0,0,0
OHHCASQ	2	0	Helm von Dragomir	0	1	2675965952	96				0,0,0,0,0,0,0	0,0,0,0
OHHCLAW	2	51	Die Klaue des Schwarzen Leoparden	0	1	0	5				0,0,0,0,0,0,0	0,0,0,0
OHHCLOAK	2	32	Umhang von Dragomir	0	1	2675965952	44	49:-2:0;44:-6:0;19:-2:0;15:-4:0;6:-4:0			0,0,0,0,0,0,0	0,0,0,0
OHHDAG01	2	16	Der Jadezahn +3	3	1	51072	108		1/4/1/3/3/1		0,3,0,0,0,0,0	0,2,0,0
OHHEXAM0	2	1	Hexxats Amulett	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
OHHEXAM1	2	1	Hexxats Amulett	0	1	0	104	98:6:3;173:100:0;169:0:0;169:0:1;169:0:6;169:0:7;169:0:13;169:0:14;169:0:36;169:0:43;169:0:59;169:0:137;101:0:3;101:0:5;101:0:23;101:0:24;101:0:25;101:0:39;101:0:78;101:0:93;101:0:106;101:0:109;101:0:175;101:0:216;101:0:217			0,0,0,0,0,0,0	0,0,0,0
OHHEXAM2	2	1	Hexxats Amulett	0	1	0	104	98:18:3;173:100:0;169:0:0;169:0:1;169:0:6;169:0:7;169:0:13;169:0:14;169:0:36;169:0:43;169:0:59;169:0:137;101:0:3;101:0:5;101:0:23;101:0:24;101:0:25;101:0:39;101:0:78;101:0:93;101:0:106;101:0:109;101:0:175;101:0:216;101:0:217			0,0,0,0,0,0,0	0,0,0,0
OHHEXAM3	2	1	Hexxats Amulett	0	1	0	104	98:-1:2;173:100:0;169:0:0;169:0:1;169:0:6;169:0:7;169:0:13;169:0:14;169:0:36;169:0:43;169:0:59;169:0:137;101:0:3;101:0:5;101:0:23;101:0:24;101:0:25;101:0:39;101:0:78;101:0:93;101:0:106;101:0:109;101:0:175;101:0:216;101:0:217			0,0,0,0,0,0,0	0,0,0,0
OHHEXAM4	2	1	Hexxats Amulett	0	1	0	40	173:100:78;169:0:1;169:0:13;169:0:14;169:0:55;101:0:3;101:0:5;101:0:13;101:0:23;101:0:24;101:0:25;101:0:38;101:0:39;101:0:43;101:0:45;101:0:55;101:0:76;101:0:78;101:0:93;101:0:106;101:0:109;101:0:128;101:0:134;101:0:135;101:0:165;101:0:175;101:0:185;101:0:209;101:0:210;101:0:211;101:0:213;101:0:216;101:0:217;101:0:238;101:0:241;101:0:246			0,0,0,0,0,0,0	0,0,0,0
OHHEXAM5	2	1	Hexxats Amulett	0	1	0	104	98:18:3;173:100:0;169:0:0;169:0:1;169:0:6;169:0:7;169:0:13;169:0:14;169:0:36;169:0:43;169:0:59;169:0:137;101:0:3;101:0:5;101:0:23;101:0:24;101:0:25;101:0:39;101:0:78;101:0:93;101:0:106;101:0:109;101:0:175;101:0:216;101:0:217			0,0,0,0,0,0,0	0,0,0,0
OHHEXAM9	2	1	Hexxats Amulett	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
OHHGMUM1	2	0		3	1	3758096320	96		1/8/3/0/3/2		0,0,0,0,0,0,0	0,0,0,0
OHHJOUR	2	0	Tagebuch von Umolex der Weitsichtigen	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHHKEY	2	8	Schlüssel der Hauptkrypta	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHHKORK	2	32	Korkorrans Kapuze	0	1	2675965952	44	49:-1:0;44:-5:0;15:-5:0;6:-3:0;33:-1:0;34:-1:0;35:-1:0;36:-1:0;37:-1:0;30:20:2			0,0,0,0,0,0,0	0,0,0,0
OHHOIL	2	0	Öllampe	0	5	4294967295	45				0,0,0,0,0,0,0	255,255,255,255
OHHONKEY	2	8	Schlüssel der Gelehrten	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHHPHREY	2	0	Seelenräuberdolch	0	1	51072	44		1/6/1/4/0/1		0,3,0,0,0,0,0	0,2,0,0
OHHPRISN	2	0	Helm der Verstrickung	0	1	2675965952	96				0,0,0,0,0,0,0	0,0,0,0
OHHROD	2	51	Eisenstab	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
OHHSCIM	2	20	Krummsäbel +1	1	1	313216	108		1/8/1/1/1/3		0,10,0,0,0,0,0	0,2,0,0
OHHSHROU	2	0	Leichentuch des Unbekannten	0	1	4294967295	37				0,0,0,0,0,0,0	255,255,255,255
OHHSILK	2	0	Ein Stück Seide	0	1	0	37				0,0,0,0,0,0,0	0,0,0,0
OHHSPID1	2	0	Angriff	0	1	3758096320	32		2/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
OHHSTAT1	2	0	Goldstatue	0	1	0	37				0,0,0,0,0,0,0	0,0,0,0
OHHSTATU	2	0	Goldstatue	0	1	0	37				0,0,0,0,0,0,0	0,0,0,0
OHHWRSW	2	20	Angriff	4	1	0	96		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
OHLEAT50	2	2	Lederharnisch +1	1	1	537133056	108	0:5:16;0:-2:4;0:-2:2;90:-10:0;91:-10:0;92:-10:0			0,6,0,0,0,0,0	48,0,0,4
OHLEAT51	2	2	Lederharnisch +2	2	1	537133056	108	0:4:16;0:-2:4;0:-2:2;90:-10:0;91:-10:0;92:-10:0			0,6,0,0,0,0,0	48,0,0,4
OHLEAT52	2	2	Lederharnisch +3	2	1	537133056	108	0:3:16;0:-2:4;0:-2:2;90:-10:0;91:-10:0;92:-10:0			0,6,0,0,0,0,0	48,0,0,4
OHLEAT53	2	2	Beschlagenes Lederwams +3	0	1	537133056	108	0:4:16;0:1:2;0:2:8;0:1:4			0,6,0,0,0,0,0	48,0,0,4
OHNAMUL1	2	1	Herdfeuer-Talisman	1	1	0	109				0,0,0,0,0,0,0	0,0,0,0
OHNAMUL2	2	1	Holzpferd-Halskette	0	1	0	108	0:2:0;33:2:0;34:2:0;35:2:0;36:2:0;37:2:0			0,0,0,0,0,0,0	0,0,0,2
OHNCASK	2	0	Hilfe des Halblings	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
OHNCAT	2	0	Getigerte Katze	0	10	0	97				0,0,0,0,0,0,0	0,0,0,0
OHNCOLL	2	0	Halsbandglocke	0	1	0	108			3/3/2560/	0,0,0,0,0,0,0	0,0,0,2
OHNDINGS	2	0	Dings	0	1	0	101				0,0,0,0,0,0,0	0,0,0,0
OHNFOOD	2	0	Katzenfutter	0	10	0	109			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHNHAIRB	2	0	Haarband	0	1	0	236				0,0,0,0,0,0,0	0,0,0,0
OHNHAMM1	2	21	Der Backstein +2	2	1	1615597568	108		2/4/1/3/2/4		0,9,0,0,0,0,0	0,2,0,0
OHNHELM1	2	7	Tayanischer Reif	0	1	1618108096	33554540				0,0,0,0,0,0,0	64,0,0,0
OHNHTUNI	2	0	Blutige Tunika von Hees	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHNKEY01	2	0	Ein Haufen Schutt	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
OHNKEY02	2	8	Schlüssel zu den Sklavenquartieren	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHNKEY03	2	8	Schlüssel zum Labor	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHNMBIRD	2	0	Mechanischer Vogel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHNNOTE1	2	11	Vertrag	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHNNOTE2	2	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHNNOTE3	2	37	Lannets Notizbuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHNNOTE4	2	37	Das Notizbuch von Fadell Eisenauge	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHNNOTE5	2	37	Tagebuch von Vicross	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHNPOTN1	2	9	Gründrachentrank	0	5	1078723520	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
OHNROBE1	2	2	Robe von Gevatter Hees	0	1	1618108102	108	0:-1:0			0,0,0,0,0,0,0	64,0,0,0
OHNROBE2	2	2	Robe der Hervorrufung	0	1	1618108096	108	27:20:0;28:20:0;29:20:0;30:20:0			0,0,0,0,0,0,0	64,0,0,0
OHNROBE3	2	2	Blindauges Tunika	0	1	1618739136	108	126:2:0;31:25:0		1/3/2560/	0,0,0,0,0,0,0	127,255,255,255
OHNSHLD1	2	12	Schild des Fyrus Khal +2	2	1	1615593536	44	0:3:0;27:10:0;28:10:0;29:10:0;30:10:0		1/3/2048/SPWI701	0,12,0,0,0,0,0	0,0,0,4
OHNSLNG1	2	18	Unbändige Schleuder +1	1	1	0	108		4/6/0/1/1/4		0,3,0,0,0,0,0	0,0,0,12
OHNSNAKE	2	0	Schädel	1	1	0	96		1/3/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
OHNTANK	2	9	Humpen von <CHARNAME>	0	1	0	44			3/3/2048/	0,0,0,0,0,0,0	0,0,0,2
OHNWAND1	2	35	Stab der Peitschen	0	1	1618108032	108			50/1/512/OHNWAND1	0,0,9,0,0,0,0	64,0,0,2
OHPLAT50	2	2	Plattenpanzer +2	0	1	1615593536	108	0:1:16;0:3:8			0,12,0,0,0,0,0	112,3,128,4
OHRAMUL1	2	1	Brosche der Wandernden Klingen	0	1	0	44				0,0,0,0,0,0,0	0,0,0,2
OHRASH	2	0	Häufchen Asche	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
OHRAX1H1	2	25	Hojars Ruhm +1	1	1	541906816	108		1/8/1/1/1/3		0,10,0,0,0,0,0	0,2,0,0
OHRAXE01	2	25	Zwergen-Spitzhacke +1	1	1	541906816	108		1/4/2/1/1/1		0,7,0,0,0,0,0	0,2,0,0
OHRBELT1	2	3	Ochsenschwanz-Gürtel	0	1	0	108	0:4:2;6:-2:0			0,0,0,0,0,0,0	0,0,0,2
OHRBELT2	2	3	Gürtel der geringeren Unverwundbarkeit	0	1	0	44			1/3/2560/SPWI406	0,0,0,0,0,0,0	0,0,0,2
OHRBOOK1	2	0	Alorgoths Tagebuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHRBOOK2	2	0	Tagebuch von Borgin Tiefstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHRBOOT1	2	4	Nachtwandler	0	1	0	108	169:0:129;83:0:319;169:0:144;83:0:319;169:0:145;83:0:319;101:0:154;101:0:157;101:0:158		3/3/2560/SPWI505	0,0,0,0,0,0,0	0,0,0,0
OHRBRAC1	2	6	Handschuhe von Aln Zekk	0	1	0	108				0,0,0,0,0,0,0	0,0,0,6
OHRCLCK1	2	32	Kapuze der Sterne	0	1	0	108			1/3/2048/SPWI325	0,0,0,0,0,0,0	0,0,0,2
OHRCLCK2	2	32	Umhang der Treffsicherheit	0	1	0	108				0,0,0,0,0,0,0	0,0,0,2
OHRCLCK3	2	32	Umhang der Buße	0	1	0	108			50/1/0/SPPR111	0,0,0,0,0,0,0	0,0,0,2
OHRCLCK4	2	32	Umhang des Dunklen Mondes	0	1	0	108	0:2:0;101:0:74;169:0:8		3/3/2048/SPWI606	0,0,0,0,0,0,0	0,0,0,2
OHREAVER	2	20	Ir'revrykal +5	5	1	1617952716	110	169:0:43;169:0:1;169:0:0;101:0:5	1/10/1/5/5/3		0,14,0,0,0,0,0	64,0,0,0
OHREYEB	2	7	Augen des Betrachters	1	1	541851712	108	0:1:0		3/3/2560/OHREYEB1;3/3/3584/OHREYEB2;3/3/3584/OHREYEB3	0,0,0,0,0,0,0	0,0,0,6
OHRGEM01	2	34	Schattenjuwel	0	20	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHRGROG	2	0	Murgrimas Spezialgrog	0	1	0	37				0,0,0,0,0,0,0	0,0,0,0
OHRHELM1	2	7	Stirnband der Frommen	0	1	3623878625	33554540	169:0:47;169:0:2;101:0:128;169:0:3		1/3/2048/SPPR513	0,0,0,0,0,0,0	64,0,0,0
OHRING12	1	10	Nemphres Onyxring	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHRING16	1	10	Angels Engelshautring	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHRINGWI	2	10	Ring der Vielfalt	0	1	1618108096	108	42:1:16;42:1:32;42:1:64			0,0,0,0,0,0,0	64,0,0,2
OHRKEY01	2	8	Tempelschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHRKEY02	2	8	Prunkvoller Schlüssel	0	1	0	37				0,0,0,0,0,0,0	0,0,0,0
OHRKEY03	2	8	Gehegeschlüssel	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHRNOT01	2	37	Papierschnipsel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHRNOT02	2	0	Nachricht	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHRNOT03	2	37	Zerrissene Karte	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
OHRPAMPH	2	37	Abgegriffener Zettel	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHRRING1	2	10	Ring der Verdopplung	0	1	0	108	0:1:2		3/3/2048/	0,0,0,0,0,0,0	0,0,0,2
OHRRING2	2	10	Ring	9	1	0	96	101:0:12			0,0,0,0,0,0,0	0,0,0,0
OHRROPE1	2	0	Seil	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
OHRSALT	2	0	Felssalz	0	1	0	101				0,0,0,0,0,0,0	0,0,0,0
OHRSCRL1	2	0	Stein des Sehens	0	0	0	44			1/3/2560/SPPR505	0,0,0,0,0,0,0	0,0,0,2
OHRSLNG1	2	18	Wolfsschleuder +2	2	1	0	108		4/0/0/2/2/4		0,3,0,0,0,0,0	0,0,0,12
OHRSW1H1	2	20	Falkenblick +2	2	1	313216	108	15:1:0	1/8/1/2/2/3		0,10,0,0,0,0,0	0,2,0,0
OHRWHEEL	2	0	Rad der Vernichtung	5	1	0	108			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
OHRWILC1	2	28	Angriff	1	1	0	96		1/6/1/1/1/3		0,0,0,0,0,0,0	0,0,0,0
OHRWILC2	2	28	Angriff	2	1	0	96		1/6/1/2/2/3		0,0,0,0,0,0,0	0,0,0,0
OHRWILC3	2	28	Angriff	3	1	0	96		1/6/1/3/3/3		0,0,0,0,0,0,0	0,0,0,0
OHRWILC4	2	28	Angriff	4	1	0	96		1/6/1/4/4/3		0,0,0,0,0,0,0	0,0,0,0
OHRWILC5	2	28	Angriff	5	1	0	96		1/6/1/5/5/3		0,0,0,0,0,0,0	0,0,0,0
OHRWILT1	2	28	Angriff	1	1	0	96		1/10/1/1/1/1		0,0,0,0,0,0,0	0,0,0,0
OHRWILT2	2	28	Angriff	2	1	0	96		1/10/1/2/2/1		0,0,0,0,0,0,0	0,0,0,0
OHRWILT3	2	28	Angriff	3	1	0	96		1/10/1/3/3/1		0,0,0,0,0,0,0	0,0,0,0
OHRWILT4	2	28	Angriff	4	1	0	96		1/10/1/4/4/1		0,0,0,0,0,0,0	0,0,0,0
OHRWILT5	2	28	Angriff	5	1	0	96		1/10/1/5/5/1		0,0,0,0,0,0,0	0,0,0,0
OHSHLD50	2	12	Tartsche +2	0	1	537133056	108	0:3:0;0:-2:2;0:-2:4			0,4,0,0,0,0,0	0,0,0,4
OHSHLD51	2	12	Tartsche +3	0	1	537133056	108	0:4:0;0:-2:2;0:-2:4			0,4,0,0,0,0,0	0,0,0,4
OHSW1H51	2	19	Wakizashi +2	2	1	1074059136	108		1/8/1/2/2/1		0,5,0,0,0,0,0	0,2,0,0
OHSW1H52	2	19	Wakizashi +3	3	1	1074059136	108		1/8/1/3/3/1		0,5,0,0,0,0,0	0,2,0,0
OHSW1H53	2	20	Ninjatō +2	2	1	1074059136	108		1/8/1/2/2/3		0,6,0,0,0,0,0	0,2,0,0
OHSW1H54	2	20	Ninjatō +3	3	1	1074059136	108		1/8/1/3/3/3		0,6,0,0,0,0,0	0,2,0,0
OHSW1H55	2	20	Krummsäbel +2	2	1	313216	108		1/8/1/2/2/3		0,10,0,0,0,0,0	0,2,0,0
OHTEMPUS	2	10	Heiliges Symbol des Tempus	0	1	1618950224	108	62:1:32;62:1:64;166:5:0;44:1:0			0,0,0,0,0,0,0	64,0,0,0
OOZEGR1	12	0	Kaputter Schild	0	1	3758096320	32		2/8/2/0/0/4		0,0,0,0,0,0,0	0,0,0,0
OTYUGH	2	28	Angriff	3	1	0	104		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
P1-10	1	0	Angreifen	0	1	0	32		1/10/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-10	2	0	Schädel	0	1	0	32		1/10/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-12	1	0	Angreifen	0	1	0	32		1/12/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-12	2	0	Schädel	0	1	0	32		1/12/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-2	1	0	Angreifen	0	1	0	32		1/2/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-2	2	0	Schädel	0	1	0	32		1/2/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-20	1	0	Angreifen	0	1	0	32		1/20/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-20	2	0	Schädel	0	1	0	32		1/20/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-2P	2	0	Schädel	3	1	0	96		1/2/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-3	1	0	Angreifen	0	1	0	32		1/3/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-3	2	0	Schädel	0	1	0	32		1/3/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-4	12	0	Angriff	0	1	0	32		1/4/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-6	1	0	Angreifen	0	1	0	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-6	2	0	Schädel	0	1	0	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-8	12	0	Angriff	0	1	0	32		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P1-8M1	2	0	Angriff	1	1	0	96		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P2-16	1	0	Angreifen	0	1	0	32		1/8/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P2-16	2	0	Schädel	0	1	0	32		1/8/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P2-8	2	0	Schädel	0	1	0	32		1/4/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P3-12M4	1	0		4	1	0	96		1/4/3/0/0/1		0,0,0,0,0,0,0	0,0,0,0
P3-12M4	2	0	Angriff	4	1	0	96		1/4/3/0/0/1		0,0,0,0,0,0,0	0,0,0,0
PALHELM	12	7	Helm des Edlen +1	0	1	541851712	108	0:2:0;6:1:0			0,0,0,0,0,0,0	0,0,0,4
PALPLAT	2	2	Rüstung des Hirsches +3	3	1	1615593536	108	0:-2:16;0:4:8;0:3:4;0:3:2			0,15,0,0,0,0,0	112,3,128,4
PALRING	2	10	Ring	0	1	0	32	101:0:210;101:0:217;101:0:175;101:0:24;101:0:39;101:0:128;101:0:3;101:0:5;101:0:109;101:0:55;101:0:216;101:0:45;101:0:154;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
PARABASI	12	0		0	1	3758096320	32		2/2/0/0/0/2		0,0,0,0,0,0,0	0,0,0,0
PARACARR	12	0	Ghulpranke	0	1	3758096320	32		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
PARAGHAS	12	0	Ghulgriff	0	1	3758096320	32		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
PARAGHOU	12	0	Ghulgriff	0	1	3758096320	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
PHANBLAD	12	20	Phantomklinge	3	1	0	96		1/10/1/3/3/3		0,0,0,0,0,0,0	0,0,0,0
PHSPID	12	28	Ghulpranke	0	1	3758096383	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
PLANETAR	1	20		3	1	0	104		1/10/2/3/3/3		0,0,0,0,0,0,0	0,0,0,0
PLANETAR	2	20	Silberschwert	3	1	0	104		1/10/2/3/3/3		0,0,0,0,0,0,0	0,0,0,0
PLAT01	12	2	Plattenpanzer	0	1	1615593536	44	0:3:16;0:3:8			0,12,0,0,0,0,0	112,3,128,4
PLAT02	12	2	Fallorains Panzer +1	0	1	1615593536	108	0:2:16;0:3:8			0,11,0,0,0,0,0	112,3,128,4
PLAT02J	2	0	Ka'rashurs Herz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLAT04	12	2	Prunkharnisch	0	1	1615593536	44	0:1:16;0:4:8;0:3:4;0:3:2			0,15,0,0,0,0,0	112,3,128,4
PLAT05	12	2	Panzer der Finsternis +1	0	1	1615593536	108	0:0:16;0:4:8;0:3:4;0:3:2			0,15,0,0,0,0,0	112,3,128,4
PLAT06	12	2	Ankheg-Plattenpanzer	0	1	541851712	44	0:1:16;0:3:8;0:1:4;0:1:2			0,8,0,0,0,0,0	112,3,128,4
PLAT07	1	2	Plattenpanzer	0	1	1615593536	32	0:3:16;0:3:8			0,0,0,0,0,0,0	112,3,128,4
PLAT07	2	2	Plattenpanzer	0	1	1615593536	32	0:3:16;0:3:8			0,12,0,0,0,0,0	112,3,128,4
PLAT08	1	2	Die praktische Verteidigung +3	0	1	1615593536	108	0:0:16;0:3:8			0,11,0,0,0,0,0	112,3,128,4
PLAT08	2	2	Plattenpanzer	0	1	1615593536	108	0:0:16;0:3:8			0,12,0,0,0,0,0	112,3,128,4
PLAT09	2	2	Mithril-Feldharnisch +2	0	1	1615593536	108	0:1:16;0:4:8;0:3:4;0:3:2			0,15,0,0,0,0,0	112,3,128,4
PLAT10	2	2	Plattenpanzer +1	0	1	1615593536	108	0:2:16;0:3:8			0,12,0,0,0,0,0	112,3,128,4
PLAT11	2	2	Delvers Plattenpanzer +2	1	1	1615593536	108	0:1:16;0:3:8;37:2:0			0,12,0,0,0,0,0	112,3,128,4
PLAT12	2	2	Verdammnis-Plattenpanzer +3	3	1	1615593536	108	0:0:16;0:3:8			0,12,0,0,0,0,0	112,3,128,4
PLAT13	2	2	Gorgonen-Plattenpanzer +4	4	1	1615593536	108	0:-1:16;0:6:8;27:15:0;30:15:0			0,12,0,0,0,0,0	112,3,128,4
PLAT14	2	2	Prunkharnisch +1	0	1	1615593536	108	0:0:16;0:4:8;0:3:4;0:3:2			0,15,0,0,0,0,0	112,3,128,4
PLAT15	2	2	Stolz der Legion +2	2	1	1615593536	108	0:-1:16;0:4:8;0:3:4;0:3:2			0,15,0,0,0,0,0	112,3,128,4
PLAT16	2	2	Rüstung des Hirsches +3	3	1	1615593536	108	0:-2:16;0:4:8;0:3:4;0:3:2			0,15,0,0,0,0,0	112,3,128,4
PLAT17	2	2	T'rachies Plattenpanzer +5	5	1	1615593536	124	0:-2:16;0:3:8;126:-1:0;6:-5:0;10:-2:0			0,12,0,0,0,0,0	112,3,128,4
PLAT18	2	2	Roter Drachenschuppenpanzer	0	1	541851712	108	0:-1:16;0:3:8;0:1:4;0:1:2;30:50:0			0,8,0,0,0,0,0	112,3,128,4
PLAT19	2	2	Prunkharnisch +2	2	1	1615593536	108	0:-1:16;0:4:8;0:3:4;0:3:2			0,15,0,0,0,0,0	112,3,128,4
PLAT20	2	2	Blauer Drachenplattenpanzer	2	1	541851712	108	0:-1:16;0:4:8;0:3:4;0:3:2;29:90:0			0,15,0,0,0,0,0	112,227,128,4
PLAT21	2	2	Enkidus Prunkharnisch +3	3	1	1615593536	108	0:-2:16;0:4:8;0:3:4;0:3:2;166:5:0			0,15,0,0,0,0,0	112,3,128,4
PLAT22	2	2	Shuruppaks Prunkharnisch	3	1	1615593536	108	0:-2:16;0:4:8;0:3:4;0:3:2;15:1:0;30:20:0			0,12,0,0,0,0,0	112,3,128,4
PLAT23	2	2	Ritterrüstung +2	2	1	1615593536	108	0:-1:16;0:4:8;0:3:4;0:3:2			0,15,0,0,0,0,0	112,3,128,4
PLAT24	1	2	Das Magma-Bollwerk +2	0	1	1615593536	108	0:1:16;0:3:8			0,12,0,0,0,0,0	112,3,128,4
PLAT98	1	2	Plattenpanzer	0	1	1615593536	32	0:3:16;0:3:8			0,12,0,0,0,0,0	0,0,0,0
PLAT98	2	2	Plattenpanzer	0	1	1615593536	96	0:3:16;0:3:8			0,12,0,0,0,0,0	0,0,0,0
PLAT99	12	2	Plattenpanzer	0	1	1615593536	44	0:3:16;0:3:8		0/1/0/	0,12,0,0,0,0,0	0,0,0,0
PLOT01A	2	11	Ritual-Schriftrolle	0	1	0	45			0/1/0/SPIN593	0,0,0,0,0,0,0	0,0,0,0
PLOT01B	2	0	Stein des Hüters	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01C	2	37	Zerfleddertes Pergament	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01D	2	37	Zerfleddertes Pergament	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01E	2	37	Zerfleddertes Pergament	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01F	2	0	Kerze	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01G	2	0	Heiliges Buch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01H	2	0	Glocke	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01I	2	0	Geschichte des Eingekerkerten	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01J	2	0	Schlüsselstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01K	2	0	Schlüsselstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01L	2	0	Zunderschachtel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01M	2	37	Handgeschriebene Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01N	2	37	Gekritzelte Notiz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01O	2	8	Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT01P	2	4	Alte Hausschuhe	0	1	0	45	28:25:0			0,0,0,0,0,0,0	0,0,0,0
PLOT01Q	2	11	Helms Schriftrolle	0	1	0	45			0/1/0/SPIN592	0,0,0,0,0,0,0	0,0,0,0
PLOT02A	2	35	Strahlendes Zepter	0	1	0	47				0,5,0,0,0,0,0	0,0,0,0
PLOT02B	2	35	Strahlendes Zepter	0	1	0	47				0,5,0,0,0,0,0	0,0,0,0
PLOT02C	2	34	Zepter-Edelstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT02D	2	34	Zepter-Edelstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT02E	2	34	Zepter-Edelstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT02F	2	37	Tagebuch des Verrückten	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT02G	2	37	Tagebuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT02H	2	0	Schicksalskarten	0	1	0	108				0,0,0,0,0,0,0	0,0,0,2
PLOT02I	2	0	Tahazzars Herz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT02J	2	0	Ka'rashurs Herz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT03A	2	35	Luftzepter	0	1	0	47				0,5,0,0,0,0,0	0,0,0,0
PLOT03B	2	35	Feuerzepter	0	1	0	47				0,5,0,0,0,0,0	0,0,0,0
PLOT03C	2	35	Schleimzepter	0	1	0	47				0,5,0,0,0,0,0	0,0,0,0
PLOT03D	2	35	Eiszepter	0	1	0	47				0,5,0,0,0,0,0	0,0,0,0
PLOT03E	2	8	Portalschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT03F	2	37	Notiz aus der Luftbibliothek	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT03G	2	37	Notiz aus der Feuerbibliothek	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT03H	2	37	Notiz aus der Schleimbibliothek	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT03I	2	37	Notiz aus der Eisbibliothek	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT03K	2	8	Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT04A	2	0	Blaues Öl	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT04B	2	0	Rotes Öl	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT04C	2	0	Violettes Öl	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT04D	2	0	Kristallschlägel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT04E	2	37	Tagebuch von Carstons Lehrling	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT04F	2	0	Feuerstein und Zunder	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT04G	2	0	Illithidenzepter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT04H	2	0	Illithidenzepter	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT04I	2	35	Illithidenzepter	0	1	0	109				0,0,0,0,0,0,0	0,0,0,0
PLOT04J	2	37	Carstons Tagebuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT05A	2	8	Schlüssel des Herzens	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT05B	2	8	Schlüssel des Verstandes	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT05C	2	8	Schlüssel des Geistes	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT05D	2	0	Schädel des Kriegers	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT16A	2	37	Steckbrief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
PLOT16B	2	37	Nachricht	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
PLOT17A	2	8	Klosterpfortenschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT17B	2	8	Friedhofsschlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLOT18A	2	37	Lazarus' Teleportationszauber	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
PLOT18B	2	37	Lazarus' Zauberbuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
PLYBASS	2	28	Angriff	6	1	0	16785512		2/2/0/0/32767/1		0,0,0,0,0,0,0	0,0,0,0
PLYBEAR1	1	28	Angreifen	1	1	0	16777320	126:130:5	1/6/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYBEAR1	2	28	Angriff	1	1	0	16785512	126:130:5	1/6/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYBEAR2	1	28	Angreifen	1	1	0	16777320	126:130:5	1/6/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYBEAR2	2	28	Angriff	1	1	0	16785512	126:130:5	1/6/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYFIST	12	28	Angriff	1	1	0	104		1/2/1/1/0/2		0,0,0,0,0,0,0	0,0,0,0
PLYFLIND	1	30	Hellebarde +1	3	1	0	16777322	126:130:5	1/10/1/1/1/7		0,0,0,0,0,0,0	0,0,0,0
PLYFLIND	2	30	Hellebarde +1	3	1	0	16785514	126:130:5	1/10/1/1/1/7		0,0,0,0,0,0,0	0,0,0,0
PLYJELLO	2	28	Angriff	3	1	0	16785512	0:4:0	1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
PLYJELLY	1	28	Angriff	3	1	0	16777320	173:100:0;101:0:106;101:0:23;101:0:55;101:0:109;101:0:5;101:0:3;101:0:128;101:0:134;101:0:93;101:0:39;101:0:25;101:0:24;101:0:175;101:0:217;101:0:216;101:0:210;101:0:45;120:0:2;126:200:5	2/4/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
PLYJELLY	2	28	Angriff	3	1	0	16785512	173:100:0;101:0:106;101:0:23;101:0:55;101:0:109;101:0:5;101:0:3;101:0:128;101:0:134;101:0:93;101:0:39;101:0:25;101:0:24;101:0:175;101:0:217;101:0:216;101:0:210;101:0:45;120:0:2;126:200:5	2/4/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
PLYMSTAR	1	28	Morgenstern	1	1	0	16777324	126:130:5	1/6/4/1/0/2		0,11,0,0,0,0,0	0,0,0,0
PLYMSTAR	2	28	Morgenstern	1	1	0	16785452	126:130:5	1/6/4/1/0/2		0,11,0,0,0,0,0	0,0,0,0
PLYSALA	1	29	Speer	3	1	0	16777322	126:160:5	1/8/1/3/1/1		0,5,0,0,0,0,0	0,0,0,0
PLYSALA	2	29	Speer	3	1	0	16785514	126:160:5	1/8/1/3/1/1		0,5,0,0,0,0,0	0,0,0,0
PLYSPID	1	28	Angriff	1	1	0	16777320	126:160:5;83:0:319	1/4/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYSPID	2	28	Angriff	1	1	0	16785512	83:0:319;126:160:5	1/4/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYSPID2	1	28	Angriff	1	1	0	16777320	83:0:319	1/6/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYSPID2	2	28	Angriff	1	1	0	16785512	83:0:319	1/6/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYTROLL	2	28	Angriff	2	1	0	16785512	101:0:210;101:0:217;101:0:175;126:11:1;98:1:2;101:0:39;101:0:109;101:0:45	1/10/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
PLYWOLF1	1	28	Angreifen	1	1	0	16777320	126:150:5	1/8/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYWOLF1	2	28	Angriff	1	1	0	16785512	126:150:5	1/8/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYWOLF2	2	28	Angriff	1	1	0	16785512		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYWYVRN	1	28	Angreifen	2	1	0	16777320	169:0:13;169:0:41;169:0:59;169:0:129;169:0:144;169:0:145;101:0:40;101:0:109;101:0:154;101:0:157;101:0:158;101:0:175;101:0:216	1/6/1/2/0/1		0,0,0,0,0,0,0	0,0,0,0
PLYWYVRN	2	28	Angriff	2	1	0	16785512	169:0:13;169:0:41;169:0:59;169:0:144;169:0:145;83:0:259;83:0:319;101:0:40;101:0:109;101:0:154;101:0:158;101:0:175;101:0:216	1/6/1/2/0/1		0,0,0,0,0,0,0	0,0,0,0
POISA	12	0		0	1	3758096320	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
POISF	12	0	Ghulpranke	0	1	3758096383	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
POISK	12	0	Ghulpranke	0	1	3758096320	32		1/8/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
POISSPID	12	0		0	1	3758096320	32		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
POLYCARR	2	28	Angriff	3	1	0	104	0:4:0	1/6/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
POLYOCHR	2	28		0	1	3758096320	32		2/4/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
POLYRAT	2	28	Angriff	3	1	0	16785512	0:4:0	1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
POO	2	1	Wunschhandlung	0	1	0	45	49:3:1			0,0,0,0,0,0,0	0,0,0,0
POTN02	12	9	Feuerschutztrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN03	12	9	Trank der Hügelriesenstärke	0	24	1078723520	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN04	12	9	Trank der Frostriesenstärke	0	24	1078723520	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN05	12	9	Trank der Feuerriesenstärke	0	24	1078723520	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN06	12	9	Trank der Wolkenriesenstärke	0	24	1078723520	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN07	12	9	Trank der Sturmriesenstärke	0	24	1078723520	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN08	12	9	Heiltrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
POTN09	12	9	Heldentrank	0	24	1078723520	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN10	12	9	Unsichtbarkeitstrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN11	12	9	Unverwundbarkeitstrank	0	24	1078723520	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN12	12	9	Trank der Steinriesenstärke	0	24	1078723520	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN13	12	9	Brandöl	0	24	0	108			1/1/512/	0,0,0,0,0,0,0	0,0,0,2
POTN14	12	9	Schnelligkeitsöl	0	24	536870912	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN15	12	9	Roter Trank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN16	12	9	Violetter Trank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN17	12	9	Heilungselixier	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
POTN18	12	9	Absorptionstrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN19	12	9	Wendigkeitstrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN20	12	9	Gegengift	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
POTN21	12	9	Trank der Klarheit	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN22	12	9	Kälteschutztrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN23	12	9	Schnelligkeitsöl	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN24	12	9	Abwehrtrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN25	12	9	Heiltrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
POTN26	12	9	Explosionstrank	0	24	0	108			1/1/512/	0,0,0,0,0,0,0	0,0,0,2
POTN27	12	9	Trank des Feuerodems	0	24	0	108			1/1/512/	0,0,0,0,0,0,0	0,0,0,2
POTN28	12	9	Trank der Lebenskraft	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN29	12	9	Trank der Schöpferkraft	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN30	12	9	Infravisionstrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN31	12	9	Isolationstrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN32	12	9	Gegengift	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
POTN33	12	9	Magieabwehrtrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN34	12	9	Magiewiderstandstrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN35	12	9	Trank des Magieschildes	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN36	12	9	Trank der Meisterdiebeskunst	0	24	1614085504	108			1/1/0/	0,0,0,0,0,0,0	64,0,0,2
POTN37	12	9	Konzentrationstrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN38	12	9	Trank der Spiegelaugen	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN39	12	9	Wahrnehmungstrank	0	24	1077214656	108			1/1/0/	0,0,0,0,0,0,0	64,0,0,2
POTN40	12	9	Unverwundbarkeitstrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN41	12	9	Trank der Macht	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN42	12	9	Regenerationstrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN43	12	9	Trank der Einsicht	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN44	12	9	Trank der Stärke	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN45	12	9	Trank der Freiheit	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN46	12	9	Trank der Steinform	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN47	1	9	Mareks Gegengift	0	1	0	109			10/1/0/	0,0,0,0,0,0,0	0,0,0,0
POTN47	2	9	Mareks Gegengift	0	1	0	108			10/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN48	12	9	Fläschchen mit geheimnisvoller Flüssigkeit	0	1	0	44			1/1/0/	0,0,0,0,0,0,0	0,0,0,2
POTN52	12	9	Konzentrierter Heiltrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
POTN53	2	0	Doug Drealers Trank	0	1	0	109				0,0,0,0,0,0,0	0,0,0,2
POTN54	2	0	Leeres Trankfläschchen	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
POTN55	2	9	Extrastarker Heiltrank	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
POTN56	2	9	Trank der Frostriesenstärke für Schurken	0	24	1614085504	108			1/1/0/	0,0,0,0,0,0,0	248,3,128,58
POTN99	1	9	Blendpulver	0	24	0	104			1/1/512/	0,0,0,0,0,0,0	0,0,0,2
POTNMARE	12	9	Mareks Gegengift	0	24	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
PROX01	1	9	Annäherungsbombe	0	10	0	108			1/1/512/SPWI950	0,0,9,0,0,0,0	0,0,0,0
PROX01	2	9	Annäherungsbombe	0	24	0	108			1/1/512/SPWI950	0,0,9,0,0,0,0	0,0,0,0
PSDCLAW	12	0	Angriff	0	1	0	32		1/6/1/0/4/1		0,0,0,0,0,0,0	0,0,0,0
PSTAFM0	1	26	Narbucchads Untergang +4	4	1	1613913728	110		1/6/1/3/2/2	0/1/768/1STAFM0	0,5,0,0,0,0,0	64,0,0,0
PSTAFM0B	1	26	Narbucchads Untergang +3	3	1	1613913728	110		1/6/1/3/2/2	0/1/768/1STAFM0B	0,5,0,0,0,0,0	64,0,0,0
PSTAFM0C	1	26	Narbucchads Untergang +2	2	1	1613913728	110		1/6/1/2/2/2	0/1/768/1STAFM0C	0,5,0,0,0,0,0	64,0,0,0
PSTAFM0D	1	26	Narbucchads Untergang +1	1	1	1613913728	110		1/6/1/1/2/2	0/1/768/1STAFM0D	0,5,0,0,0,0,0	64,0,0,0
PSTAFM0E	1	26	Narbucchads Untergang +1	1	1	1613913728	110		1/6/1/1/1/2	0/1/768/1STAFM0E	0,5,0,0,0,0,0	64,0,0,0
PSTAFM1	1	26	Narbucchads Untergang +5	5	1	1613913728	110		1/6/1/3/2/2	1/2/768/1STAFM1	0,5,0,0,0,0,0	64,0,0,0
PSTAFM2	1	26	Narbucchads Untergang	0	1	1613913728	46		1/6/1/0/0/2		0,5,0,0,0,0,0	64,0,0,0
PTION2K	12	9	Trank der Macht für Magier	0	1	1081237184	108			1/1/0/	0,0,0,0,0,0,0	64,0,0,0
PTION2L	12	9	Trank der Macht für Priester	0	1	8333376	108			1/1/0/	0,0,0,0,0,0,0	64,0,0,0
PTION2M	12	9	Trank der Macht für Diebe	0	1	1077214592	108			1/1/0/	0,0,0,0,0,0,0	64,0,0,0
PTION2N	12	9	Trank der Macht für Krieger	0	1	1078724544	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
PTION41	12	9	Trank der Macht	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
PUDDEN01	12	0		0	1	3758096320	32		2/10/2/0/0/4		0,0,0,0,0,0,0	0,0,0,0
PULS01	12	31	Stab der magischen Geschosse	0	1	0	108		2/6/0/0/10/1		0,0,9,0,0,0,0	0,0,0,0
PULS02	12	31	Stab der magischen Geschosse	0	1	0	108		2/6/0/0/10/1		0,0,9,0,0,0,0	0,0,0,0
QUASCLAW	12	0	Angriff	0	1	0	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
QUIV01	1	5	Pfeil	0	0	537188224	44		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
QUIV01	2	5	Pfeil	0	0	317312	44		2/6/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
QUIVER01	1	5	Immervoller Köcher +1	1	0	537188224	108		2/6/1/1/1/4		0,0,0,0,0,0,0	0,0,0,0
QUIVER01	2	5	Immervoller Köcher +1	1	0	317312	108		2/6/1/0/1/4		0,0,0,0,0,0,0	0,0,0,0
QUIVER02	1	31	Immervolle Bolzenschachtel +1	1	0	1610930048	108		2/8/1/1/1/4		0,0,0,0,0,0,0	0,0,0,0
QUIVER02	2	31	Immervolle Bolzenschachtel +1	1	0	1074059136	108		2/8/1/0/1/4		0,0,0,0,0,0,0	0,0,0,0
QUIVER03	2	5	Immervoller Köcher +2	2	0	317312	108		2/6/1/0/2/4		0,0,0,0,0,0,0	0,0,0,0
QUIVER04	2	31	Immervolle Bolzenschachtel +2	2	0	1074059136	108		2/8/1/0/2/4		0,0,0,0,0,0,0	0,0,0,0
QUIVER05	12	14	Immervoller Beutel +1	1	0	0	108		2/4/1/2/1/4		0,0,0,0,0,0,0	0,0,0,0
QUIVER06	2	14	Immervoller Beutel +2	2	0	0	108		2/4/1/3/2/4		0,0,0,0,0,0,0	0,0,0,0
RABRING	12	10	Hasenring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
RAKRING	12	10		0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
RAVAG01	1	0	Angreifen	5	1	0	96		1/10/1/2/2/3		0,0,0,0,0,0,0	0,0,0,0
RAVAG01	2	0	Schädel	5	1	0	96		1/10/1/2/2/3		0,0,0,0,0,0,0	0,0,0,0
RAVAG02	2	16	Knochenklinge +4	4	1	49280	96		2/4/1/4/0/4		0,3,0,0,0,0,0	0,2,0,0
RAVAG03	12	1		0	1	0	96	101:0:210;173:100:78;101:0:175;101:0:5;101:0:24;101:0:25;101:0:39;101:0:45;101:0:55;101:0:76;101:0:78;101:0:109;101:0:128;101:0:134;101:0:135;101:0:209;101:0:211;101:0:213;101:0:216;101:0:217;101:0:222;101:0:235;101:0:238;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
REAVER	2	20	Unheiliger Schnitter	5	1	1617952716	106	169:0:43;169:0:1;169:0:0;101:0:5	1/10/1/5/5/3		0,14,0,0,0,0,0	0,0,0,0
REF1	1	1		0	1	0	40	173:100:78;101:0:210;101:0:39;166:100:0;101:0:211;101:0:238;101:0:134;101:0:209;101:0:55;101:0:5;101:0:216;101:0:3;101:0:24;101:0:43;101:0:135;101:0:217;101:0:13;101:0:209;101:0:45;101:0:25;169:0:55;101:0:109;169:0:13;169:0:1;169:0:14;101:0:213;101:0:128;101:0:175;101:0:185;101:0:134;101:0:106;101:0:93;101:0:78;101:0:38;101:0:23			0,0,0,0,0,0,0	0,0,0,0
REFLECT	2	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
REGHP1	12	10	Ring	0	1	0	40	98:6:3;126:10:1			0,0,0,0,0,0,0	0,0,0,0
REGHP2	12	10	Ring	0	1	0	40	98:3600:3			0,0,0,0,0,0,0	0,0,0,0
REGHP2R	12	1	Ring	0	1	0	40	98:3:3			0,0,0,0,0,0,0	0,0,0,0
REGISAMU	2	1	Rubinanhänger des Bezauberns	0	1	0	108			1/3/2560/	0,0,0,0,0,0,0	0,0,0,2
RESTORE	1	11	Genesung	0	5	0	108			1/1/0/SPPR713	0,0,9,0,0,0,0	0,0,0,0
RESTORE	2	11	Genesung	0	50	0	108			1/1/0/SPPR417	0,0,9,0,0,0,0	0,0,0,0
REVENT1	1	0		3	1	1610612672	96	98:3:3	2/8/0/0/32767/2		0,0,0,0,0,0,0	0,0,0,0
REVENT1	2	0		3	1	1610612672	96	98:3:3	2/8/2/0/32767/2		0,0,0,0,0,0,0	0,0,0,0
REVENT2	12	0		3	1	1610612672	96		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
RIDRING	12	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
RING01	12	10	Ring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING02	12	10	Batalistas Ausweis	0	1	0	108	30:40:0			0,0,0,0,0,0,0	0,0,0,2
RING03	12	10	Druidenring	0	1	0	108			100/1/512/	0,0,0,0,0,0,0	0,0,0,2
RING04	12	10	Die Torheit des Narren	0	1	0	124	15:50:2			0,0,0,0,0,0,0	0,0,0,2
RING05	1	10	Sanddiebring	0	1	0	108			8/1/0/	0,0,0,0,0,0,0	0,0,0,2
RING05	2	10	Sanddiebring	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
RING06	12	10	Prinzenring +1	0	1	0	108	0:1:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,2
RING07	12	10	Wächterring +2	0	1	0	108	0:2:0;33:2:0;34:2:0;35:2:0;36:2:0;37:2:0			0,0,0,0,0,0,0	0,0,0,2
RING08	1	10	Unendliches Gedächtnis	0	1	1618108096	108	42:1:0			0,0,0,0,0,0,0	64,0,0,2
RING08	2	10	Ring der Vielfalt	0	1	1618108096	108	42:1:16;42:1:32;42:1:64			0,0,0,0,0,0,0	64,0,0,2
RING09	12	10	Edventars Geschenk	0	1	0	108	169:0:145;169:0:144;126:100:2;101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;169:0:13;101:0:126;169:0:41;101:0:175;101:0:175;169:0:38;169:0:129			0,0,0,0,0,0,0	0,0,0,2
RING10	12	10	Goldring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING11	12	10	Silberring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING12	12	10	Onyxring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING13	12	10	Jadering	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING14	12	10	Grünsteinring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING15	12	10	Blutsteinring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING16	12	10	Engelshautring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING17	12	10	Flammentanzring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING18	12	10	Feueropalring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING19	12	10	Rubinring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING19MA	1	10	Sashenstars Rubinring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RING20	12	10	Der Sieger	0	1	0	108			50/1/512/	0,0,0,0,0,0,0	0,0,0,2
RING21	12	10	Krücke der Oberflächenbewohner	0	1	0	108				0,0,0,0,0,0,0	0,0,0,2
RING22	12	10	Ehrenring von Sune	0	1	545204288	108	62:1:1;62:1:2;62:1:4;62:1:8			0,0,0,0,0,0,0	64,0,0,2
RING23	12	10	Züchtiger	0	1	0	124	19:3:1;49:3:1			0,0,0,0,0,0,0	0,0,0,2
RING25	1	10	Koveras' Schutzring +1	0	1	0	108	0:1:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,2
RING25	2	10	Koveras' Schutzring	0	1	0	108	0:1:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	0,0,0,2
RING26	2	10	Dschinnring	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
RING27	12	10	Ring der Feuerbeherrschung	0	1	0	108	30:50:0		1/3/2560/;1/3/2560/SPPR503;1/3/2560/SPWI103	0,0,0,0,0,0,0	0,0,0,2
RING28	2	10	Ring der Luftbeherrschung	0	1	0	108			1/3/2560/;1/3/2048/SPWI405	0,0,0,0,0,0,0	0,0,0,2
RING29	2	10	Ring der Erdbeherrschung	0	1	0	108	0:1:0		1/3/2560/;1/3/2048/SPWI625	0,0,0,0,0,0,0	0,0,0,2
RING30	2	10	Beeinflussungsring	0	1	0	108	6:18:1		1/3/2560/	0,0,0,0,0,0,0	0,0,0,2
RING31	12	10	Regenerationsring	0	1	0	108	98:6:3			0,0,0,0,0,0,0	0,0,0,2
RING32	2	10	Ring	0	1	0	108	98:20:3			0,0,0,0,0,0,0	0,0,0,2
RING33	2	10	Widderring	0	1	0	108			1/3/2560/	0,0,0,0,0,0,0	0,0,0,2
RING34	12	10	Zauberwendering	0	1	0	108			1/3/2048/SPWI522	0,0,0,0,0,0,0	0,0,0,2
RING35	2	10	Ring der Dietriche	0	1	1614085568	108	90:25:0			0,0,0,0,0,0,0	64,0,0,2
RING36	2	10	Ring des Sechsten Sinns	0	1	0	108	91:25:0			0,0,0,0,0,0,0	0,0,0,2
RING37	2	10	Sturmring	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
RING38	2	10	Ring der Morgendämmerung	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
RING39	2	10	Ring von Gaxx	0	1	0	109	169:0:137;169:0:6;173:100:78;169:0:7;0:2:0;33:2:0;34:2:0;35:2:0;36:2:0;37:2:0;101:0:25;101:0:78;166:10:0;98:3:3		1/3/2048/;3/3/2048/	0,0,0,0,0,0,0	0,0,0,2
RING40	12	10	Ring der Klugheit	0	1	1618108096	108	42:2:2;42:1:4;42:1:8			0,0,0,0,0,0,0	64,0,0,2
RING41	2	10	Der Siegelring des Hüters +3	0	1	0	108	0:3:0;33:3:0;34:3:0;35:3:0;36:3:0;37:3:0			0,0,0,0,0,0,0	0,0,0,2
RING42	2	10	Schemenring	0	1	0	108			1/3/2048/	0,0,0,0,0,0,0	0,0,0,2
RING43	2	10	Eichenring	0	1	545255360	44				0,0,0,0,0,0,0	64,0,0,0
RING44	2	10	Herzholzring	0	1	545255360	108	62:1:32;62:1:64			0,0,0,0,0,0,0	64,0,0,2
RING45	2	10	Ring der Familie Delryn	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
RING46	2	10	Gegengiftring	0	1	0	108	169:0:137;101:0:25;169:0:6;173:100:0			0,0,0,0,0,0,0	0,0,0,2
RING47	1	10	Der eherne Dorn	0	1	0	124	6:-4:0			0,0,0,0,0,0,0	0,0,0,2
RING92	12	10	Ring	0	1	0	40	101:0:217;169:0:6;101:0:39			0,0,0,0,0,0,0	0,0,0,0
RING93	12	10	Ring	0	1	0	40	101:0:25;169:0:6;169:0:137;173:100:0;101:0:55			0,0,0,0,0,0,0	0,0,0,0
RING94	1	10	Ring	0	1	0	32	101:0:216;101:0:217;101:0:216;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:109;173:100:0;101:0:55;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
RING94	2	10	Ring	0	1	0	32	101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:109;173:100:0;101:0:55;101:0:216;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
RING95	1	10	Ring	0	1	0	32	101:0:45;101:0:210;101:0:216;101:0:217;101:0:45;101:0:210;101:0:216;101:0:45;101:0:210;101:0:216;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
RING95	2	10	Ring	0	1	0	32	101:0:210;101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:216;101:0:45;101:0:106;101:0:23			0,0,0,0,0,0,0	0,0,0,0
RING97	1	10	Ring	0	1	0	32	101:0:175;101:0:109;101:0:40;101:0:154;101:0:157;101:0:158			0,0,0,0,0,0,0	0,0,0,0
RING97	2	10	Ring	0	1	0	32	101:0:175;101:0:109;101:0:40;101:0:154;101:0:157;101:0:158;101:0:216			0,0,0,0,0,0,0	0,0,0,0
RING98	1	10	Ring	0	1	0	32	101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
RING98	2	10	Ring	0	1	0	32	101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:216;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
RING99	1	10	Ring	0	1	0	32	101:0:45;101:0:210;101:0:216;101:0:217;101:0:45;101:0:210;101:0:216;101:0:45;101:0:210;101:0:216;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:109;173:100:0;101:0:55;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
RING99	2	10	Ring	0	1	0	32	101:0:210;101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:109;173:100:0;101:0:55;101:0:216;101:0:45;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
RINGDEMN	1	10		0	1	0	40	120:0:2;101:0:25;173:100:0;101:0:5;101:0:76;101:0:128;101:0:135			0,0,0,0,0,0,0	0,0,0,0
RINGDEMN	2	10		0	1	0	40	120:0:2;101:0:25;173:100:0;101:0:5;101:0:76;101:0:128;101:0:135;101:0:24;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
RINGITF	1	10	Batalistas Ausweis	0	1	0	104	30:100:0			0,0,0,0,0,0,0	0,0,0,2
RINGJOIA	1	10	Joias Flammentanzring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RINGJOIA	2	10	Eurer Schönheit fehlt nur noch der passende Schmuck. Erlaubt mir, diesen Flitter zu kaufen und zu Euch zurückzukehren.	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RINGJOS	12	10	Josephs Grünsteinring	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RINGKORA	12	10	Ring	0	1	0	32	101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:109;173:100:0;101:0:55;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
RINGLOUP	12	10		0	1	0	40	120:0:11			0,0,0,0,0,0,0	0,0,0,0
RINGPICO	2	10	Ring der Erdbeherrschung	0	1	0	108			0/1/0/;0/3/2048/	0,0,0,0,0,0,0	0,0,0,2
RINGWOLF	1	10		0	1	0	40	98:5:2;120:0:4			0,0,0,0,0,0,0	0,0,0,0
RINGWOLF	2	10		0	1	0	40	98:6:2			0,0,0,0,0,0,0	0,0,0,0
RNDTRE01	12	0		0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RNDTRE02	12	0		0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RNDTRE03	12	0		0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RNDTRE04	12	0		0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RNDTRE05	12	0		0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
RODMACE	2	17	Streitkolben +2	2	1	1078726656	108		1/6/1/3/2/2	1/1/0/	0,10,0,0,0,0,0	0,0,0,0
RODS01	2	35	Zepter der Absorption	0	1	1618090048	44			10/1/0/	0,0,0,0,0,0,0	64,0,0,0
RODS02	2	35	Zepter der herrschaftlichen Macht	0	1	1078724544	44			1/1/1/;1/1/0/;1/1/0/	0,0,0,0,0,0,0	0,0,0,0
RODS02A	2	35	Zepter der herrschaftlichen Macht	0	1	1078724544	44			1/1/1/;1/1/0/;1/1/0/	0,0,0,0,0,0,0	0,0,0,0
RODS03	2	35	Zepter der Auferstehung	0	1	0	108			10/1/0/	0,0,0,0,0,0,0	0,0,0,0
RODS04	2	26	Zerschmetterndes Zepter	3	1	1618090048	110		1/8/1/3/3/2		0,0,0,0,0,0,0	64,0,0,0
RODS05	2	26	Zepter des Schreckens	3	1	536870912	110		1/6/1/3/3/2		0,0,0,0,0,0,0	0,0,0,0
RODS06	2	35	Aufhebungszepter	0	1	1615595456	108			10/1/512/SPWI704	0,0,0,0,0,0,0	0,0,0,0
RODSPEAR	2	29	Speer +3	3	1	5031808	110		1/6/1/3/3/1	1/1/0/	0,5,0,0,0,0,0	0,0,0,0
RODSWORD	2	20	Flammendes Langschwert +1	1	1	1074059136	108		1/8/1/1/1/3	1/1/0/	0,6,0,0,0,0,0	0,0,0,0
ROSSLAND	2	10	Sanddiebring	0	1	0	108			100/3/2048/	0,0,0,0,0,0,0	0,0,0,0
ROSSRING	2	10	Edventars Geschenk	0	1	0	108	101:0:210;169:0:129;169:0:59;169:0:145;169:0:144;101:0:40;101:0:45;101:0:109;101:0:158;101:0:157;101:0:154;169:0:13;101:0:126;169:0:41;101:0:175;169:0:55;101:0:185;101:0:175;166:100:1;18:100:0;101:0:216			0,0,0,0,0,0,0	0,0,0,0
RSBOOT	12	4	Mondlicht-Stiefel	0	1	0	108	0:2:0			0,0,0,0,0,0,0	0,0,0,0
RSBRAC	12	6	Schimmernde Bänder	0	1	0	108	54:2:0			0,0,0,0,0,0,0	0,0,0,0
RSNOTE1	1	11	Schreiben des Dunklen Mondes	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
RSNOTE2	1	11	Sorrems Schreiben	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
RSNOTE3	1	11	Das Versprechen	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
S1-10	1	0	Angreifen	0	1	0	32		1/10/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-10	2	0	Schädel	0	1	0	32		1/10/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-10M4	2	0	Angriff	4	1	0	96		1/10/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-12	1	0	Angreifen	1	1	0	96		1/12/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-12	2	0	Schädel	1	1	0	96		1/12/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-12M2	1	0	Angreifen	2	1	0	96		1/12/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-12M2	2	0	Schädel	2	1	0	96		1/12/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-2	1	0	Angreifen	0	1	0	32		1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-2	2	0	Angriff	0	1	0	32		1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-20	1	0	Angreifen	0	1	0	32		1/20/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-20	2	0	Schädel	0	1	0	32		1/20/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-3	1	0	Angreifen	0	1	0	32		1/3/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-3	2	0	Angriff	0	1	0	32		1/3/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-4	1	0	Angreifen	0	1	0	32		1/4/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-4	2	0	Schädel	0	1	0	32		1/4/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-6	1	0	Angreifen	0	1	0	32		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-6	2	0	Angriff	0	1	0	32		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S1-8	12	0	Angriff	0	1	0	32		1/8/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S2-16	1	0	Angreifen	0	1	0	32		1/8/2/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S2-16	2	0	Schädel	0	1	0	32		1/8/2/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S2-16M2	1	0	Angreifen	2	1	0	96		1/8/2/2/2/3		0,0,0,0,0,0,0	0,0,0,0
S2-16M2	2	0	Schädel	2	1	0	96		1/8/2/2/2/3		0,0,0,0,0,0,0	0,0,0,0
S3-8	2	0	Schädel	0	1	0	32		1/8/3/0/0/3		0,0,0,0,0,0,0	0,0,0,0
S3-8M3	2	0	Schädel	3	1	0	96		1/8/3/0/0/3		0,0,0,0,0,0,0	0,0,0,0
SAHBOLT	2	31	Lähmungsbolzen	1	80	1074059136	108		2/10/1/0/0/4		0,0,0,0,0,0,0	0,0,0,0
SAHSPEAR	2	29	Speer	0	1	541902720	42		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SAHSTAFF	2	26	Kampfstab	0	1	536870912	42		1/6/1/0/0/2		0,5,0,0,0,0,0	0,0,0,0
SAHZOM01	2	0		0	1	1074059136	104		1/6/3/0/0/1		0,5,0,0,0,0,0	0,0,0,0
SALACOLD	12	29	Speer	0	1	541902720	42		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SALASPER	2	29	Speer	0	1	541902720	42		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SALGRFIR	12	29	Speer	2	1	541902720	106		1/8/2/4/4/1		0,5,0,0,0,0,0	0,2,0,0
SALGRICE	12	29	Speer	2	1	541902720	106		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SARBONE	2	0	Verrostetes Amulett	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SAREVIMM	12	3		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
SAREVO	12	20		0	1	0	33		1/10/1/5/5/3		0,0,0,0,0,0,0	0,0,0,0
SARKEY01	2	8	Schlüssel zum äußeren Gefängnistor	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SARKEY02	2	8	Schlüssel zur geheimen Zelle	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SARKEY03	2	8	Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SARKEY04	2	8	Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SARSKEL	2	0	Unvollständiges Skelett	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SARSKUL	2	0	Schädel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SBLADE	12	19	Selûnes Klinge	0	1	0	104	0:1:0;30:50:0	1/12/1/4/4/3		0,0,0,0,0,0,0	0,0,0,0
SCALEB	2	0	Schuppen eines Schattendrachen	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
SCALER	2	0	Rote Drachenschuppen	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
SCHLUM1	12	0		0	1	3758096320	40		2/4/1/0/4/4		0,0,0,0,0,0,0	0,0,0,0
SCRL02	12	11	Zauberschriftrolle	0	1	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL03	12	11	Schutzformel gegen Säure	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL04	12	11	Schutzformel gegen Kälte	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL05	12	11	Schutzformel gegen Blitze	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL06	12	11	Schutzformel gegen Feuer	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL07	12	11	Schutzformel gegen Magie	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL08	12	11	Schutzformel gegen Gifte	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL09	12	11	Schutzformel gegen Untote	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL10	12	11	Fluch der Schwäche	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL11	12	11	Fluch der Ungeschicklichkeit	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL12	12	11	Fluch der Torheit	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL13	12	11	Fluch der Hässlichkeit	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL14	12	11	Fluch der Monsterherbeirufung	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL15	12	11	Schutzformel gegen Versteinerung	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL16	12	11	Fluch der Versteinerung	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL17	12	11	Fluch der Krankheit	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL18	12	11	Fluch der Dummheit	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRL1B	12	11	Agannazars Flamme	0	50	1618108032	108			1/1/512/SPWI217;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL1C	12	11	Ghulgriff	0	50	1618108032	108			1/1/0/SPWI218;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL1D	12	11	Hellsehen	0	50	1618108032	108			1/1/0/SPWI301;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRL1E	12	11	Magie bannen	0	50	1618108032	108			1/1/512/SPWI326;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL1F	12	11	Flammenpfeil	0	50	1618108032	108			1/1/512/SPWI303;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL1G	12	11	Feuerball	0	50	1618108032	108			1/1/512/SPWI304;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL1H	12	11	Hast	0	50	1618108032	108			1/1/0/SPWI305;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL1I	12	11	Personen festhalten	0	50	1618108032	108			1/1/512/SPWI306;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL1J	12	11	Unsichtbarkeit: 3 m Radius	0	50	1618108032	108			1/1/0/SPWI307;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL1K	12	11	Blitzstrahl	0	50	1618108032	108			1/1/512/SPWI308;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL1L	12	11	Monster herbeirufen I	0	50	1618108032	108			1/1/0/SPWI309;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL1M	12	11	Unauffindbarkeit	0	50	1618108032	108			1/1/0/SPWI310;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL1N	12	11	Schutz vor normalen Geschossen	0	50	1618108032	108			1/1/0/SPWI311;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL1O	12	11	Verlangsamen	0	50	1618108032	108			1/1/512/SPWI312;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL1P	12	11	Schädelfalle	0	50	1618108032	108			1/1/512/SPWI313;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL1Q	12	11	Vampirgriff	0	50	1618108032	108			1/1/512/SPWI314;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL1R	1	11	Gespensterform	0	50	1618108032	108			1/1/0/SPWI315;1/1/0/	0,0,9,0,0,0,0	64,0,16,64
SCRL1R	2	11	Gespensterform	0	50	1618108032	108			1/1/0/SPWI315;1/1/0/	0,0,9,0,0,0,0	0,0,16,64
SCRL1S	12	11	Schreckenszauber	0	50	1618108032	108			1/1/0/SPWI316;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL1T	12	11	Geisterrüstung	0	50	1618108032	108			1/1/0/SPWI317;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL1U	12	11	Verwirrung	0	50	1618108032	108			1/1/512/SPWI401;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL1V	1	11	Dimensionstor	0	50	1618108032	108			1/1/0/SPWI402;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL1V	2	11	Steinhaut	0	50	1618108032	108			1/1/0/SPWI408;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL1W	1	11	Blauer Feuerschild	0	50	1618108032	108			1/1/0/SPWI403;1/1/0/	0,0,9,0,0,0,0	96,0,2,0
SCRL1W	2	11	Blauer Feuerschild	0	50	1618108032	108			1/1/0/SPWI403;1/1/0/	0,0,9,0,0,0,0	120,3,130,56
SCRL1X	12	11	Eissturm	0	50	1618108032	108			1/1/512/SPWI404;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL1Y	12	11	Verbesserte Unsichtbarkeit	0	50	1618108032	108			1/1/0/SPWI405;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL1Z	12	11	Kleinere Kugel der Unverwundbarkeit	0	50	1618108032	108			1/1/0/SPWI406;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL2A	12	11	Monster herbeirufen II	0	50	1618108032	108			1/1/0/SPWI407;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL2B	1	11	Steinhaut	0	50	1618108032	108			1/1/0/SPWI408;1/1/0/	0,0,9,0,0,0,0	96,0,0,64
SCRL2B	2	11	Steinhaut	0	50	1618108032	108			1/1/0/SPWI408;1/1/0/	0,0,9,0,0,0,0	120,3,128,120
SCRL2D	12	11	Tote beleben	0	50	1618108032	108			1/1/0/SPWI501;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL2E	12	11	Todeswolke	0	50	1618108032	108			1/1/512/SPWI502;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL2F	12	11	Kältekegel	0	50	1618108032	108			1/1/512/SPWI503;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL2G	12	11	Monster herbeirufen III	0	50	1618108032	108			1/1/0/SPWI504;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL2H	12	11	Phantomtor	0	50	1618108032	108			1/1/0/SPWI505;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL2I	12	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2J	1	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL2J	2	11	Brief	0	1	0	45			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2K	1	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL2K	2	11	Brief	0	1	0	45			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2L	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL2L	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2M	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL2M	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2N	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL2N	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2O	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL2O	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2P	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL2P	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2Q	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL2Q	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2R	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL2R	2	11	Der MDK2-Zauber	0	50	0	44			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2S	1	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL2S	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2T	1	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL2T	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2U	1	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL2U	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2V	1	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL2V	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2W	1	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL2W	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2X	1	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL2X	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2Y	1	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL2Y	2	11	Brief	0	1	0	45			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL2Z	1	11	Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL2Z	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL3A	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL3A	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL3B	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL3B	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL3C	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL3C	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL3D	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL3D	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL3E	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL3E	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL3F	1	37	Sarevoks Tagebuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL3F	2	11	Sarevoks Tagebuch	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL3G	12	11	Wortloses Zaubern	0	50	1618108032	108			1/1/0/SPWI219;0/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL3H	12	11	Schutz vor Bösem	0	50	1618108032	108			1/1/0/SPWI113;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL3I	1	11	Schriftrolle	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL3I	2	11	Schriftrolle	0	1	0	44				0,0,9,0,0,0,0	0,0,0,0
SCRL3Z	12	11	Gorions Brief	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRL56	12	11	Schwere Wunden heilen	0	50	5187648	108			1/1/0/SPPR401	0,0,9,0,0,0,0	64,0,0,0
SCRL58	12	11	Handlungsfreiheit	0	50	5187648	108			1/1/0/SPPR403	0,0,9,0,0,0,0	64,0,0,0
SCRL59	12	11	Gift neutralisieren	0	50	5187648	108			1/1/0/SPPR404	0,0,9,0,0,0,0	64,0,0,0
SCRL5A	12	11	Geistige Beherrschung	0	50	5187648	108			1/1/512/SPPR405	0,0,9,0,0,0,0	64,0,0,0
SCRL5B	12	11	Koordinierte Verteidigung	0	50	5187648	108			1/1/0/SPPR406	0,0,9,0,0,0,0	64,0,0,0
SCRL5C	12	11	Schutz vor Blitzen	0	50	5187648	108			1/1/0/SPPR407	0,0,9,0,0,0,0	64,0,0,0
SCRL5D	12	11	Schutz vor Bösem: 3 m Radius	0	50	5187648	108			1/1/0/SPPR408	0,0,9,0,0,0,0	64,0,0,0
SCRL5E	12	11	Meisterstärke	0	50	5187648	108			1/1/0/SPPR507	0,0,9,0,0,0,0	64,0,0,0
SCRL5F	12	11	Chaotische Befehle	0	50	5187648	108			1/1/0/SPPR508	0,0,9,0,0,0,0	64,0,0,0
SCRL5G	12	11	Fluch brechen	0	50	1618108032	108			1/1/0/SPWI410;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL5H	12	11	Gefühl: Hoffnungslosigkeit	0	50	1618108032	108			1/1/512/SPWI411;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL5I	12	11	Größeres Unbehagen	0	50	1618108032	108			1/1/512/SPWI412;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL5J	12	11	Otilukes elastische Kugel	0	50	1618108032	108			1/1/512/SPWI413;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL5K	12	11	Seelenrüstung	0	50	1618108032	108			1/1/0/SPWI414;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL5L	12	11	Andere verwandeln	0	50	1618108032	108			1/1/512/SPWI415;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL5M	12	11	Selbstverwandlung	0	50	1618108032	108			1/1/0/SPWI416;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL5N	12	11	Beherrschung	0	50	1618108032	108			1/1/512/SPWI506;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL5O	12	11	Monster festhalten	0	50	1618108032	108			1/1/512/SPWI507;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL5P	12	11	Chaos	0	50	1618108032	108			1/1/512/SPWI508;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL5Q	12	11	Schwachsinn	0	50	1618108032	108			1/1/512/SPWI509;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL5R	1	11	Andris' Tagebuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL5S	1	11	Dezkiels Schriftrolle	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRL5S	2	11	Ihr! Seid Ihr käuflich? Als Söldner, meine ich? Ihr seht fähig und mutig aus, als hättet Ihr die passende Ausbildung.	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL5T	1	11	Schutz vor Elektrizität	0	50	1618108032	108			1/1/0/SPWI512;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL5T	2	11	Schutzformel gegen Blitze	0	50	1618108032	108			1/1/0/SPWI512;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL5U	12	11	Gespiegeltes Ebenbild	0	50	1618108032	108			1/1/0/SPWI120;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL5W	12	11	Größeres Unbehagen	0	50	1618108032	108			1/1/512/SPWI932;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL5X	12	11	Größeres Unbehagen	0	50	1618108032	108			1/1/512/SPWI952;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL5Y	12	11	Größeres Unbehagen	0	50	1618108032	108			1/1/512/SPWI954;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL5Z	12	11	Feuerball	0	50	1618108032	108			1/1/512/SPWI953;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL61	12	11	Kritische Wunden heilen	0	50	5187648	108			1/1/0/SPPR502	0,0,9,0,0,0,0	64,0,0,0
SCRL62	12	11	Flammenschlag	0	50	5187648	108			1/1/512/SPPR503	0,0,9,0,0,0,0	64,0,0,0
SCRL63	12	11	Tote erwecken	0	50	5187648	108			1/1/0/SPPR504	0,0,9,0,0,0,0	64,0,0,0
SCRL66	12	11	Schmieren	0	50	1618108032	108			1/1/512/SPWI101;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL67	12	11	Panzer	0	50	1618108032	108			1/1/512/SPWI102;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL68	12	11	Brennende Hände	0	50	1618108032	108			1/1/512/SPWI103;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL69	12	11	Personen bezaubern	0	50	1618108032	108			1/1/512/SPWI104;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL6A	2	11	Nesserrolle	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRL6D	12	11	Vertrauten finden	0	50	1618108032	108			1/1/0/SPWI123;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL6E	12	11	Wort der Macht: Schlaf	0	50	1618108032	108			1/1/512/SPWI220;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL6F	1	11	Teleportationsfeld	0	50	1618108032	108			1/1/512/SPWI421;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL6F	2	11	Strahl der Schwächung	0	50	1618108032	108			1/1/512/SPWI221;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL6G	12	11	Geringere Zauberabwehr	0	50	1618108032	108			1/1/0/SPWI318;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6H	1	11	Schutz vor Feuer	0	50	1618108032	108			1/1/0/SPWI319;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6H	2	11	Schutzformel gegen Feuer	0	50	1618108032	108			1/1/0/SPWI319;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6I	1	11	Schutz vor Kälte	0	50	1618108032	108			1/1/0/SPWI320;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6I	2	11	Schutzformel gegen Kälte	0	50	1618108032	108			1/1/0/SPWI320;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6J	12	11	Zauberstoß	0	50	1618108032	108			1/1/512/SPWI321;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6K	12	11	Illusion entdecken	0	50	1618108032	108			1/1/512/SPWI322;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRL6L	12	11	Untote festhalten	0	50	1618108032	108			1/1/512/SPWI324;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL6M	12	11	Verzauberte Waffe	0	50	1618108032	108			1/1/0/SPWI417;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL6N	12	11	Roter Feuerschild	0	50	1618108032	108			1/1/0/SPWI418;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL6O	12	11	Geheimes Wort	0	50	1618108032	108			1/1/512/SPWI419;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6P	12	11	Geringerer Kettenzauber	0	50	1618108032	108			1/1/0/SPWI420;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL6Q	2	11	Teleportationsfeld	0	50	1618108032	108			1/1/512/SPWI421;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL6R	12	11	Spinnenbrut	0	50	1618108032	108			1/1/0/SPWI423;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL6S	12	11	Immunität gegen Zauber	0	50	1618108032	108			1/1/0/SPWI510;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6T	12	11	Schutz vor normalen Waffen	0	50	1618108032	108			1/1/0/SPWI511;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6U	12	11	Bresche	0	50	1618108032	108			1/1/512/SPWI513;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6V	12	11	Magiewiderstand senken	0	50	1618108032	108			1/1/512/SPWI514;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6W	12	11	Orakel	0	50	1618108032	108			1/1/512/SPWI515;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRL6X	12	11	Niederen Feuerelementar beschwören	0	50	1618108032	108			1/1/0/SPWI516;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL6Y	1	11	Schutz vor Säure	0	50	1618108032	108			1/1/0/SPWI517;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6Y	2	11	Schutzformel gegen Säure	0	50	1618108032	108			1/1/0/SPWI517;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL6Z	12	11	Phantomklinge	0	50	1618108032	108			1/1/0/SPWI518;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL70	12	11	Sprühende Farben	0	50	1618108032	108			1/1/0/SPWI105;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL71	12	11	Blindheit	0	50	1618108032	108			1/1/512/SPWI106;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL72	12	11	Freundschaft	0	50	1618108032	108			1/1/0/SPWI107;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL73	12	11	Schutz vor Versteinerung	0	50	1618108032	108			1/1/0/SPWI108;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL75	12	11	Identifizieren	0	50	1618108032	76			1/1/0/SPWI110;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRL76	12	11	Infravision	0	50	1618108032	108			1/1/0/SPWI111;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRL77	12	11	Magisches Geschoss	0	50	1618108032	108			1/1/512/SPWI112;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL78	12	11	Schutz vor Bösem	0	50	1618108032	108			1/1/0/SPWI113;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL79	12	11	Schild	0	50	1618108032	108			1/1/0/SPWI114;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL7B	12	11	Niederen Luftelementar beschwören	0	50	1618108032	108			1/1/0/SPWI520;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL7C	12	11	Niederen Erdelementar beschwören	0	50	1618108032	108			1/1/0/SPWI521;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL7D	12	11	Geringere Zauber zurückwerfen	0	50	1618108032	108			1/1/0/SPWI522;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL7E	2	11	Unsichtbarer Pirscher	0	50	1618108032	108			1/1/0/SPWI601;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL7F	2	11	Kugel der Unverwundbarkeit	0	50	1618108032	108			1/1/0/SPWI602;1/1/0/	0,0,9,0,0,0,0	72,0,32,0
SCRL7G	2	11	Tensers Umwandlung	0	50	1618108032	108			1/1/0/SPWI603;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL7H	2	11	Fleisch zu Stein	0	50	1618108032	108			1/1/512/SPWI604;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL7I	2	11	Todeszauber	0	50	1618108032	108			1/1/512/SPWI605;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL7J	2	11	Schutz vor magischer Energie	0	50	1618108032	108			1/1/0/SPWI606;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL7K	2	11	Ablenkung	0	50	1618108032	108			1/1/0/SPWI607;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL7L	2	11	Magie durchdringen	0	50	1618108032	108			1/1/512/SPWI608;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL7M	2	11	Wahrer Blick	0	50	1618108032	108			1/1/512/SPWI609;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRL7O	2	11	Schutz vor magischen Waffen	0	50	1618108032	108			1/1/0/SPWI611;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL7P	2	11	Wort der Macht: Stille	0	50	1618108032	108			1/1/512/SPWI612;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL7Q	2	11	Verbesserte Hast	0	50	1618108032	108			1/1/0/SPWI613;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL7R	2	11	Tödlicher Nebel	0	50	1618108032	108			1/1/512/SPWI614;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL7S	2	11	Kettenblitz	0	50	1618108032	108			1/1/512/SPWI615;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL7T	2	11	Auflösung	0	50	1618108032	108			1/1/512/SPWI616;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL7U	2	11	Notfall	0	50	1618108032	108			1/1/0/SPWI617;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL7V	2	11	Zauberabwehr	0	50	1618108032	108			1/1/0/SPWI618;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL7W	2	11	Lindwurmruf	0	50	1618108032	108			1/1/0/SPWI619;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL7X	2	11	Feuerelementar beschwören	0	50	1618108032	108			1/1/0/SPWI620;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL7Y	2	11	Luftelementar beschwören	0	50	1618108032	108			1/1/0/SPWI621;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL7Z	2	11	Erdelementar beschwören	0	50	1618108032	108			1/1/0/SPWI622;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL80	12	11	Schockgriff	0	50	1618108032	108			1/1/0/SPWI115;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL81	12	11	Schlaf	0	50	1618108032	108			1/1/512/SPWI116;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL82	12	11	Kalte Hand	0	50	1618108032	108			1/1/0/SPWI117;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL83	12	11	Farbkugel	0	50	1618108032	76			1/1/512/SPWI118;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL84	12	11	Entzug von Lebenskraft	0	50	1618108032	108			1/1/512/SPWI119;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL85	12	11	Verschwimmen	0	50	1618108032	108			1/1/0/SPWI201;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL86	12	11	Böses entdecken	0	50	1618108032	108			1/1/0/SPWI202;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRL87	12	11	Unsichtbares entdecken	0	50	1618108032	108			1/1/512/SPWI203;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRL89	12	11	Schrecken	0	50	1618108032	108			1/1/512/SPWI205;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL8A	2	11	Aaskriecher beschwören	0	50	1618108032	108			1/1/0/SPWI623;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL8B	2	11	Nishruu beschwören	0	50	1618108032	108			1/1/0/SPWI624;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL8C	2	11	Stein zu Fleisch	0	50	1618108032	108			1/1/0/SPWI625;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL8D	2	11	Zauber zurückwerfen	0	50	1618108032	108			1/1/0/SPWI701;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL8E	2	11	Schutz vor den Elementen	0	50	1618108032	108			1/1/0/SPWI702;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL8F	2	11	Projiziertes Ebenbild	0	50	1618108032	108			1/1/0/SPWI703;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL8G	2	11	Rubinroter Strahl der Aufhebung	0	50	1618108032	108			1/1/512/SPWI704;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL8H	2	11	Khelbens parierende Peitsche	0	50	1618108032	108			1/1/512/SPWI705;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL8I	2	11	Caco-Scheusal beschwören	0	50	1618108032	108			1/1/0/SPWI707;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL8J	2	11	Schutzmantel	0	50	1618108032	108			1/1/0/SPWI708;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL8L	2	11	Kettenzauber	0	50	1618108032	108			1/1/0/SPWI710;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL8M	2	11	Chaossphäre	0	50	1618108032	108			1/1/512/SPWI711;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL8N	2	11	Verzögerter Feuerball	0	50	1618108032	108			1/1/512/SPWI712;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL8O	2	11	Finger des Todes	0	50	1618108032	108			1/1/512/SPWI713;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL8P	2	11	Regenbogenstrahlen	0	50	1618108032	108			1/1/512/SPWI714;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL8Q	2	11	Wort der Macht: Betäubung	0	50	1618108032	108			1/1/512/SPWI715;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL8R	2	11	Mordenkainens Schwert	0	50	1618108032	108			1/1/0/SPWI716;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL8S	2	11	Ifrit beschwören	0	50	1618108032	108			1/1/0/SPWI717;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL8T	2	11	Dschinn beschwören	0	50	1618108032	108			1/1/0/SPWI718;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL8U	2	11	Hakeashar beschwören	0	50	1618108032	108			1/1/0/SPWI719;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL8V	2	11	Untote befehligen	0	50	1618108032	108			1/1/512/SPWI720;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL8W	2	11	Massenunsichtbarkeit	0	50	1618108032	108			1/1/0/SPWI721;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL8X	12	11	Zauberschild	0	50	1618108032	108			1/1/0/SPWI519;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL8Y	2	11	Schutz vor Energie	0	50	1618108032	108			1/1/0/SPWI803;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL8Z	2	11	Abbild	0	50	1618108032	108			1/1/0/SPWI804;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL90	12	11	Unsichtbarkeit	0	50	1618108032	108			1/1/0/SPWI206;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL91	12	11	Klopfen	0	50	1618108032	108			1/1/0/SPWI207;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL92	12	11	Gesinnung erkennen	0	50	1618108032	108			1/1/0/SPWI208;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRL93	12	11	Glück	0	50	1618108032	108			1/1/0/SPWI209;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRL94	12	11	Furcht bannen	0	50	1618108032	108			1/1/0/SPWI210;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL95	12	11	Melfs Säurepfeil	0	50	1618108032	108			1/1/512/SPWI211;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL96	12	11	Spiegelbild	0	50	1618108032	108			1/1/0/SPWI212;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRL97	12	11	Stinkende Wolke	0	50	1618108032	108			1/1/512/SPWI213;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL98	12	11	Stärke	0	50	1618108032	108			1/1/0/SPWI214;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL99	12	11	Netz	0	50	1618108032	108			1/1/512/SPWI215;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL9A	2	11	Zauberschutz durchdringen	0	50	1618108032	108			1/1/512/SPWI805;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL9B	2	11	Scheusal beschwören	0	50	1618108032	108			1/1/0/SPWI807;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL9C	2	11	Verbesserter Schutzmantel	0	50	1618108032	108			1/1/0/SPWI808;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL9D	2	11	Zauberauslöser	0	50	1618108032	108			1/1/0/SPWI809;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL9E	2	11	Flammende Wolke	0	50	1618108032	108			1/1/512/SPWI810;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL9F	2	11	Symbol der Furcht	0	50	1618108032	108			1/1/512/SPWI811;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL9G	2	11	Abi-Dalzims abscheuliche Austrocknung	0	50	1618108032	108			1/1/512/SPWI812;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL9H	2	11	Irrgarten	0	50	1618108032	108			1/1/512/SPWI813;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL9J	2	11	Wort der Macht: Blindheit	0	50	1618108032	108			1/1/512/SPWI815;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL9L	2	11	Zauberfalle	0	50	1618108032	108			1/1/0/SPWI902;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL9M	2	11	Zauberschlag	0	50	1618108032	108			1/1/512/SPWI903;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL9N	2	11	Tor	0	50	1618108032	108			1/1/0/SPWI905;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL9P	2	11	Absolute Immunität	0	50	1618108032	108			1/1/0/SPWI907;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL9Q	2	11	Kombinierter Notfall	0	50	1618108032	108			1/1/0/SPWI908;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL9R	2	11	Zeitstopp	0	50	1618108032	108			1/1/0/SPWI909;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL9S	2	11	Einkerkerung	0	50	1618108032	108			1/1/512/SPWI910;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRL9T	2	11	Meteorschwarm	0	50	1618108032	108			1/1/512/SPWI911;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL9U	2	11	Wort der Macht: Tod	0	50	1618108032	108			1/1/512/SPWI912;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRL9V	2	11	Schrei der Todesfee	0	50	1618108032	108			1/1/512/SPWI913;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL9W	2	11	Entzug von Lebensenergie	0	50	1618108032	108			1/1/512/SPWI914;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRL9X	2	11	Schwarze Klinge der Verdammnis	0	50	1618108032	108			1/1/0/SPWI915;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRL9Y	2	11	Gestaltwandlung	0	50	1618108032	108			1/1/0/SPWI916;1/1/0/	0,0,9,0,0,0,0	64,0,0,64
SCRL9Z	2	11	Freiheit	0	50	1618108032	108			1/1/0/SPWI917;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRLA1	12	11	Zauberauge	0	50	1618108032	108			1/1/0/SPWI425;1/1/0/	0,0,9,0,0,0,0	64,0,0,192
SCRLA2	12	11	Taubheit	0	50	1618108032	108			1/1/512/SPWI223;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRLA3	12	11	Glitzerstaub	0	50	1618108032	108			1/1/512/SPWI224;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRLA4	2	11	Begrenzter Wunsch	0	50	1618108032	108			1/1/0/SPWI722;1/1/0/	0,0,9,0,0,0,0	64,0,3,0
SCRLA5	12	11	Melfs magische Meteoriten	0	50	1618108032	108			1/1/0/SPWI325;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRLA6	12	11	Spuk	0	50	1618108032	108			1/1/512/SPWI125;1/1/0/	0,0,9,0,0,0,0	64,0,16,0
SCRLA7	12	11	Magie zerstören	0	50	1618108032	108			1/1/512/SPWI302;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRLA8	12	11	Ansteckung	0	50	1618108032	108			1/1/512/SPWI409;1/1/0/	0,0,9,0,0,0,0	64,0,4,0
SCRLA9	2	37	Schriftrolle	0	1	0	44				0,0,9,0,0,0,0	0,0,0,0
SCRLAA	2	37	Schriftrolle	0	1	0	44				0,0,9,0,0,0,0	0,0,0,0
SCRLAB	2	37	Dradeels Rezeptseite	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLAC	2	37	Dradeels Rezeptseite	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLAD	2	37	Dradeels Rezeptseite	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLADJ	2	11	Nachricht	0	1	0	45			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRLAE	2	11	Dradeels Rezeptseite	0	50	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLAF	2	11	Dradeels Rezeptseite	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLAG	2	37	Schriftrolle des Crom Faeyr	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRLAI	12	11	Strahl der Schwächung	0	50	1618108032	108			1/1/512/SPWI221;1/1/0/	0,0,9,0,0,0,0	64,0,8,0
SCRLAJ	12	11	Fernsicht	0	50	1618108032	108			1/1/0/SPWI424;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRLAK	2	11	Fluch brechen	0	50	1618108032	108			1/1/0/SPWI410;1/1/0/	0,0,9,0,0,0,0	64,0,32,0
SCRLAL	12	11	Sonnenfeuer	0	50	1618108032	108			1/1/512/SPWI523;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRLAM	2	11	Symbol des Todes	0	50	1618108032	108			1/1/512/SPWI817;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRLAN	2	11	Symbol der Betäubung	0	50	1618108032	108			1/1/512/SPWI816;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRLAO	2	11	Symbol des Todes	0	50	1618108032	108			1/1/512/SPWI817;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRLAP	2	11	Symbol der Betäubung	0	50	1618108032	108			1/1/512/SPWI816;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRLAQ	2	11	Fernsicht	0	50	1618108032	108			1/1/0/SPWI424;1/1/0/	0,0,9,0,0,0,0	64,0,0,128
SCRLAR	2	11	Sonnenfeuer	0	50	1618108032	108			1/1/512/SPWI523;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRLAUTO	1	11	Autogramm	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLAUTO	2	11	Autogramm	0	50	0	108				0,0,9,0,0,0,0	0,0,0,0
SCRLB1	12	11	Bigbys geballte Faust	0	50	1618108032	108			1/1/512/SPWI818;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRLB2	12	11	Bigbys zermalmende Faust	0	50	1618108032	108			1/1/512/SPWI918;1/1/0/	0,0,9,0,0,0,0	64,0,2,0
SCRLB4	12	11	Wunsch	0	50	1618108032	108			1/1/0/SPWI919;1/1/0/	0,0,9,0,0,0,0	64,0,0,0
SCRLDRA	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLDRA	2	11	Schriftrolle	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRLHP	2	11	Nachricht	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRLICK	2	11	Nachricht der Illithiden	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRLJALA	12	11	Geas-Bannformel	0	50	0	109				0,0,9,0,0,0,0	0,0,0,0
SCRLKAR	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLKAR	2	11	Schriftrolle	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRLMZ	2	11	Nachricht von Mazzy Fentan	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SCRLNEI	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLNEI	2	11	Schriftrolle	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRLPET	1	11	Formel „Stein zu Fleisch“	0	50	0	108			1/1/0/	0,0,9,0,0,0,0	0,0,0,0
SCRLPET	2	11	Formel „Stein zu Fleisch“	0	50	0	108			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRLSD	2	11	Genesung	0	50	0	108			1/1/0/SPIN724	0,0,9,0,0,0,0	0,0,0,0
SCRLTAR	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLTAR	2	11	Schriftrolle	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRLVAIL	1	11	Brief	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLVAIL	2	11	Brief	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRLZHA	1	11	Schriftrolle	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SCRLZHA	2	11	Schriftrolle	0	1	0	44			0/1/0/	0,0,0,0,0,0,0	0,0,0,0
SCRLZY	1	11	Kuh beschwören	0	1	1081237120	108			5/1/512/;0/1/0/	0,0,9,0,0,0,0	64,0,0,0
SCRLZY	2	11	Kuh beschwören	0	1	1618108032	108			5/1/512/;0/1/0/	0,0,9,0,0,0,0	64,0,1,0
SCRLZZ	1	11	Kuh beschwören	0	1	1081237120	108			5/1/512/SPWI299;0/1/0/	0,0,9,0,0,0,0	64,0,0,0
SCRLZZ	2	11	Kuh beschwören	0	1	1618108032	108			5/1/512/SPWI299;0/1/0/	0,0,9,0,0,0,0	64,0,1,0
SECRET01	2	27	Großes Metallzepter	3	1	0	110		4/6/0/0/0/4		0,8,0,0,0,0,0	0,0,0,0
SECRET02	2	31	Pulsarmunition	3	1	0	108		2/8/0/0/10/4		0,0,0,0,0,0,0	0,0,0,0
SECRET03	2	31	Splittergranate	0	1	0	108		2/6/0/0/10/1		0,0,9,0,0,0,0	0,0,0,0
SECRET04	2	31	Brandmunition	0	1	0	108		2/6/0/0/10/1		0,0,9,0,0,0,0	0,0,0,0
SECRET05	2	2	Große Metalleinheit	3	1	0	108	0:-10:16;0:4:8;0:3:4;0:3:2;166:5:0			0,15,0,0,0,0,0	0,0,0,0
SEEINVIS	2	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
SELTEST	12	1		0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
SENDAI	2	23	Drow-Flegel +3	5	1	1615597568	108		1/6/1/6/6/3		0,13,0,0,0,0,0	0,2,0,0
SENGUA04	12	1		0	1	0	40	101:0:210;101:0:39;173:100:78;101:0:211;101:0:238;101:0:134;101:0:209;101:0:55;101:0:5;101:0:216;101:0:3;101:0:24;101:0:43;101:0:135;101:0:217;101:0:13;101:0:209;101:0:45;101:0:25;169:0:55;101:0:109;169:0:13;169:0:1;169:0:14;101:0:213;101:0:128;101:0:175;101:0:185;101:0:134;101:0:106;101:0:93;101:0:78;101:0:38;98:100:2;101:0:23			0,0,0,0,0,0,0	0,0,0,0
SENKEY01	2	8	Schlüssel der Drow-Wache	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SENKEY02	2	0	Drow-Schlüsselstein	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SENKEY03	2	8	Sendais Schlüssel	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
SENSPI01	12	0		1	1	3758096383	96		1/10/2/0/0/7		0,0,0,0,0,0,0	0,0,0,0
SERIOUS	12	28	Schwere Wunden verursachen	6	1	0	872		1/6/0/0/2/2		0,5,0,0,0,0,0	0,0,0,0
SGRASP	1	28	Schockgriff	6	1	0	96		1/2/1/0/0/5		0,0,0,0,0,0,0	0,0,0,0
SGRASP	2	28	Schockgriff	6	1	0	864		1/2/1/0/0/5		0,0,0,0,0,0,0	0,0,0,0
SGRASP01	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP02	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP03	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP04	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP05	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP06	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP07	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP08	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP09	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP10	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP11	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP12	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP13	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP14	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP15	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP16	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP17	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP18	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP19	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP20	12	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP21	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP21	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP22	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP22	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP23	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP23	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP24	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP24	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP25	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP25	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP26	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP26	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP27	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP27	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP28	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP28	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP29	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP29	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP30	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP30	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP31	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP31	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP32	1	28	Verdammt! Und wieder wart Ihr auf meine Überraschung vorbereitet. Wie kann das immer und immer wieder geschehen?	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SGRASP32	2	28	Schockgriff	6	1	0	872		1/2/1/0/0/5		0,5,0,0,0,0,0	0,0,0,0
SHADOWWP	12	0	Angriff	1	1	0	96		1/8/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
SHAKTI1	2	19	Kurzschwert +4	4	1	0	104		1/6/1/4/4/1		0,5,0,0,0,0,0	0,0,0,0
SHALT01	2	10	Ring	0	1	0	32	101:0:210;101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:216;101:0:45;101:0:154;101:0:106;101:0:23			0,0,0,0,0,0,0	0,0,0,0
SHAMMR	12	21	Geisterhammer	1	1	0	104		1/4/1/2/1/2		0,0,0,0,0,0,0	0,0,0,0
SHAMMR2	12	21	Geisterhammer	2	1	0	104		1/4/1/3/2/2		0,0,0,0,0,0,0	0,0,0,0
SHAMMR3	12	21	Geisterhammer	3	1	0	104		1/4/1/4/3/2		0,0,0,0,0,0,0	0,0,0,0
SHARARM	2	2	Dunkelkettenhemd +3	3	1	1615593472	108	101:0:210;169:0:55;169:0:137;169:0:6;169:0:36;169:0:47;169:0:3;169:0:2;0:-4:16;0:2:8;0:-2:1;30:50:0;173:100:0;101:0:25;101:0:45;101:0:24;101:0:13;101:0:128;101:0:23;101:0:106			0,8,0,0,0,0,0	48,3,128,4
SHARSWD	12	20	Bastardschwert +1	4	1	1615648640	96		1/4/2/4/4/3		0,11,0,0,0,0,0	0,2,0,0
SHILLE	12	17	Zauberkeule	0	1	262144	104		1/4/2/0/1/2		0,5,0,0,0,0,0	0,0,0,0
SHLD01	12	12	Kleiner Schild	0	1	1615593536	44	0:1:0;0:-1:2			0,4,0,0,0,0,0	0,0,0,4
SHLD01A	12	12	Kleiner Schild	0	1	1615593536	44	0:1:0;0:-1:2			0,4,0,0,0,0,0	0,0,0,4
SHLD02	12	12	Kleiner Schild +1	0	1	1615593536	108	0:-2:2;0:2:0			0,4,0,0,0,0,0	0,0,0,4
SHLD02A	12	12	Kleiner Schild +1	0	1	1615593536	108	0:-2:2;0:2:0			0,4,0,0,0,0,0	0,0,0,4
SHLD02P	1	12	Hochwertiger Langschild	0	1	1615593536	44	0:1:0;0:1:2			0,10,0,0,0,0,0	0,0,0,4
SHLD03	12	12	Mittlerer Schild	0	1	1615593536	44	0:1:0			0,12,0,0,0,0,0	0,0,0,4
SHLD03A	12	12	Mittlerer Schild	0	1	1615593536	44	0:1:0			0,12,0,0,0,0,0	0,0,0,4
SHLD03P	1	12	Hochwertiger Mittlerer Schild	0	1	1615593536	44	0:1:0			0,8,0,0,0,0,0	0,0,0,4
SHLD04	12	12	Mittlerer Schild +1	0	1	1615593536	108	0:2:0			0,12,0,0,0,0,0	0,0,0,4
SHLD04A	12	12	Mittlerer Schild +1	0	1	1615593536	108	0:2:0			0,12,0,0,0,0,0	0,0,0,4
SHLD04P	12	12	Mittlerer Schild	0	1	1615593536	44	0:1:0			0,12,0,0,0,0,0	0,0,0,4
SHLD05	12	12	Langschild	0	1	1615593536	44	0:1:0;0:1:2			0,15,0,0,0,0,0	0,0,0,4
SHLD05A	12	12	Langschild	0	1	1615593536	44	0:1:0;0:1:2			0,15,0,0,0,0,0	0,0,0,4
SHLD05P	1	12	Corvyrs Segen	0	1	1615593536	108	10:1:0;33:150:2;0:1:0			0,12,0,0,0,0,0	0,0,0,4
SHLD06	1	12	Langschild +1	0	1	1615593536	108	0:2:0;0:1:2			0,14,0,0,0,0,0	0,0,0,4
SHLD06	2	12	Langschild +1	0	1	1615593536	108	0:2:0;0:1:2			0,15,0,0,0,0,0	0,0,0,4
SHLD06A	1	12	Langschild +1	0	1	1615593536	108	0:2:0;0:1:2			0,14,0,0,0,0,0	0,0,0,4
SHLD06A	2	12	Langschild +1	0	1	1615593536	108	0:2:0;0:1:2			0,15,0,0,0,0,0	0,0,0,4
SHLD06P	1	12	Rotschild +1, +4 gg. Monster	0	1	1615593536	108	0:2:0			0,12,0,0,0,0,0	0,0,0,4
SHLD07	1	12	Schild der fallenden Sterne +1	0	1	1615593536	108	0:2:0;0:5:2			0,13,0,0,0,0,0	0,0,0,4
SHLD07	2	12	Schild der fallenden Sterne +1	0	1	1615593536	108	0:2:0;0:4:2			0,15,0,0,0,0,0	0,0,0,4
SHLD07A	1	12	Schild der fallenden Sterne +1	0	1	1615593536	108	0:2:0;0:5:2			0,13,0,0,0,0,0	0,0,0,4
SHLD07A	2	12	Schild der fallenden Sterne +1	0	1	1615593536	108	0:2:0;0:4:2			0,15,0,0,0,0,0	0,0,0,4
SHLD07P	1	12	Sartessas Rache +1	7	1	4250926042	1811939436	0:2:2;0:2:0			0,3,0,0,0,0,12	64,0,0,0
SHLD08	12	12	Tartsche	0	1	537133056	44	0:1:0;0:-1:2;0:-1:4			0,4,0,0,0,0,0	0,0,0,4
SHLD08A	12	12	Tartsche	0	1	537133056	44	0:1:0;0:-1:2;0:-1:4			0,4,0,0,0,0,0	0,0,0,4
SHLD08P	1	12	Tarlocs Notstand +1	0	1	1618214848	108	0:2:0			0,10,0,0,0,0,0	64,0,0,0
SHLD09	12	12	Tartsche	0	1	537133056	44	0:1:0;0:-1:2;0:-1:4			0,4,0,0,0,0,0	0,0,0,4
SHLD09A	12	12	Tartsche	0	1	537133056	44	0:1:0;0:-1:2;0:-1:4			0,4,0,0,0,0,0	0,0,0,4
SHLD09P	1	12	Schild der Hingabe +1	0	1	1617951552	108	18:110:2;62:1:3;62:1:2;62:1:1;0:2:0			0,10,0,0,0,0,0	64,0,0,0
SHLD10	12	12	Tartsche	0	1	537133056	44	0:1:0;0:-1:2;0:-1:4			0,4,0,0,0,0,0	0,0,0,4
SHLD10A	12	12	Tartsche	0	1	537133056	44	0:1:0;0:-1:2;0:-1:4			0,4,0,0,0,0,0	0,0,0,4
SHLD11	12	12	Kleiner Schild	0	1	1615593536	44	0:1:0;0:-1:2			0,4,0,0,0,0,0	0,0,0,4
SHLD11A	12	12	Kleiner Schild	0	1	1615593536	44	0:1:0;0:-1:2			0,4,0,0,0,0,0	0,0,0,4
SHLD12	12	12	Kleiner Schild	0	1	1615593536	44	0:1:0;0:-1:2			0,4,0,0,0,0,0	0,0,0,4
SHLD12A	12	12	Kleiner Schild	0	1	1615593536	44	0:1:0;0:-1:2			0,4,0,0,0,0,0	0,0,0,4
SHLD13	12	12	Mittlerer Schild	0	1	1615593536	44	0:1:0			0,12,0,0,0,0,0	0,0,0,4
SHLD13A	12	12	Mittlerer Schild	0	1	1615593536	44	0:1:0			0,12,0,0,0,0,0	0,0,0,4
SHLD14	12	12	Mittlerer Schild	0	1	1615593536	44	0:1:0			0,12,0,0,0,0,0	0,0,0,4
SHLD14A	12	12	Mittlerer Schild	0	1	1615593536	44	0:1:0			0,12,0,0,0,0,0	0,0,0,4
SHLD15	12	12	Langschild	0	1	1615593536	44	0:1:0;0:1:2			0,15,0,0,0,0,0	0,0,0,4
SHLD15A	12	12	Langschild	0	1	1615593536	44	0:1:0;0:1:2			0,15,0,0,0,0,0	0,0,0,4
SHLD16	12	12	Langschild	0	1	1615593536	44	0:1:0;0:1:2			0,15,0,0,0,0,0	0,0,0,4
SHLD16A	12	12	Langschild	0	1	1615593536	44	0:1:0;0:1:2			0,15,0,0,0,0,0	0,0,0,4
SHLD17	12	12	Tartsche +1	0	1	537133056	108	0:2:0;0:-2:2;0:-2:4			0,4,0,0,0,0,0	0,0,0,4
SHLD17A	2	12	Tartsche +1	0	1	537133056	108	0:2:0;0:-2:2;0:-2:4			0,4,0,0,0,0,0	0,0,0,4
SHLD18	12	12	Langschild	0	1	1615593536	40	0:1:0;0:1:2			0,15,0,0,0,0,0	0,0,0,4
SHLD19	12	12	Pellans Schild +2	0	1	1615593536	108	0:3:0;0:1:2			0,10,0,0,0,0,0	0,0,0,4
SHLD19A	12	12	Pellans Schild +2	0	1	1615593536	108	0:3:0;0:1:2			0,10,0,0,0,0,0	0,0,0,4
SHLD20	12	12	Kiels Tartsche	0	1	537133056	108	0:1:0;0:-1:2;0:-1:4;15:1:0			0,4,0,0,0,0,0	0,0,0,4
SHLD21	2	12	Drachenschuppenschild +2	2	1	1615593536	108	0:3:0;28:25:0;29:25:0;30:25:0			0,12,0,0,0,0,0	0,0,0,4
SHLD22	2	12	Wächter +4	4	1	1615593536	108	0:5:0			0,12,0,0,0,0,0	0,0,0,4
SHLD23	2	12	Festungsschild +3	3	1	1615593536	108	0:4:0;0:7:2			0,15,0,0,0,0,0	0,0,0,4
SHLD23A	2	12	Festungsschild +3	3	1	1615593536	108	0:4:0;0:7:2			0,15,0,0,0,0,0	0,0,0,4
SHLD24	2	12	Reflektierender Schild +1	1	1	1615593536	108	0:-2:2;0:2:0			0,4,0,0,0,0,0	0,0,0,4
SHLD24A	2	12	Reflektierender Schild +1	1	1	1615593536	108	0:-2:2;0:2:0			0,4,0,0,0,0,0	0,0,0,4
SHLD25	2	12	Schild der Harmonie +2	2	1	1615593536	76	0:-3:2;0:3:0;101:0:5;101:0:128;101:0:109;169:0:0;169:0:3;169:0:13;169:0:1;169:0:2;169:0:43;169:0:47;101:0:175			0,4,0,0,0,0,0	0,0,0,4
SHLD26	2	12	Schild der Verlorenen +2	2	1	541851712	108	0:3:0;166:5:0			0,12,0,0,0,0,0	0,0,0,4
SHLD26A	2	12	Schild der Verlorenen +2	2	1	541851712	108	0:3:0;166:5:0			0,12,0,0,0,0,0	0,0,0,4
SHLD27	2	12	Gnadenretter +3	3	1	1615593536	108	0:4:0			0,12,0,0,0,0,0	0,0,0,4
SHLD27A	2	12	Gnadenretter +3	3	1	1615593536	108	0:4:0			0,12,0,0,0,0,0	0,0,0,4
SHLD28	12	12	Kleiner Schild +2	2	1	1615593536	108	0:-3:2;0:3:0			0,4,0,0,0,0,0	0,0,0,4
SHLD28A	2	12	Kleiner Schild +2	2	1	1615593536	108	0:-3:2;0:3:0			0,4,0,0,0,0,0	0,0,0,4
SHLD29	12	12	Mittlerer Schild +2	2	1	1615593536	108	0:3:0			0,12,0,0,0,0,0	0,0,0,4
SHLD29A	2	12	Mittlerer Schild +2	2	1	1615593536	108	0:3:0			0,12,0,0,0,0,0	0,0,0,4
SHLD30	2	12	Langschild +2	2	1	1615593536	108	0:3:0;0:1:2			0,10,0,0,0,0,0	0,0,0,4
SHLD30A	2	12	Langschild +2	2	1	1615593536	108	0:3:0;0:1:2			0,10,0,0,0,0,0	0,0,0,4
SHLD31	2	12	Schwarzstahl-Schild +4	4	1	1615593536	108	0:5:0;0:1:2;27:10:0;28:10:0;30:10:0;173:10:0			0,15,0,0,0,0,0	0,0,0,4
SHLD31A	1	12	Gorms Arm +3	4	1	1615593536	108	166:50:0;0:5:0			0,17,0,0,0,0,0	0,0,0,4
SHLD31A	2	12	Schwarzstahl-Schild +4	4	1	1615593536	108	0:5:0;0:1:2;27:10:0;28:10:0;30:10:0;173:10:0			0,15,0,0,0,0,0	0,0,0,4
SHLD32	1	12	Mittlerer Schild	4	1	1615593536	108	0:5:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,9,0,0,0,0,0	0,0,0,4
SHLD32	2	12	Schild der Rechtschaffenheit +4	4	1	1615593536	108	0:5:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,9,0,0,0,0,0	0,0,0,4
SHLD33	1	12	Buckleys Tartsche	0	1	537133056	108	10:1:0;0:1:0;0:-1:2;0:-1:4			0,4,0,0,0,0,0	0,0,0,4
SHLD99	12	12	Kleiner Schild	0	1	1615593536	32	0:1:0;0:-1:2			0,4,0,0,0,0,0	0,0,0,0
SIRINE	12	28	Ghulpranke	0	1	3758096383	32		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SIRINE1	12	0	Ghulpranke	2	1	3758096320	96		1/2/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SKELCLUB	12	17	Keule	1	1	262144	104		1/6/1/1/1/2		0,5,0,0,0,0,0	0,0,0,0
SKELSHLD	12	12	Tartsche +1	1	1	262144	104	0:2:0;0:-2:2;0:-2:4			0,0,0,0,0,0,0	0,0,0,4
SKELWASU	1	20	Zweihänder +1	3	1	1615648640	106		1/10/1/1/1/3		0,13,0,0,0,0,0	0,2,0,0
SKELWASU	2	20	Zweihänder +1	1	1	1615648640	106		1/10/1/1/1/3		0,13,0,0,0,0,0	0,2,0,0
SLAYERW1	2	0		5	1	0	16786272	83:0:55;83:0:297;83:0:283;101:0:210;33:2:1;34:2:1;35:2:1;36:2:1;37:2:1;0:5:16;54:0:1;169:0:0;101:0:45;169:0:55;169:0:53;101:0:216;169:0:43;83:0:4;83:0:9;83:0:14;83:0:19;83:0:26;83:0:34;18:100:4;101:0:211	1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SLAYERW2	2	0	Angriff	4	1	0	16777312	169:0:59;169:0:43;169:0:1;169:0:0;169:0:47;169:0:3;169:0:2;169:0:36;101:0:210;169:0:55;169:0:14;101:0:217;101:0:216;101:0:128;101:0:45;101:0:39;101:0:24;101:0:5;101:0:23;101:0:106	1/20/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SLAYERW3	2	0		5	1	0	16786272	169:0:59;169:0:1;169:0:47;169:0:3;169:0:2;169:0:36;169:0:14;101:0:217;101:0:216;101:0:128;101:0:45;101:0:39;101:0:24;101:0:5;83:0:55;83:0:297;83:0:283;101:0:210;33:2:1;34:2:1;35:2:1;36:2:1;37:2:1;0:5:16;54:0:1;169:0:0;101:0:45;169:0:55;169:0:53;101:0:216;169:0:43;83:0:4;83:0:9;83:0:14;83:0:19;83:0:26;83:0:34;18:100:4;101:0:211;101:0:23;101:0:106	1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SLAYERW4	2	0	Angriff	4	1	0	16777312	169:0:59;169:0:43;169:0:1;169:0:0;169:0:47;169:0:3;169:0:2;169:0:36;101:0:210;169:0:55;169:0:14;101:0:217;101:0:216;101:0:128;101:0:45;101:0:39;101:0:24;101:0:5;101:0:23;101:0:106	1/20/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SLAYERWP	2	0		5	1	0	9056	83:0:55;83:0:297;83:0:283;101:0:210;33:2:1;34:2:1;35:2:1;36:2:1;37:2:1;0:5:16;54:0:1;169:0:0;101:0:45;169:0:55;169:0:53;101:0:216;169:0:43;83:0:4;83:0:9;83:0:14;83:0:19;83:0:26;83:0:34;18:100:4;101:0:211	1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SLAYLIVE	12	28	Schneller Tod	6	1	0	872		1/6/0/0/3/2		0,5,0,0,0,0,0	0,0,0,0
SLAYSH01	12	0		2	1	0	96		1/6/1/2/0/3		0,0,0,0,0,0,0	0,0,0,0
SLEEP	12	1		0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
SLIMED1	12	1	Kaputter Schild	0	1	1082130368	32				0,0,0,0,0,0,0	0,0,0,0
SLIMED2	12	0	Kaputter Schild	0	1	1082130368	32				0,0,0,0,0,0,0	0,0,0,0
SLNG01	12	18	Schleuder	0	1	0	44		4/6/0/0/0/4		0,3,0,0,0,0,0	0,0,0,12
SLNG02	12	18	Schleuder +1	1	1	0	108		4/6/0/1/1/4		0,3,0,0,0,0,0	0,0,0,12
SLNG03	1	18	Arlas Drachenbann +3	3	1	0	108		4/6/0/3/3/4		0,3,0,0,0,0,0	0,0,0,12
SLNG03	2	18	Schleuder +3	3	1	0	108		4/6/0/3/3/4		0,3,0,0,0,0,0	0,0,0,12
SLNG04	2	18	Schleuder +2	2	1	0	108		4/6/0/2/2/4		0,3,0,0,0,0,0	0,0,0,12
SLNG05	2	18	Arlas Drachenbann +3	3	1	0	108		4/6/0/3/3/4		0,3,0,0,0,0,0	0,0,0,12
SLNG06	2	18	Schleuder von Arvoreen +4	4	1	0	108		4/6/0/4/4/4	1/3/2560/	0,3,0,0,0,0,0	0,0,0,12
SLNG07	2	18	Zielsuchende Schleuder +1	1	1	0	108		2/4/1/2/2/4		0,3,0,0,0,0,0	0,0,0,12
SLNG08	2	18	Erinnyeschleuder +4	4	1	0	108		4/6/0/4/4/4	1/3/2048/	0,3,0,0,0,0,0	0,0,0,12
SLNG09	2	18	Erinnyeschleuder +5	5	1	0	108		4/6/0/5/5/4	1/3/2048/	0,3,0,0,0,0,0	0,0,0,12
SLNG10	2	18	Schleuder +3	3	1	0	108		4/6/0/3/3/4		0,3,0,0,0,0,0	0,0,0,12
SLNG11	1	18	Schleuder der unfehlbaren Treffsicherheit +1	1	1	0	108		4/6/0/0/2/4		0,3,0,0,0,0,0	0,0,0,12
SNAKSPIR	12	28	Angriff	3	1	0	104	126:8:1	1/10/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SORB	1	24	Sengende Kugel	6	1	0	104		2/6/0/0/3/2		0,0,0,0,0,0,0	0,0,0,0
SORB	2	24	Sengende Kugel	6	1	0	8296		2/6/0/0/3/2		0,0,0,0,0,0,0	0,0,0,0
SOUND2MN	2	4	Stiefel	0	1	0	96				0,0,0,0,0,0,0	0,0,0,0
SPBATT1	12	28	Angriff	6	1	0	40	126:8:1	1/4/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
SPBATT2	12	28	Angriff	6	1	0	40	126:8:1	1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
SPBATT3	12	28	Angriff	6	1	0	40	126:8:1	1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
SPBATT4	12	28	Angriff	6	1	0	40	126:8:1	1/8/1/0/0/8		0,0,0,0,0,0,0	0,0,0,0
SPBATT5	12	28	Angriff	6	1	0	104	126:8:1	1/10/1/0/0/8		0,0,0,0,0,0,0	0,0,0,0
SPCL238	12	28	Faust	0	1	0	0		1/2/1/0/0/5		0,0,0,0,0,0,0	0,0,0,0
SPCL2381	12	28	Flammende Fäuste	0	1	0	0		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SPCL2382	12	28	Flammende Fäuste	0	1	0	0		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SPCL2383	12	28	Flammende Fäuste	0	1	0	0		1/10/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SPCL2384	12	28	Flammende Fäuste	1	1	0	0		1/12/1/1/1/2		0,0,0,0,0,0,0	0,0,0,0
SPCL2385	12	28	Flammende Fäuste	2	1	0	0		1/12/1/2/2/2		0,0,0,0,0,0,0	0,0,0,0
SPCL2386	12	28	Flammende Fäuste	3	1	0	0		1/20/1/3/3/2		0,0,0,0,0,0,0	0,0,0,0
SPCL2387	12	28	Flammende Fäuste	3	1	0	0		1/20/1/3/3/2		0,0,0,0,0,0,0	0,0,0,0
SPCL2388	12	28	Flammende Fäuste	4	1	0	0		1/20/1/4/4/2		0,0,0,0,0,0,0	0,0,0,0
SPEC01	12	1	Ring	0	1	0	104	120:0:2;101:0:24;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
SPEC02	12	10		0	1	0	104	120:0:2;101:0:24;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
SPECTR	2	0		2	1	0	32		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SPELLH01	1	0	Angreifen	2	1	0	96		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SPELLH01	2	0	Schädel	2	1	0	96		1/8/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SPER01	12	29	Speer	0	1	541902720	46		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SPER01Q	1	29	Qualitätsspeer	0	1	541902720	46		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SPER02	12	29	Speer +1	1	1	541902720	110		1/6/1/1/1/1		0,5,0,0,0,0,0	0,2,0,0
SPER03	12	29	Wendespeer +3	3	1	541902720	126		1/6/1/3/3/1		0,5,0,0,0,0,0	0,2,0,0
SPER04	1	29	Wurfspeer	0	10	541902720	46		2/6/1/0/0/4		0,5,0,0,0,0,0	0,2,0,0
SPER04	2	29	Wurfaxt	0	10	541902720	46		2/6/1/0/0/4		0,5,0,0,0,0,0	0,2,0,0
SPER05	12	29	Speer +2	2	1	541902720	110		1/6/1/2/2/1		0,5,0,0,0,0,0	0,2,0,0
SPER06	2	29	Speer +3	3	1	541902720	110		1/6/1/3/3/1		0,5,0,0,0,0,0	0,2,0,0
SPER07	2	29	Einhornspeer +2	2	1	541902720	110	169:0:43;169:0:1;101:0:175;33:3:0;101:0:5;101:0:109;169:0:0;169:0:13	1/6/1/2/2/1		0,5,0,0,0,0,0	0,2,0,0
SPER08	2	29	Aufspießer +3	3	1	541902720	110		1/6/1/3/3/1		0,5,0,0,0,0,0	0,2,0,0
SPER09	2	29	Halcyon +1	1	1	541902720	110		1/6/1/1/1/1		0,5,0,0,0,0,0	0,2,0,0
SPER10	2	29	Speer des Verdorrens +4	4	1	541902720	110		1/6/1/4/4/1		0,5,0,0,0,0,0	0,2,0,0
SPER11	2	29	Ixils Nagel +4	4	1	541902720	110		1/6/1/4/4/1		0,5,0,0,0,0,0	0,2,0,0
SPER12	2	29	Ixils Dorn +6	6	1	541902720	110	169:0:145;169:0:144;126:100:2;101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;169:0:13;101:0:126;169:0:41;101:0:175;101:0:175;169:0:38;169:0:129	1/6/1/6/6/1		0,5,0,0,0,0,0	0,2,0,0
SPERMEL	12	29	Speer	5	1	0	106		1/8/1/5/5/1		0,5,0,0,0,0,0	0,0,0,0
SPIDGI1	12	0	Angriff	0	1	3758096320	32		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPIDHU1	1	0	Angriff	3	1	3758096320	96		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPIDHU1	2	0		3	1	3758096320	96		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPIDPH1	12	0	Angriff	1	1	3758096383	96		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPIDSW1	12	0	Angriff	1	1	3758096320	96		1/6/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPIDVO01	1	0	Angriff	1	1	3758096383	96		1/4/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPIDVO01	2	0		1	1	3758096383	96		1/4/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPIDWR	1	28	Angriff	0	1	3758096383	32		1/4/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SPIDWR	2	28	Ghulpranke	0	1	3758096383	32		1/4/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
SPIDWR1	1	0	Angriff	1	1	3758096320	96		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPIDWR1	2	0		1	1	3758096320	96		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPLATT1	12	28	Angriff	6	1	0	40	126:11:1	1/4/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
SPLATT2	12	28	Angriff	6	1	0	40	126:11:1	1/5/1/1/0/1		0,0,0,0,0,0,0	0,0,0,0
SPLATT3	12	28	Angriff	6	1	0	40	126:11:1	1/5/1/2/0/1		0,0,0,0,0,0,0	0,0,0,0
SPLATT4	12	28	Angriff	6	1	0	40	126:11:1	1/6/1/2/0/7		0,0,0,0,0,0,0	0,0,0,0
SPLATT5	12	28	Angriff	6	1	0	104	126:11:1	1/8/1/2/0/7		0,0,0,0,0,0,0	0,0,0,0
SPRNGB01	1	10	Ring	0	1	0	32	101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151			0,0,0,0,0,0,0	0,0,0,0
SPRNGB01	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151			0,0,0,0,0,0,0	0,0,0,0
SPRNGB02	1	10	Ring	0	1	0	32	101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151;101:0:217;101:0:39;101:0:93;173:25:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGB02	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151;101:0:217;101:0:39;101:0:93;173:25:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGB03	1	10	Ring	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151;101:0:217;101:0:39;101:0:93;173:50:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGB03	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151;101:0:217;101:0:39;101:0:93;173:50:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGB04	1	10	Ring	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:76;101:0:128;101:0:299;101:0:24;101:0:3;101:0:106;101:0:23;101:0:134;101:0:135;101:0:151;101:0:217;101:0:39;101:0:93;173:75:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGB04	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:76;101:0:128;101:0:299;101:0:24;101:0:3;101:0:106;101:0:23;101:0:134;101:0:135;101:0:151;101:0:217;101:0:39;101:0:93;173:75:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGL01	1	10	Ring	0	1	0	32	101:0:5;101:0:135;101:0:151			0,0,0,0,0,0,0	0,0,0,0
SPRNGL01	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:5;101:0:135;101:0:151			0,0,0,0,0,0,0	0,0,0,0
SPRNGL02	1	10	Ring	0	1	0	32	101:0:5;101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151;173:25:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGL02	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:5;101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151;173:25:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGL03	1	10	Ring	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:5;101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151;101:0:55;173:50:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGL03	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:5;101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151;101:0:55;173:50:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGL04	1	10	Ring	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:76;101:0:128;101:0:299;101:0:5;101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151;101:0:55;173:75:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGL04	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:76;101:0:128;101:0:299;101:0:5;101:0:24;101:0:3;101:0:106;101:0:23;101:0:135;101:0:151;101:0:55;173:75:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGS01	1	10	Ring	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:25;173:100:0;101:0:135;101:0:151			0,0,0,0,0,0,0	0,0,0,0
SPRNGS01	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:25;173:100:0;101:0:135;101:0:151			0,0,0,0,0,0,0	0,0,0,0
SPRNGS02	1	10	Ring	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:25;173:100:0;101:0:134;101:0:135;101:0:151			0,0,0,0,0,0,0	0,0,0,0
SPRNGS02	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:25;173:100:0;101:0:134;101:0:135;101:0:151			0,0,0,0,0,0,0	0,0,0,0
SPRNGS03	1	10	Ring	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:76;101:0:128;101:0:299;101:0:25;173:100:0;101:0:134;101:0:135;101:0:151			0,0,0,0,0,0,0	0,0,0,0
SPRNGS03	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:76;101:0:128;101:0:299;101:0:25;173:100:0;101:0:134;101:0:135;101:0:151			0,0,0,0,0,0,0	0,0,0,0
SPRNGS04	1	10	Ring	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:76;101:0:128;101:0:299;101:0:25;173:100:0;101:0:134;101:0:135;101:0:151;101:0:217;101:0:39;101:0:93			0,0,0,0,0,0,0	0,0,0,0
SPRNGS04	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:76;101:0:128;101:0:299;101:0:25;173:100:0;101:0:134;101:0:135;101:0:151;101:0:217;101:0:39;101:0:93			0,0,0,0,0,0,0	0,0,0,0
SPRNGW01	1	10	Ring	0	1	0	32	101:0:135;101:0:151;101:0:217;101:0:39;101:0:93;173:25:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGW01	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:135;101:0:151;101:0:217;101:0:39;101:0:93;173:25:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGW02	1	10	Ring	0	1	0	32	101:0:134;101:0:135;101:0:151;101:0:217;101:0:39;101:0:93;173:50:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGW02	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:134;101:0:135;101:0:151;101:0:217;101:0:39;101:0:93;173:50:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGW03	1	10	Ring	0	1	0	32	101:0:5;101:0:134;101:0:135;101:0:151;101:0:216;101:0:217;101:0:39;101:0:93;173:75:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGW03	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:5;101:0:134;101:0:135;101:0:151;101:0:216;101:0:217;101:0:39;101:0:93;173:75:0			0,0,0,0,0,0,0	0,0,0,0
SPRNGW04	1	10	Ring	0	1	0	32	101:0:5;101:0:25;173:100:0;101:0:134;101:0:135;101:0:151;101:0:216;101:0:55;101:0:217;101:0:39;101:0:93			0,0,0,0,0,0,0	0,0,0,0
SPRNGW04	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:5;101:0:25;173:100:0;101:0:134;101:0:135;101:0:151;101:0:216;101:0:55;101:0:217;101:0:39;101:0:93			0,0,0,0,0,0,0	0,0,0,0
SPRNGZ05	1	10	Ring	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:76;101:0:128;101:0:299;101:0:5;101:0:24;101:0:3;101:0:106;101:0:23;101:0:25;173:100:0;101:0:134;101:0:135;101:0:151;101:0:216;101:0:55;101:0:217;101:0:39;101:0:93			0,0,0,0,0,0,0	0,0,0,0
SPRNGZ05	2	10	Vielleicht hättet Ihr ein bisschen vorsichtiger sein sollen, statt sowas in diesem Teil der Stadt zu tragen. Habt Ihr schon versucht, Euren Weg zurückzuverfolgen?	0	1	0	32	101:0:16;101:0:40;101:0:109;101:0:158;101:0:157;101:0:154;101:0:126;101:0:175;101:0:175;101:0:175;101:0:175;126:100:2;101:0:76;101:0:128;101:0:299;101:0:5;101:0:24;101:0:3;101:0:106;101:0:23;101:0:25;173:100:0;101:0:134;101:0:135;101:0:151;101:0:216;101:0:55;101:0:217;101:0:39;101:0:93			0,0,0,0,0,0,0	0,0,0,0
SPSATT1	12	28	Angriff	4	1	0	40	126:8:1	1/4/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPSATT2	12	28	Angriff	6	1	0	40	126:8:1	1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPSATT3	12	28	Angriff	6	1	0	40	126:8:1	1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPSATT4	12	28	Angriff	6	1	0	40	126:8:1	1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPSATT5	12	28	Angriff	6	1	0	104	126:8:1	1/10/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPSPID	2	0		0	1	3758096320	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPSPID3	12	0		2	1	3758096320	96		1/4/2/2/2/1		0,0,0,0,0,0,0	0,0,0,0
SPWATT1	12	28	Angriff	6	1	0	40	126:10:1	1/1/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPWATT2	12	28	Angriff	6	1	0	40	126:10:1	1/2/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPWATT3	12	28	Angriff	6	1	0	40	126:10:1	1/2/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPWATT4	12	28	Angriff	6	1	0	40	126:10:1	1/2/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SPWATT5	12	28	Angriff	6	1	0	104	126:10:1	1/4/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SQUIRP	1	28	Angriff	0	1	0	40		1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
SQUIRP	2	28	Angriff	0	1	0	8232	44:3:1;18:5:1;0:10:16	1/2/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
STAF01	12	26	Kampfstab	0	1	536870912	46		1/6/1/0/0/2		0,5,0,0,0,0,0	0,0,0,0
STAF02	12	26	Kampfstab +1	1	1	536870912	110		1/6/1/1/1/2		0,5,0,0,0,0,0	0,0,0,0
STAF03	12	26	Kampfstab	0	1	536870912	46		1/6/1/0/0/2		0,5,0,0,0,0,0	0,0,0,0
STAF04	1	26	Kampfstab	0	1	2684354560	34		1/2/0/0/0/2		0,0,0,0,0,0,0	0,0,0,0
STAF04	2	26	Kampfstab	0	1	2684354560	38		1/6/1/0/0/2		0,5,0,0,0,0,0	0,0,0,0
STAF05	1	26	Schlagstecken +3	3	1	536870912	110		1/6/1/9/3/2		0,3,0,0,0,0,0	0,0,0,0
STAF05	2	26	Schlagstecken +3	3	1	536870912	110		1/6/1/9/3/2		0,5,0,0,0,0,0	0,0,0,0
STAF06	1	26	Stabstreitkolben +2	2	1	536870912	108		1/4/2/2/2/2		0,3,0,0,0,0,0	0,0,0,0
STAF06	2	26	Stabstreitkolben +2	2	1	536870912	108		1/4/2/2/2/2		0,5,0,0,0,0,0	0,0,0,0
STAF07	12	26	Stabspeer +2	2	1	536870912	110		1/8/1/3/2/1		0,5,0,0,0,0,0	0,0,0,0
STAF08	1	26	Aules Stab +3	3	1	536870912	110		1/6/1/3/3/2		0,5,0,0,0,0,0	0,0,0,0
STAF08	2	26	Kriegsstab +3	3	1	536870912	110		1/6/1/3/3/2		0,5,0,0,0,0,0	0,0,0,0
STAF09	2	26	Stecken der Beherrschung	2	1	536870912	110		1/6/1/2/2/2	25/3/512/	0,5,0,0,0,0,0	0,0,0,0
STAF10	2	26	Heilstecken	1	1	542058560	110	0:2:0	1/6/1/1/1/2	10/3/0/	0,5,0,0,0,0,0	64,0,0,0
STAF11	2	26	Stecken der Magister	5	1	1618108096	110	33:2:0;34:2:0;35:2:0;36:2:0;37:2:0;0:2:0;101:0:5;169:0:0;169:0:43;169:0:1	1/6/1/1/1/2	3/3/2560/SPWI308;1/3/2048/STAF11	0,5,0,0,0,0,0	64,0,0,0
STAF12	2	26	Stecken der Macht	2	1	1618108032	110	33:2:0;34:2:0;35:2:0;36:2:0;37:2:0;0:2:0	1/6/1/2/2/2	10/3/512/CDSTAF12;10/3/0/SPWI602	0,5,0,0,0,0,0	64,0,0,0
STAF13	2	26	Gewitterstecken +2	2	1	545204288	110		1/6/1/2/2/2	10/3/512/SPWI308;10/3/512/	0,5,0,0,0,0,0	64,0,0,0
STAF14	2	26	Stecken der Wälder +4	4	1	545255360	110	33:1:0;34:1:0;35:1:0;36:1:0;0:3:16	1/6/1/4/4/2	6/3/0/;6/3/512/	0,5,0,0,0,0,0	64,0,0,0
STAF15	2	26	Luftstecken +2	2	1	536870912	110		1/6/1/2/2/2	10/3/0/;1/3/2560/	0,5,0,0,0,0,0	0,0,0,0
STAF16	2	26	Erdstecken +2	2	1	536870912	110		1/6/1/2/2/2	30/3/0/;30/3/0/	0,5,0,0,0,0,0	0,0,0,0
STAF17	2	26	Feuerstecken +2	2	1	536870912	110		1/6/1/2/2/2	30/3/0/;30/3/0/SPWI418	0,5,0,0,0,0,0	0,0,0,0
STAF18	12	26	Kampfstab +2	2	1	536870912	110		1/6/1/2/2/2		0,5,0,0,0,0,0	0,0,0,0
STAF19	2	26	Klerikerstecken +3	3	1	536870912	110		1/6/1/3/3/2		0,5,0,0,0,0,0	0,0,0,0
STAF20	2	26	Stab von Rynn +4	4	1	536870912	110		1/6/1/4/4/2		0,5,0,0,0,0,0	0,0,0,0
STAF21	2	26	Widderstecken +4	4	1	536870912	110		1/6/1/10/4/2		0,5,0,0,0,0,0	0,0,0,0
STAF22	2	26	Widderstecken +6	6	1	536870912	110		1/6/1/12/6/2		0,5,0,0,0,0,0	0,0,0,0
STAF23	2	26	Schlangenschaft	2	1	536870912	110		1/6/1/2/2/2		0,5,0,0,0,0,0	0,0,0,0
STAF24	2	26	Kampfstab +3	3	1	536870912	110		1/6/1/3/3/2		0,5,0,0,0,0,0	0,0,0,0
STAF25	1	26	Der Versteinerer	0	1	536870912	126		1/6/1/0/0/2		0,5,0,0,0,0,0	0,0,0,0
STAFN1	12	26	Neeras Stab +1	1	1	536870912	110		1/6/1/1/1/2		0,5,0,0,0,0,0	0,0,0,0
STALKE1	12	10		0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
STALKER	2	10	Ring	0	1	0	32	101:0:210;101:0:217;101:0:175;101:0:24;101:0:25;101:0:39;101:0:93;101:0:134;101:0:128;101:0:3;101:0:5;101:0:109;173:100:0;101:0:55;101:0:216;101:0:45;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
STALKESU	2	0	Angriff	2	1	0	32		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
STARDART	2	24	Wurfpfeil +5	5	80	51072	108		2/3/1/5/5/4		0,0,0,0,0,0,0	0,0,0,0
STDEATH	2	19	Die Klinge des Schattens +3	3	1	1074059136	104		1/6/1/3/3/1		0,4,0,0,0,0,0	0,0,0,0
STONRING	12	10	Ring	0	1	0	104				0,0,0,0,0,0,0	0,0,0,0
STONSKIN	2	1		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
SUREHP1	12	10	Ring	0	1	0	104	101:0:210;101:0:217;101:0:175;101:0:40;101:0:158;101:0:157;101:0:154;101:0:216;101:0:222;101:0:23;101:0:20;101:0:43;173:100:0;101:0:25;101:0:235;101:0:45;101:0:3;101:0:5;101:0:24;101:0:39;101:0:55;101:0:109;101:0:222;101:0:213;101:0:211;101:0:216;101:0:134;101:0:106			0,0,0,0,0,0,0	0,0,0,0
SW1H01	12	20	Bastardschwert	0	1	1615648640	44		1/4/2/0/0/3		0,11,0,0,0,0,0	0,2,0,0
SW1H01Q	1	20	Qualitätsbastardschwert	0	1	1615648640	44		1/4/2/0/0/3		0,11,0,0,0,0,0	0,2,0,0
SW1H02	12	20	Bastardschwert +1	1	1	1615648640	108		1/4/2/1/1/3		0,11,0,0,0,0,0	0,2,0,0
SW1H03	1	20	Kondar +1	1	1	1615648640	876		1/4/2/1/1/3		0,10,0,0,0,0,0	0,2,0,0
SW1H03	2	20	Kondar +1	1	1	1615648640	876		1/4/2/1/1/3		0,11,0,0,0,0,0	0,2,0,0
SW1H04	12	20	Langschwert	0	1	1074059136	44		1/8/1/0/0/3		0,6,0,0,0,0,0	0,2,0,0
SW1H04Q	1	20	Qualitätslangschwert	0	1	1074059136	44		1/8/1/0/0/3		0,6,0,0,0,0,0	0,2,0,0
SW1H05	12	20	Langschwert +1	1	1	1074059136	108		1/8/1/1/1/3		0,6,0,0,0,0,0	0,2,0,0
SW1H06	1	20	Varscona +2	2	1	1074059136	108		1/8/1/2/2/3		0,5,0,0,0,0,0	0,2,0,0
SW1H06	2	20	Varscona +2	2	1	1074059136	108		1/8/1/2/2/3		0,6,0,0,0,0,0	0,2,0,0
SW1H07	12	19	Kurzschwert	0	1	1074059136	44		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SW1H07Q	1	19	Qualitätskurzschwert	0	1	1074059136	44		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SW1H08	12	19	Kurzschwert +1	1	1	1074059136	108		1/6/1/1/1/1		0,5,0,0,0,0,0	0,2,0,0
SW1H09	1	19	Das pfeifende Schwert +2	2	1	1074059136	108		1/6/1/2/2/1		0,4,0,0,0,0,0	0,2,0,0
SW1H09	2	19	Kurzschwert +2	2	1	1074059136	108		1/6/1/2/2/1		0,5,0,0,0,0,0	0,2,0,0
SW1H10	1	19	Die Klinge des Schattens +3	3	1	1074059136	108		1/6/1/3/3/1		0,4,0,0,0,0,0	0,2,0,0
SW1H10	2	19	Die Klinge des Schattens +3	3	1	1074059136	108		1/6/1/3/3/1		0,5,0,0,0,0,0	0,2,0,0
SW1H11	12	20	Flammenklinge	0	1	0	32		1/2/1/4/0/3		0,0,0,0,0,0,0	0,0,0,0
SW1H12	12	20	Hulls Langschwert	0	1	1074059136	44		1/8/1/0/0/3		0,6,0,0,0,0,0	0,2,0,0
SW1H13	12	16	Mondklinge +3	3	1	0	108	0:1:0;30:50:0	1/8/1/3/3/3		0,0,0,0,0,0,0	0,0,0,0
SW1H14	1	19	Kurzschwert +1	1	1	1074059136	104		1/6/1/1/1/1		0,5,0,0,0,0,0	0,2,0,0
SW1H14	2	19	Kurzschwert +1	1	1	1074059136	104		1/6/1/2/2/1		0,5,0,0,0,0,0	0,2,0,0
SW1H15	1	20	Eisiger Tod +3	3	1	313216	108	30:50:0	1/8/1/3/3/3		0,8,0,0,0,0,0	0,2,0,0
SW1H15	2	20	Eisiger Tod +3	3	1	313216	108	30:50:0	1/8/1/3/3/3		0,8,0,0,0,0,0	0,0,0,0
SW1H16	1	20	Blaues Licht +3	3	1	313226	108	0:2:0	1/8/1/3/3/3		0,8,0,0,0,0,0	0,2,0,0
SW1H16	2	20	Blaues Licht +3	5	1	313226	108	0:2:0	1/8/1/3/3/3		0,8,0,0,0,0,0	0,0,0,0
SW1H17	12	19	Perdues Kurzschwert	0	1	1074059136	44		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SW1H18	1	20	Baldurans Schwert	1	1	1615648640	877		1/4/2/0/0/3		0,12,0,0,0,0,0	0,2,0,0
SW1H18	2	20	Baldurans Schwert	1	1	1615648640	621		1/4/2/0/0/3		0,12,0,0,0,0,0	0,2,0,0
SW1H19	1	20	Die Rache des Vampirs +1	1	1	1074059136	124	19:-1:0	1/0/0/0/1/0		0,6,0,0,0,0,0	0,2,0,0
SW1H19	2	20	Die Rache des Vampirs +1	1	1	1074059136	124	19:-1:0	1/8/1/1/1/3		0,6,0,0,0,0,0	0,2,0,0
SW1H20	12	20	Krummsäbel	0	1	313216	44		1/8/1/0/0/3		0,10,0,0,0,0,0	0,2,0,0
SW1H21	12	19	Kurzschwert	0	1	1074059136	40		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SW1H22	12	20	Krummsäbel +1	1	1	313216	108		1/8/1/1/1/3		0,10,0,0,0,0,0	0,2,0,0
SW1H23	12	20	Rashads Klaue +2	2	1	313216	108		1/8/1/2/2/3		0,10,0,0,0,0,0	0,2,0,0
SW1H24	1	20	Brennende Erde +1	1	1	1074059136	876		1/8/1/1/1/3		0,5,0,0,0,0,0	0,2,0,0
SW1H24	2	20	Brennende Erde +1	1	1	1074059136	364		1/8/1/1/1/3		0,6,0,0,0,0,0	0,2,0,0
SW1H25	2	19	Kundane +2	2	1	1074059136	108		1/6/1/2/2/1		0,5,0,0,0,0,0	0,2,0,0
SW1H26	2	19	Ilbratha +1	1	1	1074059136	108		1/6/1/1/1/1	1/3/2048/	0,5,0,0,0,0,0	0,2,0,0
SW1H27	2	19	Arbanes Schwert der Gewandtheit +2	2	1	1074059136	108	101:0:109;169:0:13;101:0:175;101:0:175	1/6/1/2/2/1	1/3/2048/	0,5,0,0,0,0,0	0,2,0,0
SW1H28	2	19	Gurgelschlitzer +4	4	1	1074059136	108		1/6/1/4/4/1		0,5,0,0,0,0,0	0,2,0,0
SW1H29	2	19	Kurzschwert +2	2	1	1074059136	108		1/6/1/2/2/1		0,5,0,0,0,0,0	0,2,0,0
SW1H30	2	20	Belm +2	2	1	313216	108		1/8/1/2/2/3		0,10,0,0,0,0,0	0,2,0,0
SW1H31	2	20	Tagesstern +2	2	1	1074059136	108		1/8/1/2/2/3	1/3/2560/SPPR707	0,6,0,0,0,0,0	0,2,0,0
SW1H32	2	20	Peridan +2	2	1	1074059136	108	169:0:36;101:0:24;98:60:3;101:0:23;101:0:106	1/8/1/2/2/3	1/3/2560/	0,6,0,0,0,0,0	0,2,0,0
SW1H33	2	20	Ras die tanzende Klinge +2	2	1	1074059136	108		1/8/1/2/2/3	1/3/2048/	0,6,0,0,0,0,0	0,2,0,0
SW1H33A	2	20	Ras die tanzende Klinge +2	2	1	1074059136	104		1/8/1/2/2/3		0,6,0,0,0,0,0	0,2,0,0
SW1H33C	2	20	Ras die tanzende Klinge +2	2	1	1074059136	108		1/8/1/2/2/3	1/3/2048/	0,6,0,0,0,0,0	0,2,0,0
SW1H34	12	20	Albruin +1	1	1	1615648640	364	169:0:137;173:100:0;101:0:25;169:0:6	1/4/2/3/1/3	1/3/2560/	0,11,0,0,0,0,0	0,2,0,0
SW1H35	2	20	Adjatha der Trinker +2	2	1	1074059136	108	101:0:5;169:0:0;169:0:1;169:0:43	1/8/1/2/2/3		0,6,0,0,0,0,0	0,2,0,0
SW1H36	2	20	Namarra +2	2	1	1074059136	108		1/8/1/4/2/3	3/3/2560/	0,6,0,0,0,0,0	0,2,0,0
SW1H37	2	20	Taragarth der Wundbrand +1	1	1	1615648640	108	30:50:0	1/4/2/1/1/3		0,11,0,0,0,0,0	0,2,0,0
SW1H38	2	20	Jhor der Aderlasser +2	2	1	1615648640	108		1/4/2/2/2/3		0,11,0,0,0,0,0	0,2,0,0
SW1H39	2	20	Klinge des Versengens +3	3	1	1615648640	108		1/4/2/3/3/3		0,11,0,0,0,0,0	0,2,0,0
SW1H40	2	20	Rosenklinge +3	3	1	1074059136	108	6:2:0	1/8/1/3/3/3		0,6,0,0,0,0,0	0,2,0,0
SW1H41	12	20	Langschwert +2	2	1	1074059136	108		1/8/1/2/2/3		0,6,0,0,0,0,0	0,2,0,0
SW1H42	12	20	Bastardschwert +2	2	1	1615648640	108		1/4/2/2/2/3		0,11,0,0,0,0,0	0,2,0,0
SW1H43	1	20	Katana	0	1	1074059136	44		1/10/1/0/0/3		0,6,0,0,0,0,0	0,2,0,0
SW1H43	2	20	Katana	0	1	1074059136	44		1/10/1/0/0/3		0,6,0,0,0,0,0	63,2,0,0
SW1H44	1	20	Katana +1	1	1	1074059136	108		1/10/1/1/1/3		0,6,0,0,0,0,0	0,2,0,0
SW1H44	2	20	Katana +1	1	1	1074059136	108		1/10/1/1/1/3		0,6,0,0,0,0,0	63,2,0,0
SW1H45	2	20	Malakar +2	2	1	1074059136	108	0:2:8	1/10/1/2/2/3		0,6,0,0,0,0,0	63,2,0,0
SW1H46	12	19	Wakizashi	0	1	1074059136	44		1/8/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
SW1H47	12	19	Wakizashi +1	1	1	1074059136	108		1/8/1/1/1/1		0,5,0,0,0,0,0	0,2,0,0
SW1H48	12	20	Ninjatō	0	1	1074059136	44		1/8/1/0/0/3		0,6,0,0,0,0,0	0,2,0,0
SW1H49	12	20	Ninjatō +1	1	1	1074059136	108		1/8/1/1/1/3		0,6,0,0,0,0,0	0,2,0,0
SW1H50	2	20	Shazzellim +1	1	1	313216	108	101:0:38;169:0:34	1/8/1/1/1/3		0,10,0,0,0,0,0	0,2,0,0
SW1H51	2	20	Göttliche Rage +3	3	1	1074059136	108		1/10/1/3/3/3	1/3/2560/;1/3/2560/SPIN714	0,6,0,0,0,0,0	63,2,0,0
SW1H52	2	20	Wasserklinge +3	3	1	313216	108		1/8/1/3/3/3		0,8,0,0,0,0,0	0,2,0,0
SW1H53	1	20	Ja, Ihr seid frei.	1	1	1074059136	876		1/8/1/1/1/3		0,6,0,0,0,0,0	0,2,0,0
SW1H53	2	20	Flammenschwert +1	1	1	1074059136	876		1/8/1/1/1/3		0,6,0,0,0,0,0	0,2,0,0
SW1H54	2	20	Der Ausgleicher	3	1	1074059136	108	169:0:47;169:0:2;101:0:5;101:0:128;169:0:0;169:0:3;169:0:1;169:0:43	1/8/1/0/0/3		0,6,0,0,0,0,0	0,2,0,0
SW1H54A	2	0	Griff des Ausgleichers	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
SW1H54B	2	0	Klinge des Ausgleichers	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
SW1H54C	2	34	Knaufjuwel des Ausgleichers	0	1	0	108				0,0,0,0,0,0,0	0,0,0,0
SW1H55	1	20	Katana +2	2	1	1074059136	108		1/10/1/2/2/3		0,6,0,0,0,0,0	0,2,0,0
SW1H55	2	20	Katana +2	2	1	1074059136	108		1/10/1/2/2/3		0,6,0,0,0,0,0	63,2,0,0
SW1H56	2	20	Krummsäbel	0	1	837504	44		1/8/1/0/0/3		0,10,0,0,0,0,0	0,2,0,0
SW1H57	2	16	Wurfdolch	0	40	51072	32		2/2/1/0/32767/4		0,3,0,0,0,0,0	0,2,0,0
SW1H58	2	19	Kurzschwert des Mask +4	4	1	1074059136	108		1/6/1/4/4/1		0,5,0,0,0,0,0	0,2,0,0
SW1H59	2	19	Kurzschwert des Mask +5	5	1	1074059136	108		1/6/1/5/5/1		0,5,0,0,0,0,0	0,2,0,0
SW1H60	2	20	Angurvadal +4	4	0	1074059136	876		1/8/1/4/4/3	1/3/2048/	0,6,0,0,0,0,0	0,2,0,0
SW1H61	2	20	Angurvadal +5	5	0	1074059136	876	169:0:59;44:22:1;101:0:216	1/8/1/5/5/3		0,6,0,0,0,0,0	0,2,0,0
SW1H62	2	20	Feindbann +3	3	1	1615648640	108		1/4/2/3/3/3		0,11,0,0,0,0,0	0,2,0,0
SW1H63	2	20	Feindbann +5	5	1	1615648640	108	33:1:0;34:1:0;35:1:0;36:1:0;37:1:0	1/4/2/5/5/3		0,11,0,0,0,0,0	0,2,0,0
SW1H64	2	20	Läuterer +4	4	1	1617952706	108	166:20:0	1/4/2/4/4/3		0,11,0,0,0,0,0	64,0,0,0
SW1H65	2	20	Läuterer +5	5	1	1617952706	108	166:30:0	1/4/2/5/5/3	1/3/2560/SPPR514;2/3/2048/SPPR303	0,11,0,0,0,0,0	64,0,0,0
SW1H66	2	19	Yamato +4	4	1	1074059136	108	0:1:0	1/8/1/4/4/1		0,5,0,0,0,0,0	0,2,0,0
SW1H67	2	20	Usonos Klinge +4	4	1	1074059136	108		1/8/1/4/4/3		0,6,0,0,0,0,0	0,2,0,0
SW1H68	2	20	Spektralfeuer +4	4	1	313216	108		1/8/1/4/4/3	1/3/2048/	0,8,0,0,0,0,0	0,0,0,0
SW1H68A	2	20	Spektralfeuer +4	3	1	313216	104		1/8/1/3/3/3		0,8,0,0,0,0,0	0,0,0,0
SW1H68C	2	20	Spektralfeuer +4	4	1	313216	108		1/8/1/4/4/3	1/3/2048/	0,8,0,0,0,0,0	0,0,0,0
SW1H69	2	20	Spektralfeuer +5	5	1	313216	108	169:0:59;101:0:216	1/8/1/5/5/3	1/3/2048/;1/3/2048/	0,8,0,0,0,0,0	0,0,0,0
SW1H69C	2	20	Spektralfeuer +5	5	1	313216	108		1/8/1/5/5/3	1/3/2048/;1/3/2048/	0,8,0,0,0,0,0	0,0,0,0
SW1H70	2	20	Hindos Verdammnis +3	3	1	1074059136	108		1/10/1/3/3/3	1/3/2048/SPPR417	0,6,0,0,0,0,0	63,2,0,0
SW1H71	2	20	Hindos Verdammnis +4	4	1	1074059136	108	169:0:51;166:10:0;101:0:13;101:0:55;101:0:134;101:0:209;101:0:238	1/10/1/4/4/3	1/3/2048/SPPR713	0,6,0,0,0,0,0	63,2,0,0
SW1H72	2	20	Bastardschwert +3	3	1	1615648640	108		1/4/2/3/3/3		0,11,0,0,0,0,0	0,2,0,0
SW1H73	2	20	Langschwert +3	3	1	1074059136	108		1/8/1/3/3/3		0,6,0,0,0,0,0	0,2,0,0
SW1H74	2	19	Kurzschwert +3	3	1	1074059136	108		1/6/1/3/3/1		0,5,0,0,0,0,0	0,2,0,0
SW1H75	2	20	Katana +3	3	1	1074059136	108		1/10/1/3/3/3		0,6,0,0,0,0,0	63,2,0,0
SW1H76	2	20	Krummsäbel +3	3	1	313216	108		1/8/1/3/3/3		0,10,0,0,0,0,0	0,0,0,0
SW1H77	2	20	Der Beantworter +4	4	0	1074059136	876		1/8/1/4/4/3		0,6,0,0,0,0,0	0,2,0,0
SW1H78	1	19	Drusus +1	1	1	1074059136	108		1/6/1/1/1/1		0,5,0,0,0,0,0	0,2,0,0
SW1H79	1	20	Egge +1	1	1	1074059136	108		1/8/1/1/1/3		0,6,0,0,0,0,0	0,2,0,0
SW1H98	1	19	Kurzschwert +1	1	1	1074059136	96		1/6/1/1/1/1		0,5,0,0,0,0,0	0,2,0,0
SW1H98	2	19	Kurzschwert +1	0	1	1074059136	96		1/6/1/1/1/1		0,5,0,0,0,0,0	0,0,0,0
SW1H99	1	20	Schwert des Chaos	5	1	1074055088	108	42:4:0	1/8/1/5/5/3	20/1/512/SPWI112	0,0,0,0,0,0,0	0,0,0,0
SW1H99	2	20	Schwert des Chaos	0	1	1074059184	44	42:4:0	1/8/1/5/5/3	20/1/512/SPWI112	0,0,0,0,0,0,0	0,0,0,0
SW1HSEEK	12	20	Zielsuchendes Schwert	4	1	0	104		1/4/2/0/4/3		0,0,0,0,0,0,0	0,0,0,0
SW1HWK	2	20	Sonnenseelenstrahl	3	1	313216	108		1/8/1/3/3/3	5/3/2560/SPWI112	0,5,0,0,0,0,0	0,0,0,0
SW1P01	1	20	Vipernklinge +2	2	1	1074059136	124	10:-1:0;18:90:2;15:2:0	1/8/1/2/2/3		0,6,0,0,0,0,0	0,2,0,0
SW2H01	12	20	Zweihänder	0	1	1615648640	46		1/10/1/0/0/3		0,14,0,0,0,0,0	0,2,0,0
SW2H01B	12	20	Zweihänder	0	1	1615648640	34		1/10/1/0/0/3		0,14,0,0,0,0,0	0,2,0,0
SW2H02	12	20	Zweihänder +1	1	1	1615648640	110		1/10/1/1/1/3		0,14,0,0,0,0,0	0,2,0,0
SW2H03	12	20	Verfluchtes Berserkerschwert +3	3	1	1615648640	126		1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
SW2H05	1	20	Zweihänder	0	1	1615648640	104		1/10/1/5/5/3		0,14,0,0,0,0,0	0,2,0,0
SW2H05	2	20	Zweihänder	5	1	1615648640	104		1/10/1/5/5/3		0,14,0,0,0,0,0	0,2,0,0
SW2H06	1	20	Spinnenfluch +2	2	1	1615648640	110	169:0:38;126:100:2;101:0:16;169:0:129;169:0:41;169:0:145;169:0:144;101:0:40;101:0:109;101:0:154;101:0:157;101:0:158;169:0:13;101:0:175;101:0:126	1/10/1/2/2/3		0,13,0,0,0,0,0	0,2,0,0
SW2H06	2	20	Spinnenfluch +2	2	1	1615648640	110	169:0:129;169:0:38;169:0:41;169:0:145;169:0:144;126:100:2;101:0:16;101:0:40;101:0:109;101:0:154;101:0:157;101:0:158;169:0:13;101:0:175;101:0:126	1/10/1/2/2/3		0,14,0,0,0,0,0	0,2,0,0
SW2H07	1	20	Der Rand der Welt +3	3	1	1615648640	110		1/10/1/3/3/3		0,13,0,0,0,0,0	0,2,0,0
SW2H07	2	20	Schnitter +3	3	1	1615648640	110		1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
SW2H07A	1	20	Der Rand der Welt +3	3	1	1615648640	110		1/10/1/3/3/3		0,13,0,0,0,0,0	0,2,0,0
SW2H08	1	20	Durlags Stolz +2	2	1	1615648640	110		1/10/1/2/2/3		0,13,0,0,0,0,0	0,2,0,0
SW2H08	2	20	Seelenschnitter +4	4	1	1615648644	110		1/10/1/4/4/3		0,14,0,0,0,0,0	0,2,0,0
SW2H09	2	20	Kriegsklinge +4	4	1	1615648640	110		1/12/1/4/4/3		0,14,0,0,0,0,0	0,2,0,0
SW2H10	2	20	Carsomyr +5	5	1	1617952706	878	166:50:1	1/12/1/5/5/3	3/3/2560/SPPR303	0,14,0,0,0,0,0	64,2,0,0
SW2H11	12	20	Zweihänder +2	2	1	1615648640	110		1/10/1/2/2/3		0,14,0,0,0,0,0	0,2,0,0
SW2H12	2	20	Flamme des Nordens +2	2	1	1615648640	110	166:10:0	1/10/1/2/2/3		0,14,0,0,0,0,0	0,2,0,0
SW2H13	2	20	Spinnenfluch +2	2	1	1615648640	110	169:0:129;169:0:38;169:0:41;169:0:145;169:0:144;126:100:2;101:0:16;101:0:40;101:0:109;101:0:154;101:0:157;101:0:158;169:0:13;101:0:175;101:0:126	1/4/1/2/2/3		0,14,0,0,0,0,0	0,2,0,0
SW2H14	2	20	Lilarcor	3	1	1615648640	2158	169:0:47;169:0:2;101:0:5;169:0:0;169:0:1;169:0:43;101:0:128;169:0:3	1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
SW2H15	2	20	Silberschwert	3	1	1615648640	367		1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
SW2H15A	2	0	Silbergriff	0	1	0	364				0,0,0,0,0,0,0	0,0,0,0
SW2H16	2	20	Chaosschwert +2	2	1	1615648640	110		1/10/1/2/2/3		0,14,0,0,0,0,0	0,2,0,0
SW2H17	2	20	Gram, das Schwert der Seelenpein +5	5	1	1615648640	110		1/10/1/5/5/3		0,14,0,0,0,0,0	0,2,0,0
SW2H18	2	20	Gram, das Schwert der Seelenpein +5	5	1	1615648640	110	166:5:0	1/10/1/5/5/3		0,14,0,0,0,0,0	0,2,0,0
SW2H19	2	20	Carsomyr +6	6	1	1617952706	878	166:50:1	1/12/1/6/6/3	3/3/2560/SPPR303	0,14,0,0,0,0,0	64,2,0,0
SW2H20	2	20	Zweihänder +3	3	1	1615648640	110		1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
SW2H21	2	20	Psi-Klinge +5	5	1	1615648640	110	169:0:47;169:0:2;101:0:128;169:0:3	1/10/1/5/5/3		0,14,0,0,0,0,0	0,2,0,0
SW2H22	1	20	Goldgräber +1	1	1	1615648640	110		1/10/1/4/1/3		0,14,0,0,0,0,0	0,2,0,0
SW2H99	1	20	Verfluchtes Berserkerschwert +3	3	1	1615648640	122		1/10/1/3/3/3		0,14,0,0,0,0,0	0,2,0,0
SW2H99	2	20	Verfluchtes Berserkerschwert +3	0	1	1078777728	122		1/10/1/3/3/3		0,14,0,0,0,0,0	0,0,0,0
SW2HD1	12	20	Rancor +1	1	1	1615648644	110		1/10/1/1/1/3		0,14,0,0,0,0,0	0,2,0,0
SW2HD2	1	20	Danke für Eure … äh … Hilfe. Lebt wohl.	2	1	1615648644	110		1/10/1/2/2/3		0,14,0,0,0,0,0	0,2,0,0
SW2HDEAT	2	20	Seelenschnitter +4	4	1	0	106		1/10/1/4/4/3		0,13,0,0,0,0,0	0,0,0,0
SWORDI	12	10		0	1	0	44	166:100:0;101:0:116			0,0,0,0,0,0,0	0,0,0,0
SWSPID	12	28	Ghulpranke	0	1	3758096383	32		1/6/4/0/0/1		0,0,0,0,0,0,0	0,0,0,0
SWUDROP	2	20	Langschwert	0	1	1074059136	40		1/8/1/0/0/3		0,6,0,0,0,0,0	0,2,0,0
TAMCHAIN	2	2	Dunkelkettenhemd +3	3	1	1615593472	108	0:0:16;0:2:8;0:-2:1;30:50:0;166:25:0			0,8,0,0,0,0,0	48,3,128,4
TASLOIIL	1	29	Speer	0	1	5031808	106		1/6/0/0/0/0		0,5,0,0,0,0,0	0,0,0,0
TASLOIIL	2	29	Speer	0	1	5031808	42		1/6/0/0/0/1		0,5,0,0,0,0,0	0,0,0,0
TBAG01	2	36	Winterwolfspelz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
TBAG01NA	2	36	Winterwolfspelz	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
TELSLAV	12	0		4	1	0	96		1/6/0/0/0/3		0,0,0,0,0,0,0	0,0,0,0
TELSLAV2	12	10		0	1	0	32	101:0:217;101:0:5;101:0:39;101:0:109;101:0:175;101:0:24;101:0:25;101:0:93;101:0:134;101:0:128;101:0:3;173:100:0;101:0:55;101:0:216;101:0:235;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
TELSWD	2	20	Langschwert +3	3	1	1074059136	108		1/8/1/3/3/3		0,6,0,0,0,0,0	0,2,0,0
TELWRAI	12	0		4	1	0	96		1/12/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
TOME01	2	0	Leitfaden der Golemkonstruktion	0	1	1618108032	108			1/3/2048/	0,0,16,0,0,0,0	64,0,0,0
TOME02	2	0	Leitfaden der Golemkonstruktion	0	1	1618108032	108			1/3/2048/	0,0,16,0,0,0,0	64,0,0,0
TOME02A	2	37	Seite über Tongolems	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
TOME03	2	0	Leitfaden der Golemkonstruktion	0	1	1618108032	108			1/3/2048/	0,0,16,0,0,0,0	64,0,0,0
TOME03A	2	37	Seite über Steingolems	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
TOME04	2	0	Leitfaden der Golemkonstruktion	60	1	1618108032	108			1/3/2048/	0,0,16,0,0,0,0	64,0,0,0
TOME04A	2	37	Seite über Eisengolems	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
TROLL01	12	28	Angriff	2	1	0	104		1/6/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
TROLL02	1	28	Angriff	2	1	0	104		1/6/2/0/0/7		0,0,0,0,0,0,0	0,0,0,0
TROLLALL	1	28	Angreifen	2	1	0	16777320	101:0:210;101:0:217;101:0:175;126:11:1;98:1:2;101:0:39;101:0:109;101:0:45	1/6/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
TROLLALL	2	28	Angriff	2	1	0	16785512	101:0:210;101:0:217;101:0:175;126:11:1;98:1:2;101:0:39;101:0:109;101:0:45	1/6/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
TROLLBOO	12	4	Die Pranken des Geparden	0	1	0	104	126:11:1			0,0,0,0,0,0,0	0,0,0,0
TROLLDIE	1	3	Gürtel	0	1	0	32	31:100:0;173:100:0;101:0:25			0,0,0,0,0,0,0	0,0,0,0
TROLLDIE	2	3		0	1	0	40	31:100:0;173:100:0;101:0:25			0,0,0,0,0,0,0	0,0,0,0
TROLLIMM	1	10	Ring	0	1	0	32	101:0:5;101:0:23;101:0:24;101:0:45;101:0:76;101:0:106;101:0:109;101:0:128;101:0:175;101:0:185;101:0:210;101:0:217;169:0:0;169:0:1;169:0:43			0,0,0,0,0,0,0	0,0,0,0
TROLLIMM	2	10	Ring	0	1	0	104	101:0:45;101:0:109;101:0:175;101:0:185;101:0:210;101:0:24;101:0:128;101:0:76;101:0:5;169:0:43;169:0:1;169:0:0;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
TROLLREG	12	10	Ring	0	1	0	104	98:1:2			0,0,0,0,0,0,0	0,0,0,0
TROLLSP	2	28	Angriff	3	1	0	104	120:0:2	1/6/2/0/0/1		0,0,0,0,0,0,0	0,0,0,0
TROLLSPI	2	28	Angriff	3	1	0	104	120:0:2	1/6/2/2/0/1		0,0,0,0,0,0,0	0,0,0,0
TROLLTOR	2	28	Angriff	3	1	0	104	120:0:2	1/6/2/2/0/1		0,0,0,0,0,0,0	0,0,0,0
TSTATUE	2	1		0	1	0	40	101:0:210;101:0:39;173:100:78;101:0:211;101:0:238;101:0:134;101:0:209;101:0:55;101:0:5;101:0:216;101:0:3;101:0:24;101:0:43;101:0:135;101:0:217;101:0:13;101:0:209;101:0:45;101:0:25;169:0:55;169:0:13;169:0:1;169:0:14;101:0:213;101:0:128;101:0:134;101:0:106;101:0:93;101:0:78;101:0:38;101:0:23			0,0,0,0,0,0,0	0,0,0,0
TTAXE1	1	25	Streitaxt	0	1	541906816	45		1/8/1/0/0/3		0,10,0,0,0,0,0	0,2,0,0
TTBLUN1	1	23	Flegel	0	1	1615597568	45		1/6/1/1/0/2		0,13,0,0,0,0,0	0,2,0,0
TTBLUN2	1	22	Morgenstern	0	1	1615597568	45		1/4/2/0/0/2		0,11,0,0,0,0,0	0,2,0,0
TTBLUN3	1	17	Streitkolben	0	1	1615597568	45		1/6/1/1/0/2		0,10,0,0,0,0,0	0,2,0,0
TTBLUN4	1	17	Keule	0	1	262144	45		1/6/1/0/0/2		0,5,0,0,0,0,0	0,0,0,0
TTDAGG1	1	16	Dolch	0	1	51072	45		1/4/1/0/0/1		0,3,0,0,0,0,0	0,2,0,0
TTGEM01	12	34	Perle	0	20	0	45				0,0,0,0,0,0,0	0,0,0,0
TTGEM02	12	34	Aquamarin	0	20	0	45				0,0,0,0,0,0,0	0,0,0,0
TTHALB1	1	30	Hellebarde	0	1	1615648640	47		1/10/1/0/0/7		0,13,0,0,0,0,0	0,2,0,0
TTHAMM1	1	21	Kriegshammer	0	1	1615597568	45		1/4/1/1/0/2		0,9,0,0,0,0,0	0,2,0,0
TTKEY01	1	8	Schlüssel zur Schatzkammer	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
TTKEY01	2	8	Ich diene dem Gleichgewicht.	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
TTLEAT	12	2	Lederrüstung +1	0	1	537133056	109	0:7:16;0:-2:4;0:-2:2			0,4,0,0,0,0,0	16,0,0,4
TTPOT	1	9	Konzentrierter Heiltrank	0	24	0	109			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
TTPOT	2	9	Warum wollten die Schattendiebe einen Magier angreifen?	0	24	0	109			1/1/0/	0,0,0,0,0,0,0	0,0,0,0
TTSCRL01	12	11	Flammenpfeil	0	5	1618108032	109			1/1/0/;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
TTSCRL02	12	11	Monster herbeirufen I	0	5	1618108032	109			1/1/0/;1/1/0/	0,0,9,0,0,0,0	64,0,1,0
TTSHLD01	12	12	Mittlerer Schild +1	0	1	1615593536	109	0:2:0			0,12,0,0,0,0,0	0,0,0,4
TTSPER1	1	29	Speer	0	1	541902720	47		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
TTSWOR10	1	20	Krummsäbel	0	1	313216	45		1/8/1/0/0/3		0,10,0,0,0,0,0	0,2,0,0
TTSWORD1	12	20	Langschwert +1	1	1	1074059136	109		1/8/1/1/1/3		0,6,0,0,0,0,0	0,2,0,0
TTSWORD2	12	20	Zweihänder	0	1	1078777728	42		1/2/0/0/0/3		0,0,0,0,0,0,0	0,0,0,0
TTSWORD3	1	20	Bastardschwert	0	1	1615648640	45		1/4/2/0/0/3		0,11,0,0,0,0,0	0,2,0,0
TTSWORD4	1	20	Langschwert	0	1	1074059136	45		1/8/1/0/0/3		0,6,0,0,0,0,0	0,2,0,0
TTSWORD5	1	19	Kurzschwert	0	1	1074059136	45		1/6/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
TTSWORD6	1	20	Zweihänder	0	1	1615648640	47		1/10/1/0/0/3		0,14,0,0,0,0,0	0,2,0,0
TTSWORD7	1	20	Katana	0	1	1074059136	45		1/10/1/0/0/3		0,6,0,0,0,0,0	0,2,0,0
TTSWORD8	1	19	Wakizashi	0	1	1074059136	45		1/8/1/0/0/1		0,5,0,0,0,0,0	0,2,0,0
TTSWORD9	1	20	Ninjatō	0	1	1074059136	45		1/8/1/0/0/3		0,6,0,0,0,0,0	0,2,0,0
TTTREAS	12	34	Sternsaphir	0	20	0	45				0,0,0,0,0,0,0	0,0,0,0
TTWAND	12	35	Stab der Himmel	0	1	545204288	108			100/1/512/	0,0,9,0,0,0,0	64,0,0,2
ULBOOK54	1	0	Ulcasters staubiges Geschichtsbuch	0	1	0	44				0,0,0,0,0,0,0	0,0,0,0
UMBER01	12	28	Angriff	3	1	0	104	101:0:128	1/4/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
UMBER02	12	28	Angriff	3	1	0	104	101:0:128	1/6/3/0/0/2		0,0,0,0,0,0,0	0,0,0,0
UNIAMN	1	32	Halskette	0	1	0	40	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNIBAND	1	32		0	1	0	32	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNIBBEG	1	32	Halskette	0	1	0	44	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNICAND	1	32	Halskette	0	1	0	44	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNICHILL	1	32	Halskette	0	1	0	40	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNIDRSH	1	32	Halskette	0	1	0	40	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNIDRUID	1	32	Halskette	0	1	0	40	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNIFAI	1	32	Halskette	0	1	0	44	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNIFLAM	1	32		0	1	0	32	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNITALON	1	32	Halskette	0	1	0	40	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNITHAY	1	32	Halskette	0	1	0	40	101:0:7			0,0,0,0,0,0,0	0,0,0,0
UNITHRON	1	32	Halskette	0	1	0	44	101:0:7			0,0,0,0,0,0,0	0,0,0,0
VAMP	2	0		2	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
VAMP1	2	0		4	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
VAMP2	2	0		4	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
VAMP3	2	0		4	1	0	96		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
VAMPIRE	12	0		0	1	1610612672	32		1/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
VAMPREG	1	10	Ring	0	1	0	104	101:0:217;101:0:175;101:0:78;98:2:3;101:0:24;101:0:25;101:0:39;101:0:93;101:0:3;101:0:5;101:0:109;173:100:0;101:0:216;101:0:106;101:0:23			0,0,0,0,0,0,0	0,0,0,0
VAMPREG	2	10	Ring	0	1	0	104	101:0:78;101:0:217;101:0:175;98:2:3;101:0:24;101:0:25;101:0:39;101:0:93;101:0:3;101:0:5;101:0:109;173:100:0;101:0:216;101:0:106;101:0:23			0,0,0,0,0,0,0	0,0,0,0
VAMPREG1	2	10	Ring	0	1	0	104	101:0:78;101:0:217;101:0:175;98:1:3;101:0:24;101:0:25;101:0:39;101:0:93;101:0:3;101:0:5;101:0:109;173:100:0;101:0:216;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
VAMPREG2	2	10	Ring	0	1	0	104	101:0:78;101:0:217;101:0:175;98:2:2;101:0:24;101:0:25;101:0:39;101:0:93;101:0:3;101:0:5;101:0:109;173:100:0;101:0:216;101:0:23;101:0:106			0,0,0,0,0,0,0	0,0,0,0
VAMT01	2	17	Vampirgriff	10	1	0	104		1/2/1/0/10/1		0,0,0,0,0,0,0	0,0,0,0
VAMT06	2	17	Vampirgriff	10	1	0	104		1/2/1/0/10/1		0,0,0,0,0,0,0	0,0,0,0
VAMT08	2	17	Vampirgriff	10	1	0	104		1/2/1/0/10/1		0,0,0,0,0,0,0	0,0,0,0
VAMT10	2	17	Vampirgriff	10	1	0	104		1/2/1/0/10/1		0,0,0,0,0,0,0	0,0,0,0
VAMT12	2	17	Vampirgriff	10	1	0	104		1/2/1/0/10/1		0,0,0,0,0,0,0	0,0,0,0
VISCHAN1	2	2	Kettenhemd	0	1	0	40	0:2:8;0:-2:1			0,8,0,0,0,0,0	0,0,0,0
VISCHAN2	2	2	Schienenpanzer	0	1	0	40	0:1:4;0:2:1;0:1:2			0,8,0,0,0,0,0	0,0,0,0
VISCLCK1	2	2	Zauberrobe	0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
VISCLCK2	2	2	Zauberrobe	0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
VISCLCK3	2	2	Zauberrobe	0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
VISCLCK4	2	2	Zauberrobe	0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
VISCLCK5	2	2	Zauberrobe	0	1	0	32				0,0,0,0,0,0,0	0,0,0,0
VISLEAT1	2	2	Lederrüstung	0	1	262144	40	0:-2:4;0:-2:2			0,4,0,0,0,0,0	0,0,0,0
VISLEAT2	2	2	Beschlagenes Lederwams	0	1	262144	40	0:1:4;0:2:8;0:1:2			0,6,0,0,0,0,0	0,0,0,0
VISPLAT1	2	2	Plattenpanzer	0	1	0	32	0:3:8			0,12,0,0,0,0,0	0,0,0,0
VISPLAT2	2	2	Mithril-Feldharnisch +2	0	1	0	32	0:4:8;0:3:4;0:3:2			0,15,0,0,0,0,0	0,0,0,0
VORSQUI1	2	10		0	1	0	40	126:11:1;73:20:0			0,0,0,0,0,0,0	0,0,0,0
VORSQUI2	2	19		5	1	0	872		1/4/2/2/2/3		0,0,0,0,0,0,0	0,0,0,0
WA2AMU	12	1	Amulett der Sinnsaten	0	1	1082079296	364	6:2:0;18:5:3			0,0,0,0,0,0,0	64,0,0,2
WA2DAK	2	20	Dak'kons Zerthklinge +2	2	1	1074059136	108	0:1:0;42:1:1;42:1:2;42:1:4;42:1:8	1/10/1/2/2/3		0,6,0,0,0,0,0	63,2,0,0
WA2HALB	2	30	Harmoniumhellebarde +3	3	1	1615648640	110	44:1:0;19:-1:0;49:-1:0	1/10/1/3/3/7		0,11,0,0,0,0,0	0,2,0,0
WA2HARP	2	0	Pandämoniumharfe	0	1	1619001216	108			3/3/2560/	0,0,0,0,0,0,0	64,0,0,0
WA2HELM	2	7	Vhailors Helm	0	1	541851712	108	0:1:0		1/3/2048/SPWI804	0,0,0,0,0,0,0	0,0,0,4
WA2PLAT	2	2	Baldurans Prunkharnisch	2	1	1615593536	108	0:-1:16;0:4:8;0:3:4;0:3:2;18:4:3;6:1:0			0,15,0,0,0,0,0	112,3,128,4
WA2RING	2	10	Ring der Gnadentöter	0	1	1614085568	108				0,0,0,0,0,0,0	64,0,0,2
WA2ROBE	1	2	Zauberrobe	0	1	1618108096	108	0:5:16;166:10:0			0,0,0,0,0,0,0	64,0,0,0
WA2ROBE	2	2	Vecnas Robe	0	1	1618108096	108	0:5:16;166:10:0			0,0,0,0,0,0,0	64,0,0,0
WA2S1H	2	20	Baldurans Schwert	2	1	1074059136	108	166:10:0	1/8/1/2/2/3		0,5,0,0,0,0,0	0,2,0,0
WA2SHIEL	2	12	Baldurans Schild	3	1	1615593536	108	0:4:0;44:-1:0			0,12,0,0,0,0,0	0,0,0,4
WAAXE	2	25	Hrothgars Axt +3	3	1	541906816	108	6:1:0;49:1:0	1/8/1/3/3/3		0,10,0,0,0,0,0	0,2,0,0
WAFLAIL	2	23	Osthafens Verteidiger +3	3	1	1615597568	108	0:1:0;86:20:0;87:20:0;88:20:0	1/6/1/4/3/2		0,13,0,0,0,0,0	0,2,0,0
WALLPASS	2	1		0	1	0	40				0,0,0,0,0,0,0	0,0,0,0
WAMACE	2	17	Jerrods Streitkolben +2	2	1	1615597568	108		1/6/1/3/2/2		0,0,0,0,0,0,0	0,2,0,0
WAND02	12	35	Stab der Furcht	0	1	544344064	108			100/1/512/	0,0,9,0,0,0,0	64,0,0,2
WAND03	12	35	Stab der magischen Geschosse	0	1	0	108			100/1/512/	0,0,9,0,0,0,0	0,0,0,2
WAND04	1	35	Stab der Lähmung	0	1	1618108032	108			100/1/1536/	0,0,9,0,0,0,0	64,0,0,2
WAND04	2	35	Stab der Lähmung	0	1	1618108032	108			100/1/1536/	0,0,9,0,0,0,0	64,0,0,0
WAND05	12	35	Stab des Feuers	0	1	1618108032	108			50/1/512/;50/1/512/	0,0,9,0,0,0,0	64,0,0,2
WAND06	1	35	Stab des Frostes	0	1	1618108032	108			100/1/512/	0,0,9,0,0,0,0	64,0,0,2
WAND06	2	35	Stab des Frostes	0	1	1618108032	108			100/1/512/	0,0,9,0,0,0,0	64,0,0,0
WAND07	1	35	Stab der Blitze	0	1	1618108032	108			100/1/512/	0,0,9,0,0,0,0	64,0,0,2
WAND07	2	35	Stab der Blitze	0	1	1618108032	108			50/1/512/	0,0,9,0,0,0,0	64,0,0,0
WAND08	12	35	Stab des Schlafes	0	1	0	108			100/1/512/	0,0,9,0,0,0,0	0,0,0,2
WAND09	1	35	Stab der Verwandlung	0	1	1618108032	108			100/1/67072/	0,0,9,0,0,0,0	64,0,0,2
WAND09	2	35	Stab der Verwandlung	0	1	1618108032	108			100/1/67072/	0,0,9,0,0,0,0	64,0,0,0
WAND10	1	35	Stab der Monsterherbeirufung	0	1	1618108032	108			100/1/0/	0,0,9,0,0,0,0	64,0,0,2
WAND10	2	35	Stab der Monsterherbeirufung	0	1	1618108032	108			50/1/0/	0,0,9,0,0,0,0	64,0,0,0
WAND11	1	35	Stab der Himmel	0	1	8333376	108			100/1/512/	0,0,9,0,0,0,0	64,0,0,2
WAND11	2	35	Stab der Himmel	0	1	8333376	108			100/1/512/	0,0,9,0,0,0,0	64,0,0,0
WAND12	1	35	Stab der magischen Geschosse	0	1	0	108			100/1/512/	0,0,9,0,0,0,0	0,0,0,2
WAND12	2	35	Stab der Überraschungen	0	1	0	108			50/1/512/SPWI304	0,0,9,0,0,0,0	0,0,0,2
WAND13	1	35	Stab der Todeswolke	0	1	1618108032	108			50/1/512/	0,0,9,0,0,0,0	64,0,0,2
WAND13	2	35	Stab der Todeswolke	0	1	1618108032	108			50/1/512/	0,0,9,0,0,0,0	64,0,0,0
WAND14	2	35	Spinnwebensack	0	1	1618108032	108			1/1/512/;50/1/512/	0,0,9,0,0,0,0	64,0,0,0
WAND15	2	35	Stab der Zauberlehrlinge	0	1	1618108032	108			50/1/512/SPWI304	0,0,9,0,0,0,0	64,0,0,0
WAND16	2	9	Eisstaubtrank	0	24	0	108			1/1/0/SPIN713	0,0,0,0,0,0,0	0,0,0,2
WAND17	2	35	Eisstaubtrank	0	1	0	108			100/1/512/	0,0,9,0,0,0,0	0,0,0,0
WAND18	1	35	Stecken des Zauberschlags	0	1	1618108032	108			6/3/1536/;5/3/1536/	0,0,9,0,0,0,0	64,0,0,0
WAND18	2	35	Stecken des Zauberschlags	0	1	1618108032	108			6/1/1536/;5/1/1536/	0,0,9,0,0,0,0	64,0,0,0
WAND19	12	35	Fluchstecken	0	1	0	108			8/1/1536/	0,0,0,0,0,0,0	0,0,0,0
WAND99	12	0	Stab der magischen Geschosse	0	1	0	108			100/1/512/	0,0,9,0,0,0,0	0,0,0,0
WANINJA	2	20	Ninjatō der Scharlachroten Bruderschaft +3	3	1	3623878625	108		1/8/1/3/3/3		0,6,0,0,0,0,0	64,0,0,0
WAS2H	2	20	Jorils Dolch +3	3	1	1615648640	110		1/10/1/3/3/3		0,13,0,0,0,0,0	0,2,0,0
WASLING	2	18	Everards Schleuder +5	5	1	0	108		2/4/1/2/5/4		0,3,0,0,0,0,0	0,0,0,12
WASPEAR	2	29	Kuldaharspeer +3	3	1	541902720	110	18:8:3	1/6/1/3/3/1		0,5,0,0,0,0,0	0,2,0,0
WASTAFF	2	26	Arundels Stecken +3	3	1	545255360	110	30:10:0;28:10:0;62:1:16;62:1:32	1/6/1/3/3/2		0,0,0,9,0,0,0	64,0,0,0
WASTAR	2	22	Everards Morgenstern +2	2	1	1615597568	108		1/4/2/2/2/2		0,11,0,0,0,0,0	0,2,0,0
WATERELE	1	0	Angriff	4	1	0	96	126:0:5	2/6/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
WATERELE	2	0	Schädel	4	1	0	96	101:0:235	2/6/5/0/0/2		0,0,0,0,0,0,0	0,0,0,0
WAWAK	2	19	Kachikos Wakizashi +3	3	1	1074059136	108		1/8/1/3/3/1		0,5,0,0,0,0,0	0,2,0,0
WEREGRDR	1	0	Angriff	3	1	0	96		1/8/2/0/0/3		0,0,0,0,0,0,0	0,0,0,0
WEREGRDR	2	0	Schädel	3	1	0	96		1/8/2/0/0/3		0,0,0,0,0,0,0	0,0,0,0
WEREWYV	1	0	Angriff	2	1	0	96		1/8/2/2/2/3		0,0,0,0,0,0,0	0,0,0,0
WEREWYV	2	0	Schädel	2	1	0	96		1/8/2/2/2/3		0,0,0,0,0,0,0	0,0,0,0
WIGHT	2	0		2	1	0	32		1/6/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
WINGS01	1	7	Flügel	0	1	3170893824	33554476				0,0,0,0,0,0,0	0,0,0,0
WINGS01	2	7	Gefallener Bogenschütze	0	1	3170893824	33554476				0,0,0,0,0,0,0	0,0,0,0
WINGS01B	1	7	Flügel	0	1	3170893824	33554476				0,0,0,0,0,0,0	0,0,0,0
WINGS01B	2	7	Gefallener Bogenschütze	0	1	3170893824	33554476				0,0,0,0,0,0,0	0,0,0,0
WISHSCRL	2	37	Nachricht	0	1	0	45				0,0,0,0,0,0,0	0,0,0,0
WOLFDI	2	0	Schädel	1	1	0	96		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WOLFDR	2	0	Schädel	1	1	0	96		1/10/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WOLFGR	1	0	Angreifen	1	1	0	16777312	120:1:0;98:8:2	1/12/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
WOLFGR	2	0	Angriff	1	1	0	16785504	120:1:0;98:8:2	1/12/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
WOLFGRW	1	0	Angreifen	3	1	0	96		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
WOLFGRW	2	0	Schädel	3	1	0	96		1/12/1/0/0/2		0,0,0,0,0,0,0	0,0,0,0
WOLFM	1	28	Angriff	1	1	0	16777320		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WOLFM	2	28	Angriff	1	1	0	16785448		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WOLFSPIR	12	28	Angriff	3	1	0	104	126:10:1	1/4/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WOLFVA1	1	0	Angriff	2	1	1610612672	96		1/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WOLFVA1	2	0		2	1	1610612672	96		1/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WOLFWI1	12	0	Angriff	0	1	1610612672	32		2/6/0/0/2/1		0,0,0,0,0,0,0	0,0,0,0
WOLFWI2	12	0	Angriff	2	1	1610612672	96	28:100:1	1/6/0/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WRAITH1	1	0		4	1	0	96		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
WRAITH1	2	0	Angriff	4	1	0	96		1/6/1/0/0/3		0,0,0,0,0,0,0	0,0,0,0
WSWOLF	2	28	Wenn es eine Prüfung war, dann habe ich sie bestanden. Und das ist alles, was es dazu zu sagen gibt.	1	1	0	8296		1/8/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WYVERN	1	28	Angriff	0	1	3758096383	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WYVERN	2	28	Ghulpranke	0	1	3758096383	32		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
WYVERN1	12	0	Angriff	2	1	3758096383	96		1/8/2/0/0/2		0,0,0,0,0,0,0	0,0,0,0
WYVERN2	12	0	Angriff	2	1	3758096383	96		1/6/1/0/0/1		0,0,0,0,0,0,0	0,0,0,0
XBOW01	12	27	Schwere Armbrust	0	1	1615648640	46		4/6/0/2/0/4		0,12,0,0,0,0,0	0,0,0,12
XBOW02	12	27	Schwere Armbrust +1	1	1	1615648640	110		4/6/0/3/1/4		0,12,0,0,0,0,0	0,0,0,12
XBOW03	12	27	Die Führung +2	5	1	1615648640	110		4/6/0/2/5/4		0,12,0,0,0,0,0	0,0,0,12
XBOW04	12	27	Leichte Armbrust	0	1	1610930048	46		4/6/0/0/0/4		0,8,0,0,0,0,0	0,0,0,12
XBOW05	12	27	Leichte Armbrust +1	1	1	1610930048	110		4/6/0/1/1/4		0,8,0,0,0,0,0	0,0,0,12
XBOW06	12	27	Die Armeesense +1	1	1	1610930048	110		4/6/0/1/1/4		0,8,0,0,0,0,0	0,0,0,12
XBOW07	2	27	Schwere Armbrust +2	2	1	1615648640	110		4/6/0/4/2/4		0,12,0,0,0,0,0	0,0,0,12
XBOW08	2	27	Riesenhaararmbrust +3	3	1	1615648640	110		4/6/0/5/3/4		0,15,0,0,0,0,0	0,0,0,12
XBOW09	2	27	Leichte Armbrust +2	2	1	1610930048	110		4/6/0/2/2/4		0,8,0,0,0,0,0	0,0,0,12
XBOW10	2	27	Necaradans Armbrust +3	3	1	1610930048	110		4/6/0/3/3/4		0,8,0,0,0,0,0	0,0,0,12
XBOW12	2	27	Blitzbombenwerfer	0	1	1875378102	46		4/6/0/0/1/4		0,8,0,0,0,0,0	64,0,0,12
XBOW13	2	27	Armbrust der Heimsuchung +4	4	1	1610930048	110	44:-2:0	4/6/0/4/4/4		0,0,0,0,0,0,0	0,0,0,12
XBOW14	2	27	Schwere Armbrust des Versengens +1	1	1	1615648640	110		4/6/0/3/1/4		0,12,0,0,0,0,0	0,0,0,12
XBOW15	2	27	Feuerzahn +4	4	1	1610930048	110		2/8/1/4/6/4		0,8,0,0,0,0,0	0,0,0,12
XBOW16	2	27	Feuerzahn +5	5	1	1610930048	110		2/8/1/5/7/4		0,8,0,0,0,0,0	0,0,0,12
XBOW17	2	27	Schwere Armbrust +3	3	1	1615648640	110		4/6/0/5/3/4		0,12,0,0,0,0,0	0,0,0,12
XBOW18	2	27	Leichte Armbrust +3	3	1	1610930048	110		4/6/0/3/3/4		0,8,0,0,0,0,0	0,0,0,12
XVARTIL	1	19	Kurzschwert	0	1	1074059136	104		1/6/0/0/0/0		0,5,0,0,0,0,0	0,0,0,0
XVARTIL	2	19	Kurzschwert	0	1	1074059136	40		1/6/0/0/0/1		0,5,0,0,0,0,0	0,0,0,0
XZARCLCK	2	2	Robe der bösen Erzmagier	0	1	1618108108	108	0:5:16;166:5:0;33:1:0;34:1:0;35:1:0;36:1:0;37:1:0			0,0,0,0,0,0,0	64,0,0,0
ZOMSEA	2	19	Kurzschwert	0	1	1074059136	104		1/10/1/0/0/1		0,5,0,0,0,0,0	0,0,0,0`;
