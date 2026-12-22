<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="frontend/src/assets/devco-logo-dark.webp">
    <img src="frontend/src/assets/devco-logo-light.webp" alt="DevCo" width="260">
  </picture>
</p>

# DevCo

**Eine Plattform, auf der Menschen Mitwirkende für Softwareprojekte oder ein Projekt zum Mitmachen finden.**

DevCo ist ein lokal ausführbares Full-Stack-Portfolio-Projekt mit Schwerpunkt Java-Backend-Entwicklung. Es verbindet eine REST-API mit einem React-Frontend und einer relationalen PostgreSQL-Datenbank. Im Mittelpunkt stehen nachvollziehbare Geschäftsregeln, serverseitige Zugriffskontrolle, Transaktionen, automatisierte Tests und eine reproduzierbare lokale Ausführung.

[![DevCo CI](https://github.com/aliUISAGFIG/edameh/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/aliUISAGFIG/edameh/actions/workflows/ci.yml)

[Lokaler Start](#lokaler-start-mit-docker) · [Architektur](#architektur) · [Tests](#tests-und-continuous-integration) · [Dokumentation](#dokumentation)

## Einblicke in die Anwendung

| Anzeigen entdecken – Light Mode | Anzeigen entdecken – Dark Mode |
| --- | --- |
| ![Anzeigenliste Light](docs/screenshots/startseite-light.png) | ![Anzeigenliste Dark](docs/screenshots/startseite-dark.png) |

### Eigene Anzeigenkarte

![Eigene Anzeigenkarte](docs/screenshots/anzeige-details.png)

### Private Unterhaltung

![Chat](docs/screenshots/chat.png)

## Funktionen

- **Anzeigen entdecken:** Suche, kombinierbare Kategorie-, Typ-, Technologie-, Standort- und Arbeitsweise-Filter, Sortierung und Pagination. Mehrere Technologien werden als AND-Filter kombiniert.
- **Eigene Anzeigen verwalten:** erstellen, bearbeiten, schließen, reaktivieren und per Soft Delete löschen. Die öffentliche Liste zeigt aktive Anzeigen; angemeldete Benutzer sehen dort keine eigenen Anzeigen.
- **Profile:** Anzeigename, Beschreibung, Standort, Arbeitsweise, Technologien und optionale GitHub- und LinkedIn-Verweise; öffentliche Profile ohne private Anmeldedaten.
- **Private Unterhaltungen:** direkter Einstieg von einer Anzeige, Textnachrichten, separate Vollbild-Chatansicht, automatisch nachgeladene ältere Nachrichten und Lesestatus. Die Unterhaltung entsteht erst zusammen mit ihrer ersten Nachricht.
- **Ungelesen-Indikator:** ein roter Punkt in der Navigation, wenn empfangene ungelesene Nachrichten vorhanden sind. Keine separate Benachrichtigungshistorie.
- **Benutzeroberfläche:** responsive Darstellung, Light/Dark Mode, Technologie-Icons, umschaltbare Passwortsichtbarkeit sowie verständliche Lade-, Leer- und Fehlerzustände.

## Technologie-Stack

| Bereich | Technologien |
| --- | --- |
| Backend | Java 25, Spring Boot 4.1.3, Spring MVC, Spring Security, Jakarta Validation |
| Persistenz | PostgreSQL 17, Spring Data JPA, Hibernate, JdbcTemplate, Flyway (V1–V9) |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router, Zod |
| Tests | JUnit, Mockito, MockMvc, Testcontainers, Vitest, Testing Library, MSW |
| Build und Infrastruktur | Maven Wrapper (3.9.16), npm/Node.js 24, Docker Compose, Nginx, Caddy |
| CI und Wartung | GitHub Actions, Dependabot |

Die exakten Frontend-Versionen sind in `frontend/package-lock.json` festgehalten. Backend-Versionen werden über `backend/pom.xml` und den Maven Wrapper festgelegt.

## Architektur

DevCo verwendet einen modular aufgebauten Monolithen mit fachlich gruppierten Java-Packages (`de.devco`). Die React-SPA und die API teilen sich im Docker-Stack dieselbe Origin. Ein Reverse Proxy liefert statische Dateien aus und leitet `/api/` an Spring Boot weiter. Nur der Proxy-Port wird auf dem Host veröffentlicht; die Datenbank des jeweiligen vollständigen Stacks bleibt im internen Docker-Netz.

```mermaid
flowchart LR
    B[Browser] --> P[Reverse Proxy: Nginx oder Caddy]
    P -->|HTML und Assets| F[React SPA]
    P -->|REST /api| S[Spring Security]
    S --> C[Controller und Request-DTOs]
    C --> L[Service und Domain]
    L --> R[JPA und SQL-Read-Models]
    R --> D[(PostgreSQL 17)]
    M[Flyway V1-V9] --> D
```

### Technische Entscheidungen im Backend

| Entscheidung | Zweck |
| --- | --- |
| Package by Feature | Fachliche Module wie `anzeige`, `auth`, `profile`, `unterhaltung` und `nachricht` mit klaren Verantwortlichkeiten. |
| DTOs und Bean Validation | Öffentliche API von internen Entities trennen und Eingaben serverseitig prüfen. |
| Transaktionen und Dirty Checking | Zusammengehörige Änderungen konsistent speichern, beispielsweise Unterhaltung und erste Nachricht. |
| Pessimistische Sperren und Datenbank-Constraints | Konkurrierende Zustandsänderungen koordinieren und doppelte Unterhaltungen verhindern. |
| JPA Specifications und stabile Pagination | Dynamische Anzeigenfilter serverseitig kombinieren und Ergebnisse deterministisch sortieren. |
| SQL-Projektionen und Indizes | Unterhaltungsübersicht und Ungelesen-Status gezielt abfragen, statt vollständige Nachrichtenverläufe zu laden. |
| Listen-DTOs und Fetch-Strategie | Zusätzliche Detail-HTTP-Anfragen pro Anzeigenkarte vermeiden; Open Session in View ist deaktiviert. |
| Flyway | Datenbankschema und initiale Katalogdaten nachvollziehbar versionieren; Hibernate validiert das Schema. |

### Sicherheit

- Session-basierte Authentifizierung mit BCrypt, Session-ID-Wechsel beim Anmelden und HttpOnly-Session-Cookie. CSRF-Schutz über Cookie und `X-XSRF-TOKEN`.
- Ressourcenautorisierung im Backend: Nur Eigentümer dürfen Anzeigen verwalten, nur Teilnehmer private Unterhaltungen und Nachrichten nutzen.
- Geschützte Schreibanfragen enthalten zusätzlich `X-DevCo-Benutzer`. Der Header wird mit der authentifizierten Session verglichen, damit veraltete Tabs nicht versehentlich für ein anderes Konto schreiben. Er ersetzt weder die Session noch die Ressourcenautorisierung.
- Parametrisierte Datenbankabfragen, einheitliche Fehlerantworten, HTTP(S)-Linkvalidierung und konfigurierbares Rate-Limiting für Anmeldung und Registrierung.
- HTML-Sicherheitsheader gegen Framing und lokale TLS-Variante mit Caddy; Secure-Cookies in der HTTPS-Konfiguration. Der reine HTTP-Stack dient ausschließlich lokalen Tests.

Diese Maßnahmen sind Teil eines Portfolio-MVP und keine Zusicherung vollständiger Produktionssicherheit.

## Lokaler Start mit Docker

**Voraussetzungen:** Git, eine laufende Docker-Engine (Docker Desktop unter Windows) mit Compose v2 sowie Internetzugriff für den ersten Image- und Dependency-Download. Für die Loopback-Portbindung wird eine aktuelle Docker-Engine (mindestens 28) empfohlen. Java und Node.js müssen für diesen vollständigen Docker-Start nicht lokal installiert sein.

```bash
git clone https://github.com/aliUISAGFIG/edameh.git
cd edameh
```

Der Repository-Name kann noch `edameh` lauten; der Anwendungsname ist **DevCo**. Falls das Repository privat ist, werden entsprechende GitHub-Zugriffsrechte benötigt.

### 1. Lokale Datenbankkonfiguration erstellen

Im Repository-Hauptverzeichnis eine Datei `.env.smoke` mit folgendem Inhalt anlegen:

```dotenv
SMOKE_DB_NAME=devco_smoke
SMOKE_DB_USER=devco_smoke
SMOKE_DB_PASSWORD=HIER_EIN_EIGENES_ZUFAELLIGES_PASSWORT_EINTRAGEN
```

Den Platzhalter vor dem Start durch ein eigenes zufälliges Passwort ersetzen, am einfachsten mit Buchstaben und Ziffern. Bei einem bereits initialisierten Volume müssen Benutzer, Datenbank und Passwort zur bestehenden Datenbank passen. Die Datei ist lokal und wird nicht eingecheckt.

### 2. Anwendung bauen und starten

```bash
docker compose --env-file .env.smoke -f compose.smoke.yaml up -d --build --wait --wait-timeout 240
docker compose --env-file .env.smoke -f compose.smoke.yaml ps
```

Anwendung: **<http://127.0.0.1:8088>**

API-Schnellprüfung: <http://127.0.0.1:8088/api/kategorien>

Flyway legt das Schema und die Katalogdaten an. Über die Registrierungsseite lassen sich fiktive Testkonten erstellen. Der echte Docker-Stack verwendet nicht die Mock-Demokonten des Frontends.

### 3. Anwendung stoppen

```bash
docker compose --env-file .env.smoke -f compose.smoke.yaml down
```

Das PostgreSQL-Volume bleibt erhalten. `down -v` würde die Daten dieses Stacks löschen und ist für den normalen Stopp nicht erforderlich.

### Optional: lokales HTTPS

Eine eigene `.env.tls` mit `TLS_DB_PASSWORD` und einem selbst gewählten Zufallspasswort anlegen. Danach:

```bash
docker compose --env-file .env.tls -f compose.tls.yaml up -d --build --wait --wait-timeout 240
```

Anwendung: <https://devco.localhost:8443>

Caddy erstellt eine eigene lokale CA. Vor einem Browser-Test muss deren Herkunft geprüft und die CA dieses lokalen Stacks bewusst als vertrauenswürdig eingerichtet werden. Für eine Einzelprüfung kann das öffentliche CA-Zertifikat aus dem laufenden Container kopiert und gezielt an curl übergeben werden (Windows PowerShell):

```powershell
$ca = Join-Path $env:TEMP 'devco-local-root.crt'
docker compose --env-file .env.tls -f compose.tls.yaml cp frontend:/data/caddy/pki/authorities/local/root.crt $ca
curl.exe --cacert $ca --resolve devco.localhost:8443:127.0.0.1 https://devco.localhost:8443/api/kategorien
```

Falls die CA-Datei noch nicht existiert, zunächst den Caddy-Start prüfen und den Kopiervorgang nach der Zertifikatserstellung wiederholen. Keine Zertifikatsprüfung deaktivieren und keine privaten CA-Schlüssel veröffentlichen. HTTP- und TLS-Stack besitzen getrennte Datenbanken. Stoppen mit `docker compose --env-file .env.tls -f compose.tls.yaml down`.

## Entwicklung ohne vollständigen Docker-Stack

Zusätzlich zur laufenden Docker-Engine werden hier JDK 25 und Node.js 24 benötigt. Ein separat installiertes Maven ist nicht notwendig.

1. `.env.example` als `.env` im Hauptverzeichnis kopieren, sofern noch keine lokale Datei existiert. Das Platzhalterpasswort ersetzen. Dann `docker compose up -d postgres` ausführen. PostgreSQL ist unter `127.0.0.1:5433` erreichbar.
2. In `backend/config/application-local.properties` (lokal, ignoriert) die Datenbankverbindung mit den Werten aus `.env` eintragen. Beispiel für eine neue Entwicklungsdatenbank mit den Standardnamen:

   ```properties
   spring.datasource.url=jdbc:postgresql://127.0.0.1:5433/edameh
   spring.datasource.username=edameh
   spring.datasource.password=HIER_DAS_PASSWORT_AUS_DER_ENV_EINTRAGEN
   server.address=127.0.0.1
   server.port=8080
   ```

3. Backend im Arbeitsverzeichnis `backend/` mit Profil `local` starten, in IntelliJ oder in Windows PowerShell mit `.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"`. Unter Linux/macOS: `bash ./mvnw spring-boot:run -Dspring-boot.run.profiles=local`.
4. Frontend gemäß [Frontend-README](frontend/README.md) starten. Vite leitet `/api` an `127.0.0.1:8080` weiter; die SPA läuft auf <http://127.0.0.1:5173>.

## REST-API im Überblick

Alle Endpunkte beginnen mit `/api`. Die folgende Tabelle ist ein Auszug; der vollständige [API Contract](docs/design/api-contract.md) beschreibt Datenmodelle, Fehlercodes, Sichtbarkeitsregeln und Pagination.

| Methode | Pfad | Zweck |
| --- | --- | --- |
| GET | `/api/csrf`, `/api/benutzer/ich` | CSRF-Token, aktueller Benutzer |
| POST | `/api/registrierung`, `/api/anmeldung`, `/api/abmeldung` | Konto und Session |
| GET, PUT | `/api/profile/ich` | Eigenes Profil |
| GET | `/api/profile/{id}` | Öffentliches Profil |
| GET, POST | `/api/anzeigen` | Öffentliche Suche, eigene Anzeige anlegen |
| GET | `/api/anzeigen/meine` | Eigene Anzeigen |
| GET, PUT, DELETE | `/api/anzeigen/{id}` | Details, Bearbeiten, Soft Delete |
| POST | `/api/anzeigen/{id}/schliessen`, `/api/anzeigen/{id}/reaktivieren` | Statuswechsel |
| POST | `/api/anzeigen/{id}/unterhaltungen` | Unterhaltung mit erster Nachricht starten |
| GET | `/api/unterhaltungen`, `/api/unterhaltungen/ungelesen` | Postfach, Ungelesen-Indikator |
| GET | `/api/unterhaltungen/{id}` | Zugriff auf eine Unterhaltung prüfen |
| GET, POST | `/api/unterhaltungen/{id}/nachrichten` | Nachrichten laden und senden |
| PATCH | `/api/unterhaltungen/{id}/gelesen` | Empfangene Nachrichten als gelesen markieren |

## Tests und Continuous Integration

Backend (aus `backend/`, Docker für die isolierten Testcontainers-Datenbanken starten):

```powershell
.\mvnw.cmd -B -ntp clean verify
```

Unter Linux/macOS: `bash ./mvnw -B -ntp clean verify`.

Frontend (aus `frontend/`, Node.js 24):

```bash
npm ci --include=dev --include=optional
npm test
npm run lint
npm run build
```

Der [CI-Workflow](.github/workflows/ci.yml) führt beide Prüfungen auf Linux aus. Erst danach baut ein dritter Job die Docker-Images und prüft HTTP und HTTPS mit echten Requests, unter anderem SPA-Routen, API, Registrierung, Session/CSRF, Kontobindung und Sicherheitsheader. Die CI-Smoke-Umgebung erzeugt und entfernt eigene temporäre Testdaten. Die Skripte für diese CI-Umgebung sind nicht für den normalen lokalen Start vorgesehen.

Die automatisierten Tests decken unter anderem Eigentümer-/Teilnehmerrechte, Validierung, konkurrierende Unterhaltungsstarts, Statuswechsel, Nachrichten-Pagination und Kontowechsel ab. Das [E2E-Abnahmeprotokoll](docs/quality/e2e-abnahme.md) dokumentiert die manuelle Prüfung mit unabhängigen Browser-Sessions. Aktuelle CI-Läufe und Testreports sind aussagekräftiger als eine statische Testanzahl im README.

## Repository-Struktur

```text
.
├── backend/                     Java-Backend und Integrationstests
│   ├── src/main/java/de/devco/  Fachmodule und gemeinsame Infrastruktur
│   ├── src/main/resources/      Konfiguration und Flyway-Migrationen
│   └── src/test/                Unit- und Integrationstests
├── frontend/                    React-SPA, Mock-API und Frontend-Tests
├── docs/                        Produkt-, Architektur- und Qualitätsdokumente
├── scripts/ci-smoke.sh           HTTP-/HTTPS-Smoke-Prüfungen im CI
├── .github/                     CI und Dependabot
├── compose.yaml                 PostgreSQL für lokale Entwicklung
├── compose.smoke.yaml           Vollständiger lokaler HTTP-Stack
└── compose.tls.yaml             Vollständiger lokaler HTTPS-Stack
```

## Dokumentation

| Dokument | Inhalt |
| --- | --- |
| [MVP](docs/product/mvp.md) und [User Flows](docs/product/user-flows.md) | Produktumfang und Geschäftsabläufe |
| [Domänenmodell](docs/design/domaenenmodell.md) | Fachliche Entitäten und Beziehungen |
| [Datenbankentwurf](docs/design/datenbankentwurf.md) | Schema, Constraints und Indizes |
| [API Contract](docs/design/api-contract.md) | Verbindlicher REST-Vertrag |
| [Frontend-README](frontend/README.md) und [Frontend-Vorgaben](docs/design/frontend-vorgaben.md) | Entwicklung, Mock-Modus und Bedienung |
| [E2E-Abnahme](docs/quality/e2e-abnahme.md) | Testfälle und Nachweisstand |

## Bewusste Grenzen

DevCo ist als lokal reproduzierbares Portfolio-MVP entwickelt worden, nicht als öffentlich betriebener Dienst. Es gibt keinen Echtzeit-Chat per WebSocket, keine Push-Nachrichten, keine Datei-Uploads und kein automatisches Matching. Der Ungelesen-Indikator fragt den Status außerhalb des Nachrichtenbereichs ungefähr alle zehn Sekunden im sichtbaren Tab ab. Neue Nachrichten und Lesestatus im Chat werden beim erneuten Abruf aktualisiert. Offset-Pagination, unpaginierte Inbox und der In-Memory-Rate-Limiter für eine Instanz sind bewusste Grenzen des MVP; Lasttests und ein Produktionsbetrieb sind nicht Teil dieses Releases.

## Urheberrecht und Lizenz

Copyright © 2026 Ali Aghebatbin Ilami.
Alle Rechte vorbehalten.

DevCo ist ein persönliches Portfolio-Projekt.
Es wird keine Open-Source-Lizenz gewährt.

Die Nutzung, Vervielfältigung, Veränderung und
Weiterverbreitung des eigenen Quellcodes bedürfen
einer ausdrücklichen Genehmigung, soweit sie nicht
gesetzlich oder durch die GitHub-Nutzungsbedingungen
gestattet sind.

Drittanbieter-Komponenten unterliegen ihren
jeweiligen Lizenzbedingungen.
