"use strict";
/* Pflege-Kompass – alle Inhalte als Datenliste (einzige Quelle für App und spätere Shorts).
   Stand der Prüfung: 23.12.2026. Bei Änderungen am Recht: hier anpassen und STAND_DATUM neu setzen. */
const STAND_DATUM="23.12.2026";

/* ---------- Quellen (amtlich zuerst) ---------- */
const QUELLEN={
 bmg26:{n:"Bundesgesundheitsministerium: Leistungsansprüche 2026 im Kurzüberblick",s:"Stand 11.12.2025",u:"https://www.bundesgesundheitsministerium.de/fileadmin/Dateien/3_Downloads/P/Pflegeversicherung_Leistungsbeitraege/Uebersicht_Leistungsbetraege_2026_VA.pdf"},
 ratgeber:{n:"Bundesgesundheitsministerium: Ratgeber Pflege",s:"Stand 07/2026",u:"https://www.bundesgesundheitsministerium.de/fileadmin/Dateien/5_Publikationen/Pflege/Broschueren/BMG_Ratgeber_Pflege.pdf"},
 pnog:{n:"Pflegeneuordnungsgesetz: Gesetzesbeschluss des Bundestages, Drucksache 727/26",s:"beschlossen 11.12.2026",u:"https://dserver.bundestag.de/brd/2026/0727-26.pdf"},
 pnogbr:{n:"Bundesrat: Beschluss zum Pflegeneuordnungsgesetz, Drucksache 727/26 (Beschluss)",s:"18.12.2026",u:"https://dserver.bundestag.de/brd/2026/0727-26B.pdf"},
 begr:{n:"Bundestag: Begründung zum Pflegeneuordnungsgesetz, Drucksache 21/9687",s:"Dezember 2026",u:"https://dserver.bundestag.de/btd/21/096/2109687.pdf"},
 beep:{n:"Bundestag: Entbürokratisierung in der Pflege (Regeln seit 1.1.2026), Drucksache 21/1511",s:"Gesetzentwurf 2025",u:"https://dserver.bundestag.de/btd/21/015/2101511.pdf"},
 punkte:{n:"Bundestag: Punktetabellen der Begutachtung (Anlage 1 und 2 zu § 15 SGB XI), Drucksache 18/6688",s:"2015, Grundlage bis 31.12.2026",u:"https://dserver.bundestag.de/btd/18/066/1806688.pdf"},
 md:{n:"Medizinischer Dienst: Checkliste zur Pflegebegutachtung",s:"Stand Februar 2024",u:"https://www.medizinischerdienst.de/fileadmin/MD-zentraler-Ordner/Downloads/01_Pflegebegutachtung/240322_Checkliste_zur_Pflegebegutachtung_barrierfrei.pdf"},
 vza:{n:"Verbraucherzentrale: Pflegegrad beantragen",s:"abgerufen 23.12.2026",u:"https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/pflegeantrag-und-leistungen/pflegegrad-beantragen-so-gehts-13413"},
 vzb:{n:"Verbraucherzentrale: Auf die Begutachtung vorbereiten",s:"abgerufen 23.12.2026",u:"https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/pflegeantrag-und-leistungen/begutachtung-durch-medizinischen-dienst-so-koennen-sie-sich-vorbereiten-13414"},
 vzw:{n:"Verbraucherzentrale: Widerspruch und Klage",s:"Stand 11.12.2026",u:"https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/pflegeantrag-und-leistungen/pflegegrad-abgelehnt-so-wehren-sie-sich-mit-widerspruch-und-klage-11547"},
 wzp:{n:"Bundesfamilienministerium: Wege zur Pflege",s:"abgerufen 23.12.2026",u:"https://www.wege-zur-pflege.de/"},
 pst:{n:"Bundesgesundheitsministerium: Pflegestützpunkte",s:"Stand 5.1.2026",u:"https://www.bundesgesundheitsministerium.de/service/begriffe-von-a-z/p/pflegestuetzpunkte"},
 ts:{n:"TelefonSeelsorge Deutschland",s:"abgerufen 23.12.2026",u:"https://www.telefonseelsorge.de/telefon/"},
 alz:{n:"Deutsche Alzheimer Gesellschaft: Alzheimer-Telefon",s:"abgerufen 23.12.2026",u:"https://www.deutsche-alzheimer.de/alzheimer-telefon"}
};

/* ---------- Beträge ---------- */
const GRADE=[1,2,3,4,5];
const BETRAG={
 geld:{2:347,3:599,4:800,5:990},
 sach:{2:796,3:1497,4:1859,5:2299},
 tag:{2:721,3:1357,4:1685,5:2085},
 jahr:3539,
 ersatz2027:{2:1100,3:1650,4:2375,5:3000},
 heim:{1:131,2:805,3:1319,4:1855,5:2096},
 rente:{2:"198,62",3:"316,32",4:"514,94",5:"735,63"},
 geld2028:{2:356,3:608,4:809,5:999}
};
const SCHWELLEN={2026:[12.5,27,47.5,70,90],2027:[15,30,50,70,90]};

/* ---------- Zeichen-Bausteine: jede Szene ist eine Liste von Elementen (Fläche 360 × 280) ---------- */
const T=(x,y,s,c="text",g=13,w=600)=>["T",x,y,s,c,g,w];          // Text
const P=(x,y,s,c="akz")=>["P",x,y,s,c];                           // Pille
const I=(x,y,n,g=44,c="akz")=>["I",x,y,n,g,c];                    // Symbol
const A=(x1,y1,x2,y2,c="grau")=>["A",x1,y1,x2,y2,c];              // Pfeil
const B=(x,y,w,h,c="akz",o=1)=>["B",x,y,w,h,c,o];                 // Balken, wächst
const K=(x,y,w,h,c="linie")=>["K",x,y,w,h,c];                     // Kasten
const N=(x,y,v,vor,nach,c="akz",g=34)=>["N",x,y,v,vor,nach,c,g];  // hochzählende Zahl
const kopf=(s,c)=>P(180,24,s,c), fuss=(s,c="text")=>P(180,256,s,c);
/* Symbole mit Beschriftung nebeneinander */
const reihe=(liste,y=110,g=46)=>liste.flatMap(([n,s,c],i)=>{const x=360/liste.length*(i+.5);return[I(x,y,n,g,c||"akz"),...s.split("|").map((z,k)=>T(x,y+g/2+18+k*16,z,"text",12.5))]});
/* Balken untereinander: [Name, Wert, Text, Farbe] */
const balken=(liste,max,y0=58,h=22,ab=40)=>liste.flatMap(([n,v,s,c],i)=>[T(44,y0+i*ab+h/2,n,"grau",13),B(82,y0+i*ab,Math.max(4,170*v/max),h,c||"akz"),T(302,y0+i*ab+h/2,s,"text",14,700)]);
/* Haken-Liste */
const liste=(z,y0=66,ab=36,sym="haken",c="gruen")=>z.flatMap((s,i)=>[I(40,y0+i*ab,sym,20,c),["L",62,y0+i*ab,s,"text",14]]);
/* Zeitstrahl: [Anteil 0..1, oben, unten] */
const strahl=(p,y=140,c="akz")=>[B(56,y-2,248,4,"linie"),...p.flatMap(([q,o,u,f])=>[["O",56+248*q,y,7,f||c],T(56+248*q,y-24,o,"text",13,700),...u.split("|").map((z,k)=>T(56+248*q,y+24+k*16,z,"grau",12.5))])];
const zwei=(a,b)=>[K(14,56,160,166,a.c),K(186,56,160,166,b.c),T(94,80,a.t,a.c,14,700),T(266,80,b.t,b.c,14,700),...(a.i?[I(94,122,a.i,46,a.c)]:[]),...(b.i?[I(266,122,b.i,46,b.c)]:[]),...a.z.map((s,i)=>T(94,(a.i?166:112)+i*20,s,"text",12.5)),...b.z.map((s,i)=>T(266,(b.i?166:112)+i*20,s,"text",12.5))];

/* ---------- Bereiche ---------- */
const BEREICHE=[
 {id:1,name:"Pflegegrade",kurz:"Was pflegebedürftig heißt und wie aus Punkten ein Pflegegrad wird.",farbe:"blau",icon:"stufen"},
 {id:2,name:"Antrag & Besuch",kurz:"Antrag bei der Pflegekasse und gut vorbereitet in die Begutachtung.",farbe:"gruen",icon:"brief"},
 {id:3,name:"Geld & Leistungen",kurz:"Pflegegeld, Pflegedienst, Entlastungsbetrag und die Reform 2027.",farbe:"gold",icon:"euro"},
 {id:4,name:"Auszeit & Hilfe",kurz:"Vertretung, Kurzzeitpflege, Tagespflege, Hilfsmittel und Umbau.",farbe:"violett",icon:"koffer"},
 {id:5,name:"Rechte & Beruf",kurz:"Widerspruch, freie Tage im Job, Pflegezeit und deine Rente.",farbe:"rot",icon:"waage"},
 {id:6,name:"Für dich selbst",kurz:"Überlastung erkennen, Kraft holen und kostenlose Beratung finden.",farbe:"tuerkis",icon:"herz"}
];

