# End-to-End-Abnahme - Edameh

**Status:** vorbereitet, nicht ausgefuehrt / nicht freigegeben.

## Abnahmebasis und Nachweise

- Datum / Tester: offen
- Getesteter Commit (`git rev-parse HEAD`): offen
- CI-Run fuer diesen Commit (Backend, Frontend, Docker): offen
- Browser / Version / Viewport: offen
- npm audit und Trivy (Datum, Reports, Bewertung): offen
- Zuletzt gelesener Archivstand: `Edameh Projekt(20261220-142507).zip`, main `411e20e`; 275 Backend-Testausfuehrungen ohne Fehler, 13 fehlerfreie Vitest-Cache-Dateieintraege. 17.3-Haertung darin nicht vorhanden. Vor Abnahme die neuere lokale Implementierung, ihre Tests und Header-Checks verifizieren. Die vorgesehenen 287 Backend-Testausfuehrungen sind noch nicht durch dieses Archiv belegt.
- Testdaten: ausschliesslich fiktive Konten; keine Passwoerter, Cookie-Werte, CSRF-Token oder privaten Konfigurationen in Protokolle oder Git aufnehmen.

## Umgebung

Reale SPA mit Nginx auf `http://127.0.0.1:8088`, Spring Boot (`prod` mit HTTP-Testoverride) und PostgreSQL 17 in eigenem Compose-Projekt `edameh-e2e-http`. Aus Projektwurzel mit lokal vorhandener `.env.smoke` starten:

```powershell
docker compose -p edameh-e2e-http --env-file .env.smoke -f compose.smoke.yaml up -d --build --wait --wait-timeout 240
docker compose -p edameh-e2e-http --env-file .env.smoke -f compose.smoke.yaml ps
```

Portkonflikte mit einem vorhandenen Smoke-Stack vorher kontrolliert aufloesen. Keine Entwicklungsdatenbank loeschen; keine `down -v`-Operation. HTTP ausschliesslich lokal. TLS-Kontrolllauf separat ueber bestehenden lokalen TLS-Stack (`compose.tls.yaml`, `.env.tls`, `https://edameh.localhost:8443`) mit gepruefter lokaler Caddy-CA und ohne Zertifikats-Bypass. Datenbestaende beider Stacks sind getrennt.

Drei unabhaengige Cookie-Kontexte: A = E2E Alice (Eigentuemer), B = E2E Bob (Interessent), C = E2E Clara (Drittbenutzer). C ist vor Registrierung Gast. Zwei normale Tabs desselben Profils sind keine getrennten Konten; mehrere InPrivate-Fenster koennen ebenfalls Cookies teilen.

Testdaten: Alpha = E2E Alpha Java, Suche Unterstuetzung, Backend, Java + Spring Boot, Remote; Beta = E2E Beta React, Suche ein Projekt, Frontend, React, Hybrid, Dortmund. Beschreibung jeweils mindestens 20 Zeichen. IDs aus den echten URLs/API-Antworten notieren. Fuer Pagination fuenf weitere Testanzeigen anlegen. Bei Wiederholung eindeutige Titel/E-Mail-Suffixe nutzen.

## Pflichtfaelle

