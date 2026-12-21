# Frontend-Vorgaben – DevCo

Dieses Dokument ergänzt die Mockups und den API Contract. Es verhindert, dass ein Frontend-Generator fehlende Produktentscheidungen selbst erfindet.

## 1\. Verbindliche Quellen

Reihenfolge bei Konflikten:

1. `api-contract.md` für HTTP/API-Verhalten
2. `../product/mvp.md` für Feature-Umfang
3. `../product/user-flows.md` für Abläufe
4. Mockups für Layout und visuelle Gestaltung

## 2\. Navigation

Für eingeloggte Benutzer:

* Start
* Anzeigen
* Nachrichten
* Meine Anzeigen
* Mein Profil über Benutzerbereich

Für Gäste werden geschützte Aktionen auf Anmeldung/Registrierung umgeleitet.

## 3\. Öffentliche Anzeigen

Angemeldete Benutzer sehen in der öffentlichen Anzeigenliste keine eigenen Anzeigen.

In Anzeigenlisten erscheinen eigene Anzeigen nur unter „Meine Anzeigen“. Für den Detailabruf gelten die Regeln aus Abschnitt 5. Aktive fremde Karten haben zusätzlich den Button „Nachricht senden“ für den direkten Chat-Einstieg (B.2). Eigene Karten nicht.

## 4\. Meine Anzeigen

Jede Zeile kann anzeigen:

* Titel
* Kurzbeschreibung
* Kategorie
* Technologien
* Projektstand
* Arbeitsweise
* Standort, falls vorhanden
* Status
* Erstellungsdatum

Aktionen:

* Bearbeiten
* Schließen bei `ACTIVE`
* Reaktivieren bei `CLOSED` (B.6, implementiert; Bestätigungsdialog, danach Anzeigen- und Profilabfragen invalidieren)
* Löschen

## 5\. Anzeigendetails

Zugriff:

* `ACTIVE` und nicht gelöscht: öffentlich sichtbar.
* `CLOSED` und nicht gelöscht: nur für den Eigentümer und Benutzer sichtbar, die bereits Teilnehmer einer Unterhaltung zu dieser Anzeige sind.
* Soft-gelöscht: Der Detailabruf liefert für alle Benutzer `404 Not Found`.

### Gast

* Details nur bei `ACTIVE`, nicht gelöschten Anzeigen sichtbar
* „Nachricht senden“ führt über die geschützte SPA-Route zur Anmeldung mit Rücksprung zum Chat-Einstieg.

### Angemeldeter Benutzer bei fremder Anzeige

* „Nachricht senden“ bei `ACTIVE`, nicht gelöschten Anzeigen navigiert zum Chat unter `/nachrichten/neu/:anzeigenId`; kein Dialog und kein Textfeld auf der Anzeige. Erst das Senden der ersten Nachricht benutzt den Start-Endpoint.
* Bei `CLOSED` können berechtigte Teilnehmer ihre bestehende Unterhaltung direkt über die Unterhaltungs-Endpunkte öffnen.

### Eigentümer

* „Anzeige bearbeiten“
* „Anzeige schließen“ nur bei `ACTIVE`
* „Anzeige löschen“
* kein „Nachricht senden“

## 6\. Mein Profil

Angezeigt werden:

* Initialen statt hochgeladenem Profilbild
* Anzeigename
* Standort
* Über mich
* bevorzugte Arbeitsweise
* Technologien
* GitHub / LinkedIn optional
* Anzahl aktiver Anzeigen
* Anzahl Unterhaltungen
* Mitglied seit

Die Statistik wird vom Backend berechnet.

Der Anzeigename ist in der Profilbearbeitung änderbar. `PUT /api/profile/ich` übermittelt dazu `anzeigename` mit 3–50 Zeichen; gespeichert wird der Wert weiterhin in `benutzer.anzeigename`.

## 7\. Nachrichten