/* ---------- Lektionen ---------- */
const LEKTIONEN=[
/* === 1 Pflegegrade === */
{nr:1,b:1,titel:"Was heißt pflegebedürftig?",q:["ratgeber","pnog"],
 schritte:[
  {titel:"Es geht um Selbstständigkeit",text:"Pflegebedürftig ist, wer im Alltag die Hilfe anderer braucht. Entscheidend ist: Was kann der Mensch noch allein? Es zählt nicht, wie viele Minuten die Pflege dauert.",bild:[kopf("Was geht noch allein?"),...reihe([["person","allein"],["hand","mit Hilfe","gold"],["bett","gar nicht","rot"]]),fuss("Hilfe nötig = pflegebedürftig")]},
  {titel:"Körper, Kopf und Seele zählen",text:"Der Grund kann körperlich, geistig oder psychisch sein. Auch Demenz, eine Depression oder eine Behinderung können zu einem Pflegegrad führen.",bild:[kopf("Alle Gründe zählen gleich"),...reihe([["person","Körper"],["kopf","Denken"],["herz","Seele"]])]},
  {titel:"Mindestens sechs Monate",text:"Die Hilfe muss auf Dauer nötig sein, voraussichtlich mindestens sechs Monate. Ein gebrochenes Bein, das nach acht Wochen heilt, reicht nicht.",bild:[kopf("Nicht nur für kurze Zeit"),...strahl([[0,"Start","Hilfe nötig"],[.35,"8 Wochen","Beinbruch:|zu kurz","rot"],[1,"6 Monate","ab hier|zählt es","gruen"]])]},
  {titel:"Schon lange vor dem Bett",text:"Viele stellen den Antrag zu spät. Pflegebedürftig ist man nicht erst, wenn man im Bett liegt. Wer regelmäßig Hilfe beim Waschen, Anziehen oder bei Medikamenten braucht, sollte einen Antrag stellen.",bild:[kopf("Typische erste Zeichen"),...liste(["Hilfe beim Duschen","Hilfe beim Anziehen","Medikamente werden vergessen","Treppe geht nur mit Hilfe"]),fuss("Dann: Antrag stellen","gruen")]}
 ],
 merksatz:"Pflegebedürftig ist, wer mindestens sechs Monate lang Hilfe im Alltag braucht.",
 boxen:{was:"Pflegebedürftig ist ein Begriff aus dem Gesetz. Er meint Menschen, die ihren Alltag nicht mehr ganz allein schaffen und deshalb Hilfe brauchen.",so:"Schau dir einen normalen Tag an: Aufstehen, Waschen, Essen, Medikamente, Toilette, Nacht. Wo hilfst du? Genau diese Stellen zählen.",bedeutet:"Mit einem Pflegegrad zahlt die Pflegekasse Geld oder Hilfe. Ohne Antrag gibt es nichts.",tipp:"Ab 2027 muss die Hilfe „mit hoher Wahrscheinlichkeit“ mindestens sechs Monate nötig sein. Ein kurzer Arztbrief dazu hilft."}},
{nr:2,b:1,titel:"Die sechs Lebensbereiche",q:["ratgeber","punkte"],
 schritte:[
  {titel:"Sechs Bereiche werden geprüft",text:"Bei der Begutachtung schaut eine Fachkraft auf sechs Lebensbereiche. Sie heißen Module.",bild:[kopf("6 Module"),...reihe([["treppe","Bewegen"],["kopf","Denken"],["blitz","Verhalten"]],82,40),...reihe([["dusche","Versorgen"],["pille","Behandeln"],["kalender","Alltag"]],178,40)]},
  {titel:"Nicht alle zählen gleich viel",text:"Selbstversorgung zählt am meisten, nämlich 40 Prozent. Das sind Waschen, Anziehen, Essen, Trinken und Toilette. Der Umgang mit Krankheit und Medikamenten zählt 20 Prozent.",bild:[kopf("So viel zählt jedes Modul"),...[["Bewegen",10],["Denken/Verhalten",15],["Selbstversorgung",40],["Krankheit",20],["Alltag",15]].flatMap(([n,v],i)=>[["L",16,64+i*36,n,"grau",13],B(150,53+i*36,v*3.5,22,v===40?"gold":"akz"),T(328,64+i*36,v+" %","text",14,700)])]},
  {titel:"Denken oder Verhalten",text:"Bei Modul 2 und Modul 3 zählt nur der höhere Wert von beiden. Sie werden nicht zusammengezählt.",bild:[kopf("Nur der höhere Wert zählt"),...zwei({t:"Modul 2",c:"blau",i:"kopf",z:["Denken, Sprechen,","Orientierung"]},{t:"Modul 3",c:"violett",i:"blitz",z:["Unruhe, Ängste,","Abwehr"]}),fuss("nicht beide zusammen","gold")]},
  {titel:"Der Haushalt zählt nicht",text:"Putzen, Einkaufen und Kochen werden zwar abgefragt. Für den Pflegegrad geben sie aber keine Punkte. Die Fragen helfen nur bei der Beratung.",bild:[kopf("Gibt keine Punkte","rot"),...reihe([["haus","Putzen","grau"],["korb","Einkaufen","grau"],["topf","Kochen","grau"]]),fuss("nur für die Beratung wichtig")]}
 ],
 merksatz:"Sechs Module entscheiden. Die Selbstversorgung zählt mit 40 Prozent am meisten.",
 boxen:{was:"Ein Modul ist ein Lebensbereich mit mehreren Fragen. Für jede Antwort gibt es Punkte: je weniger selbstständig, desto mehr Punkte.",so:"Gehe mit unserem Werkzeug „Pflegegrad einschätzen“ alle Fragen durch. Dann weißt du vor dem Besuch, was gefragt wird.",bedeutet:"Wer nur an Putzen und Einkaufen denkt, spricht über das Falsche. Wichtig sind Körperpflege, Essen, Toilette, Medikamente, Orientierung.",tipp:"Nächte nicht vergessen: Nächtliche Unruhe gibt Punkte im Modul Verhalten."}},
{nr:3,b:1,titel:"Von Punkten zum Pflegegrad",q:["ratgeber","pnog"],
 schritte:[
  {titel:"Aus allen Modulen wird eine Zahl",text:"Die Punkte aus den Modulen werden gewichtet und zusammengezählt. Am Ende steht eine Zahl zwischen 0 und 100.",bild:[kopf("0 bis 100 Punkte"),B(30,130,300,20,"linie"),B(30,130,165,20,"akz"),T(30,170,"0","grau"),T(330,170,"100","grau"),N(195,96,55,""," Punkte","akz",26),fuss("je mehr Punkte, desto mehr Hilfe nötig")]},
  {titel:"Die Grenzen bis Ende 2026",text:"Bei einem Antrag bis zum 31. Dezember 2026 gilt: ab 12,5 Punkten Pflegegrad 1, ab 27 Pflegegrad 2, ab 47,5 Pflegegrad 3, ab 70 Pflegegrad 4 und ab 90 Pflegegrad 5.",bild:[kopf("Antrag bis 31.12.2026"),...balken([["PG 1",12.5,"ab 12,5"],["PG 2",27,"ab 27"],["PG 3",47.5,"ab 47,5"],["PG 4",70,"ab 70"],["PG 5",90,"ab 90"]],90)]},
  {titel:"Die Grenzen ab 2027",text:"Bei einem Antrag ab dem 1. Januar 2027 braucht man für die Pflegegrade 1 bis 3 mehr Punkte: 15, 30 und 50. Bei Pflegegrad 4 und 5 bleiben die Grenzen gleich.",bild:[kopf("Antrag ab 1.1.2027","gold"),...balken([["PG 1",15,"ab 15","gold"],["PG 2",30,"ab 30","gold"],["PG 3",50,"ab 50","gold"],["PG 4",70,"ab 70"],["PG 5",90,"ab 90"]],90)]},
  {titel:"Es zählt der Tag des Antrags",text:"Entscheidend ist, wann der Antrag gestellt wurde, nicht wann der Besuch stattfindet. Beispiel: 28 Punkte ergeben nach altem Recht Pflegegrad 2, nach neuem Recht nur Pflegegrad 1.",bild:[kopf("Beispiel: 28 Punkte"),...zwei({t:"bis 31.12.2026",c:"gruen",i:"kalender",z:["Antrag gestellt","→ Pflegegrad 2"]},{t:"ab 1.1.2027",c:"gold",i:"kalender",z:["Antrag gestellt","→ Pflegegrad 1"]})]},
  {titel:"Wer schon einen Pflegegrad hat",text:"Ein Pflegegrad aus der Zeit vor 2027 bleibt bestehen. Er darf nicht allein wegen der neuen Grenzen verloren gehen, auch nicht bei einer neuen Begutachtung.",bild:[kopf("Bestandsschutz","gruen"),I(180,120,"schild",84,"gruen"),T(180,190,"Der alte Pflegegrad bleibt","text",15,700),T(180,212,"trotz neuer Punktgrenzen","grau",13)]}
 ],
 merksatz:"Antrag bis Ende 2026: Pflegegrad 2 ab 27 Punkten. Ab 2027: erst ab 30.",
 boxen:{was:"Die Punktgrenzen heißen Schwellenwerte. Sie legen fest, ab wie vielen Punkten es welchen Pflegegrad gibt.",so:"Punkte je Modul ermitteln, gewichten, zusammenzählen, mit den Grenzen vergleichen. Unser Werkzeug rechnet das für beide Zeiträume aus.",bedeutet:"Zwischen Pflegegrad 1 und 2 liegt der größte Sprung. Erst ab Pflegegrad 2 gibt es Pflegegeld.",tipp:"Ab 2027 ändert sich auch die Umrechnung der Einzelpunkte in einigen Modulen. Darum können sogar die gewichteten Punkte etwas niedriger ausfallen."}},
{nr:4,b:1,titel:"Die Pflegegrade 1 bis 5",q:["bmg26","ratgeber","pnog"],
 schritte:[
  {titel:"Fünf Stufen",text:"Es gibt fünf Pflegegrade. Pflegegrad 1 bedeutet geringe Einschränkungen. Pflegegrad 5 bedeutet schwerste Einschränkungen mit besonderen Anforderungen an die Pflege.",bild:[kopf("Pflegegrad 1 bis 5"),...[1,2,3,4,5].flatMap(i=>[B(28+(i-1)*62,220-i*30,54,i*30,"akz",.35+i*.13),T(55+(i-1)*62,208-i*30,String(i),"text",18,700)]),fuss("je höher, desto mehr Hilfe")]},
  {titel:"Pflegegrad 1",text:"Bei Pflegegrad 1 gibt es kein Pflegegeld. Es gibt aber Zuschüsse zum Umbau, Pflegehilfsmittel, Beratung und Pflegekurse. Den Entlastungsbetrag bekommt nur, wer den Pflegegrad 1 schon Ende 2026 hat, und das bis zum 30. Juni 2028.",bild:[kopf("Pflegegrad 1"),I(40,66,"kreuz",20,"rot"),["L",62,66,"kein Pflegegeld","text",14],...liste(["Zuschuss zum Umbau","Pflegehilfsmittel","Beratung und Pflegekurse"],102),fuss("131 €: ab 2027 nur Bestandsschutz","gold")]},
  {titel:"Ab Pflegegrad 2 gibt es Pflegegeld",text:"Ab Pflegegrad 2 bekommst du Pflegegeld oder Hilfe durch einen Pflegedienst. Dazu kommen Tagespflege, Verhinderungspflege und Kurzzeitpflege.",bild:[kopf("Ab Pflegegrad 2"),...liste(["Pflegegeld oder Pflegedienst","Tagespflege","Vertretung, wenn du ausfällst","Entlastungsbetrag"]),fuss("Der wichtigste Schritt nach oben","gruen")]},
  {titel:"Höherer Grad, mehr Geld",text:"Das Pflegegeld steigt mit dem Pflegegrad: von 347 Euro bei Pflegegrad 2 bis 990 Euro bei Pflegegrad 5 im Monat. Das gilt 2026 und 2027.",bild:[kopf("Pflegegeld im Monat"),...balken([["PG 2",347,"347 €"],["PG 3",599,"599 €"],["PG 4",800,"800 €"],["PG 5",990,"990 €"]],990,66)]},
  {titel:"Es wird schlechter?",text:"Wenn mehr Hilfe nötig wird, kannst du jederzeit einen Antrag auf Höherstufung stellen. Dann kommt es zu einer neuen Begutachtung.",bild:[kopf("Antrag auf Höherstufung"),I(80,130,"stufen",66),A(130,130,220,130,"akz"),I(276,130,"brief",66),T(80,184,"mehr Hilfe nötig"),T(276,184,"neuer Antrag"),fuss("jederzeit möglich","gruen")]}
 ],
 merksatz:"Pflegegeld gibt es erst ab Pflegegrad 2.",
 boxen:{was:"Der Pflegegrad sagt, wie stark jemand im Alltag eingeschränkt ist. Danach richtet sich, was die Pflegekasse zahlt.",so:"Den Pflegegrad findest du im Bescheid der Pflegekasse. Die genauen Beträge zeigt unser Werkzeug „Geld-Übersicht“.",bedeutet:"Je höher der Grad, desto mehr Leistungen. Die meisten Leistungen beginnen bei Pflegegrad 2.",tipp:"Schreibe auf, was sich verändert hat. Unser Pflegetagebuch hilft dir beim Antrag auf Höherstufung."}},

/* === 2 Antrag & Besuch === */
{nr:5,b:2,titel:"Der Antrag bei der Pflegekasse",q:["ratgeber","vza"],
 schritte:[
  {titel:"Pflegekasse = Krankenkasse",text:"Die Pflegekasse sitzt bei der Krankenkasse. Du kannst also die gleiche Adresse und Telefonnummer nehmen. Privat Versicherte wenden sich an ihre private Versicherung.",bild:[kopf("Wohin mit dem Antrag?"),I(94,120,"haus",76),A(150,120,212,120),I(266,120,"euro",66),T(94,180,"Krankenkasse"),T(266,180,"Pflegekasse"),fuss("gleiche Adresse, gleiche Nummer")]},
  {titel:"Ein Satz reicht",text:"Der Antrag braucht am Anfang kein Formular. Ein Satz reicht: „Ich stelle einen Antrag auf Leistungen der Pflegekasse.“ Das geht per Brief, Fax, E-Mail oder Telefon.",bild:[kopf("So einfach fängt es an"),K(34,70,292,92,"akz"),T(180,102,"„Ich stelle einen Antrag auf","text",14),T(180,126,"Leistungen der Pflegekasse.“","text",14),...reihe([["brief",""],["telefon",""]],204,40)]},
  {titel:"Der Monat zählt",text:"Geld gibt es frühestens ab dem Monat, in dem der Antrag gestellt wurde. Wer wartet, verschenkt Geld. Schicke den Antrag so, dass du das Datum später beweisen kannst.",bild:[kopf("Früh stellen lohnt sich"),...strahl([[0,"Juni","Pflege beginnt","rot"],[.5,"","kein Geld"],[1,"Dezember","Antrag: ab hier|gibt es Geld","gruen"]])]},
  {titel:"Wer darf den Antrag stellen?",text:"Am besten stellt der pflegebedürftige Mensch den Antrag selbst. Du kannst es für ihn tun, wenn du eine Vollmacht hast oder als Betreuer eingesetzt bist. Lege dann eine Kopie davon bei.",bild:[kopf("Wer darf?"),...reihe([["person","der Mensch|selbst"],["stift","du mit|Vollmacht"],["waage","rechtlicher|Betreuer"]],104)]},
  {titel:"Danach meldet sich die Kasse",text:"Die Pflegekasse schickt ein Formular und beauftragt den Medizinischen Dienst. Außerdem bietet sie dir einen Termin für eine kostenlose Pflegeberatung an, innerhalb von zwei Wochen.",bild:[kopf("So geht es weiter"),...liste(["Formular kommt per Post","Beratung innerhalb von 2 Wochen","Termin zur Begutachtung","Bescheid der Pflegekasse"],66,40,"haken")]}
 ],
 merksatz:"Ein Satz an die Krankenkasse reicht. Je früher, desto besser.",
 boxen:{was:"Mit dem Antrag bittest du die Pflegekasse zu prüfen, ob ein Pflegegrad vorliegt.",so:"Musterbrief aus dem Werkzeug „Checklisten“ nehmen, Namen und Versicherungsnummer eintragen, abschicken, Datum aufschreiben.",bedeutet:"Das Datum des Antrags entscheidet über den ersten Zahlmonat. Zum Jahreswechsel 2026/2027 entscheidet es auch über die Punktgrenzen.",tipp:"Voraussetzung: In den letzten zehn Jahren mindestens zwei Jahre in die Pflegeversicherung eingezahlt oder familienversichert."}},
{nr:6,b:2,titel:"Fristen: So schnell muss es gehen",q:["ratgeber","pnog"],
 schritte:[
  {titel:"25 Arbeitstage",text:"Normalerweise muss die Pflegekasse innerhalb von 25 Arbeitstagen schriftlich entscheiden. Das sind etwa fünf Wochen.",bild:[kopf("Zeit für die Entscheidung"),N(180,120,25,""," Arbeitstage","akz",36),T(180,160,"etwa 5 Wochen","grau",14)]},
  {titel:"In Eilfällen schneller",text:"Liegt der Mensch im Krankenhaus und ist die Versorgung danach unsicher, muss die Begutachtung in fünf Arbeitstagen stattfinden. Das gilt auch im Hospiz und bei Palliativ-Versorgung. Bei angekündigter Pflegezeit sind es zu Hause zehn Arbeitstage.",bild:[kopf("Eilfälle"),...zwei({t:"5 Arbeitstage",c:"rot",i:"bett",z:["Krankenhaus, Reha,","Hospiz, palliativ"]},{t:"10 Arbeitstage",c:"gold",i:"haus",z:["zu Hause, Pflegezeit","ist angekündigt"]})]},
  {titel:"Zu spät? 70 Euro pro Woche",text:"Verpasst die Kasse die Frist und ist selbst schuld, muss sie 70 Euro für jede angefangene Woche zahlen.",bild:[kopf("Wenn die Kasse zu spät ist"),N(180,118,70,""," €","gold",48),T(180,164,"für jede angefangene Woche","text",14),fuss("gilt nicht im Heim ab Pflegegrad 2")]},
  {titel:"Achtung: Pause Anfang 2027",text:"Vom 1. Januar bis zum 30. April 2027 gilt die Frist von 25 Arbeitstagen vorübergehend nicht. Nur wenn die Entscheidung besonders dringend ist, bleibt es bei 25 Arbeitstagen.",bild:[kopf("Sonderregel 2027","rot"),...strahl([[0,"1. Januar","Frist macht|Pause","rot"],[.7,"30. April","letzter Tag|der Pause","rot"],[1,"Mai","25 Tage|wieder","gruen"]])]},
  {titel:"Dringend? Dann sagen",text:"Schreibe in den Antrag, wenn es eilt. Zum Beispiel: Die Entlassung aus dem Krankenhaus steht bevor, oder die Pflegeperson fällt aus.",bild:[kopf("Das solltest du schreiben"),...liste(["Entlassung steht bevor","Pflegeperson fällt aus","Pflegezeit ist angekündigt","Palliativ-Versorgung"],70,40,"ausruf","rot")]}
 ],
 merksatz:"25 Arbeitstage sind die Regel. Von Januar bis April 2027 macht die Frist Pause.",
 boxen:{was:"Eine Frist sagt, bis wann die Pflegekasse oder du etwas erledigen muss.",so:"Zähle ab dem Tag, an dem der Antrag bei der Kasse ankommt. Nur Arbeitstage zählen, also keine Wochenenden und Feiertage.",bedeutet:"Auch wenn es länger dauert: Wird der Pflegegrad bewilligt, gibt es das Geld rückwirkend ab dem Antragsmonat.",tipp:"Notiere jeden Anruf mit Datum und Namen. Das hilft, wenn es zu Verzögerungen kommt."}},
{nr:7,b:2,titel:"Den Besuch vorbereiten",q:["md","vzb"],
 schritte:[
  {titel:"Ein paar Tage Tagebuch",text:"Schreibe vor dem Termin eine bis zwei Wochen lang auf, wobei du hilfst. Notiere auch die Nacht. So vergisst du im Gespräch nichts.",bild:[kopf("Vorher aufschreiben"),I(90,130,"buch",84),...[["Waschen",92],["Medikamente",120],["Nachts 2× auf",148],["Anziehen",176]].flatMap(([s,y])=>[I(172,y,"haken",18,"gruen"),["L",190,y,s,"text",14]]),fuss("Werkzeug: Pflegetagebuch")]},
  {titel:"Unterlagen bereitlegen",text:"Lege Arztberichte, Entlassungsbriefe und den Medikamentenplan bereit. Dazu Schwerbehindertenausweis und Pflegedokumentation, wenn es sie gibt. Was fehlt, musst du nicht extra anfordern.",bild:[kopf("Das kommt auf den Tisch"),...liste(["Arztberichte, Klinikbriefe","Medikamentenplan","Schwerbehindertenausweis","Mappe vom Pflegedienst","Liste der Hilfsmittel"],64,36)]},
  {titel:"Nicht allein sein",text:"Beim Termin sollte die Person dabei sein, die am meisten pflegt. Gibt es eine rechtliche Betreuung, sage dort Bescheid.",bild:[kopf("Zu zweit ist besser"),I(130,126,"person",80),I(228,126,"hand",80,"gruen"),T(180,190,"Pflegeperson sitzt dabei","text",15,700)]},
  {titel:"Die Module kennen",text:"Gehe vorher die Fragen der sechs Module durch. Überlege zu jeder Frage ein Beispiel aus dem Alltag.",bild:[kopf("Ein Beispiel je Frage"),K(24,64,312,56,"akz"),T(180,84,"„Kann sie sich allein anziehen?“","akz",14),T(180,104,"Frage","grau",12.5),K(24,140,312,72,"gruen"),T(180,162,"„Knöpfe schließe ich jeden Morgen.","text",14),T(180,182,"Strümpfe schafft sie nicht.“","text",14),T(180,201,"Beispiel","grau",12.5)]}
 ],
 merksatz:"Tagebuch führen, Unterlagen bereitlegen, nicht allein sein.",
 boxen:{was:"Der Medizinische Dienst (MD) prüft im Auftrag der Pflegekasse. Bei privat Versicherten macht das Medicproof.",so:"Tagebuch ausdrucken, Unterlagen in eine Mappe legen, Pflegeperson einladen, Checkliste „Vor dem Besuch“ abhaken.",bedeutet:"Der Besuch dauert oft nur bis zu einer Stunde. Was in dieser Stunde nicht gesagt wird, steht auch nicht im Gutachten.",tipp:"Der Besuch wird immer vorher angekündigt. Es gibt keine unangekündigten Besuche."}},
{nr:8,b:2,titel:"Der Tag der Begutachtung",q:["ratgeber","vzb"],
 schritte:[
  {titel:"Ein ganz normaler Tag",text:"Räume nicht extra auf und kleide den Menschen nicht besonders schick. Die Gutachterin oder der Gutachter soll sehen, wie der Alltag wirklich ist.",bild:[kopf("Zeigen, wie es ist"),I(180,116,"haus",96),T(180,190,"nicht schöner, nicht schlimmer","text",15,700)]},
  {titel:"Scham und Stolz",text:"Viele sagen beim Termin: „Das kann ich noch alles allein.“ Aus Scham oder weil sie es selbst so glauben. Dann erkläre ruhig, wie es wirklich ist.",bild:[kopf("Oft passiert das"),K(20,66,190,44,"rot"),T(115,88,"„Das kann ich allein.“","text",14),K(120,140,220,60,"gruen"),T(230,160,"„Beim Duschen helfe","text",14),T(230,180,"ich jedes Mal.“","text",14)]},
  {titel:"Unter vier Augen",text:"Fällt es schwer, vor dem Angehörigen offen zu reden? Bitte um ein kurzes Gespräch unter vier Augen. Das ist erlaubt und oft hilfreich.",bild:[kopf("Vier-Augen-Gespräch"),I(110,124,"person",80),I(250,124,"person",80,"gruen"),T(110,184,"du"),T(250,184,"Fachkraft"),I(180,104,"sprech",40,"gold")]},
  {titel:"Ehrlich bleiben",text:"Übertreibe nicht. Die Fachkräfte haben viel Erfahrung und merken das. Beschreibe einen normalen Tag und sage dazu, wie oft es schlechte Tage gibt.",bild:[kopf("Gute Sätze"),...liste(["„An drei Tagen pro Woche …“","„Nachts stehe ich zweimal auf.“","„Ohne mich vergisst er …“"],76,44,"sprech","gruen"),fuss("Zahlen und Beispiele helfen")]},
  {titel:"Gutachten kommt mit dem Bescheid",text:"Nach dem Besuch schreibt die Fachkraft ein Gutachten. Die Pflegekasse entscheidet und schickt dir Bescheid und Gutachten. Prüfe beides in Ruhe.",bild:[kopf("Danach"),...reihe([["person","Besuch"],["stift","Gutachten"],["brief","Bescheid"]],116),A(94,116,144,116),A(212,116,264,116),fuss("Gutachten immer aufheben")]}
 ],
 merksatz:"Zeige den normalen Alltag. Nicht schöner und nicht schlimmer.",
 boxen:{was:"Die Begutachtung ist ein Gespräch zu Hause. Eine Pflegefachkraft oder Ärztin fragt die sechs Module ab.",so:"Tagebuch danebenlegen, bei jeder Frage ein Beispiel nennen, Wichtiges am Ende noch einmal sagen.",bedeutet:"Bei der ersten Prüfung und bei einem Widerspruch kommt in der Regel jemand nach Hause. Telefon oder Video gibt es nur in bestimmten Fällen.",tipp:"Mache dir direkt nach dem Besuch Notizen: Was wurde gefragt, was fehlte? Das hilft bei einem Widerspruch."}},

/* === 3 Geld & Leistungen === */
{nr:9,b:3,titel:"Pflegegeld",q:["bmg26","ratgeber","pnog","beep"],
 schritte:[
  {titel:"Geld für Pflege durch Angehörige",text:"Pflegegeld gibt es, wenn Angehörige, Freunde oder Nachbarn zu Hause pflegen. Voraussetzung ist mindestens Pflegegrad 2.",bild:[kopf("Pflege durch dich"),I(110,120,"haus",84),I(236,120,"euro",74,"gruen"),A(158,120,194,120),fuss("ab Pflegegrad 2")]},
  {titel:"So viel gibt es",text:"2026 und 2027 sind es im Monat 347 Euro bei Pflegegrad 2, 599 Euro bei Pflegegrad 3, 800 Euro bei Pflegegrad 4 und 990 Euro bei Pflegegrad 5. Ab 2028 steigt es um 9 Euro.",bild:[kopf("Pflegegeld pro Monat"),...balken([["PG 2",347,"347 €"],["PG 3",599,"599 €"],["PG 4",800,"800 €"],["PG 5",990,"990 €"]],990,62),fuss("ab 2028: jeweils + 9 €","gruen")]},
  {titel:"Wer bekommt das Geld?",text:"Das Pflegegeld geht an den pflegebedürftigen Menschen. Er kann frei entscheiden, was er damit macht. Meistens gibt er es an die Person weiter, die ihn pflegt.",bild:[kopf("Der Weg des Geldes"),...reihe([["euro","Pflegekasse"],["person","pflegebedürf-|tiger Mensch"],["hand","du","gruen"]],112),A(92,112,146,112),A(212,112,266,112)]},
  {titel:"Pflichtbesuch zweimal im Jahr",text:"Wer nur Pflegegeld bekommt, muss jedes Halbjahr einen Beratungsbesuch machen lassen. Das gilt seit 2026 für die Pflegegrade 2 bis 5. Wer ihn vergisst, riskiert eine Kürzung.",bild:[kopf("Beratungsbesuch"),...strahl([[.2,"1. Halbjahr","einmal"],[.8,"2. Halbjahr","einmal"]]),fuss("Sonst droht weniger Geld","rot")]},
  {titel:"Bei Krankenhaus und Urlaub",text:"Im Krankenhaus und in der Reha läuft das Pflegegeld bis zu acht Wochen weiter. Bei Verhinderungspflege und Kurzzeitpflege gibt es bis zu acht Wochen im Jahr die Hälfte.",bild:[kopf("Bis zu 8 Wochen"),...zwei({t:"voll",c:"gruen",i:"bett",z:["Krankenhaus","und Reha"]},{t:"halb",c:"gold",i:"koffer",z:["Vertretung und","Kurzzeitpflege"]})]}
 ],
 merksatz:"Pflegegeld 2026 und 2027: 347, 599, 800 oder 990 Euro im Monat.",
 boxen:{was:"Pflegegeld ist eine Anerkennung für Menschen, die zu Hause gepflegt werden. Es geht an den Pflegebedürftigen.",so:"Im Antrag „Pflegegeld“ ankreuzen. Beratungsbesuche im Kalender eintragen, zum Beispiel für März und September.",bedeutet:"Für das Geld musst du keine Rechnungen sammeln. Aber die Pflege muss wirklich sichergestellt sein.",tipp:"Der Beratungsbesuch ist kostenlos und keine Prüfung gegen dich. Nutze ihn für Fragen. Jeder zweite darf per Video sein, der erste nicht."}},
{nr:10,b:3,titel:"Hilfe durch den Pflegedienst",q:["bmg26","ratgeber","pnog"],
 schritte:[
  {titel:"Sachleistung heißt: Dienst statt Geld",text:"Kommt ein ambulanter Pflegedienst ins Haus, rechnet er direkt mit der Pflegekasse ab. Das nennt man Pflegesachleistung.",bild:[kopf("Pflegedienst kommt"),...reihe([["auto","Pflegedienst"],["haus","zu Hause"],["euro","Kasse zahlt"]],116),A(92,116,146,116)]},
  {titel:"So viel zahlt die Kasse",text:"Der Höchstbetrag im Monat ist 796 Euro bei Pflegegrad 2, 1.497 Euro bei Pflegegrad 3, 1.859 Euro bei Pflegegrad 4 und 2.299 Euro bei Pflegegrad 5. Das gilt 2026 und auch 2027.",bild:[kopf("Höchstbetrag pro Monat"),...balken([["PG 2",796,"796 €"],["PG 3",1497,"1.497 €"],["PG 4",1859,"1.859 €"],["PG 5",2299,"2.299 €"]],2299,66)]},
  {titel:"Was macht der Dienst?",text:"Der Dienst hilft beim Waschen, Anziehen, Essen und Bewegen. Er kann auch betreuen und im Haushalt helfen. Spritzen und Verbände zahlt die Krankenkasse extra, wenn der Arzt sie verordnet.",bild:[kopf("Das ist möglich"),...reihe([["dusche","Körper-|pflege"],["sprech","Betreuung"],["topf","Haushalt"]],96,44),P(180,206,"Spritzen, Verbände: Krankenkasse","blau")]},
  {titel:"Mehr als der Höchstbetrag?",text:"Was über dem Höchstbetrag liegt, zahlst du selbst. Lass dir deshalb vorher einen Kostenvoranschlag geben. Den muss der Dienst dir machen.",bild:[kopf("Beispiel Pflegegrad 2"),T(180,64,"Rechnung: 900 €","text",15,700),B(40,86,248,34,"gruen"),B(288,86,32,34,"rot"),T(150,140,"Kasse: 796 €","gruen",14,700),T(292,140,"du: 104 €","rot",14,700),fuss("Kostenvoranschlag verlangen")]}
 ],
 merksatz:"Der Pflegedienst rechnet direkt mit der Kasse ab, bis zum Höchstbetrag.",
 boxen:{was:"Pflegesachleistung bedeutet: Statt Geld bekommst du Arbeit von Fachleuten.",so:"Pflegedienst mit Zulassung suchen, Kostenvoranschlag holen, Vertrag in Ruhe lesen, dann unterschreiben.",bedeutet:"Der Betrag ist mehr als doppelt so hoch wie das Pflegegeld. Dafür gibt es kein Geld auf die Hand.",tipp:"Die Pflegekasse schickt dir kostenlos eine Liste mit Diensten und Preisen in deiner Nähe."}},
{nr:11,b:3,titel:"Beides mischen: Kombinationsleistung",q:["ratgeber","pnog"],
 schritte:[
  {titel:"Du pflegst, der Dienst hilft",text:"Du kannst Pflegegeld und Pflegedienst mischen. Dann bekommst du einen Teil des Pflegegeldes weiter.",bild:[kopf("Mischen erlaubt"),I(100,120,"hand",80,"gruen"),T(180,120,"+","text",34,700),I(260,120,"auto",80),T(100,182,"du"),T(260,182,"Pflegedienst")]},
  {titel:"Erst den Dienst rechnen",text:"Beispiel mit Pflegegrad 2: Der Dienst kostet 398 Euro im Monat. Möglich wären 796 Euro. Also sind 50 Prozent verbraucht.",bild:[kopf("Schritt 1: Dienst"),B(40,92,280,34,"linie"),B(40,92,140,34,"akz"),T(110,144,"398 €","akz",15,700),T(298,144,"796 €","grau",14),N(180,196,50,""," % verbraucht","text",22)]},
  {titel:"Dann das Pflegegeld",text:"50 Prozent sind verbraucht, also bleiben 50 Prozent vom Pflegegeld. Die Hälfte von 347 Euro sind rund 173 Euro.",bild:[kopf("Schritt 2: Pflegegeld"),B(40,92,280,34,"linie"),B(40,92,140,34,"gruen"),T(110,144,"173 €","gruen",15,700),T(298,144,"347 €","grau",14),T(180,196,"50 % bleiben für dich","text",18,700)]},
  {titel:"Umwandeln: bis zu 40 Prozent",text:"Nutzt du den Pflegedienst nicht voll, kannst du bis zu 40 Prozent des Betrags für anerkannte Alltagshilfen verwenden. Zum Beispiel für eine Betreuungsgruppe oder Haushaltshilfe.",bild:[kopf("Umwandlungsanspruch"),B(40,92,280,34,"linie"),B(208,92,112,34,"gold"),T(264,144,"bis 40 %","gold",15,700),...reihe([["sprech","Betreuung"],["haus","Haushaltshilfe"]],190,36)]}
 ],
 merksatz:"Wie viel Prozent der Dienst verbraucht, so viel Prozent fehlen beim Pflegegeld.",
 boxen:{was:"Kombinationsleistung heißt: ein Teil Pflegedienst, ein Teil Pflegegeld.",so:"Kosten des Dienstes durch den Höchstbetrag teilen. Das ist der Prozentsatz, der beim Pflegegeld abgezogen wird.",bedeutet:"Du musst dich nicht zwischen Geld und Dienst entscheiden. Viele lassen nur das Duschen vom Dienst machen.",tipp:"Im Werkzeug „Geld-Übersicht“ kannst du deinen eigenen Fall ausrechnen."}},
{nr:12,b:3,titel:"Der Entlastungsbetrag",q:["bmg26","ratgeber","pnog","begr"],
 schritte:[
  {titel:"131 Euro im Monat extra",text:"2026 gibt es für alle Pflegegrade bis zu 131 Euro im Monat zusätzlich. Das Geld gibt es nicht bar, sondern gegen Rechnungen.",bild:[kopf("2026: für alle Pflegegrade"),N(180,118,131,""," €","akz",50),T(180,164,"pro Monat, gegen Rechnung","text",14)]},
  {titel:"Wofür darf ich es nutzen?",text:"Zum Beispiel für anerkannte Alltagshilfen im Haushalt, für Betreuungsgruppen, für Tagespflege, Kurzzeitpflege oder den Pflegedienst. Waschen und Duschen durch den Dienst geht damit nur bei Pflegegrad 1.",bild:[kopf("Dafür ist es da"),...liste(["Haushaltshilfe (anerkannt)","Betreuungsgruppe, Begleitung","Tagespflege, Kurzzeitpflege","Pflegedienst (Betreuung)"],66,40)]},
  {titel:"Neu ab 2027: pro Vierteljahr",text:"Ab Januar 2027 gibt es für die Pflegegrade 2 bis 5 bis zu 393 Euro je Vierteljahr. Das ist gleich viel wie vorher. Was am Ende des Vierteljahres übrig ist, verfällt.",bild:[kopf("Ab 2027: Pflegegrad 2 bis 5","gold"),...[0,1,2,3].flatMap(i=>[K(18+i*83,78,75,70,"gold"),T(55+i*83,104,"393 €","gold",17,700),T(55+i*83,128,["Jan–Mär","Apr–Jun","Jul–Sep","Okt–Dez"][i],"grau",12.5)]),fuss("Rest verfällt am Quartalsende","rot")]},
  {titel:"Reste aus 2026",text:"Hast du 2026 nicht alles verbraucht? Diese Reste kannst du noch bis zum 30. Juni 2027 nutzen. Danach sind sie weg.",bild:[kopf("Guthaben aus 2026"),...strahl([[0,"2026","angespart"],[1,"30.6.2027","letzter Tag","rot"]]),fuss("jetzt noch einplanen","gruen")]},
  {titel:"Pflegegrad 1 ab 2027",text:"Wer erst ab 2027 in Pflegegrad 1 eingestuft wird, erhält keinen Entlastungsbetrag mehr. Wer am 31. Dezember 2026 schon Pflegegrad 1 hatte, darf ihn bis zum 30. Juni 2028 weiter nutzen.",bild:[kopf("Pflegegrad 1"),...zwei({t:"schon Ende 2026",c:"gruen",i:"schild",z:["Betrag bleibt bis","30. Juni 2028"]},{t:"neu ab 2027",c:"rot",i:"kreuz",z:["kein","Entlastungsbetrag"]})]}
 ],
 merksatz:"2026: 131 Euro im Monat. Ab 2027: 393 Euro im Vierteljahr, Rest verfällt.",
 boxen:{was:"Der Entlastungsbetrag soll dir als pflegender Person freie Zeit verschaffen.",so:"Frage die Pflegekasse nach anerkannten Angeboten in deiner Nähe. Rechnung bezahlen, einreichen, Geld zurückbekommen.",bedeutet:"Viele lassen dieses Geld liegen. Dabei gibt es im Jahr bis zu 1.572 Euro.",tipp:"Prüfe jetzt dein Guthaben aus 2026. Ein Anruf bei der Pflegekasse reicht."}},
{nr:13,b:3,titel:"Die Reform 2027 auf einen Blick",q:["pnog","pnogbr","begr"],
 schritte:[
  {titel:"Ein neues Gesetz",text:"Der Bundestag hat am 11. Dezember 2026 das Pflegeneuordnungsgesetz beschlossen. Der Bundesrat hat es am 18. Dezember durchgelassen. Das meiste gilt ab dem 1. Januar 2027.",bild:[kopf("Neue Regeln","gold"),...strahl([[.1,"11.12.","Bundestag"],[.5,"18.12.","Bundesrat"],[.9,"1.1.2027","gilt","gruen"]])]},
  {titel:"Das wird schwerer",text:"Für die Pflegegrade 1 bis 3 braucht man mehr Punkte. Bei neuem Pflegegrad 1 gibt es keinen Entlastungsbetrag. Handschuhe, Desinfektionsmittel und Ähnliches bezahlt die Kasse nur noch bis zum 25. Geburtstag.",bild:[kopf("Weniger als vorher","rot"),...liste(["Mehr Punkte für PG 1, 2 und 3","Kein Entlastungsbetrag bei neuem PG 1","42 € Verbrauchsmittel nur bis 25","Restgeld verfällt im Quartal"],70,42,"minus","rot")]},
  {titel:"Das bleibt",text:"Pflegegeld, Pflegedienst-Beträge und Tagespflege bleiben 2027 gleich. Ein alter Pflegegrad geht wegen der neuen Grenzen nicht verloren.",bild:[kopf("Bleibt gleich","gruen"),...liste(["Pflegegeld","Beträge für den Pflegedienst","Beträge für Tagespflege","Alte Pflegegrade geschützt"],70,42)]},
  {titel:"Vertretung mit neuem Namen",text:"Der gemeinsame Jahresbetrag heißt jetzt Überbrückungsbetrag. Es bleiben 3.539 Euro im Jahr. Für die Verhinderungspflege gibt es davon aber nur noch einen Teil, je nach Pflegegrad.",bild:[kopf("Überbrückungsbetrag 3.539 €","gold"),T(180,52,"davon für Verhinderungspflege höchstens:","grau",12.5),...balken([["PG 2",1100,"1.100 €"],["PG 3",1650,"1.650 €"],["PG 4",2375,"2.375 €"],["PG 5",3000,"3.000 €"]],3539,74)]},
  {titel:"Später kommt noch mehr",text:"Ab 2028 steigt das Pflegegeld um 9 Euro. Ab Juli 2028 gibt es die Pflegebegleitung: Eine feste Fachperson hilft euch zu Hause und ersetzt den Beratungsbesuch.",bild:[kopf("Ausblick"),...strahl([[.12,"2027","neue Grenzen"],[.5,"1.1.2028","Pflegegeld|+ 9 €","gruen"],[.88,"1.7.2028","Pflege-|begleitung","gruen"]])]}
 ],
 merksatz:"Ab 2027: höhere Punktgrenzen, gleiches Pflegegeld, Schutz für alte Pflegegrade.",
 boxen:{was:"Das Pflegeneuordnungsgesetz (kurz PNOG) ändert viele Regeln der Pflegeversicherung.",so:"In dieser App steht überall dabei, ob eine Regel 2026 oder ab 2027 gilt.",bedeutet:"Wer noch 2026 den Antrag stellt, wird nach den alten Punktgrenzen eingestuft.",tipp:"Stand dieser Seite: "+STAND_DATUM+". Ob das Gesetz schon im Bundesgesetzblatt steht, konnten wir an diesem Tag noch nicht prüfen. Frage im Zweifel deine Pflegekasse."}},

/* === 4 Auszeit & Hilfe === */
{nr:14,b:4,titel:"Verhinderungspflege: deine Vertretung",q:["bmg26","ratgeber","pnog"],
 schritte:[
  {titel:"Wenn du mal nicht kannst",text:"Du bist krank, im Urlaub oder brauchst eine Pause? Dann zahlt die Pflegekasse eine Ersatzpflege. Das gilt ab Pflegegrad 2 für bis zu acht Wochen im Jahr, auch stundenweise.",bild:[kopf("Jemand springt ein"),...reihe([["koffer","Urlaub"],["bett","krank"],["tasse","Pause"]]),fuss("auch für ein paar Stunden","gruen")]},
  {titel:"2026: bis zu 3.539 Euro",text:"2026 gibt es einen gemeinsamen Topf für Verhinderungspflege und Kurzzeitpflege. Darin sind bis zu 3.539 Euro im Jahr. Du kannst ihn frei aufteilen.",bild:[kopf("Gemeinsamer Topf 2026"),N(180,104,3539,""," €","akz",40),T(180,142,"im Jahr","grau",14),...reihe([["person","Vertretung"],["bett","Kurzzeitpflege"]],186,36)]},
  {titel:"Wenn die Familie einspringt",text:"Übernehmen nahe Verwandte oder Mitbewohner, zahlt die Kasse meist höchstens das doppelte Pflegegeld. Bei Pflegegrad 2 sind das 694 Euro im Jahr. Fahrkosten und Verdienstausfall kommen dazu, wenn du sie belegst.",bild:[kopf("Nahe Verwandte: 2 × Pflegegeld"),...balken([["PG 2",694,"694 €"],["PG 3",1198,"1.198 €"],["PG 4",1600,"1.600 €"],["PG 5",1980,"1.980 €"]],1980,62),fuss("+ Fahrkosten und Verdienstausfall")]},
  {titel:"Ab 2027: neue Obergrenzen",text:"Ab 2027 heißt der Topf Überbrückungsbetrag. Für die Vertretung zu Hause gibt es daraus höchstens 1.100, 1.650, 2.375 oder 3.000 Euro, je nach Pflegegrad. Der Rest ist für Kurzzeitpflege und Notfälle.",bild:[kopf("Vertretung ab 2027, pro Jahr","gold"),...balken([["PG 2",1100,"1.100 €","gold"],["PG 3",1650,"1.650 €","gold"],["PG 4",2375,"2.375 €","gold"],["PG 5",3000,"3.000 €","gold"]],3000,66)]},
  {titel:"Rechnung nicht vergessen",text:"Du musst vorher keinen Antrag stellen. Aber reiche die Rechnungen spätestens bis zum Ende des nächsten Jahres ein. Für eine Vertretung im November 2026 ist das der 31. Dezember 2027.",bild:[kopf("Frist für die Rechnung"),...strahl([[0,"Nov. 2026","Vertretung"],[1,"31.12.2027","letzter Tag","rot"]]),fuss("danach gibt es kein Geld mehr","rot")]}
 ],
 merksatz:"Ab Pflegegrad 2 zahlt die Kasse deine Vertretung, auch stundenweise.",
 boxen:{was:"Verhinderungspflege ist Ersatz, wenn die Pflegeperson ausfällt. Pflegen können ein Dienst, Nachbarn, Freunde oder Verwandte.",so:"Vertretung organisieren, Stunden und Kosten aufschreiben, Quittung geben lassen, Erstattung beantragen.",bedeutet:"Das Pflegegeld läuft währenddessen bis zu acht Wochen zur Hälfte weiter.",tipp:"Regelmäßig zwei Stunden pro Woche nur für dich: Auch dafür ist die Verhinderungspflege da."}},
{nr:15,b:4,titel:"Kurzzeitpflege im Heim",q:["bmg26","ratgeber","pnog"],
 schritte:[
  {titel:"Für eine Zeit ins Pflegeheim",text:"Geht die Pflege zu Hause gerade nicht, kann der Mensch vorübergehend in ein Pflegeheim. Zum Beispiel nach dem Krankenhaus oder wenn du selbst ausfällst.",bild:[kopf("Nur für kurze Zeit"),...reihe([["bett","Krankenhaus"],["haus","Pflegeheim"],["herz","wieder daheim","gruen"]],116),A(92,116,146,116),A(212,116,266,116)]},
  {titel:"Bis zu acht Wochen",text:"Kurzzeitpflege gibt es ab Pflegegrad 2 für bis zu acht Wochen im Jahr. Das Geld kommt aus dem Topf mit 3.539 Euro. Das ist 2026 und 2027 gleich.",bild:[kopf("Ab Pflegegrad 2"),N(180,104,8,"bis zu "," Wochen","akz",32),N(180,164,3539,"bis zu "," €","gold",32),T(180,200,"pro Kalenderjahr","grau",14)]},
  {titel:"Was du selbst zahlst",text:"Die Kasse zahlt nur die Pflege. Zimmer, Essen und Investitionskosten zahlst du selbst. Dafür kannst du den Entlastungsbetrag einsetzen.",bild:[kopf("Wer zahlt was?"),...zwei({t:"Kasse",c:"gruen",i:"hand",z:["Pflege und","Betreuung"]},{t:"du",c:"rot",i:"euro",z:["Zimmer, Essen,","Investitionen"]}),fuss("Entlastungsbetrag hilft hier")]},
  {titel:"Früh suchen",text:"Freie Plätze sind knapp, besonders in den Ferien. Frage früh bei Heimen an. Im Krankenhaus hilft der Sozialdienst bei der Suche.",bild:[kopf("So findest du einen Platz"),...liste(["Pflegekasse nach Liste fragen","Pflegestützpunkt anrufen","Sozialdienst im Krankenhaus","Mehrere Heime anfragen"],68,40)]}
 ],
 merksatz:"Kurzzeitpflege: bis zu acht Wochen im Heim, bis zu 3.539 Euro im Jahr.",
 boxen:{was:"Kurzzeitpflege ist ein Aufenthalt auf Zeit in einem Pflegeheim.",so:"Platz suchen, Antrag bei der Pflegekasse stellen, Vertrag prüfen, Tasche packen.",bedeutet:"Auch hier läuft das halbe Pflegegeld bis zu acht Wochen weiter.",tipp:"Der Topf ist gemeinsam. Hast du schon viel für Vertretung ausgegeben, bleibt weniger für die Kurzzeitpflege."}},
{nr:16,b:4,titel:"Tagespflege: tagsüber gut betreut",q:["bmg26","ratgeber","pnog"],
 schritte:[
  {titel:"Morgens hin, abends zurück",text:"In der Tagespflege verbringt der Mensch den Tag in einer Einrichtung. Abends ist er wieder zu Hause. Meist holt ein Fahrdienst ihn ab.",bild:[kopf("Ein Tag in der Tagespflege"),...strahl([[0,"morgens","Fahrdienst"],[.5,"tagsüber","Essen, Spiele,|Bewegung"],[1,"abends","zu Hause","gruen"]])]},
  {titel:"Eigenes Geld dafür",text:"Dafür gibt es einen eigenen Betrag: 721 Euro bei Pflegegrad 2, 1.357 Euro bei Pflegegrad 3, 1.685 Euro bei Pflegegrad 4 und 2.085 Euro bei Pflegegrad 5 im Monat. Das gilt 2026 und 2027.",bild:[kopf("Bis zu … pro Monat"),...balken([["PG 2",721,"721 €"],["PG 3",1357,"1.357 €"],["PG 4",1685,"1.685 €"],["PG 5",2085,"2.085 €"]],2085,66)]},
  {titel:"Das Pflegegeld bleibt voll",text:"Tagespflege wird nicht vom Pflegegeld abgezogen. Du bekommst beides in voller Höhe.",bild:[kopf("Beides zusammen","gruen"),I(94,116,"euro",70,"gold"),T(180,116,"+","text",36,700),I(266,116,"tasse",70),T(94,176,"Pflegegeld"),T(266,176,"Tagespflege"),fuss("nichts wird abgezogen","gruen")]},
  {titel:"Ideal, wenn du arbeitest",text:"Schon ein oder zwei Tage pro Woche geben dir Luft. Essen und Räume zahlst du selbst, die Pflege und die Fahrt zahlt die Kasse bis zum Höchstbetrag.",bild:[kopf("Zwei Tage Luft"),...["Mo","Di","Mi","Do","Fr"].flatMap((d,i)=>[K(22+i*64,88,58,64,i===1||i===3?"gruen":"linie"),T(51+i*64,108,d,"grau",13),...(i===1||i===3?[I(51+i*64,132,"haken",22,"gruen")]:[])]),fuss("Zeit für Arbeit, Arzt, dich selbst")]}
 ],
 merksatz:"Tagespflege kostet dich kein Pflegegeld. Es gibt sie zusätzlich.",
 boxen:{was:"Tagespflege ist Betreuung am Tag. Es gibt auch Nachtpflege, sie ist aber selten.",so:"Einrichtung anschauen, Probetag machen, Antrag bei der Pflegekasse stellen.",bedeutet:"Es ist eine der besten Entlastungen und wird oft übersehen.",tipp:"Der erste Tag fällt oft schwer. Gib der Sache drei bis vier Besuche Zeit."}},
{nr:17,b:4,titel:"Hilfsmittel und Umbau",q:["bmg26","pnog","begr"],
 schritte:[
  {titel:"Umbau: bis zu 4.180 Euro",text:"Für Umbauten in der Wohnung zahlt die Kasse bis zu 4.180 Euro je Maßnahme. Das gilt schon ab Pflegegrad 1. Zum Beispiel für eine bodengleiche Dusche oder breitere Türen.",bild:[kopf("Ab Pflegegrad 1"),N(180,96,4180,"bis zu "," €","akz",34),...reihe([["dusche","Dusche"],["treppe","Treppenlift"],["haus","Türen"]],160,40)]},
  {titel:"Erst Antrag, dann bauen",text:"Stelle den Antrag, bevor die Handwerker kommen. Lege einen Kostenvoranschlag bei und warte auf die Zusage.",bild:[kopf("Die richtige Reihenfolge"),...reihe([["brief","1. Antrag"],["haken","2. Zusage","gruen"],["werkzeug","3. Umbau"]],116),A(92,116,146,116),A(212,116,266,116)]},
  {titel:"Große Hilfsmittel",text:"Pflegebett oder Hausnotruf sind Pflegehilfsmittel. Oft bekommst du sie geliehen. Du zahlst höchstens 25 Euro dazu, meist ist das Leihen kostenlos.",bild:[kopf("Zum Ausleihen"),I(110,120,"bett",84),I(256,120,"telefon",70,"rot"),T(110,182,"Pflegebett"),T(256,182,"Hausnotruf"),fuss("höchstens 25 € Zuzahlung je Stück")]},
  {titel:"Verbrauchsmittel: Änderung 2027",text:"2026 gibt es für Handschuhe, Desinfektionsmittel und Bettschutz bis zu 42 Euro im Monat. Ab 2027 gilt das nur noch für Pflegebedürftige bis zum 25. Geburtstag.",bild:[kopf("Handschuhe & Co."),...zwei({t:"2026",c:"gruen",i:"hand",z:["42 € im Monat","für alle"]},{t:"ab 2027",c:"rot",i:"kreuz",z:["nur noch bis","zum 25. Geburtstag"]})]}
 ],
 merksatz:"Beim Umbau gilt: erst der Antrag, dann der Handwerker.",
 boxen:{was:"Hilfsmittel erleichtern die Pflege oder machen den Menschen selbstständiger.",so:"Im Gutachten nachsehen: Dort stehen oft Empfehlungen für Hilfsmittel. Damit geht es schneller.",bedeutet:"Mehrere Umbauten zur gleichen Zeit gelten oft als eine Maßnahme. Ändert sich die Lage später, ist ein neuer Zuschuss möglich.",tipp:"Leben mehrere Pflegebedürftige zusammen, gibt es bis zu 16.720 Euro."}},

/* === 5 Rechte & Beruf === */
{nr:18,b:5,titel:"Widerspruch: So wehrst du dich",q:["vzw"],
 schritte:[
  {titel:"Abgelehnt oder zu niedrig?",text:"Du hältst den Bescheid für falsch? Dann kannst du Widerspruch einlegen. Das kostet nichts.",bild:[kopf("Bescheid falsch?","rot"),I(110,122,"brief",80),A(164,122,204,122),I(256,122,"stift",76,"gruen"),T(110,184,"Bescheid"),T(256,184,"Widerspruch"),fuss("kostet nichts","gruen")]},
  {titel:"Ein Monat Zeit",text:"Du hast einen Monat Zeit ab dem Tag, an dem der Bescheid bei dir ankommt. Fehlt im Bescheid der Hinweis auf den Widerspruch, hast du ein Jahr.",bild:[kopf("Frist: 1 Monat","rot"),...strahl([[0,"Brief kommt","Datum|notieren"],[1,"1 Monat","muss bei der|Kasse sein","rot"]]),fuss("Umschlag aufheben")]},
  {titel:"Erst kurz, dann ausführlich",text:"Schreibe zuerst nur: „Ich lege Widerspruch ein. Die Begründung folgt.“ So hältst du die Frist ein. Eine E-Mail reicht nicht. Nimm Brief mit Einschreiben oder Fax.",bild:[kopf("Der erste Satz reicht"),K(30,62,300,62,"akz"),T(180,82,"„Ich lege Widerspruch ein.","text",14),T(180,104,"Die Begründung folgt.“","text",14),...reihe([["brief","Einschreiben","gruen"],["kreuz","keine E-Mail","rot"]],174,44)]},
  {titel:"Gutachten prüfen",text:"Lies das Gutachten Punkt für Punkt. Wo steht „selbstständig“, obwohl du hilfst? Schreibe zu jedem falschen Punkt ein Beispiel. Das Pflegetagebuch ist dafür ideal.",bild:[kopf("Punkt für Punkt vergleichen"),...zwei({t:"Gutachten",c:"grau",i:"brief",z:["„Duschen:","selbstständig“"]},{t:"Wirklichkeit",c:"gruen",i:"buch",z:["„Ich wasche","Rücken und Beine“"]})]},
  {titel:"Danach: Sozialgericht",text:"Die Kasse prüft neu, oft mit einem zweiten Gutachten. Bleibt es beim Nein, kannst du innerhalb eines Monats beim Sozialgericht klagen. Dort fallen meist keine Gerichtskosten an.",bild:[kopf("Der weitere Weg"),...reihe([["lupe","neue|Prüfung"],["brief","Widerspruchs-|bescheid"],["waage","Sozial-|gericht"]],106),fuss("wieder 1 Monat Zeit","rot")]}
 ],
 merksatz:"Ein Monat Zeit. Schriftlich, nicht per E-Mail. Begründung darf später kommen.",
 boxen:{was:"Ein Widerspruch zwingt die Pflegekasse, ihre Entscheidung noch einmal zu prüfen.",so:"Frist notieren, Musterbrief abschicken, Gutachten prüfen, Begründung nachreichen.",bedeutet:"Oft fehlen nur wenige Punkte bis zum nächsten Pflegegrad. Genaues Hinschauen lohnt sich.",tipp:"Hilfe bekommst du bei Sozialverbänden wie dem VdK und SoVD, bei der Verbraucherzentrale und im Pflegestützpunkt."}},
{nr:19,b:5,titel:"Zehn freie Tage im Notfall",q:["ratgeber"],
 schritte:[
  {titel:"Plötzlich Pflege",text:"Nach einem Sturz oder Schlaganfall muss alles schnell gehen. Dann darfst du sofort bis zu zehn Arbeitstage zu Hause bleiben, um die Pflege zu organisieren.",bild:[kopf("Akuter Notfall","rot"),N(180,120,10,""," Arbeitstage frei","akz",30),T(180,160,"pro Jahr und Angehörigem","grau",14)]},
  {titel:"Gilt in jedem Betrieb",text:"Dieses Recht gilt für alle Beschäftigten, egal wie groß der Betrieb ist. Du musst nur sofort Bescheid sagen, wie lange du voraussichtlich fehlst.",bild:[kopf("Egal ob 3 oder 3.000 Kollegen"),...reihe([["person","kleiner Betrieb"],["haus","großer Betrieb"]],110,60),fuss("sofort Bescheid sagen","gold")]},
  {titel:"Geld von der Pflegekasse",text:"Zahlt der Arbeitgeber nicht weiter, gibt es Pflegeunterstützungsgeld. Das sind 90 Prozent vom ausgefallenen Nettolohn. Gab es im letzten Jahr Urlaubs- oder Weihnachtsgeld, sind es 100 Prozent.",bild:[kopf("Pflegeunterstützungsgeld"),B(40,86,280,30,"linie"),B(40,86,252,30,"gruen"),T(180,140,"90 % vom Nettolohn","gruen",18,700),T(180,172,"100 % mit Urlaubs- oder Weihnachtsgeld","text",13),fuss("Antrag bei der Kasse des Angehörigen")]},
  {titel:"Was du brauchst",text:"Stelle den Antrag sofort bei der Pflegekasse deines Angehörigen. Dazu brauchst du eine Bescheinigung vom Arzt oder von einer Pflegefachkraft. Ein Pflegegrad muss noch nicht da sein.",bild:[kopf("Checkliste"),...liste(["Arbeitgeber anrufen","Bescheinigung vom Arzt holen","Antrag bei der Pflegekasse","Pflegegrad beantragen"],68,40)]}
 ],
 merksatz:"Im akuten Notfall: zehn Arbeitstage frei, in jedem Betrieb.",
 boxen:{was:"Das Gesetz nennt es „kurzzeitige Arbeitsverhinderung“. Es ist für plötzliche Notfälle da.",so:"Erst anrufen, dann Bescheinigung holen, dann Geld beantragen.",bedeutet:"Mehrere Geschwister können sich die zehn Tage teilen. Zusammen bleiben es zehn Tage pro Angehörigem.",tipp:"Die Tage gibt es jedes Kalenderjahr neu, wenn wieder ein akuter Fall eintritt."}},
{nr:20,b:5,titel:"Pflegezeit und Familienpflegezeit",q:["ratgeber","wzp"],
 schritte:[
  {titel:"Pflegezeit: bis zu 6 Monate",text:"In der Pflegezeit kannst du bis zu sechs Monate ganz oder teilweise aussteigen. Der Lohn fällt für diese Zeit weg. Der Betrieb muss mehr als 15 Beschäftigte haben.",bild:[kopf("Pflegezeit"),N(180,100,6,"bis zu "," Monate","akz",32),...liste(["ganz oder teilweise frei","ab 16 Beschäftigten","10 Arbeitstage vorher ankündigen"],146,30)]},
  {titel:"Familienpflegezeit: bis zu 24 Monate",text:"In der Familienpflegezeit arbeitest du bis zu 24 Monate kürzer, aber mindestens 15 Stunden pro Woche. Der Betrieb muss mehr als 25 Beschäftigte haben, Auszubildende zählen nicht mit.",bild:[kopf("Familienpflegezeit"),N(180,100,24,"bis zu "," Monate","akz",32),...liste(["mindestens 15 Stunden Arbeit","ab 26 Beschäftigten","8 Wochen vorher ankündigen"],146,30)]},
  {titel:"Zusammen höchstens 24 Monate",text:"Du kannst beides nacheinander nutzen, ohne Lücke dazwischen. Zusammen sind es höchstens 24 Monate.",bild:[kopf("Beides nacheinander"),B(40,100,70,40,"akz"),B(110,100,210,40,"gold"),T(75,162,"6 Monate","akz",13,700),T(215,162,"18 Monate","gold",13,700),T(75,180,"Pflegezeit","grau",12.5),T(215,180,"Familienpflegezeit","grau",12.5),fuss("zusammen höchstens 24 Monate")]},
  {titel:"Schutz und Darlehen",text:"Ab der Ankündigung kann dir nur in Ausnahmefällen gekündigt werden, frühestens aber zwölf Wochen vor dem Start. Als Ausgleich gibt es ein zinsloses Darlehen vom Bundesamt für Familie. Du musst es später zurückzahlen.",bild:[kopf("Abgesichert"),...zwei({t:"Kündigungsschutz",c:"gruen",i:"schild",z:["ab Ankündigung"]},{t:"Darlehen",c:"gold",i:"euro",z:["ohne Zinsen, muss","zurückgezahlt werden"]})]},
  {titel:"In der letzten Lebensphase",text:"Um einen nahen Angehörigen am Lebensende zu begleiten, kannst du bis zu drei Monate frei nehmen oder kürzer arbeiten. Das geht auch, wenn er im Hospiz ist.",bild:[kopf("Zeit für den Abschied"),I(180,116,"herz",90,"rot"),T(180,184,"bis zu 3 Monate","text",18,700)]}
 ],
 merksatz:"Pflegezeit: 6 Monate, ab 16 Beschäftigte. Familienpflegezeit: 24 Monate, ab 26.",
 boxen:{was:"Beide Gesetze geben dir das Recht, für die Pflege weniger oder gar nicht zu arbeiten.",so:"Zeitraum überlegen, schriftlich (auch E-Mail) ankündigen, Nachweis über den Pflegegrad beilegen, Darlehen beim BAFzA beantragen.",bedeutet:"Kleinere Betriebe müssen nicht zustimmen. Fragen darfst du trotzdem.",tipp:"Das Pflegetelefon 030 20179131 berät dich kostenlos zu deinem Fall."}},
{nr:21,b:5,titel:"Rente und Versicherung für dich",q:["bmg26","ratgeber","pnog"],
 schritte:[
  {titel:"Pflege zählt für die Rente",text:"Die Pflegekasse zahlt für dich Rentenbeiträge, wenn du mindestens zehn Stunden pro Woche pflegst, verteilt auf mindestens zwei Tage. Der Mensch braucht mindestens Pflegegrad 2.",bild:[kopf("Rentenpunkte durch Pflege"),...liste(["mindestens 10 Stunden pro Woche","an mindestens 2 Tagen","ab Pflegegrad 2","höchstens 30 Stunden Arbeit"],68,40)]},
  {titel:"Höchstens 30 Stunden Job",text:"Du darfst daneben arbeiten, aber regelmäßig nicht mehr als 30 Stunden pro Woche. Sonst zahlt die Pflegekasse nichts für die Rente.",bild:[kopf("Job neben der Pflege"),B(40,96,280,32,"linie"),B(40,96,210,32,"gruen"),B(250,96,70,32,"rot"),T(145,150,"bis 30 Stunden: ja","gruen",14,700),T(285,150,"mehr: nein","rot",14,700)]},
  {titel:"So viel zahlt die Kasse",text:"Bei reinem Pflegegeld zahlt die Kasse 2026 zwischen 198,62 Euro und 735,63 Euro im Monat an die Rentenversicherung. Kommt ein Pflegedienst dazu, ist es weniger.",bild:[kopf("Rentenbeitrag 2026 pro Monat"),...balken([["PG 2",199,"198,62 €"],["PG 3",316,"316,32 €"],["PG 4",515,"514,94 €"],["PG 5",736,"735,63 €"]],736,62),fuss("Kasse zahlt an die Rentenversicherung")]},
  {titel:"Unfall und Arbeitslosigkeit",text:"Beim Pflegen bist du kostenlos unfallversichert, auch auf dem Weg dorthin. Steigst du für die Pflege aus dem Job aus, zahlt die Kasse oft auch in die Arbeitslosenversicherung ein.",bild:[kopf("Auch das ist dabei"),...reihe([["schild","Unfall-|versicherung","gruen"],["auto","auch auf|dem Weg","gruen"],["euro","Arbeitslosen-|versicherung","gold"]],104)]}
 ],
 merksatz:"Ab zehn Stunden Pflege pro Woche zahlt die Kasse in deine Rente ein.",
 boxen:{was:"Pflegepersonen sind Menschen, die zu Hause pflegen und nicht davon leben.",so:"Die Pflegekasse schickt dir einen Fragebogen. Fülle ihn aus und schicke ihn zurück. Ohne ihn gibt es keine Beiträge.",bedeutet:"Ein Jahr Pflege bringt je nach Pflegegrad etwa 7 bis 39 Euro mehr Rente im Monat (Stand Juli 2026).",tipp:"Teilen sich mehrere die Pflege? Jede Person braucht für sich mindestens zehn Stunden an zwei Tagen."}},

/* === 6 Für dich selbst === */
{nr:22,b:6,titel:"Überlastung früh erkennen",q:["ratgeber"],
 schritte:[
  {titel:"Du bist wichtig",text:"Wer pflegt, denkt oft zuletzt an sich. Aber die Pflege klappt nur, wenn es auch dir gut geht. Auf dich zu achten ist kein Egoismus.",bild:[kopf("Beide zählen"),I(120,120,"person",84),I(240,120,"person",84,"gruen"),I(180,96,"herz",34,"rot"),fuss("Geht es dir gut, klappt die Pflege")]},
  {titel:"Warnzeichen am Körper",text:"Achte auf diese Zeichen: Du schläfst schlecht, hast Rückenschmerzen oder bist dauernd erschöpft. Vielleicht verschiebst du auch eigene Arzttermine.",bild:[kopf("Warnzeichen Körper","gold"),...liste(["schlechter Schlaf","Rücken- und Kopfschmerzen","dauernd müde","eigene Arzttermine verschoben"],68,40,"ausruf","gold")]},
  {titel:"Warnzeichen im Gefühl",text:"Du bist schnell gereizt, ziehst dich zurück oder fühlst dich allein? Auch das sind Zeichen von Überlastung. Es ist keine Schande.",bild:[kopf("Warnzeichen Gefühl","gold"),...liste(["schnell gereizt","keine Freude mehr","Freunde kaum noch gesehen","das Gefühl: alles hängt an mir"],68,40,"ausruf","gold")]},
  {titel:"Wenn du die Geduld verlierst",text:"Du hast Angst, laut oder grob zu werden? Gehe kurz aus dem Zimmer und atme durch. Hole dir dann Hilfe. Darüber zu reden ist ein starker Schritt.",bild:[kopf("Stopp – durchatmen","rot"),...reihe([["tuer","raus aus|dem Zimmer"],["tasse","durch-|atmen"],["telefon","Hilfe|anrufen","gruen"]],106)]},
  {titel:"Ein kleiner Schritt heute",text:"Suche dir eine Sache aus: ein Spaziergang, ein Anruf bei einer Freundin oder ein Termin beim Pflegestützpunkt. Klein anfangen reicht.",bild:[kopf("Heute nur eine Sache","gruen"),...reihe([["baum","15 Minuten|raus"],["telefon","jemanden|anrufen"],["kalender","Beratung|ausmachen"]],106)]}
 ],
 merksatz:"Nur wer auf sich achtet, kann gut für andere sorgen.",
 boxen:{was:"Überlastung heißt: Die Aufgaben sind auf Dauer größer als deine Kraft.",so:"Gehe einmal im Monat die Checkliste „Wie geht es mir?“ durch.",bedeutet:"Faustregel: mehrere Warnzeichen über Wochen? Dann sprich mit deiner Hausärztin oder deinem Hausarzt und hole dir Entlastung.",tipp:"Bei dunklen Gedanken sofort anrufen: TelefonSeelsorge 116 123, kostenlos, Tag und Nacht. In Lebensgefahr: 112."}},
{nr:23,b:6,titel:"Kraft holen: Kurs, Kur und freie Zeit",q:["ratgeber"],
 schritte:[
  {titel:"Kostenloser Pflegekurs",text:"Die Pflegekassen bieten kostenlose Pflegekurse an. Dort lernst du zum Beispiel, wie du rückenschonend hebst. Das geht vor Ort, online oder bei dir zu Hause.",bild:[kopf("Kostet nichts","gruen"),...reihe([["person","vor Ort"],["haus","zu Hause"],["buch","online"]]),fuss("Frage bei der Pflegekasse")]},
  {titel:"Kur und Reha für dich",text:"Auch du kannst eine Vorsorge oder Reha beantragen. Der pflegebedürftige Mensch kann in derselben Einrichtung versorgt werden oder in der Nähe in einem Pflegeheim. Das gilt ab Pflegegrad 1.",bild:[kopf("Reha für pflegende Angehörige"),I(110,118,"koffer",76),I(250,118,"hand",76,"gruen"),T(110,178,"du: Reha"),T(250,178,"er oder sie: versorgt"),fuss("Antrag über den Hausarzt")]},
  {titel:"Freie Zeit fest einplanen",text:"Nutze Tagespflege, Verhinderungspflege und Entlastungsbetrag, um jede Woche feste freie Stunden zu haben. Trage sie in den Kalender ein wie einen Arzttermin.",bild:[kopf("Drei Bausteine für freie Zeit"),...reihe([["tasse","Tagespflege"],["person","Vertretung"],["haus","Haushaltshilfe"]]),fuss("fest in den Kalender","gold")]},
  {titel:"Reden hilft",text:"In Gruppen für pflegende Angehörige triffst du Menschen, die das Gleiche erleben. Adressen kennt der Pflegestützpunkt.",bild:[kopf("Nicht allein"),I(90,132,"person",66),I(180,132,"person",66,"gruen"),I(270,132,"person",66,"gold"),I(136,84,"sprech",34,"grau"),I(226,84,"sprech",34,"grau"),fuss("Gesprächsgruppe in deiner Nähe")]}
 ],
 merksatz:"Pflegekurse sind kostenlos. Freie Zeit gehört fest in den Kalender.",
 boxen:{was:"Es gibt viele Angebote, die genau für pflegende Angehörige gemacht sind.",so:"Ein Anruf bei der Pflegekasse: „Welche Pflegekurse gibt es in meiner Nähe?“",bedeutet:"Mit der richtigen Technik schonst du deinen Rücken jeden Tag.",tipp:"Sage bei der Reha gleich dazu, dass du einen Angehörigen pflegst. Dann wird die Versorgung mitgeplant."}},
{nr:24,b:6,titel:"Kostenlose Pflegeberatung",q:["ratgeber","pst","pnog"],
 schritte:[
  {titel:"Du hast ein Recht auf Beratung",text:"Die Pflegekasse muss dich kostenlos beraten. Das gilt auch für dich als Angehörigen, wenn der pflegebedürftige Mensch zustimmt.",bild:[kopf("Dein gutes Recht","gruen"),I(110,120,"person",80),I(250,120,"person",80,"gruen"),I(180,98,"sprech",42,"gold"),fuss("kostenlos")]},
  {titel:"Pflegestützpunkte",text:"In vielen Orten gibt es Pflegestützpunkte. Dort sitzen Fachleute, die sich mit allen Kassen und Angeboten auskennen. Sie helfen auch bei Anträgen.",bild:[kopf("Alles an einem Ort"),I(180,104,"haus",84),...reihe([["brief","Anträge"],["euro","Zuschüsse"],["lupe","Angebote"]],186,32)]},
  {titel:"So findest du sie",text:"Die Datenbank des ZQP zeigt dir Beratungsstellen in deiner Nähe. Du gibst nur deine Postleitzahl ein. Oder du fragst deine Pflegekasse.",bild:[kopf("bdb.zqp.de"),K(60,84,240,50,"akz"),I(90,109,"lupe",26),T(200,109,"Postleitzahl","grau",16),A(180,140,180,170,"akz"),I(180,200,"ort",48,"gruen")]},
  {titel:"Am Telefon",text:"Das Bürgertelefon zur Pflegeversicherung hat die Nummer 030 3406066-02. Das Pflegetelefon erreichst du unter 030 20179131. Privat Versicherte rufen compass an: 0800 1018800.",bild:[kopf("Drei gute Nummern"),...[["Bürgertelefon","030 3406066-02"],["Pflegetelefon","030 20179131"],["compass (privat)","0800 1018800"]].flatMap(([n,z],i)=>[I(44,78+i*58,"telefon",34),["L",76,68+i*58,n,"grau",13],["L",76,88+i*58,z,"text",18]])]},
  {titel:"Gut vorbereitet anrufen",text:"Schreibe deine Fragen vorher auf. Lege den Bescheid und die Versicherungsnummer bereit. Notiere am Ende, mit wem du gesprochen hast.",bild:[kopf("Vor dem Anruf"),...liste(["Fragen aufschreiben","Bescheid bereitlegen","Versicherungsnummer","Name und Datum notieren"],68,40)]}
 ],
 merksatz:"Pflegeberatung ist kostenlos und dein Recht. Nutze sie früh.",
 boxen:{was:"Pflegeberater kennen Leistungen, Anträge und Angebote vor Ort.",so:"Unter „Hilfe & Quellen“ findest du alle Nummern und den Link zur Suche.",bedeutet:"Nach einem Antrag muss die Beratung innerhalb von zwei Wochen möglich sein. Wenn du willst, auch bei dir zu Hause.",tipp:"Frage immer: „Was steht uns noch zu, das wir nicht nutzen?“"}}
];