| ID | Testfall und Ablauf | Erwartetes Ergebnis | Ergebnis |
|---|---|---|---|
| E01 | Gast oeffnet Anzeigenliste und `/nachrichten`; A registrieren; falsches Passwort, Ab-/Anmeldung, F5 | Gastliste 200; geschuetzte Route zur Anmeldung mit Ruecksprung; Registrierung 201; fehlerhafte Anmeldung 401; gueltige 200; Logout 204; Session/Profil nach F5 korrekt | Offen |
| E02 | A bearbeitet Profil und Anzeigename, Beschreibung, Ort, Technologie, optionalen HTTP(S)-Link; B/C oeffnen das oeffentliche Profil | PUT `/api/profile/ich` 200; Daten nach F5 gespeichert; oeffentlich keine E-Mail oder Anmeldedaten; ungueltiger Link nicht speicherbar | Offen |
| E03 | A erstellt Alpha und Beta; Alpha bearbeitet; B/Gast suchen; A sieht eigene Anzeigen unter Meine Anzeigen | POST 201, PUT 200; eigene Anzeigen nicht in oeffentlicher Liste des angemeldeten Eigentuemers; Fremde/Gast sehen aktive Anzeigen; Pflichtfeld-/Standortvalidierung; neue Linkvalidierung greift | Offen |
| E04 | B filtert Titel/Beschreibung, Anzeigentyp, Kategorie, Technologie-AND, Arbeitsweise, Standort; Reset, Sortierung; sieben passende Anzeigen, Seite 2 | Filter korrekt und kombinierbar; kein Ergebnis bei nicht passender Kombination; sechs Karten pro Seite, letzte Seite mit Rest; keine doppelten Eintraege; keine Detail-GETs pro Karte | Offen |
| E05 | B oeffnet Alpha-Chat ueber Nachricht senden, verlaesst ungesendet, kehrt zurueck und sendet erstmals; erneut von der Karte oeffnen; A versucht eigenen Chat | Entwurf `/nachrichten/neu/{anzeigenId}` ohne POST/DB-Unterhaltung; erste Nachricht 201, neue Chat-ID; Wiederaufgriff derselben Unterhaltung ohne neue Nachricht; eigener Chat nicht moeglich | Offen |
| E06 | A bleibt auf Startseite, B sendet; A prueft Punkt/Postfach, oeffnet Chat und antwortet; B erneut oeffnen/aktualisieren | GET ungelesen true, Punkt nach Poll (ca. 10 s im Vordergrund); Postfach allein markiert nicht gelesen; PATCH 204; nach Lesen aller empfangenen Nachrichten false; eigener Versand kein Ungelesen-Signal; ein grauer bzw. zwei blaue Haken innerhalb der Blase; kein Erfolgstoast; neue Nachricht 201 | Offen |
| E07 | Im Testgespraech mehr als 50 eindeutig nummerierte Nachrichten erzeugen; F5; nach oben scrollen | Seite 0 mit size=50, danach page=1; chronologische Darstellung, keine Duplikate im ruhenden Datenbestand; Scrollanker bleibt erhalten; Composer erreichbar; kein manueller Ladebutton ausser Fehler-Retry | Offen |
| E08 | C registrieren und mit Alpha-/Chat-ID fremden Chat direkt oeffnen; A schliesst Alpha; A/B/C/Gast pruefen Detail und Liste; B schreibt weiter; A reaktiviert; C startet danach erstmals; A loescht Alpha | Fremder Chat/Verlauf 403; geschlossen: A/B Detail 200, C 403, Gast 401, oeffentliche Liste ohne Alpha; neue Starts unzulaessig; bestehende Chats nutzbar; Reaktivierung 204, Alpha wieder oeffentlich; C Start 201; DELETE 204, danach Detail fuer alle 404, alte Chats bleiben | Offen |
| E09 | Browser offline, B sendet einen eindeutig bezeichneten Testentwurf; wieder online und bewusst einmal senden | Verstaendlicher Fehler, Text bleibt erhalten, kein Erfolgstoast/kein automatischer erneuter Versand. Sicherstellen, dass der erste Versuch nicht serverseitig angenommen wurde, bevor wiederholt wird | Offen |
| E10 | Zwei normale Tabs in einem Profil: A eingeloggt, im zweiten abmelden, wieder anmelden oder zu C wechseln; ersten Tab fokussieren | Alter Tab aktualisiert sich, keine privaten Daten oder schreibfaehigen Formulare des alten Kontos; geschuetzte Route verlangt Anmeldung; anderer Browser-Kontext B bleibt getrennt | Offen |
| E11 | Docker-Stack kontrolliert neu starten; A/B neu anmelden, falls Session verloren | Profil, Anzeigenstatus, Nachrichten und Lesestatus bleiben durch PostgreSQL-Volume erhalten; Session-Persistenz ueber Backend-Neustart ist nicht gefordert | Offen |
| E12 | Desktop und ca. 390/320 px in Light/Dark: Listen, Formulare, Chat, Back/Home, Tastatur; HTML-Header fuer `/`, `/nachrichten/{id}`, `/index.html` in HTTP/TLS | Keine abgeschnittenen wichtigen Inhalte/unnoetigen horizontalen Scrollbars; Chat ohne Hauptnav/Sidebar/Footer; Links und Eingabefelder erreichbar; korrekte Header und TLS-Zertifikat; in TLS Session HttpOnly/Secure, XSRF-Cookie Secure/nicht HttpOnly; Gastzugriff/Anmeldung und Nachrichtenfluss nochmals korrekt | Offen |

## Nachweis und Fehlerprotokoll

Pro Fall nur PASS / FAIL / BLOCKED / nicht ausgefuehrt eintragen. Zu einem Fehler Schritte, erwartetes und tatsaechliches Verhalten, HTTP-Methode/Pfad/Status, Browser und Commit notieren. Screenshots ohne private Daten; keine Session-, CSRF- oder Konto-Headerwerte exportieren. Alte Berichte sind kein Nachweis fuer einen neueren Commit. Die Nutzung des ungelesen-Endpunkts ist kein WebSocket und keine Lesebestaetigung pro sichtbarer Nachricht. Polling gilt ausserhalb des Nachrichtenbereichs, im Vordergrund. Waehrend eines laufenden Gespraechs kann ein erneutes Oeffnen oder F5 notwendig sein.

| Befund | Testfall | Prioritaet | Reproduktion / Entscheidung | Retest |
|---|---|---|---|---|
| offen | - | - | Noch nicht ausgefuehrt | - |

## Abschlusskriterien

- [pass] Aktueller Commit und 17.3-Sicherheitsstand belegt.
- [pass] Alle Pflichtfaelle mit tatsaechlichen Ergebnissen dokumentiert; keine offenen Blocker.
- [pass] Backend- und Frontend-Tests, Lint, Build und Docker-CI des Kandidaten erfolgreich.
- [pass] Aktuelle Audit-/Trivy-Berichte und insbesondere HIGH/CRITICAL-Befunde nachvollziehbar bewertet.
- [pass] Test-Stack kontrolliert gestoppt; Entwicklungsdaten unveraendert.
- [pass] Abnahmeprotokoll und Projektkontext ohne Secrets dokumentiert.

**Freigabe:** offen. Naechster Schritt nach erfolgreicher Abnahme: 19 README & Dokumentation; anschliessend 20 Release v1.0.0 als lokal reproduzierbares Portfolio-Projekt, kein oeffentliches Hosting.