Bestehende Unterhaltungen werden über `GET /api/unterhaltungen` ausgewählt und direkt über `GET /api/unterhaltungen/{id}` geöffnet. Der Start-Endpoint `POST /api/anzeigen/{anzeigeId}/unterhaltungen` liefert bei `CLOSED` oder gelöschten Anzeigen immer `409 Conflict`, auch bei bereits bestehender Unterhaltung. Er darf dort nicht zum Öffnen verwendet werden.

Im MVP:

* Textnachrichten
* Liste der Unterhaltungen
* letzte Nachricht
* Zeitstempel
* ungelesene Anzahl
* gelesen/ungelesen

Nicht implementieren:

* Dateianhänge
* Bilder
* Audio
* Video
* Typing Indicator
* Online-Status
* WebSocket

Das Büroklammer-/Attachment-Symbol aus dem Mockup wird im MVP ausgeblendet oder deaktiviert.

### B.2/B.3 (historischer Zwischenstand; Layout durch B.5 ersetzt)

* Der Kontakt-Einstieg öffnet die bestehende Unterhaltung oder einen lokalen Entwurf bei neuer Unterhaltung (auch bei leerem Postfach). Bei 201 bestehende Conversation oeffnen; bei 200 keine erneute Nachricht, Entwurf kopierbar erhalten. Kein leeres Gespraech erzeugen.
* Vollflaechige Nachrichtenrouten unter Navigation ohne Footer; zwei Spalten Desktop, mobil Liste oder Chat. Getrennte Scrollbereiche, feste Kopfzeile und Composer. Avatare und Datumstrenner, Light/Dark, Original-Logo, keine neue Attachment-Funktion.
* Kein Erfolgstoast nach Nachrichtenversand. Fehler und Entwurf bei Fehler erhalten.

### B.4 (laut Entwickler abgenommen)

* Eigene Nachrichten: innerhalb der Blase unten rechts ein grauer Haken (gesendet, `gelesen=false`) oder zwei blaue Haken (gelesen, `gelesen=true`); keine sichtbaren Statuswoerter. Barrierefreier Name und Tooltip bleiben. Fremde Nachrichten ohne Haken. Keine neue Zustellungslogik, Serverwert beim naechsten Abruf.
* Initial 50 Nachrichten, weitere Seiten automatisch beim Erreichen des oberen Bereichs (IntersectionObserver, 80 px Vorlauf), kein regulaerer Ladebutton. Scrollanker, ID-Deduplizierung und vorhandene Seiten behalten. Keine parallelen Abrufe; Ladehinweis waehrend Anfrage. Bei Fehler Verlauf erhalten, expliziter Fehler-Retry statt automatischer Wiederholung. Keine neue API.

### B.5 (implementiert; ersetzt die zweispaltige Darstellung aus B.3)

* `/nachrichten`: eigenstaendige, maximal `max-w-4xl` breite Unterhaltungsliste mit Suche, Aktualisieren, Vorschau und Ungelesen-Zaehlern; Hauptnavigation bleibt, Footer weiterhin ausgeblendet.
* `/nachrichten/:id` und `/nachrichten/neu/:anzeigenId`: geschuetzte Vollbild-Chatansicht im Browser-Viewport (`h-dvh`), ohne Hauptnavigation, Logo, Profilmenue, Seitenleiste oder Footer. Gemeinsamer Gespraechskopf mit Name, Anzeigentitel und zwei Icon-Links (Zurueck zu `/nachrichten`, Home zu `/`). Navigation auch bei Lade- und Fehlerzustaenden. Kein Anzeigen-Link im Gespraechskopf. Composer unten, Verlauf intern scrollbar, Light/Dark erhalten.
* Bestehende B.2- und B.4-Regeln bleiben: keine leere Unterhaltung, kein Erfolgstoast, korrekte Lesestatus-Haken und Infinite Scroll. B.5 selbst ohne neue HTTP-Endpoints. Ab B.6 ausschließlich Status-Polling außerhalb der Nachrichtenrouten; kein WebSocket und keine automatische Chat-Aktualisierung. Aktualisierung in der Liste; im Chat durch Wiedereroeffnung oder Reload; ungesendeter Entwurf geht bei Reload verloren.

