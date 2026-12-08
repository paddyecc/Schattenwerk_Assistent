# Schattenwerk · Operations-Demo

Eigenständiger HTML-Prototyp für Patrick Bremers Seminar-Transferprojekt. Acht fiktive Web-Bestellungen werden in Aufmaßtermine, Materialbedarf und später Montagevorschläge übersetzt.

## Start
1. ZIP entpacken.
2. **index.html** in einem aktuellen Browser öffnen.
3. **„8 Demo-Bestellungen verarbeiten“** anklicken.
4. Touren und Material ansehen; danach die vier Demo-Schritte durchspielen.

Kein Build, Server, Zugang oder API-Schlüssel nötig. Alle Funktionen der App sind in einer Datei enthalten. Bei gesperrtem Lokalspeicher arbeitet sie für die aktuelle Sitzung. GitHub Pages ist für eine Vorführung auf mehreren Geräten geeignet.

## Über GitHub Pages veröffentlichen
1. Ein Repository für diese ausschließlich fiktive Demo erstellen. Für kostenlose Pages-Nutzung kann ein öffentliches Repository erforderlich sein; Tarif-/Organisationsregeln prüfen.
2. **index.html** und optional die Begleitdokumente aus diesem Paket in die **oberste Repository-Ebene** hochladen und committen. Nicht nur das ZIP hochladen und nicht versehentlich einen zusätzlichen Unterordner verwenden.
3. **Settings → Pages → Deploy from a branch** wählen.
4. Branch **main** (oder den tatsächlichen Hauptbranch), Ordner **/ (root)** auswählen und speichern.
5. Nach erfolgreicher Bereitstellung die von GitHub angezeigte Seitenadresse öffnen und weitergeben.
6. Änderungen hochladen/committen und auf die neue Bereitstellung warten.

Die Oberfläche von GitHub kann abweichen. Wenn Pages organisatorisch gesperrt ist, Freigabe klären oder die App lokal vorführen. Ein privates Repository bedeutet nicht automatisch eine private Pages-Seite. Diese App hat keine Anmeldung und ist kein Unternehmenssystem.

**Nicht veröffentlichen:** Original-Seminarunterlagen, Kunden-/Personaldaten, echte Bestands-/Preislisten oder Zugangsdaten. Das Paket enthält nur neu erstellte synthetische Daten. Öffentliche Nutzung des Fallnamens gegebenenfalls mit dem Seminarleiter abstimmen.

## Fünf-Minuten-Demonstration
- Eingang: 8 Aufträge, insgesamt **28 Produkte**, davon 5 Aufträge mit offenen Maßen.
- Touren: 5/5 Aufmaßtermine eingeplant in der Ausgangskonfiguration. Auf ein Team umstellen und offene Fälle zeigen. Keine falsche Behauptung, dass neue Bestellungen sofort montagebereit sind.
- Material: fester Bedarf versus Prognose, Fremdreservierungen, Sicherheitsbestand, Packmengen. Initial **2.572 € netto** zusätzlicher Einkauf zu fiktiven EK-Preisen, keine ROI-Zahl.
- **Aufmaße simulieren:** alle offenen Fälle als geprüft markieren, pauschal ein Arbeitstag weiter. Auch ungeplante Fälle werden ausdrücklich per Demo-Sprung übersprungen.
- **Einkauf simulieren:** offene Bestellungen verhindern Doppelkauf, lösen früheren Fehlbedarf aber noch nicht.
- **Wareneingang simulieren:** Datum und Lagerwerte erst jetzt ändern.
- **Fertigung simulieren:** Material einmal abziehen, zwei Arbeitstage weiter. 7/8 Montagebesuche passen; 1 bleiben zur manuellen Klärung offen.
- **Assistent:** „Warum diese Tour?“ und „Was ist KI und was nicht?“ zeigen. Regelbasierte Antworten, keine Live-KI.
- Bericht drucken, im Browser optional als PDF speichern.

