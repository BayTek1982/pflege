# Stand: Pflege-Kompass
Zuletzt bearbeitet: 23.12.2026

## Fertig
- App mit 24 Lektionen (6 Bereiche), Quiz (33 Fragen), Einschätzung nach den 6 Modulen, Pflegetagebuch, 7 Checklisten, 2 Musterbriefe, Geld-Übersicht mit Rechner, Hilfe & Quellen
- Getestet: Handygröße (360/390 px), Überlappungen in allen Zeichnungen, Rechenregeln, alle Werkzeuge, Druck als PDF, Offline-Betrieb, PC-Ansicht
- Als Artefakt angelegt (privat)
- Online auf https://pflege.kompassapps.de, alle Dateien geprüft (23.12.2026)

## Entschieden (mit Grund)
- Regeln für 2026 UND 2027: Das Pflegeneuordnungsgesetz (Bundestag 11.12.2026, Bundesrat 18.12.2026) ändert ab 1.1.2027 viel
- Schriften liegen in der App, nichts wird von Google geladen (Gesundheitsdaten, Datenschutz)
- Die Startseite wechselt am 1.1.2027 von selbst den Hinweis

## Offen / als Nächstes
1. In GitHub unter Settings → Pages prüfen, ob „Enforce HTTPS“ angekreuzt ist
2. Kachel auf start.kompassapps.de ergänzen (falls gewünscht)
3. Prüfen, ob das Gesetz im Bundesgesetzblatt steht; dann Lektion 13 (Tipp) und STAND_DATUM anpassen
4. Impressum: fehlt noch (auch auf den anderen Kompass-Seiten, soweit geprüft). Vorschlag: eine gemeinsame Seite start.kompassapps.de/impressum/. Datenschutz ist im Fuß verlinkt
5. Shorts, Reels, Vorlese-Stimme: zurückgestellt

## Ungeprüft
- § 34 (Pflegegeld im Krankenhaus 8 Wochen): aus Gesetzentwurf und Ratgeberseiten, nicht aus dem geltenden Gesetzestext (gesetze-im-internet.de war nicht erreichbar)
- Punktetabellen bis 2026: aus Bundestags-Drucksache von 2015, nicht mit dem heutigen Gesetzestext verglichen
- Echte Handys (iPhone/Android) und Drucker
- 116 117 (Bereitschaftsdienst) und der Hinweis „beide Arme und Beine“ aus Allgemeinwissen

## Wo liegt was
- Inhalte: `daten.js` · Technik: `app.js` · Aussehen: `stil.css` · Seite: `index.html`
- Nach jeder Änderung: `node werkzeug/baue.mjs` (setzt die Version in `sw.js` neu und baut `artefakt.html` für das Artefakt „Pflege-Kompass“)
- Adresse: https://pflege.kompassapps.de
