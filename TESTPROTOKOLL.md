# Testprotokoll v2

21 Engine-Tests aus der mitgelieferten Datei erneut bestanden. Die Engine blieb byte-identisch zu v1.

## Neue Integrationsprüfungen
1. BESTANDEN – Alle acht Ansichten rendern ohne JavaScript-Fehler
2. BESTANDEN – Präsentationsbezug unterscheidet P01/P02/P03/P05 und P04 als Unterstützung
3. BESTANDEN – Neuer Navigationsbutton und Zielverantwortung vorhanden
4. BESTANDEN – Ursprüngliche Import-/Bestands-/Tourenlogik weiterhin bedienbar
5. BESTANDEN – Vollständiger Übergabetext gibt ungefertigten Auftrag nicht frei
6. BESTANDEN – Bestands- und Datumswechsel bleiben korrekt; 7 von 8 Montagebesuchen
7. BESTANDEN – Vollständiger Demofall wird nur zur menschlichen Prüfung bereit
8. BESTANDEN – Fehlende Belegreferenz bleibt unvollständig
9. BESTANDEN – Vorbehalt/Mangel/offene Extras verhindern positiven Status
10. BESTANDEN – Keine pauschale Freigabe ohne simuliert durchgeführte Montage
11. BESTANDEN – Ungültiges oder altes Datum wird nicht akzeptiert
12. BESTANDEN – Kein unbekannter Auftrag im Übergabeentwurf
13. BESTANDEN – Beispieldaten-Button füllt einen vollständigen fiktiven Fall
14. BESTANDEN – Echte Submit-Logik speichert Übergabe lokal, ohne Routen zu verändern
15. BESTANDEN – Änderung desselben Entwurfs ersetzt statt verdoppelt
16. BESTANDEN – Keine individuellen Archetypen oder Gehaltslisten im öffentlichen HTML
17. BESTANDEN – Keine externen Ressourcen, Netzverbindungen weiterhin gesperrt
18. BESTANDEN – Reset entfernt gespeicherte Übergabeentwürfe und Demoänderungen

Kein echter Browserlauf. DOM-Tests mit LinkeDOM prüfen JavaScript/Struktur, nicht Rendering, native Downloads oder Druckdialoge. Fachliche Freigabe der neuen Checkliste steht aus.

## Historischer v1-Stand
# Testprotokoll · Version 1.0

Ausführung bei Erstellung am 08.12.2026.

Alle unten aufgeführten Tests bestanden.

## Rechen- und Zustandslogik (21)
1. BESTANDEN – 8 Aufträge, 28 Produkte, 5 offene Aufmaße
2. BESTANDEN – Vor Übernahme weder Bedarf noch Termine
3. BESTANDEN – Import nur einmal; zuerst Aufmaß, nicht Montage
4. BESTANDEN – Fester und prognostischer Bedarf sauber getrennt
5. BESTANDEN – Einkaufs-Packmengen und Kosten: 2572 EUR netto (Demo)
6. BESTANDEN – Jeder Termin entweder einmal geplant oder einmal ungeplant
7. BESTANDEN – Touren halten Fenster, Schicht, Pause, Puffer und Ladung ein
8. BESTANDEN – Unmögliches Fenster bleibt ungeplant
9. BESTANDEN – Unbekannte Adresse wird nicht erfunden
10. BESTANDEN – Keine Fertigung oder Beschaffung vor bestätigten Maßen
11. BESTANDEN – Aufmaß-Sprung wandelt Prognose um, setzt Datum fort
12. BESTANDEN – Unbekannte/negative Bestände sind Fehler, nicht null
13. BESTANDEN – Überbuchte Reservierung und gebrochene Stückmenge gesperrt
14. BESTANDEN – Offener Einkauf verhindert Doppelbestellung
15. BESTANDEN – Späte Lieferung löst frühen Engpass und Fertigungssperre nicht
16. BESTANDEN – Wareneingang erhöht Lager erst am Lieferdatum
17. BESTANDEN – Fertigung verbraucht Material nur einmal, Fremdreservierung bleibt
18. BESTANDEN – Nach Fertigung acht Montageaufgaben
19. BESTANDEN – Ungültige Eingabemengen, Maße und Zeitfenster abgewiesen
20. BESTANDEN – 32 Team-/Puffer-/Geschwindigkeitskombinationen ohne Grenzverletzung
21. BESTANDEN – Pause und Wochenendwechsel nachvollziehbar

