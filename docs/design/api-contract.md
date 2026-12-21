# API Contract – DevCo

Dieses Dokument ist die **verbindliche Source of Truth** für die REST-API des MVP.

Ältere API-Entwürfe, insbesondere abweichende `/api/v1/...`-Varianten oder englische Endpoint-Namen, gelten als überholt.

**Basis-Pfad:** `/api`

**Stand 2026-12-21 (19 – Dokumentation):** Quellcodebasis `5296980` (main, Merge der DevCo-Startseitenüberarbeitung). Der Anwendungsname lautet DevCo; Java-Package `de.devco`, Konfiguration `devco.security.*`, Umgebungsvariablen `DEVCO_*` und Pflicht-Header `X-DevCo-Benutzer` sind in der aktuellen Implementierung vorhanden. Die in 17.3 eingeführte HTTP(S)-Linkvalidierung sowie SPA-Sicherheitsheader und Regressionstests sind im Quellcode nachgewiesen. Die manuelle End-to-End-Abnahme 18 wurde vom Entwickler vollständig als erfolgreich gemeldet; Einzelprotokolle und exakter Testcommit fehlen. 36 ältere Surefire-XML-Berichte enthalten 287 fehlerfreie Testausführungen; 14 Vitest-Cache-Dateieinträge melden keinen Fehler. Diese Berichte sind kein unabhängiger neuer Testlauf von `5296980`. Der nachfolgende fachliche REST-Vertrag bleibt unverändert. Aktuelle Abnahme- und Freigabeinformationen: [E2E-Abnahme](../quality/e2e-abnahme.md) und [Projektkontext](../../PROJECT_CONTEXT.md).

**Historische Standangaben (nicht der aktuelle Implementierungsstand):**

**Aktualisierung 2026-12-20 (18):** Neues direkt gelesenes Archiv `Edameh Projekt(20261220-142507).zip`, main `411e20e`, 275 erfolgreiche Backend-Testausfuehrungen und 13 fehlerfreie Vitest-Cache-Dateieintraege. Die vorgeschlagene Haertung aus 17.3 ist in diesem Archiv nicht enthalten; der Entwickler meldet allgemeinen Erfolg. Der Zielvertrag aus 17.3 gilt fuer den entsprechend gehaerteten lokalen Kandidaten, dessen Umsetzung und Tests vor Abnahme nachzuweisen sind. Schritt 18 prueft den bestehenden Vertrag real ueber Browser und Docker; keine neuen Endpunkte, DTOs, Statuscodes, Migrationen oder Geschaeftsregeln. Das Abnahmeprotokoll liegt in `docs/quality/e2e-abnahme.md`; Ergebnisse offen.

**Aktualisierung 2026-12-19 (16.2):** Aktuelle direkt gelesene Basis `Edameh Projekt(20261219-181833).zip`, HEAD-Reflog `1bf0a069` (CI), B.6-Commit `0bad5992`. 36 Surefire-Berichte mit 274 Tests/0 Failures/0 Errors/0 Skipped. 16.1 laut Entwickler abgenommen; 16.2 Docker-Build/HTTP- und HTTPS-Smoke-Tests vorbereitet, Runner-Abnahme offen. Ein noch fehlender geplanter Reaktivierungs-Idempotenztest soll ergaenzt werden. Keine Aenderung des HTTP-Vertrags oder Datenbankschemas.

**Aktualisierung 2026-12-19:** B.6 laut Entwickler erfolgreich abgenommen; keine weiteren Produktwuensche. Schritt 16.1 bereitet GitHub Actions CI (Backend- und Frontend-Tests, Lint, Build) vor. Kein geaenderter Endpoint, DTO, Statuscode, Sicherheitsvertrag oder Datenbankschema durch CI. Letztes direkt gelesenes Archiv bleibt `Edameh Projekt(20261218-224655).zip` (B.5, HEAD 6863d5d); kein neuer B.6-Testreport. Erster GitHub-Actions-Lauf und Release-Abnahme stehen aus.

**Aktualisierung 2026-12-18:** Neues direkt gelesenes Archiv `Edameh Projekt(20261218-212047).zip`, HEAD `23d0da9`. B.1–B.4 sind laut Entwickler abgenommen. B.5 (getrennte Nachrichtenliste und Vollbild-Chat) ist zur lokalen Umsetzung vorbereitet, noch nicht abgenommen. Die folgenden aelteren Stand-/Testangaben bleiben historische Nachweise. Keine Aenderung des HTTP-Vertrags durch B.5.

Stand 2026-12-17: Aktuelle direkt gelesene Quellcodebasis `Edameh Projekt(20261217-185924).zip`. 36 Surefire-XML-Berichte: 260 Tests, 0 Failures, 0 Errors, 0 Skipped. Vitest-Cache: neun Dateien mit `failed: false`, keine exakte Fallzahl. Kontobindung in Backend und Frontend implementiert; Entwickler meldet erfolgreiche Tests und HEAD-Reflog enthaelt Abschlusscommit. Keine eigene Testausfuehrung. Die Erweiterung 15.3 A (optional anzeigentyp) ist laut Entwickler inzwischen implementiert und erfolgreich getestet. Diese Rueckmeldung ersetzt keinen erneuten Quellcode- oder Testberichtreview; kein neuer Archivstand oder Abschlusscommit fuer 15.3 A liegt vor. Die folgenden Vertragsregeln gelten fuer die gemeldete Implementierung. Aktuell beginnt 15.3 B – individuelle Produktueberarbeitung.

Backend-Review 12.4 und die CSRF-Cookie-Korrektur aus Integration 13.1 sind vorhanden. Die Frontend-Nutzung der Nachrichten-Endpunkte aus 13.2 ist implementiert und automatisiert getestet. **Die reale Browserprüfung 13.3 A mit zwei unabhängigen Sessions wurde vom Entwickler vollständig als erfolgreich bestätigt** (Registrierung/Anmeldung, erster Kontakt, Nachrichten in beiden Richtungen, Ungelesen-Zähler, Lesestatus nach Aktualisierung, Wiederöffnung, Reload und Ab-/Anmeldung). Es liegt kein neuer eigener Testlauf vor. Die vollständige Browserabnahme 13.3 B (Pagination, Scrollposition, Profil/Anzeigen/Filter, Gäste-/Drittbenutzerzugriff, Fehlerbehandlung, mobile Darstellung sowie Schließen/Soft Delete) ist in der jüngsten Rückmeldung nicht ausdrücklich bestätigt. Schritt 14.1 ist laut Entwickler erfolgreich. Schritt 14.2 A ist laut jüngster allgemeiner Erfolgsmeldung des Entwicklers lokal abgenommen; Teilnachweise durch frühere Logs (Build, Containerstart nach IPAM-Korrektur, Caddy-Validierung, Spring-Start und HTTPS-GET 200), keine unabhängige Neuausführung oder neue Einzelprotokolle. Seit 2026-12-16 ist DevCo ausschließlich als Portfolio-Projekt mit lokalem Docker-/TLS-Stack vorgesehen; kein VPS-Kauf, keine Domain und kein öffentliches Webhosting. Schritt 15.1: additive Erweiterung der beiden Anzeigenlisten um `anzeigentyp` zur Vermeidung von N+1 HTTP-Detailabrufen. Die Erweiterung ist im aktuellen ZIP vorhanden und laut Entwickler abgenommen. 15.2 A synchronisiert Sitzungswechsel zwischen Tabs; 15.2 B ergaenzt die in Backend und Frontend umgesetzte Pflicht-Kontobindung fuer geschuetzte Schreibrequests; Abnahme laut Entwickler erfolgreich. Datenbankschema, Endpoint-Pfade, JSON-DTOs und fachliche Zugriffsregeln bleiben unveraendert. B.1 (Branding), B.2 (direkter Chat-Einstieg) und B.3 (vollflaechiger Chat, kein Erfolgstoast) laut Entwickler abgenommen. B.4 und B.5 laut Entwickler erfolgreich abgeschlossen. B.5 im Archiv vom 18.12.2026 mit Commit 6863d5d verifiziert. B.6 erweitert den Vertrag um Reaktivierung eigener Anzeigen und einen booleschen Nachrichtenindikator (laut Entwickler am 19.12.2026 implementiert und erfolgreich getestet; kein neuer Archivstand/Testreport). Konkrete Anleitungen, offene Prüfungen und Änderungsmanagement in `PROJECT_CONTEXT.md`.

---

## 1. Gemeinsame Regeln

### 1.1 Authentifizierung

Das MVP verwendet serverseitige Sessions.

* Session-Cookie: `JSESSIONID`
* `HttpOnly`: Ja
* `Secure`: Ja in Produktion
* `SameSite`: `Lax`
* Session-Timeout: 30 Minuten Inaktivität; keine absolute Sitzungsdauer.
* Session-Tracking ausschließlich per Cookie, nicht per URL.
* Frontend-Requests verwenden `credentials: "include"`.

JWT ist im MVP nicht vorgesehen.

### 1.1.1 Sitzungssynchronisierung (15.2 A, laut Entwickler abgenommen)

- Der Server bleibt die massgebliche Quelle fuer den Authentifizierungszustand. Ein zufaelliger localStorage-Wert `devco:session-change` meldet erfolgreiche Anmeldung, Registrierung und Abmeldung an andere Tabs desselben Origins. Keine Benutzerdaten oder Tokens in localStorage. Andere Tabs laden neu; Fokus/Visibility pruefen die Sitzung ueber `GET /api/benutzer/ich`, BFCache-Wiederherstellung und Session-Ablauf werden behandelt. Mock-Sitzungen bleiben tablokal.