/* ---------- Quiz: erste Antwort ist richtig, die App mischt. bild:[Lektion,Schritt] zeigt eine Szene ---------- */
const FRAGEN=[
 {l:1,f:"Wie lange muss Hilfe mindestens nötig sein, damit ein Pflegegrad möglich ist?",a:["Voraussichtlich 6 Monate","2 Wochen","3 Monate","2 Jahre"],e:"Die Pflegebedürftigkeit muss auf Dauer bestehen, voraussichtlich mindestens sechs Monate."},
 {l:1,f:"Was zählt bei der Einstufung am meisten?",a:["Wie selbstständig der Mensch noch ist","Wie alt der Mensch ist","Wie viele Minuten die Pflege dauert","Wie viel Rente er bekommt"],e:"Es geht um die Selbstständigkeit im Alltag. Alter und Einkommen spielen keine Rolle."},
 {l:2,f:"Welcher Bereich zählt mit 40 Prozent am meisten?",a:["Selbstversorgung","Mobilität","Haushalt","Soziale Kontakte"],e:"Waschen, Anziehen, Essen, Trinken und Toilette zählen zusammen 40 Prozent."},
 {l:2,bild:[2,3],f:"Was zeigt das Bild? Diese Aufgaben …",a:["geben keine Punkte für den Pflegegrad","zählen am meisten","sind verboten","zahlt immer die Krankenkasse"],e:"Der Haushalt wird abgefragt, zählt aber nicht für den Pflegegrad."},
 {l:3,f:"28 Punkte, Antrag im Dezember 2026. Welcher Pflegegrad ist das?",a:["Pflegegrad 2","Pflegegrad 1","Pflegegrad 3","keiner"],e:"Bis Ende 2026 beginnt Pflegegrad 2 bei 27 Punkten."},
 {l:3,f:"28 Punkte, Antrag im Februar 2027. Welcher Pflegegrad ist das?",a:["Pflegegrad 1","Pflegegrad 2","Pflegegrad 3","keiner"],e:"Ab 2027 beginnt Pflegegrad 2 erst bei 30 Punkten."},
 {l:3,bild:[3,4],f:"Was bedeutet das Schild?",a:["Ein alter Pflegegrad geht durch die neuen Grenzen nicht verloren","Man darf keinen Widerspruch einlegen","Der Pflegegrad gilt nur ein Jahr","Neue Anträge sind gesperrt"],e:"Das heißt Bestandsschutz. Nur wegen der neuen Punktgrenzen darf niemand seinen Pflegegrad verlieren."},
 {l:4,f:"Ab welchem Pflegegrad gibt es Pflegegeld?",a:["Ab Pflegegrad 2","Ab Pflegegrad 1","Ab Pflegegrad 3","Ab Pflegegrad 4"],e:"Bei Pflegegrad 1 gibt es kein Pflegegeld, aber andere Hilfen."},
 {l:5,f:"Wo stellst du den Antrag auf einen Pflegegrad?",a:["Bei der Pflegekasse, sie sitzt bei der Krankenkasse","Beim Hausarzt","Beim Medizinischen Dienst","Beim Finanzamt"],e:"Die Pflegekasse gehört zur Krankenkasse. Gleiche Adresse, gleiche Nummer."},
 {l:5,bild:[5,2],f:"Die Pflege beginnt im Juni, der Antrag kommt im Dezember. Ab wann gibt es Geld?",a:["Ab Dezember","Ab Juni","Ab Januar","Gar nicht"],e:"Leistungen gibt es frühestens ab dem Monat des Antrags."},
 {l:6,f:"Wie viel Zeit hat die Pflegekasse normalerweise für ihre Entscheidung?",a:["25 Arbeitstage","3 Tage","6 Monate","1 Jahr"],e:"25 Arbeitstage sind die Regel. Von Januar bis April 2027 macht diese Frist eine Pause."},
 {l:7,f:"Was gehört beim Besuch des Medizinischen Dienstes NICHT auf den Tisch?",a:["Der Mietvertrag","Der Medikamentenplan","Arztberichte","Das Pflegetagebuch"],e:"Wichtig sind Unterlagen zur Gesundheit und zur Pflege."},
 {l:8,f:"Deine Mutter sagt beim Termin: „Ich kann alles allein.“ Was tust du?",a:["Ruhig erklären, wobei du hilfst","Nichts sagen","Laut widersprechen und gehen","Den Termin abbrechen"],e:"Beschreibe ruhig den echten Alltag. Du kannst auch um ein Gespräch unter vier Augen bitten."},
 {l:9,f:"Wie hoch ist das Pflegegeld bei Pflegegrad 3 (2026 und 2027)?",a:["599 Euro","347 Euro","800 Euro","1.497 Euro"],e:"Pflegegrad 3: 599 Euro im Monat. 1.497 Euro ist der Höchstbetrag für den Pflegedienst."},
 {l:9,f:"Wie oft ist der Beratungsbesuch Pflicht, wenn du nur Pflegegeld bekommst?",a:["Einmal pro Halbjahr","Jede Woche","Alle fünf Jahre","Nie"],e:"Seit 2026 gilt für die Pflegegrade 2 bis 5: einmal pro Halbjahr."},
 {l:10,f:"Rechnen: Pflegegrad 2, der Pflegedienst kostet 900 Euro. Die Kasse zahlt 796 Euro. Was zahlst du?",a:["104 Euro","0 Euro","196 Euro","450 Euro"],e:"900 minus 796 sind 104 Euro."},
 {l:11,f:"Rechnen: Der Dienst verbraucht 50 Prozent. Wie viel von 800 Euro Pflegegeld bleibt?",a:["400 Euro","800 Euro","200 Euro","0 Euro"],e:"50 Prozent verbraucht, also bleiben 50 Prozent. Die Hälfte von 800 Euro sind 400 Euro."},
 {l:12,f:"Wie hoch ist der Entlastungsbetrag 2026?",a:["Bis zu 131 Euro im Monat","Bis zu 131 Euro im Jahr","42 Euro im Monat","599 Euro im Monat"],e:"131 Euro im Monat, gegen Rechnung."},
 {l:12,bild:[12,2],f:"Was passiert ab 2027 mit Geld, das am Ende des Vierteljahres übrig ist?",a:["Es verfällt","Es wird ausgezahlt","Es wird verdoppelt","Es geht in die Rente"],e:"Ab 2027 kann man den Rest nicht mehr ins nächste Vierteljahr mitnehmen."},
 {l:13,f:"Was bleibt 2027 gleich?",a:["Das Pflegegeld","Die Punktgrenze für Pflegegrad 2","Der Entlastungsbetrag bei neuem Pflegegrad 1","Die 42 Euro für alle"],e:"Das Pflegegeld steigt erst 2028 um 9 Euro."},
 {l:14,f:"Darf man Verhinderungspflege auch stundenweise nutzen?",a:["Ja, auch für ein paar Stunden","Nein, nur wochenweise","Nur im Sommer","Nur bei Pflegegrad 5"],e:"Stundenweise geht. So kannst du auch einfach mal zum Friseur."},
 {l:14,f:"Rechnen: Pflegegrad 2, die Tochter springt ein. Was zahlt die Kasse höchstens (ohne Fahrkosten)?",a:["694 Euro","347 Euro","3.539 Euro","1.980 Euro"],e:"Zwei Monate Pflegegeld: 2 × 347 Euro = 694 Euro."},
 {l:15,f:"Wie lange ist Kurzzeitpflege im Jahr möglich?",a:["Bis zu 8 Wochen","Bis zu 3 Tage","Bis zu 6 Monate","Unbegrenzt"],e:"Bis zu acht Wochen, bezahlt aus dem Topf mit bis zu 3.539 Euro."},
 {l:16,bild:[16,2],f:"Du nutzt Tagespflege. Was passiert mit dem Pflegegeld?",a:["Es bleibt voll","Es wird halbiert","Es fällt weg","Es wird verdoppelt"],e:"Tagespflege hat einen eigenen Betrag. Das Pflegegeld wird nicht gekürzt."},
 {l:17,bild:[17,1],f:"Worum geht es hier?",a:["Erst Antrag und Zusage, dann der Umbau","Erst bauen, dann fragen","Umbau ist verboten","Umbau geht nur im Heim"],e:"Wer vorher baut, riskiert den Zuschuss von bis zu 4.180 Euro."},
 {l:18,f:"Wie viel Zeit hast du für einen Widerspruch?",a:["Einen Monat","Drei Tage","Sechs Monate","Zwei Jahre"],e:"Ein Monat ab Zugang des Bescheids. Ohne Hinweis im Bescheid ist es ein Jahr."},
 {l:18,f:"Wie darfst du den Widerspruch NICHT schicken?",a:["Als normale E-Mail","Als Einschreiben","Als Fax","Persönlich mit Unterschrift abgeben"],e:"Eine E-Mail reicht nicht. Am sichersten ist das Einschreiben."},
 {l:19,f:"In welchen Betrieben gelten die zehn freien Tage im Notfall?",a:["In allen Betrieben","Nur ab 100 Beschäftigten","Nur bei Beamten","Nur in der Pflege"],e:"Die Größe des Betriebs spielt keine Rolle."},
 {l:20,f:"Wie lange vorher musst du die Pflegezeit ankündigen?",a:["10 Arbeitstage","1 Tag","6 Monate","1 Jahr"],e:"Zehn Arbeitstage für die Pflegezeit, acht Wochen für die Familienpflegezeit."},
 {l:21,f:"Ab wie vielen Stunden Pflege pro Woche zahlt die Kasse in deine Rente ein?",a:["Ab 10 Stunden an 2 Tagen","Ab 1 Stunde","Ab 40 Stunden","Nie"],e:"Mindestens zehn Stunden, verteilt auf mindestens zwei Tage, ab Pflegegrad 2."},
 {l:22,bild:[22,3],f:"Du merkst, dass du gleich laut wirst. Was hilft zuerst?",a:["Kurz aus dem Zimmer gehen","Weitermachen","Schimpfen","Niemandem davon erzählen"],e:"Kurz rausgehen, atmen und danach Hilfe holen. Das ist ein starker Schritt."},
 {l:23,f:"Was kostet ein Pflegekurs der Pflegekasse?",a:["Nichts","131 Euro","42 Euro","Ein Monatsgehalt"],e:"Pflegekurse sind für pflegende Angehörige kostenlos."},
 {l:24,f:"Was kostet die Beratung im Pflegestützpunkt?",a:["Nichts","50 Euro pro Stunde","Nur mit Pflegegrad 5 kostenlos","10 Prozent vom Pflegegeld"],e:"Die Beratung ist kostenlos."}
];