## Funktionen
Bestellformular, sechs Ansichten, statusabhängige Touren, schematische SVG-Karte, konfigurierbare Teams/Puffer/Geschwindigkeit, feste Zeitfenster/Pause/Schicht/Ladekapazität, Teil-Stücklisten, veränderbare Lagerwerte/Sicherheitsbestände, Lieferzeitwarnungen, Simulation von Einkauf/Eingang/Fertigung, lokales Protokoll, CSV/JSON und Druckansicht. Keine Netzwerkabhängigkeiten.

## Annahmen und Grenzen
Sämtliche konkreten Aufträge, Orte, Koordinaten, Materialien, Bestände, Reservierungen, Einkaufspreise und Zeiten sind synthetisch. Der ursprüngliche Fall-Shop umfasst Standard-Plissees und Insektenschutz; Markisen sind eine angenommene Erweiterung. Originaldaten werden weder übernommen noch als bereinigt ausgegeben.

**Material:** verfügbar = physisch − Fremdreservierungen. Rest zum Solltermin zählt nur rechtzeitige offene Eingänge. Nachkauf deckt fest + Prognose + Sicherheit, abzüglich verfügbarer und aller offenen Mengen, auf Packmenge gerundet. Fertigung verlangt physisch vorhandenes Material. Sicherheit ist ein Nachbestellziel, keine Sperre. Teil-Stückliste, keine technische Herstellfreigabe oder Vollkostenrechnung.

**Touren:** Luftlinie × 1,25 bei wählbarer Geschwindigkeit; Sortierung nach Fensterende, dann günstigste zulässige Einfügung mit Bewertung zusätzliche Fahrminuten + 0,05 × zusätzliche Routendauer. Kein globales Optimum. Start 08:00, Ende 16:30, Pause 12:00–12:30, maximal 2 Teams mit je 2 angenommenen Fachkräften und 18 abstrakten Ladeeinheiten. Keine parallele Mehrfachbelegung von Teammitgliedern. Keine echte Adressauflösung, Straßen- oder Verkehrsdaten.

**Zeit:** nächster Montag–Freitag-Tag als Planungstag/Soll-Bedarfstermin; Feiertage fehlen. Lieferzeiten in Kalendertagen; Sammellieferung zum spätesten Positionstermin, auch am Wochenende möglich. Aufmaß pauschal bestätigen, Fertigung/QM pauschal +2 Arbeitstage. Keine Kapazitätsplanung. Wunschfenster werden nach Datumssprüngen wiederverwendet; echte Termine müssten neu bestätigt werden.

## Dateien
- index.html: vollständige App, kein Build erforderlich.
- README.md: Bedienung, Hosting, Vorführung, Grenzen.
- PROMPT-DOKUMENTATION.md: Einsatz von KI beim Entwickeln, Entwurf für späteren Copilot.
- TESTPROTOKOLL.md: tatsächliche technische Tests und noch offene Browserprüfung.
- engine-tests.mjs: optionale Regressionsprüfung. Nur wenn Node.js schon verfügbar ist: **node engine-tests.mjs** im Ordner ausführen. Für die App nicht erforderlich.

## Datenschutz
Optionaler Zustand im Browser-Lokalspeicher; nicht synchronisiert, nicht verschlüsselte Unternehmensablage. Reset stellt die Ausgangsdaten wieder her. CSP blockiert Netzwerkverbindungen aus der App. Keine echten Daten eingeben und keine Schlüssel in HTML hinterlegen. Ein späterer echter Copilot erfordert eine separat freigegebene Integration.

Status: Seminarprototyp, nicht produktiv freigegeben. Erstellt 08.12.2026; Szenariostart separat 14.10.2026. Nicht auf GitHub hochgeladen.

## Verifizierter Teststand
21 Engine-Tests und 14 DOM-/Interaktionstests bestanden. Kein echter Browserlauf in der Erstellungsumgebung verfuegbar; insbesondere Layout, Download-/Druckdialoge und GitHub Pages vor der Vorfuehrung am eigenen Geraet pruefen. Details im TESTPROTOKOLL.md.