### 1.1.2 Kontobindung fuer Schreibrequests (15.2 B, implementiert und laut Entwickler abgenommen)

Jede authentifizierungspflichtige zustandsaendernde Anfrage unter `/api/**` muss neben dem gueltigen Session-Cookie und CSRF-Header genau einen erwarteten Konto-Header enthalten:

```http
X-DevCo-Benutzer: 42
```

Wert: genau einmal die kanonische positive dezimale Darstellung der Benutzer-ID aus der UI, die die Aktion ausgeloest hat (Frontend: positive sichere JavaScript-Ganzzahl); keine Session-ID, kein Secret, kein Authentifizierungsnachweis. Ausnahmen: GET, HEAD, OPTIONS sowie POST `/api/anmeldung` und `/api/registrierung`. Die erwartete ID wird nicht durch einen neuen Abruf der aktuellen Cookie-Identitaet ersetzt. Die API vergleicht den Header erst nach bestehendem CSRF-/Authentifizierungs-/Autorisierungsfilter mit `AngemeldeterBenutzer.id()`; die fachliche Identitaet stammt weiterhin ausschliesslich aus dem Principal.

Betroffen: POST `/api/abmeldung`, PUT `/api/profile/ich`, POST `/api/anzeigen`, PUT und DELETE `/api/anzeigen/{id}`, POST `/api/anzeigen/{id}/schliessen`, POST `/api/anzeigen/{id}/reaktivieren`, POST `/api/anzeigen/{id}/unterhaltungen`, POST `/api/unterhaltungen/{id}/nachrichten`, PATCH `/api/unterhaltungen/{id}/gelesen`. Keine Änderung der Header-Semantik. Die Header-Pflicht gilt global auch fuer die nachfolgenden Endpoint-Beschreibungen; deren bisherige Erfolgs- und fachliche Fehlercodes bleiben unveraendert.

Fehlender, ungueltiger, doppelter oder abweichender Header bei authentifizierter Anfrage: HTTP `409 Conflict`, `code: SESSION_CHANGED`, `message: Das Benutzerkonto hat sich geaendert. Bitte lade die Seite neu.` (im Code mit deutschen Umlauten), `fieldErrors: {}`. Der Controller wird nicht ausgefuehrt. Ohne Session und mit gueltigem CSRF bleibt 401, fehlender/ungueltiger CSRF bleibt 403. Mit korrekter ID greifen die bisherigen fachlichen Validierungen und Rechtepruefungen. Kein erneutes Senden nach 409; Client meldet `devco:session-changed` und laedt den betroffenen Tab einmalig neu. Keine zusaetzliche Broadcast-Meldung an andere Tabs aufgrund dieses Konflikts. Alte Entwuerfe des betroffenen Tabs gehen dabei verloren. Andere fachliche 409-Codes werden nicht als Sitzungswechsel behandelt. CORS-Allow-Headers enthalten zusaetzlich `X-DevCo-Benutzer`. Der ungenutzte Spring-Security-Standard-Logout `/logout` ist deaktiviert, damit nur der bestehende kontrollierte Endpoint `POST /api/abmeldung` die Abmeldung ausfuehrt. Die hier beschriebene Client-Behandlung ist im aktuellen Frontend umgesetzt.

Grenzen: keine Unterscheidung zweier Sessions desselben Kontos; konkurrierende Login-/Logout-Operationen sind nicht vollstaendig serialisiert; bereits autorisierte laufende Requests werden nicht rueckwirkend abgebrochen. Keine Authentifizierung per Header, kein Ersatz fuer CSRF, Ressourcenautorisierung oder XSS-Schutz; private GET-/Cache-Isolation bleibt separat zu pruefen. Neue Frontend- und Backend-Fassung gemeinsam ausrollen bzw. lokal neu bauen. Alte direkte Schreibrequests, Skripte und Postman-Collections muessen nach Implementierung den Header enthalten.

**Testmigration (Stand 2026-12-17):** Alt-Integrationstests und Testhelper senden den Konto-Header aus dem jeweiligen Test-Principal bzw. der Testsession. Gast-, CSRF- und explizite Kontobindungs-Negativtests behalten ihre Semantik. Aktueller Archivlauf 260/260 erfolgreich. Clientanpassung und Regressionstests im Quellcode vorhanden; neun Vitest-Dateieintraege ohne Failure. Abnahme laut Entwickler erfolgreich. Details und historische Fehler in `PROJECT_CONTEXT.md`.

### 1.2 CSRF

Für zustandsändernde Requests wird CSRF-Schutz verwendet.

**Endpoint zum Initialisieren/Abrufen des Tokens**

`GET /api/csrf`

**Authentifizierung erforderlich:** Nein

Beispielantwort:

```json
{
  "token": "..."
}
```

Der Server verwendet das Cookie `XSRF-TOKEN` (`HttpOnly=false`, `SameSite=Lax`, `Secure=true` im Profil `prod`, Pfad `/`). Der CSRF-Token ist kein Authentifizierungsnachweis. Spring Security verwendet `csrf.spa()`: Die JSON-Antwort kann den XOR-maskierten Token enthalten, während der Request-Header den unveränderten Cookie-Token erwartet. Vor jeder zustandsändernden Anfrage ruft der Same-Origin-Client `GET /api/csrf` auf (gleichzeitig laufende Abrufe dürfen geteilt werden) und liest danach den aktuellen Rohwert des Cookies `XSRF-TOKEN` aus `document.cookie`. Dieser Wert, nicht der JSON-Token, wird bei `POST`, `PUT`, `PATCH` und `DELETE` im Header gesendet:

`X-XSRF-TOKEN`

Fehlt der lesbare Cookie-Token, sendet der Client keine Schreibanfrage. Keine dauerhafte Token-Zwischenspeicherung und keine automatische Wiederholung schreibender Requests. Die Session bleibt ein HttpOnly-Cookie. Diese Clientstrategie setzt den gemeinsamen Origin voraus; ein getrenntes Cross-Origin-Deployment erfordert eine gesonderte Prüfung des Cookie-/CSRF-Konzepts.

### 1.3 CORS und Produktionsbetrieb

Für die lokale Entwicklung darf das React-Frontend unter:

`http://localhost:5173`

auf das Spring-Backend zugreifen.

CORS erlaubt nur ausdrücklich konfigurierte Origins (`devco.security.cors.allowed-origins`, kommasepariert) und verwendet `allowCredentials = true`. Keine Wildcard mit Credentials. Ohne konfigurierte Origins sind Cross-Origin-Zugriffe nicht erlaubt. Review 12.4: leere Basis-Allowlist (Localhost nur im Profil `local`), explizit eingebundener CORS-Bean. `Retry-After` wird bei erlaubten Cross-Origin-Antworten als lesbarer Header freigegeben. Positive und negative Preflight-Tests sowie Header-Assertions sind Teil der erfolgreichen Backend-Tests. Der reale lokale Frontend-Zugriff erfolgt unter `http://127.0.0.1:5173` über den Vite-Proxy an `http://127.0.0.1:8080`; ein direkter Cross-Origin-Zugriff ist dafür nicht erforderlich.

**Produktionsziel:** HTTPS, Frontend und `/api` unter einem gemeinsamen Origin. Das Profil `prod` setzt Secure-Cookies, liest Datenbankzugangsdaten aus `DEVCO_DB_URL`, `DEVCO_DB_USERNAME` und `DEVCO_DB_PASSWORD` und bindet das Backend an `127.0.0.1:8080`. Reverse Proxy auf derselben Maschine; bei anderer Topologie Bind-Adresse und ausschließlich vertrauenswürdige Proxy-Adressen ausdrücklich neu konfigurieren. Der Proxy muss Forwarded-Header überschreiben; keine direkte öffentliche Erreichbarkeit des Backends. `SameSite=Lax` bleibt bestehen, daher wird echtes Cross-Site-Deployment nicht vorausgesetzt. TLS und Proxy-Konfiguration sind vor Freigabe real zu testen.

**Lokaler Docker-Smoke-Test (14.1, implementiert; Erfolg laut Entwickler):** `http://localhost:8088`, Nginx liefert die gebaute SPA und leitet `/api/` unverändert an `backend:8080` weiter. Kein CORS-Zugriff erforderlich, CSRF-Rohwert aus dem lesbaren Cookie unverändert erforderlich, alle Auth-/Autorisierungsregeln bleiben aktiv. Backend und PostgreSQL ohne veröffentlichte Host-Ports, eigener Compose-Projektname `edameh-smoke` und eigenes DB-Volume. Der lokale HTTP-Stack überschreibt ausschließlich zur lokalen Abnahme die Backend-Bind-Adresse (`0.0.0.0` im Container), Secure-Cookie-Einstellung (`false`) und Forwarded-Header-Verarbeitung (`none`); Nginx entfernt die entsprechenden Header. Ausschließlich Host-Loopback-Port 8088 (Docker Engine >= 28), kein öffentliches Deployment. Das echte `prod`-Profil bleibt unverändert mit Secure-Cookies. Lokale Clients teilen die Proxy-IP im Rate-Limiter. Nginx begrenzt Request-Bodies auf 64 KiB; Infrastrukturfehler (z. B. HTTP 413, 502) müssen nicht das JSON-API-Fehlerformat haben. Vor öffentlichem Betrieb TLS, sichere Cookie-/Proxy-Konfiguration, echte Client-IP-Vertrauensgrenze und Freigabe separat prüfen.