/* ---------- Einschätzung: Fragen der sechs Module (Anlage 1 zu § 15 SGB XI, einfache Sprache) ---------- */
const S_OPT=["selbstständig","überwiegend selbstständig","überwiegend unselbstständig","unselbstständig"];
const MODULE=[
 {id:1,name:"Mobilität",icon:"treppe",hilfe:"Es zählt nur, ob der Körper es kann. Hilfsmittel wie Rollator sind erlaubt.",opt:S_OPT,
  fragen:[["1.1","Im Bett die Position wechseln","sich drehen, aufrichten"],["1.2","Stabil sitzen","auf Bett, Stuhl oder Sessel"],["1.3","Umsetzen","vom Bett in den Stuhl, aufstehen"],["1.4","In der Wohnung gehen","von Zimmer zu Zimmer, auch mit Rollator oder Rollstuhl"],["1.5","Treppen steigen","eine Etage, egal ob es im Haus Treppen gibt"]]},
 {id:2,name:"Denken und Verstehen",icon:"kopf",hilfe:"Hier geht es nur ums Denken und Verstehen, nicht um die Bewegung.",opt:["vorhanden","größtenteils vorhanden","in geringem Maße","nicht vorhanden"],
  fragen:[["2.1","Vertraute Menschen erkennen","Familie, Nachbarn, Pflegekräfte"],["2.2","Sich zurechtfinden: Ort","weiß, wo er oder sie ist"],["2.3","Sich zurechtfinden: Zeit","Uhrzeit, Tag, Jahreszeit"],["2.4","Sich erinnern","Was gab es zum Frühstück? Wichtiges von früher"],["2.5","Abläufe schaffen","zum Beispiel Kaffee kochen, sich in richtiger Reihenfolge anziehen"],["2.6","Im Alltag entscheiden","passende Kleidung wählen, was essen"],["2.7","Informationen verstehen","Zeitung, Fernsehen, Gespräche"],["2.8","Gefahren erkennen","Herd, Verkehr, nasse Böden"],["2.9","Grundbedürfnisse mitteilen","Hunger, Schmerzen, Kälte, auch ohne Worte"],["2.10","Aufforderungen verstehen","„Bitte setz dich hin.“"],["2.11","Am Gespräch teilnehmen","zuhören, passend antworten"]]},
 {id:3,name:"Verhalten und Psyche",icon:"blitz",hilfe:"Wie oft kommt das vor, sodass jemand helfen muss?",opt:["nie oder sehr selten","selten (1- bis 3-mal in 2 Wochen)","häufig (mehrmals pro Woche)","täglich"],werte:[0,1,3,5],
  fragen:[["3.1","Unruhiges Umherlaufen","ständig aufstehen, die Wohnung verlassen wollen"],["3.2","Unruhe in der Nacht","umherirren, Tag und Nacht vertauscht"],["3.3","Sich selbst verletzen","kratzen, schlagen, Ungenießbares essen"],["3.4","Gegenstände beschädigen","werfen, treten, zerstören"],["3.5","Körperlich aggressiv gegen andere","schlagen, stoßen, treten"],["3.6","Mit Worten aggressiv","beschimpfen, bedrohen"],["3.7","Andere Laute","rufen, schreien, ständig wiederholen"],["3.8","Pflege abwehren","lässt sich nicht waschen, verweigert Medikamente"],["3.9","Wahnvorstellungen","sieht oder hört Dinge, die nicht da sind"],["3.10","Ängste","starke Sorgen, Panik"],["3.11","Antriebslos, sehr niedergeschlagen","will nicht aufstehen, kein Interesse"],["3.12","Unpassendes Verhalten","zieht sich vor anderen aus, distanzlos"],["3.13","Anderes auffälliges Verhalten","nesteln, verstecken, horten"]]},
 {id:4,name:"Selbstversorgung",icon:"dusche",hilfe:"Dieser Bereich zählt am meisten. Denke an einen normalen Tag.",opt:S_OPT,
  fragen:[["4.1","Oberkörper vorne waschen","Gesicht, Hände, Brust"],["4.2","Kopf pflegen","kämmen, Zähne putzen, rasieren"],["4.3","Intimbereich waschen",""],["4.4","Duschen, Baden, Haare waschen","auch wenn jemand nur dabei sein muss"],["4.5","Oberkörper an- und ausziehen","Hemd, Pullover, BH"],["4.6","Unterkörper an- und ausziehen","Hose, Strümpfe, Schuhe"],["4.7","Essen mundgerecht machen","schneiden, Getränke eingießen"],["4.8","Essen","zählt dreifach",[0,3,6,9]],["4.9","Trinken","zählt doppelt",[0,2,4,6]],["4.10","Toilette benutzen","hingehen, abwischen, Kleidung richten; zählt doppelt",[0,2,4,6]],["4.11","Umgang mit Urin-Inkontinenz","Vorlagen wechseln, Dauerkatheter, Urostoma",null,"ink"],["4.12","Umgang mit Stuhl-Inkontinenz","Vorlagen wechseln, Stoma",null,"ink"]],
  extra:["4.13","Ernährung über Sonde oder Infusion","mit Hilfe durch andere",["entfällt","teilweise: täglich zusätzlich zum Essen","vollständig oder fast vollständig"],[0,6,3]]},
 {id:5,name:"Krankheit und Behandlung",icon:"pille",hilfe:"Trage ein, wie oft jemand dabei helfen muss. Was der Mensch allein kann, zählt nicht: Dann bleibt es bei 0.",
  haeufig:[
   {g:"a",f:[["5.1","Medikamente geben","richten, erinnern, geben. Jede Gabe zählt einmal"],["5.2","Spritzen","zum Beispiel Insulin"],["5.3","Port oder Infusion versorgen",""],["5.4","Absaugen, Sauerstoff geben",""],["5.5","Einreiben, Kälte oder Wärme","zum Beispiel Salben"],["5.6","Messen","Blutdruck, Blutzucker, Gewicht"],["5.7","Körpernahe Hilfsmittel","Kompressionsstrümpfe, Prothese, Hörgerät an- und ablegen"]]},
   {g:"b",f:[["5.8","Verbände, Wunden versorgen",""],["5.9","Stoma versorgen",""],["5.10","Einmalkatheter, Abführen",""],["5.11","Übungen zu Hause","Krankengymnastik, Atemübungen"]]},
   {g:"c",f:[["5.12","Sehr aufwendige Technik zu Hause","Beatmung, Dialyse zu Hause"],["5.13","Arztbesuche","mit Begleitung"],["5.14","Therapie außer Haus, bis 3 Stunden","mit Begleitung"],["5.15","Behandlung außer Haus, über 3 Stunden","Dialyse, Chemotherapie; mit Begleitung"]]}],
  fragen:[["5.16","Diät und Vorschriften einhalten","an Regeln erinnern, zum Beispiel wenig trinken"]],opt:S_OPT},
 {id:6,name:"Alltag und Kontakte",icon:"kalender",hilfe:"Kann der Mensch seinen Tag noch selbst gestalten?",opt:S_OPT,
  fragen:[["6.1","Den Tag einteilen","und sich an Änderungen anpassen"],["6.2","Ruhen und Schlafen","ins Bett gehen, Schlafzeiten einhalten"],["6.3","Sich beschäftigen","lesen, Radio, Handarbeit"],["6.4","Vorausplanen","Termine, Geburtstage"],["6.5","Mit Menschen direkt umgehen","ansprechen, reagieren"],["6.6","Kontakte pflegen","telefonieren, Besuche verabreden"]]}
];
/* Umrechnung Summe -> Stufe 0..4: Untergrenzen der Stufen 1 bis 4 */
const STUFEN={2026:{1:[2,4,6,10],2:[2,6,11,17],3:[1,3,5,7],4:[3,8,19,37],5:[1,2,4,6],6:[1,4,7,12]},
              2027:{1:[2,4,7,10],2:[2,6,11,17],3:[1,3,5,7],4:[4,10,25,40],5:[1,2,4,6],6:[2,4,7,12]}};