## Oberfläche in DOM-Emulation (9)
1. BESTANDEN – Alle sechs Ansichten rendern ohne JS-Fehler
2. BESTANDEN – Import via Button-Ereignis aktualisiert den Zustand
3. BESTANDEN – Chat-Chip erklärt ausdrücklich, dass kein Sprachmodell läuft
4. BESTANDEN – Gesamter Demo-Ablauf ändert Datum, Material und Montageplan
5. BESTANDEN – Leeres Bestandsfeld per DOM-Event als unbekannt erkannt
6. BESTANDEN – Druckbericht enthält Fiktions- und Freigabehinweis
7. BESTANDEN – Bestellformular wird geöffnet und hat alle Pflichtfelder
8. BESTANDEN – Reset bringt acht Ausgangsaufträge zurück
9. BESTANDEN – HTML lädt keine externen Ressourcen

## Baseline
8 Bestellungen, 28 Produkte, 5 offene Aufmaße. Initial 5/5 Aufmaße geplant. Materialvorschlag 2.572 € netto, synthetische Preise. Aufmaß-Sprung 15.10.2026; Sammellieferung 25.10.2026 (Sonntag nach Kalendertagslogik); Fertigung pauschal bis 27.10.2026; Montageplan 28.10.2026: 7/8 Besuche geplant, 1 offen.

## Noch manuell prüfen
Echte Desktop- und Mobilbrowser, Layout, Tastatur/Screenreader, nativer Formulardialog, CSV-/JSON-Download, Drucken/PDF, lokaler Zustand nach Neuladen, GitHub-Pages-Veröffentlichung auf anderem Gerät.

## Grenzen
Engine in JavaScript getestet, UI in LinkeDOM. Kein echter Browser-/Screenshottest, keine Live-KI, keine externen Systeme. DOM-Tests validieren nicht CSS-Layout oder Download-/Druckdialoge. Fachliche Freigabe steht aus. Testumgebung ist nicht nötig zur Benutzung der App.


## Zusaetzliche DOM-/Formularpruefungen

1. BESTANDEN – Bestellformular speichert neue synthetische Bestellung über Submit-Ereignis
2. BESTANDEN – Ungueltiger Auftrag wird beim Formular-Submit nicht uebernommen
3. BESTANDEN – Freitext-Chat verarbeitet Submit und liefert KI-Abgrenzung
4. BESTANDEN – Geaenderte Team-/Puffereinstellungen werden ueber Ereignisse gespeichert
5. BESTANDEN – Lokalspeicher enthaelt vollstaendigen serialisierbaren Zustand

**Gesamt:** 21 Engine-Tests und 14 DOM-/Interaktionstests erfolgreich. Die 21 Engine-Tests wurden zusaetzlich aus der mitgelieferten standalone Testdatei erneut ausgefuehrt.

**Echter Browserlauf nicht moeglich:** Installation des zusaetzlichen Chromium-Pakets wurde von der Sandbox abgewiesen; in der alternativen Bash-Umgebung war kein Browser vorhanden. Deshalb keine behauptete Chromium-, Screenshot-, Layout- oder native Download-/Druckpruefung. Bitte vor der Vorfuehrung index.html im eigenen Browser testen.


## Abschließende Paketprüfung
Die 21 Engine-Tests und 18 Integrationstests wurden nach Ergänzung des Veröffentlichungshinweises erneut ausgeführt und bestanden. Die Hauptfunktionen enthalten nun einen sichtbaren Hinweis auf die INTERNAL-Klassifikation der zugrunde liegenden Präsentation. Eine Veröffentlichung wurde nicht vorgenommen.