**Lokaler TLS-Test (14.2 A, implementiert; Erfolg laut Entwickler, Teilnachweise in Logs):** `https://devco.localhost:8443` nutzt einen separaten Stack `edameh-tls` und eine lokale Caddy-CA. Caddy-Runtime `tls-runtime` liefert dieselbe gebaute SPA, leitet `/api/` unverändert an `backend:8080` und begrenzt Request-Bodies auf 64 KiB. Nginx bleibt der Standard für den bisherigen HTTP-Smoke-Test. Nur `127.0.0.1:8443` wird veröffentlicht, Backend/DB sind nicht direkt öffentlich erreichbar. `prod,docker-tls`: Secure-Cookies aktiv, CORS-Allowlist leer, native Forwarded-Verarbeitung, Backend-Bind-Adresse `0.0.0.0`; ausschließlich Caddy `172.30.82.2/32` vertraut. Nach dem beobachteten IP-Konflikt wird der dynamische Pool lokal auf `172.30.82.128/25` begrenzt (Gateway `172.30.82.1`); die Korrektur ist noch nicht in einem neueren Archiv verifiziert. Caddy ignoriert eingehende nicht vertrauenswürdige X-Forwarded-For/Proto/Host-Werte und setzt sie selbst, entfernt Forwarded/X-Forwarded-By, setzt X-Forwarded-Port auf 8443. Der lokale Accesslog dient nur dem Test und enthält keine Cookie-/Body-/Query-Daten; öffentliche Client-IP-Erfassung und HTTPS-Weiterleitung werden auf dem VPS gesondert geprüft. Der lokale CA-Schlüssel und die lokalen DB-Zugangsdaten dürfen nicht veröffentlicht werden. Der Browser muss `JSESSIONID` und `XSRF-TOKEN` mit Secure/SameSite=Lax, Session zusätzlich HttpOnly, verwenden. Der CSRF-Rohwert aus dem Cookie bleibt erforderlich. Kein neuer fachlicher API-Endpoint. Keine öffentliche Freigabe. Für ein späteres öffentliches Deployment wären Domain/DNS/TLS, DB-Rollen/Secrets sowie Betriebs- und Rechtsprüfung separat erforderlich; kein öffentliches Deployment im aktuellen Portfolio-Umfang. Die früher dokumentierte Prüfung manipulierter Forwarded-Header wurde vor HTTP durch Windows-Schannel abgebrochen; die anschließende allgemeine Erfolgsmeldung wird als Entwicklerabnahme geführt, ohne neuen unabhängigen Lognachweis. Bei einer späteren öffentlichen Bereitstellung die IP-Vertrauensgrenze auf dem tatsächlichen Host erneut prüfen. Das lokale Root-Zertifikat wurde im CurrentUser-Trust-Store installiert; falls noch vorhanden, anhand des exakten Fingerabdrucks entfernen.

**Portfolio-Betrieb (seit 2026-12-16):** Kein VPS-Kauf, keine Domain, kein öffentliches Webhosting im aktuellen Projektumfang. Der lokale Smoke-/TLS-Stack bleibt für reproduzierbare Demos und Tests erhalten. CI, Code-/Security-Review, Dokumentation und GitHub-Release folgen. Frühere VPS-Pläne sind historische Referenzen, keine aktuellen Aufgaben. Bei einem späteren öffentlichen Betrieb wären DNS/TLS/Firewall/Proxy, Secrets, Datenbankrollen, Backup, Monitoring, Lasttests und Rechtsprüfung gesondert abzunehmen.

### 1.4 Einheitliches Fehlerformat

Fachliche API-Fehler sowie die im `GlobalExceptionHandler` behandelten Fehler folgen diesem Format. Fehler auf CORS-/Proxy-Ebene oder nicht speziell behandelte Infrastrukturfehler müssen nicht dieses JSON-Format liefern:

```json
{
  "timestamp": "2026-09-27T18:30:00Z",
  "status": 400,
  "code": "VALIDATION_ERROR",
  "message": "Die Eingabedaten sind ungültig.",
  "path": "/api/anzeigen",
  "fieldErrors": {
    "titel": "Titel muss zwischen 5 und 120 Zeichen lang sein."
  }
}
```

`fieldErrors` kann leer sein.

Typische Codes:

* `VALIDATION_ERROR`
* `UNAUTHORIZED`
* `FORBIDDEN`
* `NOT_FOUND`
* `CONFLICT`
* `EMAIL_ALREADY_EXISTS`
* `INVALID_CREDENTIALS`
* `ADVERTISEMENT_CLOSED`
* `SESSION_CHANGED` (HTTP 409, fehlende oder unpassende Kontobindung; seit 15.2 B implementiert)
* `RATE_LIMIT_EXCEEDED` (HTTP 429 für Auth-Anfragen bei aktivierter Begrenzung)

### 1.5 Authentifizierungs-Rate-Limiting (Review 12.3 – implementiert)

Bei aktiviertem Rate Limiting gelten für `POST /api/anmeldung` und `POST /api/registrierung` gemeinsame Budgets innerhalb eines gleitenden Zeitfensters von 60 Sekunden. Standardwerte: 10 zugelassene Versuche pro Client-IP, 5 pro kleingeschriebener E-Mail (Locale.ROOT) und 120 global pro Backend-Instanz; Grenzwerte sind konfigurierbar. Alle drei Budgets müssen einen weiteren Versuch zulassen. Auch erfolgreiche Versuche zählen. CSRF und DTO-Validierung müssen zuvor erfolgreich sein; abgelehnte Rate-Limit-Anfragen zählen nicht erneut. Die Client-IP stammt aus `HttpServletRequest.getRemoteAddr()` nach der vertrauenswürdigen Proxy-Verarbeitung, niemals direkt aus einem ungeprüften Request-Header.

Bei Überschreitung: `429 Too Many Requests`, `Retry-After: 60` (Sekunden; konservativer Hinweis), `code: RATE_LIMIT_EXCEEDED`, generische Fehlermeldung und leeres `fieldErrors`. Keine Kontoanlage, keine Passwortprüfung und kein neuer Session-Aufbau durch den abgelehnten Aufruf. Keine Angabe darüber, welches Budget ausgeschöpft ist.

Rate Limiting ist im Profil `prod` aktiviert; in der Basiskonfiguration (lokal und Test) deaktiviert und für gezielte Tests zuschaltbar. In-Memory-Single-Instance-Lösung; Neustart leert den Zustand. Kein vollständiger DDoS-/Credential-Stuffing-Schutz. Reverse-Proxy-Grenzen, Monitoring, Lasttests und bei mehreren Instanzen eine gemeinsame Begrenzung sind vor öffentlichem Betrieb zu prüfen.

---

## 2. Validierungsgrenzen

|Feld|Regel|
|-|-|
|eMail|gültige E-Mail, max. 254 Zeichen|
|anzeigename|3–50 Zeichen|
|passwort / passwortBestaetigung (Registrierung)|Mindestens 8 UTF-16-Codeeinheiten, nicht nur Leerraum; maximal 72 UTF-8-Bytes|
|passwort (Anmeldung)|Mindestens 8 UTF-16-Codeeinheiten, nicht nur Leerraum; maximal 72 UTF-8-Bytes|
|ueberMich|max. 1000 Zeichen|
|standort|max. 120 Zeichen|
|githubLink / linkedinLink|gültige HTTP- oder HTTPS-URL, max. 500 Zeichen; optional|
|titel|5–120 Zeichen|
|beschreibung|20–5000 Zeichen|
|projektlink|gültige HTTP- oder HTTPS-URL, max. 500 Zeichen; optional, nach Normalisierung (17.3 implementiert)|
|technologieIds pro Anzeige|1–10|
|technologieIds pro Profil|0–20|
|nachrichteninhalt|1–2000 Zeichen nach dem Trimmen, nicht leer|
|suchbegriff|max. 100 Zeichen|
|projektstand|verpflichtender Enum-Wert gemäß Abschnitt 3|

Review 12.4 (implementiert): V9 setzt den bereits fachlich vorgeschriebenen `projektstand` auch im Datenbankschema auf NOT NULL. Die Eigentümer-ID einer Unterhaltung muss mit dem Eigentümer der zugehörigen Anzeige übereinstimmen; V9 ergänzt hierfür einen zusammengesetzten Fremdschlüssel. Die Mindestanzahl von Nachrichten und die Absender-Teilnehmer-Regel werden weiterhin durch Domain und Service durchgesetzt. Keine Änderung der HTTP-Nutzdaten oder Fehlercodes.

---

## 3. Feste Enum-Werte

### Anzeigentyp

* `UNTERSTUETZUNG_GESUCHT`
* `PROJEKT_GESUCHT`

### Projektstand

* `IDEE_PLANUNG`
* `IN_ENTWICKLUNG`
* `PROTOTYP_VORHANDEN`

### Arbeitsweise

* `REMOTE`
* `VOR_ORT`
* `HYBRID`

### Anzeigenstatus

* `ACTIVE`
* `CLOSED`

---

## 4. Authentifizierung

### Registrierung

`POST /api/registrierung`

**Authentifizierung erforderlich:** Nein

```json
{
  "eMail": "ali@example.com",
  "anzeigename": "Ali",
  "passwort": "MeinSicheresPasswort123",
  "passwortBestaetigung": "MeinSicheresPasswort123"
}
```

**Erfolg:** `201 Created`

```json
{
  "id": 1,
  "eMail": "ali@example.com",
  "anzeigename": "Ali"
}
```

Nach erfolgreicher Registrierung wird der Benutzer automatisch angemeldet und ein leeres Profil erstellt.

