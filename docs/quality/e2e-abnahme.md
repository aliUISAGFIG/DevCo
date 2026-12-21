# End-to-End-Abnahme - DevCo

**Status:** Alle Tests der manuellen Abnahme 18 wurden vom Entwickler am 21.12.2026 als erfolgreich gemeldet. Die Einzelfall-Nachweise wurden nicht separat übermittelt. `PASS (gemeldet)` bedeutet daher Entwicklerbestätigung, nicht unabhängige Ausführung oder Verifikation.

## Abnahmebasis und Nachweise

- Abnahmemeldung: 21.12.2026; Tester: Entwickler. Exakter Ausführungszeitpunkt je Fall, getesteter Commit und Browser-/Versionsdaten nicht separat erfasst.
- Abnahme-Dokumentationscommit: `9fa08c2` (Merge `5780a8d`). Jüngster gelesener Archivstand `5296980` enthält weitere UI-Überarbeitungen nach diesem Merge. Vor Release einen visuellen Kurztest dieses aktuellen Kandidaten und den passenden grünen CI-Lauf dokumentieren.
- Aktuelles Archiv `Edameh Projekt(20261221-202702).zip`: 17.3-Quellcode mit URL-Validierung, Regressionstests und Sicherheitsheadern vorhanden; 36 ältere Surefire-XML-Berichte (noch `de.edameh`) mit 287 erfolgreichen Testausführungen, 14 Vitest-Cache-Dateieinträge ohne Failure. Kein unabhängiger Testlauf von `5296980`, keine genaue Frontend-Testfallzahl ableitbar.
- Aktuelle npm-audit-/Trivy-Berichte mit Datum und Bewertung sowie CI-Run-Link des Release-Kandidaten: nachzutragen, soweit noch nicht separat dokumentiert. Keine Aussage über vollständige Schwachstellenfreiheit.
- Testdaten: ausschließlich fiktive Konten; keine Passwörter, Cookie-Werte, CSRF-Token oder privaten Konfigurationen in Protokolle oder Git aufnehmen.

## Umgebung

Reale SPA mit Nginx auf `http://127.0.0.1:8088`, Spring Boot (`prod` mit HTTP-Testoverride) und PostgreSQL 17 in eigenem Compose-Projekt `edameh-e2e-http`. Aus Projektwurzel mit lokal vorhandener `.env.smoke` starten:

```powershell
docker compose -p edameh-e2e-http --env-file .env.smoke -f compose.smoke.yaml up -d --build --wait --wait-timeout 240
docker compose -p edameh-e2e-http --env-file .env.smoke -f compose.smoke.yaml ps
```

Portkonflikte mit einem vorhandenen Smoke-Stack vorher kontrolliert aufloesen. Keine Entwicklungsdatenbank loeschen; keine `down -v`-Operation. HTTP ausschliesslich lokal. TLS-Kontrolllauf separat ueber bestehenden lokalen TLS-Stack (`compose.tls.yaml`, `.env.tls`, `https://devco.localhost:8443`) mit gepruefter lokaler Caddy-CA und ohne Zertifikats-Bypass. Datenbestaende beider Stacks sind getrennt.

Drei unabhaengige Cookie-Kontexte: A = E2E Alice (Eigentuemer), B = E2E Bob (Interessent), C = E2E Clara (Drittbenutzer). C ist vor Registrierung Gast. Zwei normale Tabs desselben Profils sind keine getrennten Konten; mehrere InPrivate-Fenster koennen ebenfalls Cookies teilen.

Testdaten: Alpha = E2E Alpha Java, Suche Unterstuetzung, Backend, Java + Spring Boot, Remote; Beta = E2E Beta React, Suche ein Projekt, Frontend, React, Hybrid, Dortmund. Beschreibung jeweils mindestens 20 Zeichen. IDs aus den echten URLs/API-Antworten notieren. Fuer Pagination fuenf weitere Testanzeigen anlegen. Bei Wiederholung eindeutige Titel/E-Mail-Suffixe nutzen.

## Pflichtfaelle