## 8\. Nachrichtenindikator (15.3 B.6, implementiert)

* Ein kleiner roter Punkt neben `Nachrichten` in der Hauptnavigation, sofern für das angemeldete Konto mindestens eine ungelesene empfangene Nachricht existiert. Auf Mobilgeräten auch am Menü-Auslöser und am Nachrichten-Link des Menüs. Zugängliche Beschriftung „Nachrichten – ungelesene Nachrichten“.
* `GET /api/unterhaltungen/ungelesen` liefert nur `{ungelesen: boolean}`. Query-Konto-ID dient ausschließlich der Cache-Isolation; die Server-Session ist allein maßgeblich. Sofortige Prüfung und alle zehn Sekunden bei sichtbarem Tab, erneut bei Fokus/Reconnect; keine Abfrage als Gast oder auf `/nachrichten`, `/nachrichten/:id`, `/nachrichten/neu/:anzeigenId`. Keine Hintergrundabfrage. Cache des Indikators wird bei Verlassen des aktiven Query-Kontexts verworfen. Erfolgreicher Read-PATCH invalidiert den Indikator.
* Bei `false` kein Punkt, bei Fehler keine unbestätigte Benachrichtigung anzeigen. Öffnen der Übersicht blendet nur den globalen Punkt aus, nicht die tatsächlichen Ungelesen-Zähler. Erst Lesen der Nachrichten ändert den Backend-Status.
* Kein separates Notification-System, keine Notification-Bell, keine Push-Nachrichten, kein Chat-Polling/WebSocket. Bestehende Chat-Ansicht und Bedienung bleiben erhalten.

## 9\. Profilbild

Profilbild-Upload ist nicht Teil des MVP.

Avatar-Darstellung:

* Initialen des Anzeigenamens
* deterministische Standarddarstellung im Frontend

Das Kamera-Symbol aus dem Mockup ist im MVP nicht funktional und sollte vorzugsweise entfernt werden.

## 10\. Form-Validierung

Das Frontend darf für UX dieselben Grenzen wie das Backend prüfen, aber das Backend bleibt maßgeblich.

Bei `VALIDATION\\\_ERROR` werden `fieldErrors` direkt den passenden Formularfeldern zugeordnet.

## 11\. API-Aufrufe

Bei Session-Authentifizierung:

```js
fetch(url, {
  credentials: "include"
})
```

Für `POST`, `PUT`, `PATCH`, `DELETE` wird zusätzlich der CSRF-Token im Header `X-XSRF-TOKEN` gesendet. Geschützte Schreibrequests senden außerdem die erwartete Konto-ID in `X-DevCo-Benutzer`; bei `409 SESSION_CHANGED` nicht automatisch wiederholen. Registrierung und Anmeldung sind von der Kontobindung ausgenommen. Siehe API Contract.

Optionale Projekt-/Profil-Links werden nach dem Trimmen auf gültige HTTP-/HTTPS-URLs mit höchstens 500 Zeichen beschränkt. Leere Eingaben sind zulässig; das Backend bleibt maßgeblich.

## 12\. Keine erfundenen Endpoints

Wenn für eine UI-Funktion kein Endpoint im `api-contract.md` existiert, darf das Frontend diese Funktion nicht eigenständig als funktionales Feature implementieren.


## 13. Branding (Stand 2026-12-21)

DevCo-Logos für Light/Dark Mode, Hero-Bereich auf der Startseite, neu gestaltete Anzeigenkarten und Technologie-Icons sind implementiert. Diese UI-Änderungen erweitern den REST-Vertrag nicht.