**Passwortregeln (Security-Review 12.1):** Beide Passwortfelder müssen die Validierungsgrenzen einhalten und exakt übereinstimmen. Passwörter werden weder getrimmt noch gekürzt oder normalisiert. Die 72-Byte-Grenze bezieht sich auf UTF-8, nicht auf die Anzahl sichtbarer Zeichen. Ungültige Eingaben liefern `400 VALIDATION_ERROR` mit dem jeweiligen Feldfehler. Eine bereits registrierte E-Mail liefert weiterhin `409 EMAIL_ALREADY_EXISTS`.

**Fehler:** `400 VALIDATION_ERROR`, `403 FORBIDDEN` bei fehlendem/ungültigem CSRF-Token, `409 EMAIL_ALREADY_EXISTS`, `429 RATE_LIMIT_EXCEEDED` bei aktivierter Begrenzung.

---

### Anmeldung

`POST /api/anmeldung`

**Authentifizierung erforderlich:** Nein

```json
{
  "eMail": "ali@example.com",
  "passwort": "MeinSicheresPasswort123"
}
```

**Erfolg:** `200 OK`

```json
{
  "id": 1,
  "eMail": "ali@example.com",
  "anzeigename": "Ali"
}
```

**Geschäftsregeln (Security-Review 12.1):**

- Für das Passwort gelten dieselben Eingabegrenzen wie bei der Registrierung. Es wird unverändert geprüft.
- Ein unbekanntes Konto und ein falsches Passwort liefern für gültige Eingaben denselben Fehler `401 INVALID_CREDENTIALS`; es wird keine neue authentifizierte Session aufgebaut.
- Zur Verringerung des Laufzeitunterschieds erfolgt auch für ein unbekanntes Konto eine BCrypt-Prüfung gegen einen beim Service-Start erzeugten Dummy-Hash. Dies ist keine Garantie für exakt gleiche Antwortzeiten.
- Die E-Mail-Eindeutigkeit bei der Registrierung bleibt bewusst sichtbar; eine vollständige Verhinderung der Kontoenumeration ist daher nicht gewährleistet. Review 12.3 ergänzt eine gemeinsame Auth-Begrenzung; sie reduziert Missbrauch, beseitigt die Kontoenumeration aber nicht.

**Fehler:** `400 VALIDATION_ERROR`, `401 INVALID_CREDENTIALS`, `403 FORBIDDEN` bei fehlendem/ungültigem CSRF-Token, `429 RATE_LIMIT_EXCEEDED` bei aktivierter Begrenzung.

---

### Abmeldung

`POST /api/abmeldung`

**Authentifizierung erforderlich:** Ja

**Erfolg:** `204 No Content`

---

### Aktuell angemeldeter Benutzer

`GET /api/benutzer/ich`

**Authentifizierung erforderlich:** Ja

**Erfolg:** `200 OK`

```json
{
  "id": 1,
  "eMail": "ali@example.com",
  "anzeigename": "Ali"
}
```

---

## 5. Profile

### Eigenes Profil

`GET /api/profile/ich`

**Authentifizierung erforderlich:** Ja

**Erfolg:** `200 OK`

```json
{
  "benutzerId": 1,
  "anzeigename": "Ali",
  "ueberMich": "Ich interessiere mich für Backend- und Lernprojekte.",
  "standort": "Dortmund",
  "arbeitsweise": "REMOTE",
  "githubLink": "https://github.com/beispiel",
  "linkedinLink": null,
  "technologien": [
    { "id": 1, "name": "Java" },
    { "id": 2, "name": "Spring Boot" }
  ],
  "statistik": {
    "aktiveAnzeigen": 3,
    "unterhaltungen": 12,
    "mitgliedSeit": "2026-03-01"
  }
}
```

Die Statistikwerte werden berechnet und nicht als eigene Profilfelder gespeichert.

---

### Eigenes Profil bearbeiten

`PUT /api/profile/ich`

**Authentifizierung erforderlich:** Ja

```json
{
  "anzeigename": "Ali",
  "ueberMich": "Ich interessiere mich für Backend- und Lernprojekte.",
  "standort": "Dortmund",
  "arbeitsweise": "REMOTE",
  "githubLink": "https://github.com/beispiel",
  "linkedinLink": null,
  "technologieIds": [1, 2, 3]
}
```

`anzeigename` darf hier bearbeitet werden und muss 3–50 Zeichen lang sein. Der Wert wird weiterhin in `benutzer.anzeigename` gespeichert, nicht in `profile`.

**Erfolg:** `200 OK`

**Fehler:** `400`, `401`, `404`

---

### Öffentliches Profil

`GET /api/profile/{benutzerId}`

**Authentifizierung erforderlich:** Nein

**Erfolg:** `200 OK`

```json
{
  "benutzerId": 5,
  "anzeigename": "Leon",
  "ueberMich": "Ich arbeite gerne an Webprojekten.",
  "standort": "Dortmund",
  "arbeitsweise": "HYBRID",
  "githubLink": null,
  "linkedinLink": null,
  "technologien": [
    { "id": 1, "name": "Java" }
  ]
}
```

**Geschäftsregeln:**

- Das öffentliche Profil ist ohne Anmeldung abrufbar.
- Die Benutzer-ID wird aus dem URL-Pfad bestimmt.
- Persönliche Statistiken, E-Mail-Adresse und Passwort-Hash werden nicht ausgegeben.
- Optionale Profilfelder dürfen `null` sein.
- Technologien werden alphabetisch sortiert.
- Ein fehlender Benutzer oder ein fehlendes Profil führt zu `404 Not Found`.

**Fehler:** `404`

---

## 6. Auswahldaten

### Kategorien laden

`GET /api/kategorien`

**Authentifizierung erforderlich:** Nein

```json
[
  { "id": 1, "name": "BACKEND" },
  { "id": 2, "name": "FRONTEND" },
  { "id": 3, "name": "FULL_STACK" }
]
```

---

### Technologien laden

`GET /api/technologien`

**Authentifizierung erforderlich:** Nein

Optional:

`GET /api/technologien?suchbegriff=spring`

`suchbegriff` filtert Technologien case-insensitiv nach Name.

```json
[
  { "id": 1, "name": "Java" },
  { "id": 2, "name": "Spring Boot" }
]
```

Frontend-Formulare verwenden diese Endpoints statt hardcodierter Kategorien oder Technologien.

---

## 7. Anzeigen

### Öffentliche Anzeigenliste

`GET /api/anzeigen`

**Authentifizierung erforderlich:** Nein

### Query-Parameter

|Parameter|Bedeutung|Standard|
|-|-|-|
|suchbegriff|Suche in `titel` und `beschreibung`, case-insensitiv|–|
|kategorieId|exakte Kategorie|–|
|technologieIds|kommaseparierte IDs; **AND-Semantik**|–|
|standort|case-insensitive Textsuche|–|
|arbeitsweise|exakter Enum-Wert|–|
|anzeigentyp|exakter Anzeigentyp (15.3 A, laut Entwickler implementiert)|–|
|page|Seitennummer, ab 0|`0`|
|size|Seitengröße|`20`|
|sort|erlaubte Sortierung|`erstelltAm,desc`|

**Seitengröße:** `1` bis `50`. `page` ist eine nicht negative Ganzzahl. Der Offset (`page * size`) darf `2147483647` nicht überschreiten (Review 12.2 in ZIP (10) implementiert und getestet). Bei ungültiger Pagination: `400 VALIDATION_ERROR` mit dem Feldfehler `page` bzw. `size`. Eine gültige Seite außerhalb des vorhandenen Bereichs liefert `200 OK` mit leerer `content`-Liste. Die ID dient als zweites Sortierkriterium in derselben Richtung.

Erlaubte Sortierungen:

* `erstelltAm,desc`
* `erstelltAm,asc`

Beispiel:

`GET /api/anzeigen?suchbegriff=java&kategorieId=1&technologieIds=1,2&arbeitsweise=REMOTE&page=0&size=20&sort=erstelltAm,desc`

Bei mehreren `technologieIds` muss eine Anzeige **alle** ausgewählten Technologien enthalten.

**15.3 A – laut Entwickler implementiert und erfolgreich abgenommen:** Der optionale Parameter `anzeigentyp` erlaubt `UNTERSTUETZUNG_GESUCHT` oder `PROJEKT_GESUCHT`. Bei fehlendem oder leerem Parameter werden beide Typen beruecksichtigt. Enum-Namen sind case-sensitive; ungueltige Werte liefern `400 VALIDATION_ERROR` mit `fieldErrors.anzeigentyp`. Beispiel: `GET /api/anzeigen?anzeigentyp=PROJEKT_GESUCHT&arbeitsweise=REMOTE&page=0&size=6`. Die Filter werden per AND vor Sortierung und Pagination angewandt. Sichtbarkeit, Response-Struktur, Authentifizierung, Sortierung, Paging und `/api/anzeigen/meine` bleiben unveraendert. Der Parameter ist in der aktuellen Quellcodebasis implementiert; erfolgreiche Abnahme laut Entwickler.

**Erfolg:** `200 OK`