| ID | Testfall und Ablauf | Erwartetes Ergebnis | Ergebnis |
|---|---|---|---|
| E01 | Gast oeffnet Anzeigenliste und `/nachrichten`; A registrieren; falsches Passwort, Ab-/Anmeldung, F5 | Gastliste 200; geschuetzte Route zur Anmeldung mit Ruecksprung; Registrierung 201; fehlerhafte Anmeldung 401; gueltige 200; Logout 204; Session/Profil nach F5 korrekt | PASS (gemeldet) |
| E02 | A bearbeitet Profil und Anzeigename, Beschreibung, Ort, Technologie, optionalen HTTP(S)-Link; B/C oeffnen das oeffentliche Profil | PUT `/api/profile/ich` 200; Daten nach F5 gespeichert; oeffentlich keine E-Mail oder Anmeldedaten; ungueltiger Link nicht speicherbar | PASS (gemeldet) |
| E03 | A erstellt Alpha und Beta; Alpha bearbeitet; B/Gast suchen; A sieht eigene Anzeigen unter Meine Anzeigen | POST 201, PUT 200; eigene Anzeigen nicht in oeffentlicher Liste des angemeldeten Eigentuemers; Fremde/Gast sehen aktive Anzeigen; Pflichtfeld-/Standortvalidierung; neue Linkvalidierung greift | PASS (gemeldet) |
| E04 | B filtert Titel/Beschreibung, Anzeigentyp, Kategorie, Technologie-AND, Arbeitsweise, Standort; Reset, Sortierung; sieben passende Anzeigen, Seite 2 | Filter korrekt und kombinierbar; kein Ergebnis bei nicht passender Kombination; sechs Karten pro Seite, letzte Seite mit Rest; keine doppelten Eintraege; keine Detail-GETs pro Karte | PASS (gemeldet) |
| E05 | B oeffnet Alpha-Chat ueber Nachricht senden, verlaesst ungesendet, kehrt zurueck und sendet erstmals; erneut von der Karte oeffnen; A versucht eigenen Chat | Entwurf `/nachrichten/neu/{anzeigenId}` ohne POST/DB-Unterhaltung; erste Nachricht 201, neue Chat-ID; Wiederaufgriff derselben Unterhaltung ohne neue Nachricht; eigener Chat nicht moeglich | PASS (gemeldet) |
| E06 | A bleibt auf Startseite, B sendet; A prueft Punkt/Postfach, oeffnet Chat und antwortet; B erneut oeffnen/aktualisieren | GET ungelesen true, Punkt nach Poll (ca. 10 s im Vordergrund); Postfach allein markiert nicht gelesen; PATCH 204; nach Lesen aller empfangenen Nachrichten false; eigener Versand kein Ungelesen-Signal; ein grauer bzw. zwei blaue Haken innerhalb der Blase; kein Erfolgstoast; neue Nachricht 201 | PASS (gemeldet) |
| E07 | Im Testgespraech mehr als 50 eindeutig nummerierte Nachrichten erzeugen; F5; nach oben scrollen | Seite 0 mit size=50, danach page=1; chronologische Darstellung, keine Duplikate im ruhenden Datenbestand; Scrollanker bleibt erhalten; Composer erreichbar; kein manueller Ladebutton ausser Fehler-Retry | PASS (gemeldet) |
| E08 | C registrieren und mit Alpha-/Chat-ID fremden Chat direkt oeffnen; A schliesst Alpha; A/B/C/Gast pruefen Detail und Liste; B schreibt weiter; A reaktiviert; C startet danach erstmals; A loescht Alpha | Fremder Chat/Verlauf 403; geschlossen: A/B Detail 200, C 403, Gast 401, oeffentliche Liste ohne Alpha; neue Starts unzulaessig; bestehende Chats nutzbar; Reaktivierung 204, Alpha wieder oeffentlich; C Start 201; DELETE 204, danach Detail fuer alle 404, alte Chats bleiben | PASS (gemeldet) |
| E09 | Browser offline, B sendet einen eindeutig bezeichneten Testentwurf; wieder online und bewusst einmal senden | Verstaendlicher Fehler, Text bleibt erhalten, kein Erfolgstoast/kein automatischer erneuter Versand. Sicherstellen, dass der erste Versuch nicht serverseitig angenommen wurde, bevor wiederholt wird | PASS (gemeldet) |
| E10 | Zwei normale Tabs in einem Profil: A eingeloggt, im zweiten abmelden, wieder anmelden oder zu C wechseln; ersten Tab fokussieren | Alter Tab aktualisiert sich, keine privaten Daten oder schreibfaehigen Formulare des alten Kontos; geschuetzte Route verlangt Anmeldung; anderer Browser-Kontext B bleibt getrennt | PASS (gemeldet) |
| E11 | Docker-Stack kontrolliert neu starten; A/B neu anmelden, falls Session verloren | Profil, Anzeigenstatus, Nachrichten und Lesestatus bleiben durch PostgreSQL-Volume erhalten; Session-Persistenz ueber Backend-Neustart ist nicht gefordert | PASS (gemeldet) |
| E12 | Desktop und ca. 390/320 px in Light/Dark: Listen, Formulare, Chat, Back/Home, Tastatur; HTML-Header fuer `/`, `/nachrichten/{id}`, `/index.html` in HTTP/TLS | Keine abgeschnittenen wichtigen Inhalte/unnoetigen horizontalen Scrollbars; Chat ohne Hauptnav/Sidebar/Footer; Links und Eingabefelder erreichbar; korrekte Header und TLS-Zertifikat; in TLS Session HttpOnly/Secure, XSRF-Cookie Secure/nicht HttpOnly; Gastzugriff/Anmeldung und Nachrichtenfluss nochmals korrekt | PASS (gemeldet) |
## Nachweis und Fehlerprotokoll