const GEWICHT={1:10,23:15,4:40,5:20,6:15};

/* ---------- Tagebuch ---------- */
const TB_BEREICH=[["Waschen, Duschen","dusche"],["An- und Ausziehen","hemd"],["Essen und Trinken","topf"],["Toilette, Inkontinenz","tuer"],["Aufstehen, Gehen, Umlagern","treppe"],["Medikamente, Messen, Verbände","pille"],["Orientierung, Erinnern","kopf"],["Unruhe, Angst, Abwehr","blitz"],["Hilfe in der Nacht","mond"],["Arzt, Therapie, Begleitung","auto"],["Beschäftigung, Kontakte","sprech"],["Sonstiges","stift"]];
const TB_HILFE=["erinnert, angeleitet","dabei geblieben, aufgepasst","teilweise geholfen","ganz übernommen"];

/* ---------- Checklisten ---------- */
const LISTEN=[
 {id:"antrag",name:"Pflegegrad beantragen",icon:"brief",farbe:"gruen",p:["Krankenkasse und Versicherungsnummer heraussuchen","Vollmacht oder Betreuerausweis kopieren (wenn du den Antrag stellst)","Antrag schreiben: Musterbrief unten benutzen","Nachweisbar abschicken: Fax, E-Mail oder persönlich mit Stempel","Datum des Antrags aufschreiben","Formular der Pflegekasse ausfüllen und zurückschicken","Kostenlose Pflegeberatung annehmen (innerhalb von 2 Wochen)","Pflegetagebuch beginnen"]},
 {id:"besuch",name:"Vor dem Besuch des Medizinischen Dienstes",icon:"kalender",farbe:"blau",p:["Termin im Kalender eintragen","Pflegeperson einladen, beim Termin dabei zu sein","Rechtliche Betreuung informieren (wenn es sie gibt)","Pflegetagebuch ausdrucken","Medikamentenplan bereitlegen","Berichte von Ärzten und Klinik bereitlegen (wenn vorhanden)","Schwerbehindertenausweis bereitlegen (wenn vorhanden)","Mappe vom Pflegedienst bereitlegen (wenn vorhanden)","Liste der Hilfsmittel schreiben: Brille, Hörgerät, Rollator …","Fragen der sechs Module einmal durchgehen","Beispiele für schwierige Situationen aufschreiben"]},
 {id:"tag",name:"Am Tag des Besuchs",icon:"haus",farbe:"blau",p:["Alltag zeigen, wie er ist. Nicht extra aufräumen oder herausputzen","Zu jeder Frage ein Beispiel nennen","Auch über Nächte und schlechte Tage sprechen","Hilfsmittel zeigen, die ihr benutzt","Bei Bedarf um ein Gespräch unter vier Augen bitten","Sagen, wenn dich die Pflege stark belastet","Nach dem Besuch Notizen machen: Was wurde gefragt?"]},
 {id:"bescheid",name:"Bescheid ist da: prüfen und Widerspruch",icon:"waage",farbe:"rot",p:["Datum notieren, an dem der Brief angekommen ist. Umschlag aufheben","Pflegegrad und Beginn der Leistung prüfen","Gutachten lesen. Fehlt es? Bei der Kasse anfordern","Jeden Punkt mit dem Alltag vergleichen","Bei Fehlern: Widerspruch innerhalb eines Monats abschicken","Als Einschreiben oder Fax schicken, nicht als E-Mail","Begründung mit Beispielen nachreichen","Hilfe holen: Pflegestützpunkt, Sozialverband, Verbraucherzentrale"]},
 {id:"start",name:"Pflege zu Hause einrichten",icon:"bett",farbe:"violett",p:["Stolperfallen wegräumen: Teppiche, Kabel","Gute Beleuchtung, auch nachts auf dem Weg zur Toilette","Haltegriffe und rutschfeste Matten im Bad","Pflegebett oder Hausnotruf bei der Pflegekasse beantragen","Vor einem Umbau: Antrag stellen und Zusage abwarten","Notfallzettel schreiben: Krankheiten, Medikamente, Telefonnummern","Vertretung überlegen: Wer springt ein, wenn du krank bist?","Pflegekurs aussuchen (kostenlos)","Vorsorgevollmacht und Patientenverfügung klären","Beratungsbesuch einmal pro Halbjahr eintragen (bei Pflegegeld)"]},
 {id:"beruf",name:"Pflege und Beruf",icon:"koffer",farbe:"rot",p:["Notfall: Arbeitgeber sofort anrufen (bis zu 10 Arbeitstage frei)","Bescheinigung vom Arzt holen","Pflegeunterstützungsgeld bei der Pflegekasse beantragen","Betriebsgröße klären: mehr als 15 oder mehr als 25 Beschäftigte?","Pflegezeit: 10 Arbeitstage vorher ankündigen","Familienpflegezeit: 8 Wochen vorher ankündigen","Zinsloses Darlehen beim BAFzA prüfen","Fragebogen zur Rente von der Pflegekasse ausfüllen"]},
 {id:"ich",name:"Wie geht es mir? (einmal im Monat)",icon:"herz",farbe:"tuerkis",p:["Ich schlafe meistens gut","Ich habe diese Woche etwas nur für mich gemacht","Ich war bei meinen eigenen Arztterminen","Ich habe jemanden, mit dem ich reden kann","Ich weiß, wer mich vertreten kann","Ich habe in diesem Monat freie Stunden fest geplant","Ich nutze mindestens eine Entlastung (Tagespflege, Vertretung, Alltagshilfe)"],hinweis:"Kannst du drei oder mehr Punkte nicht abhaken? Dann hole dir Entlastung. Die Nummern stehen unter „Hilfe & Quellen“."}
];
const BRIEFE=[
 {id:"b-antrag",name:"Musterbrief: Antrag auf Pflegeleistungen",datei:"Antrag-Pflegeleistungen",text:`Name und Anschrift: ______________________________
Geburtsdatum: ____________________
Versicherungsnummer: ____________________

An die Pflegekasse der ______________________________

Datum: ____________________

Antrag auf Leistungen der Pflegeversicherung

Sehr geehrte Damen und Herren,

hiermit stelle ich einen Antrag auf Leistungen der Pflegeversicherung. Bitte schicken Sie mir die nötigen Formulare zu und veranlassen Sie die Begutachtung.

Bitte bieten Sie mir außerdem einen Termin für eine Pflegeberatung an.

Bitte bestätigen Sie mir den Eingang dieses Antrags schriftlich.

Mit freundlichen Grüßen

______________________________
Unterschrift`},
 {id:"b-wider",name:"Musterbrief: Widerspruch",datei:"Widerspruch-Pflegegrad",text:`Name und Anschrift: ______________________________
Geburtsdatum: ____________________
Versicherungsnummer: ____________________

An die Pflegekasse der ______________________________

Datum: ____________________

Widerspruch gegen Ihren Bescheid vom ____________________

Sehr geehrte Damen und Herren,

gegen den oben genannten Bescheid lege ich Widerspruch ein.

Die Begründung reiche ich nach.

Bitte schicken Sie mir das vollständige Gutachten zu, falls es dem Bescheid nicht beilag.

Bitte bestätigen Sie mir den Eingang dieses Widerspruchs schriftlich.

Mit freundlichen Grüßen

______________________________
Unterschrift`}
];