```json
{
  "content": [
    {
      "id": 15,
      "titel": "Backend-Unterstützung für Lernprojekt gesucht",
      "beschreibungKurz": "Ich suche Unterstützung für mein Spring-Boot-Projekt.",
      "anzeigentyp": "UNTERSTUETZUNG_GESUCHT",
      "anzeigename": "Leon",
      "kategorie": { "id": 1, "name": "BACKEND" },
      "technologien": [
        { "id": 1, "name": "Java" },
        { "id": 2, "name": "Spring Boot" }
      ],
      "projektstand": "IN_ENTWICKLUNG",
      "arbeitsweisen": ["REMOTE", "HYBRID"],
      "standort": null,
      "status": "ACTIVE",
      "erstelltAm": "2026-09-26T15:30:00"
    }
  ],
  "page": 0,
  "size": 20,
  "totalElements": 1,
  "totalPages": 1
}
```

**15.1 – additiver Listenvertrag (implementiert, laut Entwickler abgenommen):** Jeder Listeneintrag enthält `anzeigentyp` als nicht-nullbaren Enum (`UNTERSTUETZUNG_GESUCHT` oder `PROJEKT_GESUCHT`). Der Wert kommt direkt aus `Anzeige`. Ein Detailrequest ist für die Darstellung einer Karte nicht erforderlich.

### Sichtbarkeitsregeln

* Gäste sehen alle `ACTIVE`, nicht gelöschten Anzeigen.
* Angemeldete Benutzer sehen öffentlich nur `ACTIVE`, nicht gelöschte Anzeigen **anderer** Benutzer.
* In Anzeigenlisten erscheinen eigene Anzeigen ausschließlich unter `/api/anzeigen/meine`. Der Detailabruf folgt den untenstehenden Zugriffsregeln.

---

### Anzeigendetails

`GET /api/anzeigen/{id}`

**Authentifizierung erforderlich:** Für `ACTIVE` und nicht gelöschte Anzeigen nein; für `CLOSED` und nicht gelöschte Anzeigen ja.

### Zugriffsregeln

* `ACTIVE` und nicht gelöscht: öffentlich sichtbar.
* `CLOSED` und nicht gelöscht: ausschließlich für den Eigentümer und Benutzer sichtbar, die bereits Teilnehmer einer Unterhaltung zu dieser Anzeige sind.
* Soft-gelöscht: `404 Not Found`, auch für Eigentümer und bisherige Unterhaltungsteilnehmer. Diese Regel hat Vorrang vor dem Anzeigenstatus.

**Erfolg:** `200 OK`

```json
{
  "id": 15,
  "eigentuemer": {
    "id": 5,
    "anzeigename": "Leon"
  },
  "kategorie": {
    "id": 1,
    "name": "BACKEND"
  },
  "titel": "Backend-Unterstützung für Lernprojekt gesucht",
  "beschreibung": "Ich suche Unterstützung für mein Spring-Boot-Projekt.",
  "anzeigentyp": "UNTERSTUETZUNG_GESUCHT",
  "projektstand": "IN_ENTWICKLUNG",
  "arbeitsweisen": ["REMOTE"],
  "standort": null,
  "projektlink": null,
  "status": "ACTIVE",
  "technologien": [
    { "id": 1, "name": "Java" },
    { "id": 2, "name": "Spring Boot" }
  ],
  "erstelltAm": "2026-09-26T15:30:00",
  "aktualisiertAm": "2026-09-26T15:30:00"
}
```

Gelöschte Anzeigen liefern `404 Not Found`.

---

### Anzeige erstellen

`POST /api/anzeigen`

**Authentifizierung erforderlich:** Ja

```json
{
  "titel": "Backend-Unterstützung für Lernprojekt gesucht",
  "beschreibung": "Ich suche Unterstützung für mein Spring-Boot-Projekt.",
  "anzeigentyp": "UNTERSTUETZUNG_GESUCHT",
  "kategorieId": 1,
  "projektstand": "IN_ENTWICKLUNG",
  "arbeitsweisen": ["REMOTE"],
  "standort": null,
  "projektlink": null,
  "technologieIds": [1, 2, 3]
}
```

**Erfolg:** `201 Created`

```json
{
  "id": 15
}
```

### Geschäftsregeln

* Eigentümer wird aus der Session bestimmt.
* `eigentuemerId` wird vom Client nicht akzeptiert.
* Neue Anzeige erhält `ACTIVE`.
* `VOR_ORT` und `HYBRID` benötigen `standort`.
* Kategorie und alle Technologie-IDs müssen existieren.

---

### Meine Anzeigen

`GET /api/anzeigen/meine`

**Authentifizierung erforderlich:** Ja

Optionale Parameter:

* `status=ACTIVE`
* `status=CLOSED`
* `page=0`
* `size=20`
* `sort=erstelltAm,desc`

**Erfolg:** `200 OK`

```json
{
  "content": [
    {
      "id": 15,
      "titel": "React-Frontend für Lernplattform gesucht",
      "beschreibungKurz": "Das Backend mit Spring Boot steht bereits.",
      "anzeigentyp": "UNTERSTUETZUNG_GESUCHT",
      "kategorie": { "id": 2, "name": "FRONTEND" },
      "technologien": [
        { "id": 8, "name": "React" },
        { "id": 9, "name": "TypeScript" },
        { "id": 2, "name": "Spring Boot" }
      ],
      "projektstand": "PROTOTYP_VORHANDEN",
      "arbeitsweisen": ["REMOTE"],
      "standort": null,
      "status": "ACTIVE",
      "erstelltAm": "2026-03-12T10:00:00"
    }
  ],
  "page": 0,
  "size": 20,
  "totalElements": 1,
  "totalPages": 1
}
```
### Sichtbarkeitsregeln

- Nur eigene Anzeigen werden angezeigt.
- ACTIVE und CLOSED werden berücksichtigt.
- Soft-gelöschte Anzeigen werden ausgeschlossen.
- Der Statusfilter ist optional.
- Die Seitengröße liegt zwischen 1 und 50, `page` beginnt bei 0. Der Offset (`page * size`) darf `2147483647` nicht überschreiten (Review 12.2 in ZIP (10) implementiert und getestet). Ungültige Pagination liefert `400 VALIDATION_ERROR` mit passendem Feldfehler. Eine gültige Seite außerhalb des vorhandenen Bereichs liefert eine leere `content`-Liste.
- Erlaubte Sortierungen:
  - erstelltAm,asc
  - erstelltAm,desc
- Die ID dient als zweites Sortierkriterium.
Damit enthält die Response alle Daten, die die aktuelle „Meine Anzeigen“-UI pro Zeile benötigt. 15.1 (implementiert, laut Entwickler abgenommen): `anzeigentyp` ist auch hier ein nicht-nullbarer Enum mit denselben Werten wie in der öffentlichen Liste. Eigene Karten behalten ihre Statusanzeige; kein Detailrequest allein zur Kartendarstellung.

---

### Anzeige bearbeiten

`PUT /api/anzeigen/{id}`

**Authentifizierung erforderlich:** Ja

Request entspricht fachlich dem Erstellen-Request.

**Erfolg:** `200 OK`

**Fehler:** `400`, `401`, `403`, `404`

Nur der Eigentümer darf bearbeiten. Eigentümer und Status können hier nicht geändert werden.

---

### Anzeige schließen

`POST /api/anzeigen/{id}/schliessen`

**Authentifizierung erforderlich:** Ja

Kein Request-Body.

**Erfolg:** `204 No Content`

- Nur der Eigentümer darf die Anzeige schließen.
- Der Status wird auf CLOSED gesetzt.
- geschlossenAm und aktualisiertAm werden aktualisiert.
- Erneutes Schließen liefert ebenfalls 204,
  ohne die Zeitstempel zu verändern.
- Geschlossene Anzeigen erscheinen nicht
  in der öffentlichen Anzeigenliste.
- Eigene geschlossene Anzeigen bleiben
  unter Meine Anzeigen sichtbar.
- Keine neuen Unterhaltungen.
- Bestehende Unterhaltungen bleiben nutzbar.
- Gelöschte oder nicht vorhandene Anzeigen liefern 404.

**Fehler:** `401`, `403`, `404`

---

### Anzeige reaktivieren (15.3 B.6, laut Entwickler abgenommen)

`POST /api/anzeigen/{id}/reaktivieren`

**Authentifizierung erforderlich:** Ja; CSRF und Pflicht-Header `X-DevCo-Benutzer` wie bei allen geschützten Schreibrequests.

Kein Request-Body.

**Erfolg:** `204 No Content`.

- Nur der Eigentümer einer nicht gelöschten Anzeige darf sie reaktivieren.
- `CLOSED` wird zu `ACTIVE`; `geschlossenAm` wird auf `null` gesetzt und `aktualisiertAm` aktualisiert.
- `ACTIVE` ist ein idempotenter No-op: ebenfalls 204, ohne Änderung der Zeitstempel.
- ID, `erstelltAm`, Titel, Beziehungen, bestehende Unterhaltungen und Nachrichten bleiben unverändert.
- Die Anzeige erscheint wieder gemäß den bestehenden öffentlichen Sichtbarkeits-/Filterregeln und kann neue Kontaktanfragen erhalten.
- Gelöschte Anzeigen werden nicht wiederhergestellt. Das bestehende pessimistische Schreiblock gilt auch hier.

**Fehler:** `401 UNAUTHORIZED`, `403 FORBIDDEN` (fehlende Berechtigung/CSRF), `404 NOT_FOUND` (fehlende/soft-gelöschte Anzeige), `409 SESSION_CHANGED` (fehlender, abweichender oder mehrdeutiger Konto-Header).

---

### Anzeige löschen

`DELETE /api/anzeigen/{id}`

**Authentifizierung erforderlich:** Ja

Kein Request-Body.

**Erfolg:** `204 No Content`

**Geschäftsregeln:**