Pro Fall PASS / FAIL / BLOCKED / nicht ausgeführt eintragen. Die hier übernommenen PASS-Meldungen sind als Entwicklerbestätigung gekennzeichnet. Zu einem Fehler Schritte, erwartetes und tatsaechliches Verhalten, HTTP-Methode/Pfad/Status, Browser und Commit notieren. Screenshots ohne private Daten; keine Session-, CSRF- oder Konto-Headerwerte exportieren. Alte Berichte sind kein Nachweis fuer einen neueren Commit. Die Nutzung des ungelesen-Endpunkts ist kein WebSocket und keine Lesebestaetigung pro sichtbarer Nachricht. Polling gilt ausserhalb des Nachrichtenbereichs, im Vordergrund. Waehrend eines laufenden Gespraechs kann ein erneutes Oeffnen oder F5 notwendig sein.

| Befund | Testfall | Prioritaet | Reproduktion / Entscheidung | Retest |
|---|---|---|---|---|
| Keine Fehler gemeldet | E01–E12 | - | Keine separaten Fehlerprotokolle vorgelegt | Finaler UI-Kurztest vor Release |

## Abschlusskriterien

- [x] Manuelle Abnahme 18 laut Entwickler erfolgreich gemeldet.
- [x] 17.3-Härtung im aktuellen Quellcode vorhanden.
- [x] Ergebnisse im Protokoll als gemeldet und nicht als unabhängig verifiziert gekennzeichnet.
- [ ] Exakten Release-Commit und zugehörigen grünen CI-Lauf dokumentieren.
- [ ] Finale npm-audit-/Trivy-Nachweise prüfen; HIGH/CRITICAL-Befunde nachvollziehbar bewerten.
- [ ] Aktuelle DevCo-Oberfläche nach den nachfolgenden UI-Commits kurz visuell prüfen.
- [ ] Vor Release kontrollierten Test-Stack-Stopp und unveränderte Entwicklungsdaten bestätigen, soweit noch nicht dokumentiert.

**Abnahme 18:** vom Entwickler als erfolgreich gemeldet. **Release-Freigabe:** noch offen. Schritt 19 README/Dokumentation; anschließend Schritt 20 Release v1.0.0 als lokal reproduzierbares Portfolio-Projekt, kein öffentliches Hosting.