/* ---------- Hilfe: Nummern ---------- */
const KONTAKTE=[
 {n:"Notruf",t:"112",z:"Bei Lebensgefahr. Immer.",farbe:"rot"},
 {n:"TelefonSeelsorge",t:"116 123",z:"Tag und Nacht, kostenlos, anonym. Auch 0800 1110111 und 0800 1110222.",farbe:"rot"},
 {n:"Pflegetelefon (Bundesfamilienministerium)",t:"030 20179131",z:"Montag bis Donnerstag, 9 bis 18 Uhr. Pflege und Beruf, Belastung, erste Fragen.",farbe:"gruen"},
 {n:"Bürgertelefon zur Pflegeversicherung (Bundesgesundheitsministerium)",t:"030 3406066-02",z:"Montag bis Mittwoch 8 bis 16 Uhr, Donnerstag 8 bis 18 Uhr, Freitag 8 bis 12 Uhr.",farbe:"gruen"},
 {n:"compass Pflegeberatung",t:"0800 1018800",z:"Kostenlos, für privat Versicherte.",farbe:"gruen"},
 {n:"Alzheimer-Telefon",t:"030 259379514",z:"Montag bis Donnerstag 9 bis 18 Uhr, Freitag 9 bis 15 Uhr. Fragen zu Demenz.",farbe:"violett"},
 {n:"Ärztlicher Bereitschaftsdienst",t:"116 117",z:"Wenn die Praxis zu ist und es nicht lebensgefährlich ist.",farbe:"blau"}
];