- Nur der Eigentümer darf die Anzeige löschen.
- ACTIVE und CLOSED dürfen gelöscht werden.
- Das Löschen erfolgt als Soft Delete.
- geloeschtAm und aktualisiertAm werden aktualisiert.
- Status und geschlossenAm bleiben unverändert.
- Gelöschte Anzeigen erscheinen weder öffentlich
  noch unter Meine Anzeigen.
- Der Detailabruf liefert für alle Benutzer 404.
- Gelöschte Anzeigen können nicht bearbeitet, geschlossen
  oder reaktiviert werden.
- Bestehende Unterhaltungen und Nachrichten
  bleiben erhalten.
- Erneutes Löschen liefert 404.

**Fehler:** `401`, `403`, `404`
---

## 8. Unterhaltungen

### Unterhaltung starten

`POST /api/anzeigen/{anzeigeId}/unterhaltungen`

**Authentifizierung erforderlich:** Ja

**Request-Body:**

```json
{
  "inhalt": "Hallo, ich interessiere mich für dein Projekt."
}
```

**Neue Unterhaltung bei aktiver Anzeige:** `201 Created`

**Bereits vorhanden bei aktiver Anzeige:** `200 OK`

In beiden Erfolgsfällen:

```json
{
  "id": 7,
  "anzeigeId": 15
}
```

**Geschäftsregeln:**

- Der Nachrichteninhalt ist verpflichtend; nach dem Trimmen sind 1–2000 Zeichen erlaubt.
- Die Interessenten-ID wird ausschließlich aus der Session bestimmt; der Eigentümer wird aus der Anzeige übernommen.
- Eine neue Unterhaltung wird zusammen mit ihrer ersten Nachricht in einer gemeinsamen Transaktion erstellt. Die erste Nachricht besitzt `gelesen = false`. Der Aktivitätszeitpunkt wird in derselben Transaktion mit `GREATEST(aktualisiert_am, gesendet_am)` aktualisiert.
- Leere Unterhaltungen sind fachlich nicht zulässig. Die Regel wird durch die Anwendung durchgesetzt; die Datenbank besitzt dafür keinen eigenständigen Constraint.
- Pro Anzeige und Interessent existiert höchstens eine Unterhaltung. Die Unique Constraint und die pessimistische Sperre der Anzeige sichern den Start gegen konkurrierende Anfragen ab.
- Wiederholte Startanfragen für dieselbe aktive Anzeige geben die bestehende Unterhaltung zurück, ohne eine weitere Nachricht zu speichern. Bei `200` wurde der übergebene Text nicht erneut gesendet.
- Eine eigene Anzeige liefert `409 CONFLICT`.
- Geschlossene und gelöschte Anzeigen liefern immer `409 ADVERTISEMENT_CLOSED`, auch wenn bereits eine Unterhaltung existiert. Die Prüfung erfolgt vor der Wiederverwendung.
- Eine nicht vorhandene Anzeige liefert `404 NOT_FOUND`.
- Bestehende Unterhaltungen werden direkt über die Unterhaltungs-Endpunkte geöffnet. Bei geschlossenen oder gelöschten Anzeigen darf der Start-Endpoint nicht verwendet werden.

**Frontend-Verwendung seit 15.3 B.2 (laut Entwickler abgenommen):** „Nachricht senden“ auf aktiven fremden Anzeigenkarten und Anzeigendetails oeffnet die geschuetzte React-Route `/nachrichten/neu/:anzeigenId`. Gaeste gelangen zur Anmeldung mit Ruecksprung. Bestehende Unterhaltung direkt oeffnen; andernfalls lokaler Entwurf in eigenständiger Chatansicht, keine leere Unterhaltung. Erst Senden verwendet den Start-POST mit CSRF und Pflicht-Kontobindung. Bei 201 zur echten Unterhaltung, bei 200 Entwurf erhalten und auf bestehenden Chat verweisen (kein erneuter Versand). Fehler bleiben sichtbar. Kein neuer HTTP-Endpoint.

**Fehler:** `400`, `401`, `403`, `404`, `409`

---

### Eigene Unterhaltungen

`GET /api/unterhaltungen`

**Authentifizierung erforderlich:** Ja

**Erfolg:** `200 OK`

```json
[
  {
    "id": 7,
    "anzeige": {
      "id": 15,
      "titel": "Java-Projekt zum Mitmachen"
    },
    "anderePerson": {
      "id": 5,
      "anzeigename": "Leon"
    },
    "letzteNachricht": {
      "inhalt": "Klingt interessant!",
      "gesendetAm": "2026-09-26T16:10:00"
    },
    "ungeleseneNachrichten": 2
  }
]
```

**Geschäftsregeln:**

- Es werden ausschließlich Unterhaltungen des angemeldeten Benutzers zurückgegeben, unabhängig von seiner Rolle.
- Bestehende Unterhaltungen geschlossener und gelöschter Anzeigen bleiben sichtbar.
- `letzteNachricht` ist niemals `null`. Die letzte Nachricht wird nach `gesendetAm DESC`, danach `id DESC` bestimmt.
- Die Übersicht wird nach dem Zeitpunkt der letzten Nachricht absteigend und anschließend nach der Unterhaltungs-ID absteigend sortiert.
- `ungeleseneNachrichten` zählt ausschließlich ungelesene Nachrichten des anderen Teilnehmers.
- Der Abruf verändert den Lesestatus nicht. Ohne eigene Unterhaltungen wird `[]` zurückgegeben.

**Fehler:** `401`

---

### Ungelesene empfangene Nachrichten vorhanden? (15.3 B.6, laut Entwickler abgenommen)

`GET /api/unterhaltungen/ungelesen`

**Authentifizierung erforderlich:** Ja. Die Benutzer-ID wird ausschließlich aus der Session bestimmt; kein Request-Body, keine Benutzer-ID als Eingabe, kein Konto-Header für diesen GET.

**Erfolg:** `200 OK`

```json
{"ungelesen": true}
```

- `true` genau dann, wenn mindestens eine ungelesene Nachricht des anderen Teilnehmers in einer eigenen Unterhaltung existiert. Andernfalls `false`.
- Eigene gesendete Nachrichten und Unterhaltungen unbeteiligter Benutzer zählen nicht. Bestehende Unterhaltungen geschlossener und gelöschter Anzeigen zählen weiterhin.
- Der Abruf ändert keinen Lesestatus, keine Nachrichten und keinen Aktivitätszeitpunkt. Keine Nachrichteninhalte oder privaten Benutzerdaten im Response. Die bestehende Teilnehmerprüfung und der bestehende Read-PATCH bleiben unverändert.
- Umsetzung: `SELECT EXISTS` im vorhandenen `UnterhaltungUebersichtRepository`, Verwendung vorhandener Teilnehmer- und Ungelesen-Indizes; keine Migration, keine Latenzgarantie ohne Messung.
- Frontend: nach erfolgreicher Sessionprüfung außerhalb der Nachrichtenrouten sofort und alle zehn Sekunden im sichtbaren Browser-Tab prüfen; kein Hintergrund-Polling, kein WebSocket. Bei erneutem Fokus oder Reconnect erneut abrufen. Der rote Punkt ist ein Ungelesen-Indikator, keine separate Benachrichtigungshistorie; im Postfach und Vollbildchat kein Punkt. Die Anzeige selbst markiert keine Nachricht als gelesen.

**Fehler:** `401 UNAUTHORIZED`.

---

### Unterhaltung anzeigen

`GET /api/unterhaltungen/{id}`

**Authentifizierung erforderlich:** Ja

**Erfolg:** `200 OK` ohne Response-Body.

**Geschäftsregeln:**

- Nur Eigentümer und Interessent der jeweiligen Unterhaltung dürfen diese öffnen.
- Die Benutzer-ID wird ausschließlich aus der Session bestimmt.
- Die Teilnahme an einer anderen Unterhaltung derselben Anzeige berechtigt nicht zum Zugriff.
- Bestehende Unterhaltungen bleiben nach dem Schließen oder Soft Delete einer Anzeige verfügbar.
- Der Abruf verändert weder Nachrichten noch Lesestatus oder Aktivitätszeitpunkt.
- Die Übersicht wird über `GET /api/unterhaltungen` und der Nachrichtenverlauf über einen separaten Endpoint geladen.

**Fehler:** `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`

---

## 9. Nachrichten

### Nachrichten laden

`GET /api/unterhaltungen/{id}/nachrichten?page=0&size=50`

**Authentifizierung erforderlich:** Ja

Standard:

- `page = 0`
- `size = 50`
- minimale `size = 1`, maximale `size = 100`

**Erfolg:** `200 OK`

```json
{
  "content": [
    {
      "id": 101,
      "absender": {
        "id": 12,
        "anzeigename": "Ali"
      },
      "inhalt": "Hallo, dein Projekt klingt interessant.",
      "gesendetAm": "2026-09-26T16:00:00",
      "gelesen": true
    }
  ],
  "page": 0,
  "size": 50,
  "totalElements": 1,
  "totalPages": 1
}
```

`page`, `size`, `totalElements` und `totalPages` sind Pagination-Metadaten und werden nicht als Nachrichtenspalten gespeichert.

**Geschäftsregeln:**

- Nur Teilnehmer der Unterhaltung dürfen Nachrichten abrufen. Die Benutzer-ID stammt ausschließlich aus der Session.
- `page` beginnt bei 0; `size` liegt zwischen 1 und 100. Ein Offset (`page * size`) oberhalb von 2147483647 wird abgelehnt.
- Seite 0 enthält die neuesten Nachrichten. Weitere Seiten enthalten ältere Nachrichten.
- Die Seitenauswahl erfolgt nach `gesendetAm DESC, id DESC`; innerhalb jeder Seite wird die Reihenfolge umgekehrt (`gesendetAm ASC, id ASC`).
- Nicht vorhandene Seiten liefern eine leere `content`-Liste mit den Pagination-Metadaten.
- Nachrichten geschlossener und gelöschter Anzeigen bleiben für Teilnehmer verfügbar.
- Der Abruf verändert weder den Lesestatus noch den Aktivitätszeitpunkt.

**Frontend-Nutzung (Schritt 13.2 implementiert, automatisierte Tests und Zwei-Konten-Grundfluss 13.3 A bestätigt; reale Mehrseiten-Pagination und Scrollposition in 18 laut Entwickler abgenommen):** Der Client lädt zunächst Seite 0 mit `size=50`. Historisch wurden weitere Seiten per Klick geladen; seit 15.3 B.4 (laut Entwickler abgenommen) kann der Client bei Sichtbarkeit des Markers am oberen Rand (80 px Vorlauf im Nachrichtenverlauf) automatisch weitere Seiten laden. Keine parallelen Seitenabrufe; Scrollanker und Cache bleiben erhalten. Bei Ladefehler bleibt der Verlauf, ein expliziter Retry ist moeglich. Keine Aenderung von Seitengroesse, Sortierung oder HTTP-Pagination. TanStack Query `useInfiniteQuery` speichert Seiten je Unterhaltung; die Anzeige kehrt die Seitenreihenfolge um, behält die chronologische Reihenfolge innerhalb der Seiten bei und dedupliziert über Nachrichten-ID. Bereits geladene Seiten werden bei expliziter Aktualisierung oder nach erfolgreichem Versand/Lesestatus-UPDATE erneut vom Server gelesen. Offset-Pagination kann bei parallelen Einfügungen Seiten verschieben; ID-Deduplizierung verhindert doppelte Darstellung, garantiert aber keine lückenlose Momentaufnahme. Kein Polling, kein WebSocket, keine neue API.

**Fehler:** `400`, `401`, `403`, `404`

---

### Nachricht senden

`POST /api/unterhaltungen/{id}/nachrichten`

**Authentifizierung erforderlich:** Ja

**Request-Body:**

```json
{
  "inhalt": "Hallo, dein Projekt klingt interessant."
}
```

**Erfolg:** `201 Created` ohne Response-Body.

**Geschäftsregeln:**

- Nur Eigentümer und Interessent der konkreten Unterhaltung dürfen Nachrichten senden.
- Der Absender wird ausschließlich aus der Session bestimmt. Ein zusätzliches Client-Feld wie `absenderId` darf die Absenderidentität nicht beeinflussen.
- `inhalt` ist verpflichtend und muss nach dem Trimmen 1–2000 Zeichen enthalten; reine Leerzeichen sind ungültig. Es wird nur Text unterstützt.
- Die Nachricht gehört zu einer bereits vorhandenen Unterhaltung. Dieser Endpoint erstellt keine Unterhaltung.
- Der Versandzeitpunkt wird serverseitig bestimmt; neue Nachrichten besitzen `gelesen = false`.
- Bestehende Unterhaltungen dürfen auch nach Schließen oder Soft Delete der Anzeige fortgesetzt werden.
- Nachricht und Aktivitätszeitpunkt der Unterhaltung werden innerhalb derselben Transaktion gespeichert. Bei einem Fehler wird die gesamte Operation zurückgerollt.
- `unterhaltungen.aktualisiert_am` wird beim Start und beim Versand mit `GREATEST(aktualisiert_am, gesendet_am)` aktualisiert, damit ein älterer Zeitstempel keinen neueren überschreibt.
- Ein erneuter erfolgreicher POST sendet eine weitere Nachricht. Der Versand ist nicht idempotent; automatische Wiederholungen können Duplikate verursachen. Die Wiederverwendung beim Start einer Unterhaltung ist davon getrennt.
- CSRF-Schutz ist für diesen POST erforderlich.

**Fehler:** `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN` (einschließlich fehlendem/ungültigem CSRF-Token), `404 NOT_FOUND`

---

### Als gelesen markieren

`PATCH /api/unterhaltungen/{id}/gelesen`

**Authentifizierung erforderlich:** Ja

**Request-Body:** keiner.

**Erfolg:** `204 No Content` ohne Response-Body.

**Geschäftsregeln:**

- Nur Eigentümer und Interessent der konkreten Unterhaltung dürfen den Lesestatus aktualisieren. Die Identität stammt ausschließlich aus der Session; die ID des anderen Teilnehmers wird serverseitig bestimmt.
- Alle zum Zeitpunkt der UPDATE-Anweisung sichtbaren, noch ungelesenen Nachrichten des anderen Teilnehmers in dieser Unterhaltung werden auf `gelesen = true` gesetzt. Die eigenen Nachrichten und Nachrichten anderer Unterhaltungen bleiben unverändert.
- Die Aktualisierung erfolgt in einer Transaktion und in einer einzigen mengenorientierten UPDATE-Anweisung. Nachrichten werden dafür nicht einzeln geladen.
- Wiederholte Anfragen ohne neue empfangene Nachrichten und Anfragen ohne ungelesene empfangene Nachrichten liefern ebenfalls `204`; die Operation ist idempotent bei unverändertem Nachrichtenbestand.
- Nachrichten, die nach der UPDATE-Anweisung neu gespeichert werden, bleiben zunächst ungelesen. Für den MVP gilt die Markierung der gesamten Unterhaltung, nicht nur der geladenen Seite. Eine exakt an den gesehenen Nachrichten orientierte Lesebestätigung (z. B. mit Nachrichten-ID als Wasserzeichen) ist nicht Bestandteil dieses Vertrags.
- Die Unterhaltungsübersicht zählt die verbleibenden ungelesenen Nachrichten des anderen Teilnehmers; der Absender kann den aktualisierten Lesestatus beim erneuten Abruf der Nachrichten sehen.
- Bestehende Unterhaltungen geschlossener und gelöschter Anzeigen bleiben für Teilnehmer zugänglich.
- Der Versandzeitpunkt, Nachrichteninhalt und `unterhaltungen.aktualisiert_am` bleiben unverändert. GET-Anfragen ändern weiterhin keinen Lesestatus.
- Für den PATCH ist ein gültiger CSRF-Token erforderlich.

**Frontend-Nutzung (Schritt 13.2 implementiert; automatisierte Tests sowie sichtbare Lesestatus-Synchronisation im Zwei-Konten-Grundfluss 13.3 A bestätigt; Prüfung älterer Seiten in 13.3 B offen):** Nach erfolgreichem Laden und bei vorhandenen fremden ungelesenen Nachrichten oder einem positiven Ungelesen-Zähler der ausgewählten Unterhaltung kann die UI den PATCH auslösen, auch wenn ungelesene Nachrichten auf älteren Seiten liegen. Der Client verhindert parallele automatische Versuche innerhalb der Komponente und wiederholt einen fehlgeschlagenen unveränderten Versuch erst nach ausdrücklichem Klick; ein neuer erkannter Nachrichtenstand kann einen neuen Versuch auslösen. Nach Erfolg werden Nachrichten- und Postfach-Cache invalidiert und die tatsächlichen Serverwerte erneut gelesen. Kein optimistisches Setzen des Lesestatus eigener Nachrichten. Das Verhalten der API bleibt unverändert: Es handelt sich nicht um eine Bestätigung, dass jede einzelne Nachricht tatsächlich gesehen wurde.

**Fehler:** `401 UNAUTHORIZED`, `403 FORBIDDEN` (einschließlich fehlendem/ungültigem CSRF-Token), `404 NOT_FOUND`.

---

## 10. UI-Funktionen ohne Backend im MVP

Die folgenden Elemente der Mockups besitzen im MVP bewusst keinen funktionalen Backend-Endpoint:

* Notification-Bell
* Profilbild-/Kamera-Upload
* Datei-Anhang im Nachrichtenbereich

Das Frontend soll diese Elemente für die erste Version ausblenden oder deaktiviert darstellen. Es darf dafür keine nicht dokumentierten Endpoints erfinden.


### Aenderungsmanagement vor dem Portfolio-Release (historischer Serverplan nicht im aktuellen Umfang)

Dieser Vertrag bleibt die verbindliche Basis für die aktuelle Implementierung. Schritt 15.3 A erweitert laut Entwickler erfolgreich den bestehenden Listen-Endpoint um einen optionalen Query-Parameter (siehe Vertrag oben). Schritt 15.3 B beginnt mit der individuellen Produktueberarbeitung nach den konkreten Wuenschen des Entwicklers. Mit B.6 sind die beiden oben dokumentierten neuen fachlichen Endpoints und der boolesche Response-DTO beschlossen. Weitere Erweiterungen nur nach konkreter Anforderung. Rein visuelle Änderungen benötigen keine Vertragsänderung. Bei neuen oder geänderten Funktionen werden Geschäftsregeln, Autorisierung, Validierung, Fehlercodes und gegebenenfalls DB-Migrationen vor der Implementierung abgestimmt; Backend, Frontend und Mock-API werden gemeinsam angepasst und getestet. Die bisherigen MVP-Grenzen gelten, bis eine konkrete Erweiterung ausdrücklich beschlossen ist. Die Freigabe erfolgt erst nach erneuter End-to-End-Abnahme und den offenen Sicherheits-/Betriebsprüfungen.


### UI-Hinweise 15.3 B.3/B.4 (kein geaenderter HTTP-Vertrag)

Seit B.3 (laut Entwickler abgenommen) wird nach 201 die gespeicherte Nachricht im Chat ohne separaten Erfolgstoast angezeigt; Fehler bleiben sichtbar. B.4 (laut Entwickler abgenommen, Commit 23d0da9): eigene Nachrichten zeigen in der Nachrichtenblase einen grauen Haken bei `gelesen=false` bzw. blaue Doppelhaken bei `gelesen=true`. Kein sichtbarer Statustext ausser Tooltip/Screenreader. Grundlage ist ausschliesslich der letzte Serverwert, keine Zustellungsbestaetigung und kein optimistischer Lesestatus. Der bestehende PATCH markiert weiterhin die fremden ungelesenen Nachrichten der gesamten Unterhaltung. Absender sehen die Aenderung beim erneuten Abruf, nicht garantiert live. Aeltere Seiten werden am oberen Rand automatisch geladen; die API und Datenbank bleiben unveraendert.


### UI-Hinweis 15.3 B.5 (laut Entwickler abgenommen, kein geaenderter HTTP-Vertrag)

`/nachrichten` zeigt nur die Unterhaltungsliste; `/nachrichten/:id` und `/nachrichten/neu/:anzeigenId` sind eigenstaendige, geschuetzte React-Routen fuer den Chat mit Zurueck-Link ins Postfach und Home-Link auf `/`. Keine globale Navigation im Chat. Vorhandene Unterhaltungen werden weiterhin ueber die Teilnehmer-Endpunkte geoeffnet; erste Nachricht erzeugt die Unterhaltung atomar wie bisher. Die Liste kann manuell aktualisiert werden, Chat bei Wiedereroeffnung bzw. Reload; keine neue Live-Synchronisation. Lesestatus, Infinite Scroll, Fehler-Retry, CSRF, Kontobindung und alle REST-Endpoints bleiben unveraendert.


### Umsetzungshinweis 15.3 B.6

Die neuen Endpoints ändern keinen bestehenden JSON-Vertrag und keine Datenbankstruktur. Bestehende Anzeigen- und Nachrichten-Endpunkte bleiben unverändert. Polling ist bewusst auf den kleinen Ungelesen-Status außerhalb des Nachrichtenbereichs begrenzt; ein geöffneter Chat erhält weiterhin keine automatische Live-Synchronisation. Bei erfolgreichen Read-PATCHes wird auch der Ungelesen-Query invalidiert. Sessionwechsel verwerfen den Cache wie bisher. Der Entwickler meldet am 19.12.2026 alle Tests erfolgreich. Das interne DTO-Mapping fuer `UngeleseneNachrichtenResponse` erfolgt nach seiner Entscheidung im vorhandenen Read-Model-Repository; Service und Controller geben den DTO weiter. Der JSON-Vertrag bleibt gleich.

### CI-Smoke-Hinweis 16.2 (laut Entwickler abgenommen, kein geaenderter REST-Vertrag)

Die bestehenden HTTP- und lokalen HTTPS-Compose-Stacks sollen nach erfolgreichem Backend- und Frontend-CI-Job in einem isolierten Docker-Job gebaut und mit synthetischen Daten gestartet werden. Der Smoke-Test prueft die bereits vereinbarten Endpoints (`GET /api/kategorien`, `/api/anzeigen`, `/api/benutzer/ich`, `/api/unterhaltungen/ungelesen`, `/api/csrf`, `POST /api/registrierung`, `/api/abmeldung`), Statuscodes 200/201/204/401/403/409, Cookie-Eigenschaften, Kontobindung und SPA-/Asset-Routing. HTTP-Smoke nutzt bewusst nur lokal Cookies ohne Secure; TLS-Smoke prueft Secure und die lokale Zertifikatskette mit eigener CA, ohne Abschalten der Zertifikatspruefung. Keine Aenderung an den Anwendungsendpoints, der Datenbank oder der Authentifizierungslogik. Diese Checks sind keine vollstaendige Browser-E2E- oder Produktionsfreigabe. Der Entwickler bestaetigt am 19.12.2026 einen vollstaendig erfolgreichen GitHub-Actions-Re-Run ohne Codeaenderung nach einem fehlgeschlagenen Maven-Download im ersten Docker-Build. Kein eigener Runner-Nachweis und keine Produktionsfreigabe.


### Security-Review-Hinweis 17.1 (kein geaenderter REST-Vertrag)

Der Secret- und Repository-Review betrifft Git-Historie, Ignore-Regeln und die lokale PostgreSQL-Portfreigabe. Die vorgeschlagene Bindung an `127.0.0.1:5433` aendert ausschliesslich die lokale Entwicklungsinfrastruktur; HTTP- und TLS-Smoke-Stacks sowie REST-Endpunkte, JSON-Vertraege, Statuscodes, Session-/CSRF-/Kontobindungsregeln, Anwendungscode und Datenbankmigrationen bleiben unveraendert. Statische Vorpruefung erfolgt; Entwickler meldet Gitleaks und lokale Konfigurationsabnahme vollstaendig erfolgreich, keine neuen Einzelprotokolle. Weitere Dependency-, Image-, CI- und Anwendungspruefungen folgen vor dem Portfolio-Release.


### Security-Review-Hinweis 17.2 (kein geaenderter REST-Vertrag)

Die Dependency- und Image-Pruefung (Maven-Dependency-Inventar, Trivy, npm audit), SHA-Pinning direkter GitHub Actions und Dependabot-Konfiguration betreffen ausschliesslich Build-, CI- und Wartungsprozesse. Keine Aenderung der REST-Endpunkte, JSON-Vertraege, Statuscodes, Session-/CSRF-/Kontobindungsregeln oder DB-Migrationen vorgesehen. Versionsaenderungen nur gezielt nach konkreten Findings und erneuter Abnahme. 17.1 laut Entwickler abgenommen; 17.2 Scans und neuer CI-Lauf noch offen. Letzte direkt gelesene Archivbasis bleibt 19.12.2026 18:18:33. Keine Produktionsfreigabe.


### Security-Review 17.3 (implementiert; ältere Nachweise unten)

`POST /api/anzeigen` und `PUT /api/anzeigen/{id}` akzeptieren fuer `projektlink` nur gueltige HTTP-/HTTPS-URLs mit maximal 500 Zeichen nach Normalisierung; null oder leere/whitespace-Eingabe bleibt optional und wird als null behandelt. Andere Protokolle oder ungueltige Werte liefern `400 VALIDATION_ERROR` mit `fieldErrors.projektlink`. Keine automatische Migration vorhandener Links; bestehende ungueltige Links werden weiterhin nicht als klickbare HTTP-/HTTPS-Links dargestellt. Profil-Links bleiben auf HTTP/HTTPS beschraenkt; die Frontend-Formulare verwenden eine entsprechende gemeinsame Validierung. Die REST-Endpunkte, JSON-Feldnamen, Erfolgsstatus, Eigentums-/Teilnehmerregeln, CSRF, Kontobindung und Datenbankmigrationen bleiben unveraendert.

Nginx und Caddy liefern HTML-Antworten der SPA mit X-Frame-Options DENY, CSP `frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'`, X-Content-Type-Options nosniff, Referrer-Policy no-referrer und Cache-Control no-store ausliefern; keine vollstaendige script-src-CSP und keine Aenderung des API-Vertrags. Die Smoke-Tests pruefen dies fuer `/`, `/nachrichten/1` und `/index.html` jeweils im HTTP- und TLS-Modus.

Historischer Archivstand 20.12.2026 00:40:19, HEAD `411e20e`, 275/275 Backend-Testausfuehrungen in mitgelieferten Reports. 17.2 SHA-Pinning, Dependabot und aktualisierte npm-Versionen vorhanden; abschliessende Audit-/Trivy-Berichte nicht vorgelegt. 17.3 Anleitung und statische Teilpruefung, direkte Zod-Assertions und isolierte Nginx-Pruefung erfolgreich; vollstaendige Tests, Caddy, Docker/CI und Browserabnahme noch offen. Keine Produktionsfreigabe.

### End-to-End-Abnahme 18 (laut Entwickler abgenommen, kein geaenderter REST-Vertrag)

Pruefung des aktuellen lokalen Kandidaten ueber HTTP und HTTPS mit realer Datenbank, unabhaengigen Konten, Session-/CSRF-/Kontobindungsregeln, Anzeigen-Sichtbarkeit, Reaktivierung, Nachrichten, Ungelesen-Indikator und Mehrseitenverlauf. Bestehende Statuscodes gelten unveraendert; insbesondere PUT Anzeige/Profil 200, Start-POST 201 bzw. 200, Folge-Nachrichten 201, Lesen/Schliessen/Reaktivieren/Loeschen 204. Kein GET veraendert den Lesestatus. Die gesamte Unterhaltung wird per Read-PATCH markiert; kein Echtzeit-WebSocket. Details und Nachweisstatus: `docs/quality/e2e-abnahme.md`. Keine Produktionsfreigabe.

### Dokumentationsstand 19

Die Neugestaltung der Startseite und Anzeigenkarten sowie das DevCo-Branding verändern keinen fachlichen Endpoint, DTO, Statuscode oder die Flyway-Migrationen. Der aktuelle Stand umfasst V1–V9. Das README dokumentiert den lokalen HTTP-/TLS-Start. Vor Release 20 sind CI des tatsächlichen Release-Kandidaten, aktuelle Scan-Nachweise und Asset-/Lizenzfragen nochmals zu prüfen.
