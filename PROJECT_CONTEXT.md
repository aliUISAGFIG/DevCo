# Project Context – DevCo

## Aktueller Stand

**Stand: 2026-12-21 – Schritt 20 (Release-Vorbereitung v1.0.0).** DevCo ist ein lokal reproduzierbares Java-Backend-/Full-Stack-Portfolio-Projekt, kein öffentlich gehosteter Produktionsdienst. Der Entwickler hat die manuelle End-to-End-Abnahme 18 als erfolgreich gemeldet. Die folgenden älteren Abschnittsstände dienen ausschließlich als Entwicklungshistorie; maßgeblich sind diese Zusammenfassung, der aktuelle Quellcode und der API Contract.

- Aktuell gelesenes Archiv `Edameh Projekt(20261221-202702).zip`, main `5296980d2d5598f9941a9bca50b31324c244ce32` (Merge PR #18). 17.3 (`b1a06f7`, Merge `63f5cb4`) und Abnahme-Dokumentation 18 (`9fa08c2`, Merge `5780a8d`) sind in der Git-Historie vorhanden. Danach wurden DevCo-UI und Technologielogos (`99a1400`, Merge `49470eb`) sowie Startseite und Anzeigenkarten (`1f89699`, Merge `5296980`) überarbeitet.
- Branding und technische Umbenennung: `de.devco`, `devco.security.*`, `DEVCO_*`, `X-DevCo-Benutzer`, `devco.localhost:8443`; zwei WebP-Logos für helle/dunkle Darstellung, Hero-Bild und Technologie-SVGs. Die vorhandenen Compose-Projekt-/Volume-Namen bleiben teilweise aus Kompatibilitätsgründen `edameh-*`. Der Git-Remote lautet weiterhin `aliUISAGFIG/edameh`.
- Java 25, Spring Boot 4.1.3, Maven 3.9.16, Hibernate 7.4.18.Final, Tomcat 11.0.29, PostgreSQL 17, Flyway V1–V9; Node.js 24, React 19.3.0, TypeScript 6.0.3, Vite 8.4.4, Vitest 5.1.2 laut Lockfile. Kein Versionswechsel in Schritt 19.
- 36 mitgelieferte ältere Surefire-XML-Berichte (Dateinamen noch `de.edameh`, daher nicht dem letzten DevCo-Commit zuzuordnen) enthalten 287 Tests, 0 Failures/Errors/Skipped. Vitest-Cache enthält 14 Testdateien mit `failed: false`; keine exakte Testfallzahl oder sichere Commit-Zuordnung. Kein neuer Maven-/npm-/Docker-Lauf durch die Dokumentationsprüfung.
- 17.3: HTTP(S)-Projektlinkvalidierung und Normalisierung, gemeinsame Frontend-Linkvalidierung, Regressionstests, HTML-Sicherheitsheader in Nginx/Caddy und CI-Headerprüfungen im aktuellen Quellcode vorhanden. 17.2: SHA-Pinning und Dependabot vorhanden; abschließende aktuelle Audit-/Trivy-Berichte nicht beigefügt. 18: alle Tests laut Entwickler erfolgreich, Einzelnachweise und exakter Testcommit nicht erfasst. Nach den anschließenden UI-Commits ist ein finaler visueller Kurztest sinnvoll.
- 19: neues Root-README in Deutsch; Frontend-README auf tatsächliche Integration aktualisieren; Fach-/API-Dokumente von alten Planungsständen bereinigen; E2E-Protokoll unter `docs/quality/e2e-abnahme.md` kanonisieren. Root-`user-flows.md` verweist auf `docs/product/user-flows.md`. Keine Änderung an Anwendungscode, API oder Schema.
- 20: GitHub-Release `v1.0.0` erst nach grünem CI-Lauf für den tatsächlichen Kandidaten, geprüftem aktuellen Secret-/Dependency-/Image-Status und dokumentierter Lizenz-/Asset-Entscheidung. Bis dahin Repository privat halten. Kein VPS, keine Domain, keine öffentliche Webbereitstellung. Keine Lizenz ohne Entscheidung des Entwicklers vergeben.

### Release-Vorbereitung 20

- Letzte erneut gelesene Archivkopie: `Edameh Projekt(20261221-222324).zip` (vor dem abschließenden Dokumentations-Push). Root-README, vier Screenshots und die übrigen kanonischen Dokumente sind vorhanden. Das Frontend-README war in dieser Kopie noch veraltet; der Entwickler meldet anschließend einen Push und wechselt zur Release-Vorbereitung. Der aktuelle Remote-Stand und die Zusammenführung des Dokumentations-PR sind nicht unabhängig verifiziert.
- Zielversion der Anwendung: `1.0.0` in `backend/pom.xml`, `frontend/package.json` und `frontend/package-lock.json`. In der letzten Archivkopie stehen noch `0.0.1-SNAPSHOT` beziehungsweise `0.1.0`. Das Backend-Dockerfile kopiert `target/*.jar`; daher ist für die Versionsänderung keine Anpassung des Dockerfiles vorgesehen. Keine neuen fachlichen Funktionen, Dependencies, Migrationen oder REST-Vertragsänderungen.
- Release-Verfahren: Versionsänderungen und diese Dokumentation über einen eigenen Release-Branch integrieren; vollständige Tests und CI für den endgültigen `main`-Commit prüfen. Erst danach den annotierten Git-Tag `v1.0.0` auf diesem Commit erstellen, gezielt pushen und das GitHub-Release mit deutschen Release Notes veröffentlichen.
- Freigabekriterien: aktuelle Secret-Prüfung aller veröffentlichten Git-Refs, geprüfte npm-/Maven-/Image-Sicherheitsberichte, keine unbewerteten kritischen bzw. hohen Befunde, überprüfte öffentliche Screenshots und CI-Logs/Artefakte sowie geklärte Nutzungsrechte an Drittanbieter-Assets. Der Entwickler entscheidet über die Sichtbarkeit und eine mögliche Lizenz; keine Open-Source-Lizenz wurde automatisch vergeben.
- Der GitHub-Repository-Name bleibt vorerst `edameh`; der Anwendungsname lautet DevCo. Das Release umfasst den versionierten Quellcode, keinen öffentlichen Webdienst und keine lokalen Datenbankdaten, Schlüssel, `.env`-Dateien oder vollständigen Arbeitsverzeichnis-Archive.
- Status: Vorbereitung. Versionsänderung, CI, Tag, Release, Sichtbarkeitswechsel und die endgültige Lizenz-/Asset-Entscheidung wurden in dieser Runde nicht durchgeführt oder verifiziert. Nach der Freigabe den tatsächlichen Release-Commit und das Ergebnis der Freigabeprüfungen in der eigenen Projekthistorie festhalten.

### Historische Standnachweise vor Schritt 19

- Abnahme 15.3 A (2026-12-17): Der Entwickler meldet, dass alle Aenderungen und Tests erfolgreich waren. Kein neues ZIP nach 15.3 A, keine neuen Testprotokolle, keine unabhaengig gemessene Testzahl und kein ausdruecklich bestaetigter Commit fuer 15.3 A. Der erwartete Stand nach den vorgeschlagenen Tests ist 263 Backend-Testfaelle; die Zahl bleibt unbestaetigt.
- Historische direkt gelesene Quellcodebasis vor 15.3 A: `Edameh Projekt(20261217-185924).zip`. KontobindungsFilter, CORS-Header, Exception-Handler, Testhelper, deaktivierter Standard-Logout, Client-Header, neun geschuetzte Schreibmethoden, UI-Anbindung, Mock-API und Ereignisbehandlung sind vorhanden. HEAD-Reflog: `fix(auth): Schreibanfragen an das erwartete Benutzerkonto binden`. Kein neuer eigener Commit.
- 36 mitgelieferte Surefire-XML-Berichte: **260 Tests, 0 Failures, 0 Errors, 0 Skipped**. Vitest-Cache 5.0.2: neun Testdateien mit `failed: false`, keine exakte Gesamtfallzahl ableitbar. `api-client.test.ts` enthaelt die drei Kontobindungs-Regressionen, `session.test.ts` den Reload-Test. Der Entwickler meldet alle Tests erfolgreich. Kein eigener Maven-/npm-/Browserlauf, keine unabhaengigen Build-/Lint-Protokolle.
- Schritt 15.2 B: erwartete Konto-ID in `X-DevCo-Benutzer` bei geschuetzten schreibenden API-Anfragen; Vergleich mit dem authentifizierten Principal nach CSRF und Autorisierung, `409 SESSION_CHANGED` bei fehlendem/abweichendem/mehrdeutigem Wert. Authentifizierung und Ressourcenautorisierung bleiben allein serverseitig. Keine Migration und kein neuer Endpoint. Quellcodeanleitung im Chat; Dokumente am Ende als vollstaendige Dateien.
- Spring Boot 4.1.3, Java 25; Hibernate 7.4.18.Final und Tomcat 11.0.29 sind im POM eingetragen. Flyway V1–V9, expliziter CORS-Bean, leere Basis-Allowlist, Exposed Header `Retry-After`, V9 und Test-Fixture-Helfer sind vorhanden. Diese Bestandsaufnahme ist keine neue Dependency-/CVE- oder Produktionsprüfung.
- Integration 13.1: Vite-Proxy unter `http://127.0.0.1:5173` an `http://127.0.0.1:8080`; `.env.development.local` deaktiviert MSW und verwendet eine leere API-Basis. Der Client liest nach `GET /api/csrf` den Raw-Token aus dem Cookie `XSRF-TOKEN` und setzt `X-XSRF-TOKEN`. Die echte Registrierung nach dieser Korrektur wurde bereits bestätigt.
- Integration 13.2: Infinite Query mit 50 Nachrichten pro Seite, Voranstellen älterer Seiten, ID-Deduplizierung, Scrollanker, erneuter Abruf von Inbox und Verlauf nach PATCH/POST sowie Fehlerbehandlung mit vorhandenen Daten sind implementiert. Die sieben neuen Nachrichten-Regressionsfälle sind im Quellcode vorhanden; erfolgreiche lokale Tests sind bestätigt.
- Statischer Integrationsreview: In den geprüften Auth-/CSRF-, Gesprächsstart-, Versand-, Lesestatus- und Pagination-Pfaden wurde keine neue blockierende Vertragsabweichung gefunden. Das ist keine Aussage über Fehlerfreiheit des gesamten Projekts. Es wurde kein Anwendungscode verändert.
- **Die reale Prüfung 13.3 A mit zwei unabhängigen Browser-Sessions wurde vom Entwickler vollständig als erfolgreich bestätigt.** Nachrichtenfluss, Ungelesen-Zähler, sichtbarer Lesestatus nach manueller Aktualisierung, Wiederöffnung, Persistenz nach Reload und erneuter Versand nach Ab-/Anmeldung sind damit laut Rückmeldung abgenommen. Die übrigen Browserfälle, insbesondere Mehrseiten-Pagination und Scrollposition, sind noch offen (13.3 B). Keine eigene Browserausführung oder neue Testberichte in dieser Runde.
- Schritt 14.1 ist in der aktuellen Quellcodebasis implementiert; der Entwickler meldet den lokalen Ablauf als erfolgreich. `compose.smoke.yaml`, beide Dockerfiles, beide Dockerignore-Dateien und `frontend/nginx.conf` sind vorhanden. `.env.smoke` war im ZIP noch leer; die nachträgliche lokale Korrektur und der erfolgreiche Start wurden gemeldet. Keine aktuellen Secrets oder eigenen Laufzeitnachweise übernommen.
- Historische erfolgreiche Teststaende: 253 und zuletzt 255 Backend-Tests. Die ersten 15.2-B-Laeufe mit 260 Tests hatten 94 bzw. 1 Failure; der aktuelle Archivlauf ist mit 260/260 erfolgreich. Kein neuer eigener Maven-, npm- oder Docker-Build in dieser Runde.
- 14.2 A: beide Images erfolgreich gebaut; nach einem IP-Konflikt zwischen Backend und Caddy wurde die IPAM-Konfiguration lokal korrigiert (dynamischer Pool `172.30.82.128/25`, feste Caddy-IP `172.30.82.2`, Gateway `.1`). Anschließender Start aller drei Container, Caddy `Valid configuration`, Spring-Start mit `prod,docker-tls` sowie neun validierte Flyway-Migrationen und HTTPS-GET `/api/kategorien` mit HTTP 200 sind im übermittelten Log belegt. Windows-Schannel benötigte für die lokale CA `--ssl-revoke-best-effort` zusammen mit `--cacert`; keine Abschaltung der Zertifikatsprüfung. Der lokale Root wurde laut Log im CurrentUser-Trust-Store installiert. Die zuvor übermittelten Forwarded-Header-Anfragen scheiterten zunächst vor HTTP an der Revocation-Prüfung. In der jüngsten Nachricht meldet der Entwickler alle Tests erfolgreich; 14.2 A gilt damit als lokal abgenommen laut Entwickler. Keine neuen Einzelprotokolle, kein unabhängig geprüfter späterer IP-Logvergleich oder Nachweis der Root-Entfernung. Vor weiterem Einsatz temporär vertraute lokale CA entfernen, sofern noch vorhanden. Die echte öffentliche Proxy-/DNS-/ACME-Abnahme bleibt separat erforderlich.
- Keine neue Anwendungsdependency, kein Java-/TypeScript-Anwendungscode, kein Backend-Endpoint und keine Migration in 14.1. Kein Polling/WebSocket und keine öffentliche Produktionsfreigabe. Auch B.1 ändert keinen Anwendungscode; Serverkauf, SSH-Verbindung und Docker-Installation sind noch nicht durchgeführt oder verifiziert.

Dokumentationsbasis: vollstaendige zuletzt gelieferte Dokumente (enthalten zusaetzlich die historische Testkorrektur und Frontend-Anleitung), abgeglichen mit den aelteren Dokumenten im aktuellen Archiv, dem gelesenen Quellcode, Testberichten und Entwicklerbestaetigungen; historische Abschnitte bleiben erhalten. Lokale Änderungen nach der letzten Übermittlung sind nicht unabhängig geprüft. Tests, statischer Review und reale Browserabnahme werden getrennt dokumentiert. Keine Secrets aus lokalen Konfigurationen in die Dokumentation übernommen.

---

## Wichtige Architekturentscheidungen
- Portfolio-Ziel ab 2026-12-16: lokal reproduzierbarer, getesteter Monolith mit professioneller Dokumentation; kein VPS-Kauf, keine Domain, keine öffentliche Webbereitstellung. GitHub-Repository/Release nach Secret- und Sicherheitsreview. CI für Tests und Builds, keine automatische öffentliche Auslieferung.
- 15.1 (implementiert, Abnahme und Commit laut Entwickler): beide Anzeigenlisten-DTOs um `anzeigentyp` (bestehender Enum) erweitern; derselbe Typ steht bereits im Entity `Anzeige`. `AnzeigeCard` liest ihn aus der Listen-Response und ruft `useAnzeige` nicht mehr auf. Keine zusätzliche Repository-Abfrage, keine Migration, keine Änderung an Sichtbarkeit oder Status. Bei sechs Karten und kaltem Detailcache entfallen sechs HTTP-Detailabrufe; keine gemessene Latenzaussage.
- Änderungen an bestehenden Anzeigen verwenden PESSIMISTIC_WRITE zur Vermeidung konkurrierender
  Zustandsänderungen.
- Architektur: Modularer Monolith
- Backend: Java + Spring Boot
- Build-System: Maven
- Datenbank: PostgreSQL
- Datenbankmigrationen: Flyway
- Persistenz: Spring Data JPA
- Security: Spring Security
- Authentifizierung: Session-basiert
- API-Stil: REST
- Package-Struktur: Package by Feature
- Lokale Datenbank: Docker Compose
- Schritt 14.1 (implementiert, Erfolg laut Entwickler): getrennte Docker-Multi-Stage-Builds; Java-25-JDK mit Maven Wrapper baut das JAR, Java-25-JRE führt es ohne Root aus. Node 24 baut das React-Frontend anhand des Lockfiles, unprivilegiertes Nginx liefert die statischen Dateien aus und leitet `/api/` unverändert weiter. Lokale HTTP-Smoke-Umgebung `edameh-smoke` mit separatem PostgreSQL-17-Volume, keine veröffentlichten Backend-/Datenbankports. Ausschließlich `127.0.0.1:8088:8088` veröffentlicht; Docker Engine >= 28 vorausgesetzt. Produktionsprofil nur per Compose für den lokalen HTTP-Test überschreiben (`SERVER_ADDRESS=0.0.0.0`, `SERVER_SERVLET_SESSION_COOKIE_SECURE=false`, `SERVER_FORWARD_HEADERS_STRATEGY=none`); öffentliche Produktionskonfiguration bleibt unverändert. Forwarded-Header werden im lokalen Proxy entfernt; echtes Client-IP-Handling und TLS folgen separat.
- Schritt 14.2 A (implementiert; Erfolg laut Entwickler, Teilnachweise durch Laufzeitlogs): separate TLS-Runtime `tls-runtime` im bestehenden Frontend-Dockerfile, Caddy 2.11.9 Alpine als statischer SPA-Server und einziger TLS-/API-Reverse-Proxy. Der letzte Nginx-Stage `runtime` bleibt Standard für `compose.smoke.yaml`; bestehende Smoke-/Entwicklungsdaten bleiben unangetastet. Caddy nutzt UID/GID 10002 und eigene persistente Volumes `/data` und `/config`. Lokales Compose-Projekt `edameh-tls`, ausschließlich `127.0.0.1:8443:8443`; Domain `devco.localhost`, interne CA nur für lokalen Test. Keine öffentliche CA-/DNS-/ACME-Abnahme in A.
- `prod,docker-tls` erhält Secure-Cookies und native Forwarded-Verarbeitung; Zusatzprofil bindet Backend an `0.0.0.0` und vertraut nur `172.30.82.2/32` (feste Caddy-IP im Netz `172.30.82.0/24`). Die IP und Subnetz müssen zusammenpassen und dürfen nicht mit anderen Netzen kollidieren. Nach dem beobachteten Adresskonflikt muss die lokal korrigierte IPAM-Konfiguration den dynamischen Pool `172.30.82.128/25` von der festen Caddy-IP `.2` trennen (Gateway `.1`); noch nicht in einem neueren Archiv überprüft. Caddy setzt X-Forwarded-For/Proto/Host aus tatsächlicher Verbindung, verwirft eingehende untrusted Werte, entfernt Forwarded/X-Forwarded-By und überschreibt X-Forwarded-Port mit 8443 (öffentlich später 443). Kein CDN oder vorgelagerter Proxy ohne neue Vertrauensprüfung. Backend und DB ohne Host-Port. Nur lokale Diagnose des Tomcat-Accesslogs ohne Query, Cookie, Body oder Token; vor öffentlichem Betrieb entfernen/Datenschutz und Aufbewahrung festlegen.
- Caddyfile: API-Pfad ohne Umschreibung, Request-Body-Limit 64 KiB, exakte API-Wurzel und fehlende Assets liefern 404, SPA-Fallback mit no-store; Admin-API abgeschaltet. Der lokale Test nutzt separate DB-Zugangsdaten aus ignorierter `.env.tls`. Noch keine getrennten DB-Rollen oder produktive Secrets; keine echten Nutzerdaten. Öffentliche Freigabe erfordert DNS/ACME, HTTP-Weiterleitung, Firewall und weitere Release-Gates.
- Integrationstests: MockMvc mit Testcontainers/PostgreSQL 17, `@ActiveProfiles("test")` über `de.devco.auth.AbstractPostgresIntegrationTest` und `@DynamicPropertySource`; keine Verwendung der Entwicklungsdatenbank für die migrierten Tests

- Neue Unterhaltungen und ihre erste Nachricht werden atomar gespeichert; V7 bereinigt alte leere Unterhaltungen. Die Mindestanzahl von Nachrichten wird auf Service-Ebene durchgesetzt.
- Die Unterhaltungsübersicht verwendet eine SQL-Projektion mit `JOIN LATERAL` und stabiler Sortierung; V6 stellt passende Indizes bereit.
- `UnterhaltungZugriffService` zentralisiert die Autorisierung. `Propagation.MANDATORY` erzwingt eine bestehende Transaktion; `Unterhaltung.istTeilnehmer()` kapselt die Teilnehmerprüfung. Jeder private Nachrichten-Endpoint prüft den Zugriff eigenständig.
- Nachrichtenabruf: `PageRequest`, `EntityGraph(attributePaths = "absender")`, Offset-Pagination, absteigende Seitenauswahl und chronologische Ausgabe innerhalb der Seite.
- Nachrichtenversand: `NachrichtEingabeRequest` wird wiederverwendet; ein atomarer nativer UPDATE mit PostgreSQL `GREATEST` aktualisiert die letzte Aktivität in derselben Transaktion. Der Versand ist nicht idempotent. Der Bulk-UPDATE aktualisiert bereits geladene Entities im Persistence Context nicht automatisch.
- Lesestatus: JPQL-Bulk-UPDATE im `NachrichtRepository` für ungelesene Nachrichten des anderen Teilnehmers, `@Transactional` im `NachrichtService`, Autorisierung über `UnterhaltungZugriffService.ladeUnterhaltungFuerTeilnehmer()`. Keine Nachricht-Entities werden für die Änderung geladen; der partielle Index aus V6 unterstützt den Filter. Der Aktivitätszeitpunkt bleibt unverändert. Keine automatische Cache-Bereinigung notwendig, solange die Operation keine Nachricht-Entities lädt oder danach weiterverwendet.

- Security-Review 12.1 (implementiert und getestet): wiederverwendbare Jakarta-Constraint `@Utf8MaxBytes(72)` für Passwortfelder; UTF-8-Byteprüfung statt einer alleinigen Zeichenzahlgrenze. `AnmeldungService` erzeugt einmalig einen Dummy-BCrypt-Hash und prüft auch bei unbekannter E-Mail genau einmal das eingegebene Passwort. Keine künstliche Wartezeit und keine Aussage über exakt konstante Laufzeit.

- Anzeigenlisten: `EntityGraph` lädt Eigentümer und Kategorie; `@BatchSize(50)` auf `technologien` und `arbeitsweisen` bleibt erhalten. Keine ungeprüfte Erweiterung des paginierten Fetch-Plans um Collection-Fetch-Joins.
- Review 12.2 (in ZIP 10 implementiert und getestet): `spring.jpa.open-in-view=false` und `hibernate.query.fail_on_pagination_over_collection_fetch=true` in der gemeinsamen Konfiguration. DTO-Mapping bleibt innerhalb der Service-Transaktionen.
- Review 12.2 (in ZIP 10 implementiert und getestet): V8 mit `idx_anzeigen_status_erstellt_nicht_geloescht` auf `(status, erstellt_am DESC, id DESC)` und `idx_anzeigen_eigentuemer_erstellt_nicht_geloescht` auf `(eigentuemer_id, erstellt_am DESC, id DESC)`, jeweils `WHERE geloescht_am IS NULL`. Query-Pläne und tatsächliche Laufzeitverbesserungen sind noch nicht gemessen.
- Review 12.2 (in ZIP 10 implementiert und getestet): Hibernate-Statistik nur im Query-Regressionstest aktivieren. Für die Anzeige-Listen erwartetes Budget von höchstens sechs vorbereiteten Hibernate-Statements bei einer Seite mit zwölf Anzeigen; Testdaten vorher separat committen. Kein globaler Statistikmodus in Produktion.
- Review 12.3 (implementiert): Basiskonfiguration mit Schema-Validierung, Flyway, OSIV aus, Session-Timeout 30 Minuten Inaktivität, HttpOnly-Session-Cookie, SameSite=Lax, Cookie-only-Tracking und `spring.web.error.*` ohne interne Fehlerdetails (Spring Boot 4.1).
- `application-local.properties` liegt außerhalb von `src/main/resources` unter `backend/config/` (Arbeitsverzeichnis `backend`, aktives Profil `local`); bleibt ignoriert. JAR nach `clean package` auf versehentlich enthaltene lokale Konfiguration/Secrets prüfen. `prod` liest Datenbankzugänge ausschließlich aus extern gesetzten Umgebungsvariablen; keine produktiven Secrets in Git oder Vite-Variablen.
- Review 12.3 (Konfiguration implementiert; Deployment-Ziel): gleicher HTTPS-Origin für UI und API, einzelner Backend-Prozess, Bind-Adresse 127.0.0.1, vertrauenswürdiger Reverse Proxy auf demselben Host, `server.forward-headers-strategy=native` (Boot 4.1), ausschließlich explizit vertraute Proxy-Adresse, Forwarded-Header am Proxy überschreiben; echte TLS-/Proxy-Abnahme bleibt offen. CORS-Allowlist konfigurierbar. Seit 12.4 ist die Basis-Allowlist leer, Localhost bleibt im lokalen Profil erlaubt. Beide Cookies sind im Profil `prod` Secure, CSRF-Cookie bleibt HttpOnly=false.
- Review 12.3 (implementiert und getestet): `AuthRateLimiter` als Singleton-Bean, synchronisierte Sliding-Window-Reservierung (60 s) über Deque und getrennte IP-/E-Mail-Maps, globale Obergrenze begrenzt den Speicher. `LongSupplier`/`System.nanoTime` für monotone Zeit und deterministische Tests. Anmeldung und Registrierung teilen Budgets (10 pro IP, 5 pro normalisierter E-Mail, 120 global je Instanz, konfigurierbar); alle zugelassenen gültigen Versuche zählen. Abgelaufene Einträge werden beim nächsten Versuch entfernt. Keine Passwörter im Limiter. Nicht im Standard-Testprofil aktiv, explizite Aktivierung in Rate-Limit-Tests.
- Review 12.3 (implementiert und getestet): Controller prüfen Rate Limiting nach CSRF und Bean Validation, vor DB-/BCrypt-Service. `ZuVieleAuthAnfragenException` wird durch `GlobalExceptionHandler` in 429 `RATE_LIMIT_EXCEEDED` mit `Retry-After: 60` und generischem Text übersetzt. Keine neue Dependency oder Flyway-Migration. Einzelinstanz-Lösung, Neustart leert Zähler; kein vollständiger DDoS-Schutz.

- Review 12.4 (implementiert und getestet): Spring Boot 4.1.3 beibehalten; gezielte BOM-Property-Overrides `hibernate.version=7.4.18.Final` (CVE-2026-133442; betroffener HQL-JSON-/MySQL-/MariaDB-Pfad im Projekt nicht festgestellt) und `tomcat.version=11.0.29` (mehrere in 11.0.29 behobene Schwachstellen). Keine Tomcat-Cluster-/Tribes-Konfiguration im geprüften Quellcode. Overrides nach einem späteren Boot-Update erneut bewerten. Vollständiger Dependency-Scan bleibt erforderlich.
- Review 12.4 (implementiert und getestet): `SecurityFilterChain` erhält explizit den vorhandenen `UrlBasedCorsConfigurationSource`; `Retry-After` wird exponiert. Basiskonfiguration ohne erlaubte Fremd-Origins, `local` mit Localhost. Positiver und negativer Preflight sowie 429-Header bei erlaubtem Origin sind durch Integrationstests abgedeckt.
- Review 12.4 (implementiert und getestet): `V9__strengthen_data_integrity.sql` setzt `anzeigen.projektstand` auf NOT NULL und ersetzt den einfachen Anzeigen-Fremdschlüssel der Unterhaltungen durch den zusammengesetzten Fremdschlüssel `(anzeige_id, eigentuemer_id)` auf `anzeigen(id, eigentuemer_id)` mit dafür erforderlicher UNIQUE-Constraint. Vorher Bestandsdaten prüfen; keine automatische Korrektur oder Löschung. V1–V8 bleiben unverändert.
- Review 12.4 (implementiert und getestet): `UnterhaltungTestdaten` im Testquellcode erzeugt Unterhaltung und erste Nachricht innerhalb der bestehenden Testtransaktion. Drei tatsächlich leere Fixture-Pfade in `AnzeigeDetailsIntegrationTest`, `AnzeigeBearbeitenIntegrationTest` und `EigenesProfilIntegrationTest` wurden ersetzt. `AnzeigeSchliessenIntegrationTest` und `AnzeigeLoeschenIntegerationTest` legen bereits unmittelbar danach eine erste Nachricht an; nicht doppelt ergänzen. Die Mindestanzahl von Nachrichten und die Absender-Teilnehmer-Regel bleiben auf Service-/Domain-Ebene abgesichert; V9 allein erzwingt sie nicht.

- Integration 13.1: Same-Origin-Vite-Proxy, `credentials: include`, CSRF-Rohwert aus dem lesbaren Cookie statt maskiertem JSON-Token, Single Flight für gleichzeitig laufende Tokenabrufe. HTTP-Fehler werden normalisiert; HTTP-4xx-Queries und Mutationen werden nicht automatisch wiederholt. Login/Logout und Session-Ablauf leeren den Query-Cache.
- Integration 13.2 (implementiert; automatisierte Tests bestätigt, Browserabnahme offen): `useMessages` mit `useInfiniteQuery`, Cache-Key `['nachrichten', id]`, `initialPageParam=0`, `staleTime=0`, weitere Seiten anhand von `totalPages`. Chronologische Darstellung durch umgekehrte Seitenreihenfolge und Map nach Nachrichten-ID; Original-Cache nicht mutieren. Neuere Seiten ersetzen bei Überlappungen die Nachrichtendaten. Scrollposition beim Voranstellen älterer Seiten erhalten; bei Öffnen bzw. eigenem Versand zum Ende scrollen. Kein automatischer Nachrichten-Polling-Mechanismus.
- Integration 13.2 (implementiert; automatisierte Tests bestätigt, Browserabnahme offen): Lesestatus-PATCH erst nach erfolgreicher Teilnehmerprüfung und Laden der Nachrichten; eingehende ungelesene Nachrichten oder Ungelesen-Zähler im Postfach auswerten. `useRef` verhindert Wiederholung desselben Snapshot-Versuchs, auch bei erneutem Rendern; manueller Wiederholungsbutton bei Fehler. Nach PATCH/POST beide Cache-Keys exakt invalidieren, tatsächliche Serverwerte laden. Vorhandene Historie bei normalen Ladefehlern behalten, bei 401/403/404 ausblenden. Manuelle Aktualisierung lädt Postfach und bereits geladene Nachrichtenseiten; Ladebutton während laufender Requests sperren.

---
## Umgesetzte Backend-Module und Authentifizierungsfluss (Stand 2026-12-14)

- `de.devco.auth.controller`: `RegistrierungController` (`POST /api/registrierung`), `AnmeldungController` (`POST /api/anmeldung`), `AbmeldungController` (`POST /api/abmeldung`) und `CsrfController` (`GET /api/csrf`).
- `de.devco.auth.dto`: `RegistrierungRequest`, `AnmeldungRequest`, `CsrfResponse`; `de.devco.benutzer.dto.BenutzerResponse` ist das sichere API-Ausgabeformat ohne Passwort/Hash.
- `RegistrierungService.registrierung(...)`: prüft Passwortbestätigung und bestehende E-Mail, kodiert das Passwort mit BCrypt und speichert `Benutzer` sowie ein leeres `Profil` in einer Transaktion.
- `AnmeldungService.anmelden(...)`: sucht den vorhandenen Benutzer über `BenutzerRepository.findByeMailIgnoreCase(...)`, validiert das Passwort per `PasswordEncoder.matches(...)` (bei unbekannter E-Mail gegen einen einmalig erzeugten Dummy-Hash) und liefert nur für einen realen, berechtigten Benutzer einen sicheren Benutzer-DTO; der eigentliche Session-Aufbau erfolgt danach im Controller.
- `SessionAnmeldungService.anmelden(...)`: erstellt/rotiert die Session-ID, setzt `AngemeldeterBenutzer(id)` als Authentifizierungsidentität, speichert den `SecurityContext` über `HttpSessionSecurityContextRepository` und erneuert den CSRF-Token. Wird nach Registrierung und normaler Anmeldung wiederverwendet.
- `SessionAbmeldungService.abmelden(...)`: verwendet `CsrfLogoutHandler` und `SecurityContextLogoutHandler`, um CSRF-Zustand und Login-Session zu beenden. Kein Löschen von `Benutzer` oder `Profil`.
- `BenutzerController` / `BenutzerService`: `GET /api/benutzer/ich` liest die ID aus dem authentifizierten Principal, lädt den Benutzer über `findById(...)` neu aus der Datenbank und gibt `BenutzerResponse` zurück.
- `SecurityConfig`: `SecurityFilterChain`, öffentliche CSRF-/Registrierungs-/Anmeldungsrouten, sonst Authentifizierung erforderlich; CORS für Vite, `csrf.spa()`, Cookie-CSRF-Repository und Session-SecurityContext-Repository. Form-Login und HTTP Basic deaktiviert.
- `PasswordConfig`: stellt `BCryptPasswordEncoder` als `PasswordEncoder`-Bean bereit.
- `GlobalExceptionHandler` / `ApiFehlerResponse`: einheitliche Fehlerdarstellung für ungültige Eingaben (`400`), doppelte E-Mail (`409`), ungültige Zugangsdaten (`401`), Security-/HTTP-Fehler und Datenbankfehler. Bei `DataIntegrityViolationException` werden SQLSTATE und Constraint-Name geprüft; unbekannte Datenbankfehler werden nicht fälschlich als doppelte E-Mail eingestuft.
- `BenutzerRepository` und `ProfilRepository`: Spring Data JPA; die physische Profiltabelle heißt `profile` und das Package ebenfalls `profile`.
- Flyway V3: Unique-Index `uq_benutzer_email_lower` auf `lower(e_mail)`; frühere Flyway-Dateien bleiben unverändert.
- Tests: `RegistrierungIntegrationTest`, `AnmeldungAbmeldungIntegrationTest`, `RegistrierungFehlerIntegrationTest`, `RegistrierungRollbackIntegrationTest`, `BenutzerEmailUniqueIntegrationTest`, `RegistrierungHttpFehlerIntegrationTest`, `TestDatenbankIntegrationTest` sowie `DevCoApplicationTests` (Context-Start). Dazu gehören Session-/CSRF-Lebenszyklus, Login/Logout, fehlerhafte Eingaben, simuliertes Profil-Speicherproblem mit Transaktions-Rollback, echte PostgreSQL-Unique-Verletzung und HTTP-Fehlerzuordnung.
- Testinfrastruktur: `de.devco.auth.AbstractPostgresIntegrationTest` startet ein PostgreSQL-17-Testcontainer und gibt JDBC-Verbindungsdaten über `@DynamicPropertySource` weiter; `backend/src/test/resources/application-test.properties` aktiviert Flyway und Schema-Validierung. Integrationstests und Context-Test verwenden normalerweise das Testprofil. Ausnahme in Review 12.3: `ProdProfilIntegrationTest` aktiviert absichtlich `prod`, verwendet aber weiterhin ausschließlich die dynamischen Testcontainer-Datenbankzugänge; niemals die Produktionsdatenbank. Historischer Stand (November): 16/16 erfolgreiche Tests nach Anpassung des Context-Tests; der aktuelle bestätigte Stand ist oben dokumentiert.

---

## Verbindliche Quellen

Für die REST-API ist ausschließlich folgende Datei die Source of Truth:

`docs/design/api-contract.md`

Für fachliche Regeln und Datenmodell gelten zusätzlich:

- `docs/design/domaenenmodell.md`
- `docs/design/datenbankentwurf.md`
- `docs/product/mvp.md`
- `docs/product/user-flows.md`

Für das Frontend gelten:

- `docs/design/frontend-vorgaben.md`
- die vorhandenen Wireframes und Mockups

---

## Wichtige fachliche Entscheidungen

### Anzeigen
Anzeigen unterstützen mehrere Arbeitsweisen gleichzeitig.
Eine Anzeige kann `REMOTE`, `VOR_ORT` und/oder `HYBRID` enthalten.
Die Zuordnung wird über `anzeige_arbeitsweisen` gespeichert.
Das API-Feld für Anzeigen heißt `arbeitsweisen`.
- Anzeigen besitzen genau einen Eigentümer.
- neue Anzeigen erhalten den Status `ACTIVE`.
- Mögliche Statuswerte:
  - `ACTIVE`
  - `CLOSED`
- Eigene Anzeigen werden nicht in der öffentlichen Anzeigenliste angezeigt.
- Eigene Anzeigen werden unter „Meine Anzeigen“ verwaltet.
- Details aktiver, nicht gelöschter Anzeigen sind öffentlich sichtbar.
- Details geschlossener, nicht gelöschter Anzeigen sind nur für den Eigentümer und Benutzer sichtbar, die bereits Teilnehmer einer Unterhaltung zu dieser Anzeige sind.
- Soft-gelöschte Anzeigen liefern bei `GET /api/anzeigen/{id}` für alle Benutzer `404 Not Found`.
- Anzeigen werden im MVP per Soft Delete gelöscht.
- Gelöschte Anzeigen verwenden `geloescht_am`.
- Review 12.2 (in ZIP 10 implementiert und getestet): öffentliche und eigene Anzeigenlisten verwenden `page >= 0`, `1 <= size <= 50`, maximalen Offset 2147483647 und stabile Sortierung nach `erstelltAm` und `id` in derselben Richtung. Ungültige Offset-Werte liefern `400 VALIDATION_ERROR` mit `fieldErrors.page`.

### Anzeigentyp

- `UNTERSTUETZUNG_GESUCHT`
- `PROJEKT_GESUCHT`

### Projektstand

- `IDEE_PLANUNG`
- `IN_ENTWICKLUNG`
- `PROTOTYP_VORHANDEN`

### Arbeitsweise

- `REMOTE`
- `VOR_ORT`
- `HYBRID`

### Unterhaltungen

- Eine Unterhaltung gehört zu genau einer Anzeige und besteht aus ihrem Eigentümer und einem Interessenten.
- Pro Anzeige und Interessent darf höchstens eine Unterhaltung existieren (Unique Constraint).
- Der Start-Endpoint `POST /api/anzeigen/{anzeigeId}/unterhaltungen` akzeptiert einen verpflichtenden Nachrichteninhalt. Unterhaltung und erste Nachricht werden in einer Transaktion gespeichert; leere Unterhaltungen sind fachlich unzulässig.
- Der Eigentümer wird aus der Anzeige übernommen; der Interessent stammt aus der Session. Eigene Anzeigen dürfen nicht kontaktiert werden.
- Der Start ist nur für aktive, nicht gelöschte Anzeigen erlaubt; `CLOSED` oder Soft Delete liefert immer `409 ADVERTISEMENT_CLOSED`, auch bei bestehender Unterhaltung.
- Neu: `201 Created`; Wiederverwendung: `200 OK`, ohne zusätzlichen Nachrichtenversand. `PESSIMISTIC_WRITE` auf der Anzeige und die Unique Constraint verhindern doppelte Starts.
- `GET /api/unterhaltungen` liefert nur eigene Unterhaltungen, mit der letzten Nachricht (nie `null`) und Anzahl ungelesener Nachrichten des anderen Teilnehmers. Sortierung nach letzter Nachricht und Unterhaltungs-ID jeweils absteigend.
- `GET /api/unterhaltungen/{id}` prüft die Berechtigung und antwortet bei Erfolg mit `200 OK` ohne Body. Fremde Unterhaltungen liefern `403`, nicht vorhandene `404`.
- Bestehende Unterhaltungen bleiben auch nach Schließen oder Soft Delete der Anzeige zugänglich und werden direkt über die Unterhaltungs-Endpunkte geöffnet.
- Der Abruf verändert weder Nachrichten noch Lesestatus oder Aktivitätszeitpunkt.
- Die Profilstatistik zählt Unterhaltungen über `UnterhaltungRepository`.

### Nachrichten

- Nur Teilnehmer der konkreten Unterhaltung dürfen Nachrichten laden, senden oder den Lesestatus aktualisieren; die Benutzer-ID stammt aus der Session.
- Nachrichten enthalten ausschließlich Text (1–2000 Zeichen nach dem Trimmen), einen Absender, einen serverseitigen Versandzeitpunkt und einen Lesestatus.
- `GET /api/unterhaltungen/{id}/nachrichten`: Standardgröße 50, maximal 100. Seite 0 enthält die neuesten Nachrichten; weitere Seiten ältere Nachrichten. Innerhalb einer Seite ist die Ausgabe chronologisch, bei gleichem Zeitstempel entscheidet die Nachrichten-ID. Ungültige Pagination liefert `400`; außerhalb des Bereichs ist `content` leer.
- Der GET-Endpoint ändert keinen Lesestatus. `PATCH /api/unterhaltungen/{id}/gelesen` markiert alle noch ungelesenen Nachrichten des anderen Teilnehmers in der Unterhaltung, nicht nur die angezeigte Seite. Erfolg: `204 No Content`, auch wenn keine Zeile zu aktualisieren ist. Eigene Nachrichten, andere Unterhaltungen und Aktivitätszeitpunkt bleiben unverändert. Wiederholte Anfragen sind bei unverändertem Nachrichtenbestand idempotent. Der PATCH erfordert Authentifizierung und CSRF; bestehende Unterhaltungen inaktiver Anzeigen bleiben zugänglich.
- `POST /api/unterhaltungen/{id}/nachrichten`: `201 Created` ohne Body, `inhalt` verpflichtend, Absender aus der Session, `gelesen = false`, Zugriff auch bei geschlossener oder gelöschter Anzeige. Kein Anlegen neuer Unterhaltungen.
- Versand und Aktualisierung von `unterhaltungen.aktualisiert_am` erfolgen atomar. `GREATEST` verhindert rückläufige Aktivitätszeitpunkte. Auch beim Start mit erster Nachricht wird die Aktivitätszeit entsprechend aktualisiert.
- Jede erfolgreiche reguläre Send-Anfrage speichert eine Nachricht. Idempotency Keys sind nicht Teil dieses Schrittes.

### Anzeigename und Profilbearbeitung
- Der Anzeigename darf über `PUT /api/profile/ich` als `anzeigename` bearbeitet werden.
- Die Validierung bleibt bei 3–50 Zeichen.
- Der Anzeigename wird weiterhin in `benutzer.anzeigename` gespeichert, nicht in `profile`.
- Ein Profil unterstützt maximal eine bevorzugte Arbeitsweise.
- Anzeigen unterstützen weiterhin mehrere Arbeitsweisen.
- Das API-Feld des Profils heißt arbeitsweise.
- Die Profilstatistik wird dynamisch berechnet.
- Das Mitgliedsdatum stammt aus benutzer. erstellt_am.
- Aktive Anzeigen werden ohne Soft Deletes gezählt.
- Die Anzahl der Unterhaltungen wird über
  das UnterhaltungRepository berechnet.
- PUT (/api/profile/ich) ist implementiert.
- Benutzer und Profil werden atomar innerhalb einer
  gemeinsamen Transaktion aktualisiert.
- Profiländerungen verwenden PESSIMISTIC_WRITE.
- Profile unterstützen maximal 20 Technologien.
- Eine leere Technologieliste ist zulässig.
- Unbekannte und doppelte Technologie-IDs werden abgelehnt.
- Leere optionale Texte werden zu null normalisiert.
- Profillinks sind auf HTTP und HTTPS beschränkt.
- GET /api/profile/{benutzerId} ist implementiert.
- Öffentliche Profile sind ohne Anmeldung abrufbar.
- Persönliche Statistiken und sensible Benutzerdaten
  werden nicht öffentlich ausgegeben.
- Nur der numerische GET-Profilpfad ist öffentlich.
- GET und PUT (/api/profile/ich) bleiben geschützt.
- Fehlende Profile führen zu 404 Not Found.

### Technologien

- Technologien werden zentral gespeichert.
- Anzeigen und Profile können mehrere Technologien besitzen.
- Technologien werden nicht als Freitext gespeichert.

---

## Nicht Teil des MVP

- Microservices
- WebSocket
- Echtzeit-Chat
- Datei-Upload im Chat
- Gruppenchat
- Notification-System
- Profilbild-Upload
- Redis
- Kafka
- Elasticsearch
- Kubernetes
- KI-Matching
- Bezahlsystem

---

## Aktueller Arbeitsschritt

### 19 – README & Dokumentation

- Haupt-README als Einstieg für Bewerbungen mit Funktionsumfang, Architekturdiagramm, Backend-Entscheidungen, Sicherheitsmechanismen, lokalem Start aus einem frischen Clone, Tests/CI und bekannten Grenzen.
- Frontend-README: echter API-Modus als Standard, optionaler MSW-Modus nur im Development, aktuelle Routen und Nachrichtenregeln.
- Vorhandene Produkt-, Domänen-, Datenbank- und API-Dokumente erhalten; B.5/B.6 nicht mehr als geplant kennzeichnen. Historische Nachweise werden nicht als neue Testergebnisse ausgegeben.
- E2E-Abnahme 18 laut Entwickler erfolgreich gemeldet. Einzelne Fallnachweise, Testcommit und endgültige Scan-Reports nachtragen, soweit verfügbar; nicht erfinden. Alte Datei `docs/quality/e2e-abnahme (1).md` durch kanonisches Protokoll ersetzen.
- Screenshots der aktuellen UI mit fiktiven Daten können in `docs/screenshots/` ergänzt werden. Keine erfundenen Screenshots oder Veröffentlichung privater Daten. Für Drittanbieter-Icons und Hero-/Logo-Dateien Herkunft und Nutzungsrechte prüfen; Lizenzentscheidung bleibt offen.
- Nur Dokumentationscommit: `docs: DevCo-README und Projektdokumentation abschliessen`. Anschließend CI und Release-Gates 20; kein öffentliches Hosting.

### 18 – Manuelle End-to-End-Abnahme (laut Entwickler abgenommen)

- Merge `5780a8d` enthält das Abnahmeprotokoll. Der Entwickler meldet alle Tests erfolgreich. Das ursprüngliche Protokoll hatte noch offene Einzelresultate; die aktualisierte Fassung unterscheidet gemeldete Ergebnisse und fehlende Einzelbelege. Testabläufe und Erwartungen bleiben erhalten.
- Abnahmeplan: echte HTTP-/HTTPS-Stacks, drei unabhängige Browser-Kontexte, Auth, Profile, Anzeigen, Filter, Chat, Lesestatus, Ungelesen, Pagination, Zugriffsschutz, Reaktivierung/Soft Delete, Fehlerbehandlung, Session-Wechsel, Persistenz und Responsive Design. Kein zusätzlicher automatisierter Browser-Testframework.

### 17.3 – Anwendungs- und Proxy-Sicherheit (historische Anleitung; Umsetzung im aktuellen Archiv nachgewiesen)

- Grundlage: Archiv vom 20.12.2026 00:40:19, HEAD `411e20e`, Commit `61bc39f` fuer CI-Pinning/Dependabot. 275/275 Backend-Testausfuehrungen in 36 Surefire-XML-Berichten; 13 Vitest-Dateieintraege ohne Failure im Cache, keine Fallzahl oder eigene Testausfuehrung. Lockfile in HEAD und Arbeitskopie identisch; Vite 8.4.4, Vitest/@vitest/mocker 5.1.2, React Router 8.5.5, Zod 4.6.7, cross-spawn 7.1.2, source-map-js 1.3.0, undici 8.14.1, minimatch 11.0.19, semver 6.3.2/7.8.6, ESLint 10.17.0, typescript-eslint 8.76.0 ausserhalb der im vorigen npm-Audit gemeldeten Versionsintervalle. Kein neues Audit und keine abschliessenden Trivy-Berichte im Archiv. 17.2 bleibt hinsichtlich der Scan-Nachweise offen. Korrektur des frueheren JAR-Scans: `trivy rootfs --scanners vuln --pkg-types library --list-all-pkgs --timeout 15m --format json --output ... target/security-dependencies` statt `fs` fuer kopierte JARs; nichtleeres und plausibles Inventar erforderlich.
- Statische Stichproben der Authentifizierung, Session-ID-Rotation, CSRF, Konto-Header, CORS, Eigentums-/Teilnehmerpruefungen, Read-Model-SQL, JPA Criteria, DTO-Eingaben, Transaktions-/Sperrregeln und React-Link-/Textdarstellung. Bestehende Kontrollen erhalten; keine umfassende Penetrationstest- oder Fehlerfreiheitsgarantie. Kein neuer Endpoint, keine Migration und keine neue Dependency. Rate-Limiter gilt fuer Auth und eine Instanz; kein allgemeiner Missbrauchs-/DDoS-Schutz. Aktivitaet durch automatisches Polling kann Session-Inaktivitaetszeit verlaengern; unpaginierte Inbox und weitere Skalierungs-/Produktionsgrenzen bleiben bei spaeterem oeffentlichem Betrieb zu bewerten.
- Konkreter Befund 1: `AnzeigeEingabeRequest.projektlink` bisher mit unbeschraenktem `@URL`, anders als Profil-DTO und `safeLink`. Vorschlag: wie Profil-DTO ausschliesslich HTTP/HTTPS mittels `@URL(regexp = "(?i)https?://[^\\s]+", ...)`, Laengenlimit 500 beibehalten, optionalen leeren/whitespace-Link im kompakten Record-Konstruktor auf null normalisieren, sonst strip. Frontend `optionalUrl` fuer alle drei Linkfelder passend einschranken; weiterhin `safeLink` und `rel=noopener noreferrer` beim Rendern. Kein serverseitiger URL-Abruf und keine Behauptung einer nachgewiesenen XSS-/SSRF-Luecke. Keine Migration oder automatische Aenderung bestehender Links; Altwerte gegebenenfalls beim Bearbeiten korrigieren. Je zwei neue parametrisierte HTTP-Testmethoden in AnzeigeErstellenIntegrationTest und AnzeigeBearbeitenIntegrationTest, je 3 ungueltige und 3 erlaubte Eingaben = 12 neue Testausfuehrungen, Ziel 287 Backend-Tests. Neue Frontend-Datei link-validation.test.ts fuer alle drei Schemafelder; 36 direkte Zod-Assertions in isolierter Kopie mit extrahiertem Originalpaket erfolgreich, kein Vitest-Lauf.
- Konkreter Befund 2: statische SPA-Antworten werden vom Nginx/Caddy ausgeliefert, nicht vom Spring-Security-Filter. Nginx exakte `/index.html`-Location und Caddy SPA-Fallback mit X-Frame-Options DENY, CSP `frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'`, Cache-Control no-store, Referrer-Policy no-referrer und X-Content-Type-Options nosniff (letzte zwei bei Caddy bereits global). Keine strenge script-src-CSP in diesem Schritt; keine Aenderung der API-Proxy-Regeln, keine Behauptung vollstaendiger XSS-Praevention. Smoke-Skript prueft fuenf Header und identische HTML-Antwort fuer `/`, `/nachrichten/1`, `/index.html` in beiden Modi. Bash-Syntax erfolgreich, isolierter Nginx-Test mit synthetischer HTML-Datei und lokalem Ersatz-Upstream erfolgreich fuer alle drei Pfade. Caddy, Docker, Java 25, vollstaendige Vitest-/Lint-/Build-/Runner-Ausfuehrung fehlen in Pruefumgebung. Erstes isoliertes Nginx-Testsetup lieferte 403 wegen Berechtigungen des temporaeren Verzeichnisses; nach Korrektur erfolgreich, keine Aenderung am Projekt dafuer erforderlich.
- Abnahme: gezielte Backend-Tests und kompletter Maven-Testlauf, Frontend-Schematest, npm test/lint/build und erneuter npm-Audit; echte Browserpruefung der Links und Header in beiden lokalen Compose-Stacks, anschliessend alle drei GitHub-CI-Jobs. Vor Release abschliessende 17.2-Berichte und neue Image-Scans bewerten. Commit nach lokaler Abnahme `fix(security): Projektlinks validieren und SPA-Sicherheitsheader setzen`. Keine oeffentliche Produktionsfreigabe.

### 17.2 – Dependency-, Docker-Image- und CI-Supply-Chain-Review (historische Anleitung; Abschlussreports offen)

- Grundlage: letztes direkt gelesenes Archiv `Edameh Projekt(20261219-181833).zip`, unveraendert HEAD `1bf0a069` und 274/274 Surefire-Testausfuehrungen. 16.2 sowie 17.1 laut Entwickler vollstaendig erfolgreich; keine neuen Reports oder aktualisierte Archivkopie. Keine unabhängige Bestaetigung der 275. Testausfuehrung, Gitleaks-Ergebnisse oder nachfolgenden Commits. POM: Spring Boot 4.1.3, Java 25, explizite Overrides Hibernate 7.4.18.Final und Tomcat 11.0.29; Maven Wrapper 3.9.16. npm: Node >=24, React 19.3.0, package-lock.json mit 427 Package-Eintraegen ausser Root, davon 235 mit dev-Markierung (keine Zahl eindeutiger Packages oder Schwachstellen). Keine pauschale Versionsaenderung.
- Lokale Berichte ausserhalb des Repositories unter `%LOCALAPPDATA%/DevCo/security-review/<Zeitstempel>`. Trivy v0.77.0 aus offizieller Release-Seite (Windows-x64), SHA-256 der ZIP gegen offizielle Checksum-Datei abgleichen, lokal ausfuehren. Datenbanken fuer Schwachstellen/JAR-Erkennung aktuell beziehen; kein `--skip-db-update`, kein `--ignore-unfixed`, keine pauschalen Suppressions. Maven: mit Docker fuer bestehende Integrationstests `clean verify`, `dependency:tree` (vollstaendiger Scope), `dependency:copy-dependencies -DincludeScope=test -DoutputDirectory=target/security-dependencies -Dmdep.useRepositoryLayout=true` (test umfasst alle Scopes; keine Ausfuehrung der kopierten JARs). Trivy `rootfs --scanners vuln --pkg-types library --list-all-pkgs --timeout 15m --format json --output ... target/security-dependencies` (Korrektur vom 20.12.2026: `fs` erkannte keine JAR-Dateien); JSON-Package-Inventar gegen Dependency-Tree pruefen, Findings per `trivy convert --format table --scanners vuln` anzeigen. JAR-Erkennung kann unvollstaendig sein; Maven Build-Plugin-Abhaengigkeiten sind nicht vollstaendig abgedeckt. Kein NVD-API-Key, kein dauerhaft gebundener Maven-Scan-Plugin. npm: `npm ci --include=dev --include=optional`, `npm audit --json` und `npm audit --omit=dev --json`; Audit-Metadaten/Fehler explizit unterscheiden, `npm explain <paket>` fuer Herkunft; kein `npm audit fix --force`.
- Docker: lokale Review-Tags `devco-backend:security-review`, `devco-frontend:security-review-http`, `devco-frontend:security-review-tls` mit `docker build --pull` und vorhandenen Dockerfiles/Targets `runtime` bzw. `tls-runtime` bauen. Postgres 17, Testcontainers-Image postgres:17-alpine und Build-Basisimages eclipse-temurin:25-jdk-noble, node:24-bookworm-slim ebenfalls frisch ziehen und pruefen. Kein Compose-Start, kein DB-Volume-Zugriff, kein Prune. Trivy `image --image-src docker --scanners vuln --list-all-pkgs --format json`, bei Windows-Daemonzugriffsproblem `docker image save` und `trivy image --input ...`; lokale Image-IDs/RepoDigests und Scanergebnisse erfassen. Build- und Runtime-Images sind nicht automatisch identisch mit spaeteren CI-Artefakten, solange bewegliche Base-Tags genutzt werden; keine pauschale Digest-Pinning-Aenderung in dieser Runde, konkreten Release-Stand erneut pruefen. Keine Garantie fuer alle Build-Werkzeuge oder gebuendelte Frontend-Artefakte.
- Findings pro Paket/CVE, Version, Scope, Fix-Version, Erreichbarkeit/Betroffenheit und Massnahme beurteilen. HIGH/CRITICAL vor Release beheben oder nachvollziehbar und eng begrenzt bewerten; keine offenen unbewerteten Findings. Auch MEDIUM/LOW und nicht fixbare Findings pruefen, keine Ignorierung allein aufgrund fehlenden Fixes. Bei Versionsaenderung Spring Boot BOM bevorzugen, bestehende Overrides nicht blind entfernen/erhoehen; kompatible gezielte Updates, komplette Tests/Builds/Docker-Smoke-Tests und erneute Scans. Scanfehler oder leeres/unplausibles Inventar nicht als Sicherheitsfreigabe auslegen. Reports lokal privat halten.
- CI: alle Vorkommen der vier direkten Actions in `.github/workflows/ci.yml` (checkout@v7, setup-java@v6, setup-node@v7, upload-artifact@v7, einschliesslich des nachtraeglich ergaenzten Docker-Jobs) durch die vollen 40-stelligen Commit-SHAs aus dem letzten erfolgreichen Runner-Log ersetzen, Ursprung in den offiziellen `actions/*` Repositories verifizieren. Alternativ aktuelle offizielle Tag-Aufloesung per `git ls-remote` mit peeled annotated tags, gegen erfolgreich verwendete Version bzw. offizielle Release-Notizen pruefen. Keine erfundenen SHAs, keine Aenderung der Jobs, read-only permissions und persist-credentials:false bleiben. SHA-Pinning schuetzt nicht alle Inputs/Transitivitaet. GitHub-Enterprise-Workflow-Lockfile nicht vorausgesetzt.
- Neue `.github/dependabot.yml` Version 2: woechentliche Versionspruefung maven /backend, npm /frontend, docker /backend und /frontend, docker-compose / sowie github-actions /, je max. zwei offene Versionsupdate-PRs. Dependency graph, Dependabot alerts und security updates in Repo-Einstellungen aktivieren, sofern verfuegbar. Keine automatische PR-Zusammenfuehrung, keine blinden Updates. Keine neue kostenpflichtige Security-Funktion erforderlich. Die eigentliche Scan-Abnahme bleibt explizit manuell; noch kein neuer verpflichtender Vulnerability-Gate in CI, bevor Baseline und Umgang mit Findings bewertet sind.
- Gezielter Commit `chore(security): CI-Actions fixieren und Dependabot einrichten` inklusive aktualisierter Dokumente nach gepruefter Konfiguration. Alle drei CI-Jobs erneut erfolgreich, danach 17.3. Keine geaenderten Java-/React-Anwendungsdateien, HTTP-Vertraege, Migrationen oder Deployment. Scanner und Docker in Pruefumgebung nicht ausgefuehrt (Docker nicht verfuegbar, Java 21/Node 22 statt Projektversionen); keine Aussage, dass keine CVEs existieren. Offizielle Dokumentation fuer Maven-Dependency-Plugin, Trivy, npm audit, GitHub SHA-Pinning und Dependabot geprueft.

### 17.1 – Secret-Scan und Repository-Sicherheit (historische Anleitung; laut Entwickler abgenommen)

- Grundlage: letztes direkt gelesenes Archiv vom 19.12.2026 18:18:33, Git-HEAD `1bf0a069`, 43 erreichbare Commits, 579 erreichbare unterschiedliche Blob-Objekte, davon 11 binaer und bei der Textpruefung uebersprungen; 241 getrackte Dateien. Kein neuer Stand nach 16.2. Der erste 16.2-Runner-Log zeigt den Downloadfehler beim Maven Wrapper 3.9.16; der Entwickler meldet erfolgreichen erneuten Lauf ohne Codeaenderung. Keine Retry-Aenderung am Dockerfile erforderlich. Der erwartete 275. Backend-Test bleibt ohne neuen Quellstand/Report nicht separat nachgewiesen.
- Statische Historienpruefung in einer isolierten Archivkopie: alle lokal erreichbaren Refs auf typische Secret-Dateinamen und Textmuster fuer Private Keys, GitHub-/AWS-/Slack-/OpenAI-Tokens, JWT und Zugangsdaten in URLs geprueft. Keine Treffer dieser spezifischen Muster. Vier lokale Credential-Einstellungen (nur Werte intern verglichen, nicht ausgegeben) hatten keinen exakten Werttreffer in den geprueften Historientexten. Generische Credential-Zuweisungen lieferten Kandidaten u. a. in Beispielen, Testdaten und Konfiguration. Dies ist kein vollstaendiger Secret-Scan: keine Binaer-, Entropie-, Provider-Validitaets- oder Remote-Ref-Pruefung; keine Aussage ueber nicht erreichbare Objekte oder neue Commits. Lokale `.env`, `.env.smoke`, `.env.tls`, `backend/config/application-local.properties`, `frontend/.env.development.local` sind vorhanden, aber nicht getrackt. Nur `.env.example` und `frontend/.env.example` in der Historie unter diesen typischen Namen.
- Nachbesserung: `.gitignore` und beide `.dockerignore` um `.envrc`, private Schluessel-/Keystore-Dateien (`*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.jks`, `*.keystore`, `id_rsa`, `id_ed25519`) sowie lokale Sicherungen/Archive (`*.dump`, `*.backup`, `*.sql.gz`, `*.zip`) ergaenzen; Docker-Muster rekursiv (`**/`). Keine pauschale Ignorierung von SQL-Migrationen oder Beispieldateien im Git. Vorhandene Ignore-Regeln erhalten; Ignore-Regeln entfernen keine bereits getrackten Dateien oder Historieneintraege. Statisch in Archivkopie mit `git check-ignore` geprueft, Beispiele und Migrationen bleiben versionierbar.
- Konkreter Konfigurationsbefund: Entwicklungs-`compose.yaml` publiziert PostgreSQL mit `5433:5432` standardmaessig auf allen Host-Interfaces. Aenderung ausschliesslich auf `127.0.0.1:5433:5432`; benanntes Volume unveraendert. Lokale JDBC-URL nutzt bereits Loopback. Smoke/TLS-Compose-Dateien bleiben unveraendert. YAML statisch geparst, Port- und Volume-Mapping geprueft. Lokal `docker compose config --quiet`, `docker compose up -d postgres`, `docker port devco-postgres 5432/tcp`, `Test-NetConnection 127.0.0.1 -Port 5433`, lokales Backend/DB-Verbindung pruefen. Kein `down -v`, keine Datenbankloeschung. Docker-Version >=28 empfohlen wegen aelterer Loopback-Publishing-Einschraenkungen; lokale Pruefung noch offen.
- Verpflichtende lokale Nachpruefung: Git-Status/Trackliste kontrollieren, `git fetch --all --tags`, sicherstellen dass Repository nicht shallow ist, `git rev-list --all --count`; Gitleaks v8.30.1 offizielles GHCR-Image lokal ziehen und mit read-only Bind-Mount, `--network none`, Git safe.directory auf `/repo`, `git --log-opts="--all --full-history" --redact=100 /repo` ausfuehren. Ausgaben auf tatsaechlich gescannte Commits und Exitcode pruefen; 0 gescannte Commits ist kein Erfolg. Keine Secrets in Chat oder Reports kopieren. Treffer einzeln bewerten; echte Zugangsdaten zuerst sperren/rotieren, Historienbereinigung nur nach gezielter Analyse. Kein blindes Force-Push, keine pauschalen Ausnahmen. Kein Gitleaks-Binary/Docker in Pruefumgebung; Spezialscan noch nicht ausgefuehrt. Nicht eingecheckte Daten separat privat behandeln, keine lokalen Archive mit .git, Secrets oder DB-Daten an Bewerbungsunterlagen anhaengen.
- Bestehende CI-Sicherheitsmerkmale: `contents: read`, Checkout ohne persistierte Credentials. GitHub-Action-SHA-Pinning und Dependency-/Image-SCA folgen in 17.2. Kein neuer Workflow, Endpoint, Java-/TypeScript-Code, DB-Migration oder HTTP-Vertrag in 17.1. Anleitung im Chat, keine produktiven Dateien geaendert. Nach lokaler Abnahme gezielt .gitignore, beide .dockerignore, compose.yaml und die beiden Dokumente stagen; Commit `chore(security): lokale Geheimnisse und Datenbankzugriff absichern`; Push in privates Repository, CI erneut pruefen. Keine Produktionsfreigabe.

### 16.2 – Docker Build und Smoke-Tests in CI (historische Anleitung; laut Entwickler abgenommen)

- Neue direkt gelesene Basis: Archiv `Edameh Projekt(20261219-181833).zip`, HEAD-Reflog `1bf0a069d5b0f70a9dbff065f147f07928e4a60b` (CI), B.6-Commit `0bad5992495898129d1119bbc96c508f020a4769`. 36 Surefire-XML-Berichte: 274 Tests/0 Failures/0 Errors/0 Skipped. `AnzeigeSchliessenIntegrationTest` meldet 15, `EigeneUnterhaltungenIntegrationTest` 14 Testausfuehrungen. Die geplante Methode `reaktivierenEinerAktivenAnzeigeIstIdempotent` fehlt im aktuellen Quellcode; vor 16.2 in der vorhandenen Anzeigen-Testklasse ergaenzen, vorhandenen `reaktivieren`-Helper und `ladeNeu()` verwenden, ACTIVE und unveraenderte Zeitstempel pruefen. Erwartet nach Ergaenzung 275 Backend-Testausfuehrungen, noch nicht nachgewiesen. Separater Commit `test(anzeigen): Idempotenz der Reaktivierung absichern`. Keine Aenderung der fachlichen Anwendungslogik.
- Vorhandene `compose.smoke.yaml`, `compose.tls.yaml`, Dockerfiles, Nginx- und Caddy-Konfiguration unveraendert wiederverwenden. HTTP: nur Loopback-Port 8088, Nginx-Runtime, Profil prod mit bewusst nur fuer HTTP-Test deaktiviertem Secure-Cookie/Forwarded-Vertrauen. HTTPS: Loopback-Port 8443, Caddy-Runtime `tls-runtime`, Profil prod,docker-tls; IPAM-Korrektur ist im neuen Archiv vorhanden (Caddy .2, dynamischer Pool .128/25). PostgreSQL und Spring Boot haben in beiden Stacks keine Host-Portfreigabe. Kein VPS, keine Domain oder oeffentliche Registry.
- Neues Skript `scripts/ci-smoke.sh` (Bash, LF, deutscher Kommentarstil), nur fuer GitHub Actions (`GITHUB_ACTIONS=true`), Parameter `http` oder `tls`. Eigener Compose-Projektname `devco-ci-${GITHUB_RUN_ID}-${GITHUB_RUN_ATTEMPT}-${modus}` und privates temporaeres Verzeichnis (`umask 077`, `mktemp -d`); generierte Test-DB-Zugangsdaten aus `openssl rand`, explizites `--env-file`, keine lokalen Secrets, keine GitHub Secrets fuer diese synthetischen Testdaten. `compose config --quiet`, `compose build`, `compose up -d --no-build --wait --wait-timeout 240`, `compose ps`. HTTP-Healthcheck vorhanden; TLS hat keinen Frontend-Healthcheck, deshalb in beiden Modi zusaetzlich begrenzte GET-Readiness-Schleife. TLS-Rootzertifikat aus dem eigenen Container nach `/data/caddy/pki/authorities/local/root.crt` (Quellpfad) per `compose cp` in temporaeren Ordner kopieren; nur `curl --cacert ... --resolve devco.localhost:8443:127.0.0.1`, kein `-k`, kein Trust-Store-Import, kein Private Key kopieren. Requests ohne externen Proxy (`--noproxy '*'`).
- Gemeinsamer Smoke-Ablauf mit curl, jq, awk, grep und cmp: exakte Statuscodes, Root-HTML mit React-Root, direkte `/nachrichten/1`-Route liefert identisches SPA-HTML (kein Browser-/JavaScript-E2E-Nachweis), echtes JavaScript-Asset aus HTML mit JS-Content-Type, fehlendes Asset und `/api` 404. Kategorien 200 nichtleeres Array, Anzeigen 200 Page-Content-Array, Gast `GET /api/benutzer/ich` und `GET /api/unterhaltungen/ungelesen` 401. Registrierung ohne CSRF 403, frischer CSRF-Cookie und Registrierung mit synthetischem Konto 201; Cookie-Jar prueft Session HttpOnly und CSRF lesbar, Secure TRUE fuer TLS/FALSE fuer HTTP. GET aktueller Benutzer 200 mit passender ID, Ungelesen-Indikator false. Frischen CSRF-Token laden; Logout ohne Konto-Header 409 SESSION_CHANGED, Logout mit korrektem Header 204, anschliessend aktueller Benutzer 401. Keine Wiederholung schreibender Requests, keine Ausgabe von Cookie-/Token-/Passwortwerten. Kein Ersatz fuer vollstaendige E2E-Abnahme.
- EXIT-Trap bewahrt Exitcode, zeigt bei Fehler `compose ps -a` und letzte 80 Logzeilen, entfernt nur den eindeutigen CI-Stack per `compose down --volumes --remove-orphans` und dessen temporaere Dateien; Cleanup-Fehler laesst auch einen sonst erfolgreichen Job fehlschlagen. Keine lokalen Entwickler-/Smoke-/TLS-Volumes loeschen; keine globalen Prune-Befehle. Runner-Lebensdauer ist zusaetzliche Isolation; bei hartem Abbruch ist Trap-Ausfuehrung nicht garantiert.
- `.github/workflows/ci.yml`: bestehenden Backend-/Frontend-Jobs unveraendert lassen und Job `docker` mit `needs: [backend, frontend]`, ubuntu-24.04, Timeout 40 min, Checkout@v7 ohne persistierte Credentials, Docker-/Compose-/curl-/jq-/openssl-Versionspruefung, danach HTTP und TLS nacheinander per `bash scripts/ci-smoke.sh http` / `tls`. Nutzt moegliche Build-Layer-Wiederverwendung auf demselben Runner; bei HTTP-Fehler wird der TLS-Step regulaer uebersprungen. Nur bauen und pruefen, nicht pushen/deployen. CI bleibt read-only fuer Repository-Inhalte.
- Statische Pruefung: aktuelles YAML plus neuer Job mit PyYAML BaseLoader geladen, Compose-Struktur und Loopback-Portzuordnungen gelesen, Bash `-n` ohne Fehler, lokaler Ausfuehrungsschutz liefert erwarteten Exitcode 1. Kein Docker-Binary in dieser Pruefumgebung, kein Image-Build/Containerlauf, keine eigene Maven-Ausfuehrung, kein actionlint oder GitHub-Runner-Lauf. Die Anleitung im Chat ist die Implementierungsvorlage; keine fertigen Backend-Quelldateien.
- Abnahme: fehlenden Integrationstest lokal ausfuehren, vollstaendige Maven-Tests pruefen; neue Skriptdatei in LF speichern, Workflow und Dokumentation gezielt stagen, Diff pruefen und Commit `ci: Docker-Images bauen und HTTP- sowie HTTPS-Smoke-Tests ausfuehren`, push in privates Repository. Drei gruene Jobs und beide gruene Docker-Steps mit Statuscode-Ausgaben sowie Cleanup nachweisen. Erst danach 17 (Code-/Security-Review, Secret-/Dependency-/Image-Pruefung, SHA-Pinning und weitere Release-Gates). Keine Behauptung einer Produktionsfreigabe.

### 16.1 – Continuous Integration mit GitHub Actions (laut Entwickler abgenommen)

- Ziel: reproduzierbare automatische Qualitaetspruefung auf GitHub-hosted Linux-Runnern, ohne Deployment. Neue Datei `.github/workflows/ci.yml` im Repository-Root (neben `backend/` und `frontend/`); keine Aenderung am Java-/TypeScript-Anwendungscode, keine neuen Maven-/npm-Abhaengigkeiten, API-Vertrag und Datenbank unveraendert. Anleitung und vollstaendiger YAML-Code im Chat; keine produktive Datei im Benutzerrepository angelegt.
- Befund aus Archiv `Edameh Projekt(20261218-224655).zip`: Branch main, origin konfiguriert, keine Workflow-Datei, Java 25, Spring Boot 4.1.3, Maven Wrapper 3.9.16, `backend/mvnw` im Index Modus 100644 mit `.gitattributes` LF, Node >=24, `frontend/package-lock.json` Version 3 mit Linux-x64- und Windows-Native-Bindings fuer Rolldown, Tailwind Oxide und Lightning CSS. Git-Index: 238 Dateien, keine getrackten `.env`-Dateien ausser `.env.example` und `frontend/.env.example`, keine getrackten node_modules/target/dist/.idea. Auch in den aus dem Archiv erreichbaren Git-Historien keine weiteren Dateien mit diesen typischen Secret-Dateinamen; dies ist nur eine Namenspruefung, kein Secret-Inhaltsscan und kein Nachweis fuer den nachtraeglichen B.6-Stand. Repository bis zum vollstaendigen Secret-/Security-Review privat halten.
- B.6-Entscheidung aus anschliessendem Entwicklerdialog: `UnterhaltungUebersichtRepository.hatUngeleseneNachrichten` bildet wie die vorhandene Uebersichtsmethode direkt auf `UngeleseneNachrichtenResponse` ab; Service und Controller geben diesen DTO weiter. Keine Aenderung des JSON-Vertrags. Der Entwickler wuenscht alle Backend-Implementierungen und Tests als nachvollziehbare Codeausschnitte mit deutschen Kommentaren und Erklaerungen auf Persisch, keine fertig herunterladbaren Backend-Quelldateien. Frontend-Code ohne neue Kommentare; Committexte Deutsch.
- Workflow `DevCo CI`: push auf main, pull_request mit Ziel main, workflow_dispatch; permissions contents: read; checkout ohne persistierte Zugangsdaten; Concurrency pro Workflow/Ref bricht ueberholte Laeufe ab. Zwei unabhaengige Jobs `backend` und `frontend`, ubuntu-24.04, Timeouts 30/20 Minuten. Offizielle Action-Dokumentation am 19.12.2026 geprueft: checkout@v7, setup-java@v6, setup-node@v7, upload-artifact@v7. Major-Tags sind veraenderlich; SHA-Pinning vor Release im Security-Review pruefen.
- Backend: Temurin Java 25; Maven-Cache an backend/pom.xml und Wrapper-Konfiguration gebunden; `java -version`, `docker version`, `bash ./mvnw -B -ntp clean verify` mit working-directory backend. Expliziter bash-Aufruf vermeidet Ausfuehrungsbitproblem des Windows-Checkouts. `AbstractPostgresIntegrationTest` startet selbst `postgres:17-alpine` mit synthetischen Test-Zugangsdaten und dynamischen Spring-Datasource-Eigenschaften; keine separate PostgreSQL-Service-Definition, lokale .env, echte DB-Zugangsdaten oder Testcontainers-Deaktivierung. Maven verify umfasst die bestehenden Surefire-Tests und JAR-Paketierung; keine Behauptung, dass ein nicht konfigurierter Failsafe-Plugin laeuft. Surefire-Textberichte auch bei Testfehlern als Artefakt `backend-testberichte`, Aufbewahrung 7 Tage, warn bei fehlenden Berichten; keine .env oder komplette target-Verzeichnisse hochladen.
- Frontend: Node 24, npm-Cache an frontend/package-lock.json; `npm ci --include=dev --include=optional`, `npm test`, `npm run lint`, `npm run build` in frontend. Production-Build mit VITE_USE_MOCK_API=false und leerer VITE_API_BASE_URL. Kein Start des lokalen Vite-Servers oder echten Backends fuer die MSW-Tests. Kein Cache der Host-node_modules, keine pauschale Aenderung des Lockfiles. Tests und Build separat, Fehler nicht ignorieren.
- Lokale Vorpruefung: `git status --short`, getrackte sensible Dateinamen pruefen, B.6 separat committen falls offen, Workflow gezielt stagen, Diff pruefen, Commit `ci: automatische Backend- und Frontend-Pruefungen einrichten`; danach push auf main des privaten Repositorys. GitHub Actions: Workflow und beide Jobs oeffnen, Logs und Backend-Berichte pruefen; bei Fehlern ersten fehlgeschlagenen Step dokumentieren und Ursache beheben, nicht Tests deaktivieren. Kein eigener GitHub-Zugriff, Push, Runner-Lauf, Maven-/npm-Lauf oder actionlint-Lauf. YAML mit PyYAML BaseLoader syntaktisch geparst und Struktur (Events, Jobs, Rechte, Runner) geprueft. 16.1 erst nach gruenem realen Lauf abgenommen.
- Naechste Schritte: 16.2 Docker-Build/Smoke in CI, dann 17 Secret-/Dependency-/Image-/Code-/Security-Review inkl. Session-/Cache-Isolation, 18 erneute E2E-Abnahme, 19 README und Dokumentation, 20 Release v1.0.0. Kein automatischer Deployment-Job; kein Webhosting und keine Freigabe auf Grundlage allein gruener CI.

### 15.3 B – Historische Produktueberarbeitung (abgenommen laut Entwickler am 2026-12-19)

**Quellstand und Dokumentationsbasis:** Direkt gelesenes neues Archiv `Edameh Projekt(20261218-212047).zip` inklusive Git-Objekten. HEAD `23d0da95a8ca9bf693084aa555477892c4609d2a` (`feat(nachrichten): gelesene nachrichten zeigen blaue heckschen`); B.3 `5949efe`, B.2 `858dcf5`, B.1 `a5f8cd5`. B.4 laut Entwickler erfolgreich getestet. Neuer Arbeitsstand: `ChatPage.tsx` existiert leer; Router, Layout und Nachrichtenseiten noch B.4. `flows.test.tsx` wurde bereits in B.3 versehentlich durch einen zweiten Satz Chat-Layout-Tests ersetzt; auch HEAD enthaelt diese Doppelung. Die urspruenglichen 16 Flow-Testfaelle sind in Commit `858dcf5` nachgewiesen und werden gezielt wiederhergestellt. Historische Protokolle unten bleiben erhalten, aktuelle Abschnitte haben Vorrang. Keine eigenen erfolgreichen Vitest- oder Browserlaeufe fuer B.5.

#### 15.3 B.1 – Branding (laut Entwickler abgenommen)

- Original-PNG statt bisherigem generischen Symbol, ohne Punkt neben dem Namen. Logo in Header/Footer; transparenter Hintergrund auch im Dark Mode und heller Schriftzug im dunklen Theme. Bestehende Navigation und Theme-Funktion erhalten. Keine API-Aenderung.

#### 15.3 B.2 – Direkter Chat-Einstieg (laut Entwickler abgenommen)

- Button `Nachricht senden` auf fremden aktiven oeffentlichen Anzeigenkarten und Anzeigendetails. Keine Nachrichteneingabe auf der Anzeige, kein Kontakt-Dialog. Link zur geschuetzten SPA-Route `/nachrichten/neu/:anzeigenId`, Gaeste zur Anmeldung mit Ruecksprung.
- `AnzeigeCard.tsx`, `DiscoverPage.tsx`, `DetailPage.tsx`, `router.tsx`, `queries.ts`, `InboxPage.tsx`, neue `NeueUnterhaltung.tsx`, aktualisierte `flows.test.tsx`. MyAdsPage ohne Kontaktaktion; eigene Anzeigen nicht kontaktierbar. Kein HTTP-Detail-N+1 fuer die Listenkarte. Vorhandene Unterhaltung direkt oeffnen, sonst lokaler Chat-Entwurf im Postfach, auch bei leerem Postfach. Kein Start-POST beim Klick/Tippen; Start erst beim Versand des ersten validen Texts (1–2000 Zeichen, CSRF, Kontobindung). Bei 201 zur echten Unterhaltung, bei 200 kein erneuter Versand: Entwurf zum Kopieren und Link zum bestehenden Chat. Fehlerbehandlung und Zugriff auf bestehende Chats inaktiver Anzeigen gemaess Vertrag. Kein neuer Endpoint.

#### 15.3 B.3 – Nachrichtenbereich-Redesign (laut Entwickler abgenommen)

- `Layout.tsx`: Nachrichtenrouten unter der Navbar vollflaechig in `h-dvh`, kein Footer nur in diesem Bereich, andere Seiten unveraendert. Kein globaler Scroll-Lock; passende Flex-/Grid-Groessen. `InboxPage.tsx`: zweispaltig auf Desktop, Titel/Suche/Aktualisierung links, getrennte Scrollbereiche. Mobil Liste oder Chat, Zurueck und Aktualisieren. `Conversation.tsx`: fester Gespraechskopf und Composer, Avatar neben Nachrichten, Datumsgruppen, Theme-Tokens, flexible Textumbrueche. Original-Branding und Light/Dark bleiben erhalten. `NeueUnterhaltung.tsx` nutzt vorhandenen flexiblen Container.
- `toast.success('Nachricht wurde gesendet.')` aus Conversation entfernt, kein Versand-Erfolgstoast, Fehler/Entwurf/Lesestatus/Cache-Synchronisation bleiben erhalten. `chat-layout.test.tsx`: Layout/Footer/Scrollklassen, kein Erfolgstoast, Versandfehler. Der Entwickler bestaetigt alle Tests. Screenshot vom 2026-12-18 zeigt die neue Nachrichtenblase mit Avatar und Status. Keine Dateianhaenge, kein WebSocket/Polling, kein Backend-Wechsel.

#### 15.3 B.4 – Lesestatus in Nachrichtenblase und Infinite Scroll (abgenommen laut Entwickler; Commit 23d0da9 nachgewiesen)

- Anforderung des Entwicklers: keine sichtbaren Woerter `Gesendet`/`Gelesen` unter eigenen Nachrichten; innerhalb der Blase unten rechts ein grauer Haken (`Check`) bei `gelesen=false`, zwei blaue Haken (`CheckCheck`, `text-blue-600 dark:text-blue-400`) bei `gelesen=true`. Eingehende Nachrichten haben keine Status-Haken. `role=img`, `aria-label` und `title` erhalten die Bedeutung fuer Screenreader/Tooltip. Text und Icons ueberlappen nicht; Datum, Zeit, Avatar und restliches Layout B.3 bleiben unveraendert. Kein fiktiver zugestellt-Status, kein optimistisches Setzen, keine API-/DB-Aenderung.
- `frontend/src/features/unterhaltungen/Conversation.tsx`: `verlaufAnfang`-Ref auf unsichtbaren Marker am Anfang des Nachrichtenverlaufs; `IntersectionObserver` mit Scrollcontainer als `root` und `rootMargin: '80px 0px 0px 0px'` beobachtet ihn nur, wenn weitere Seiten existieren und keine laufenden Nachrichtenabfragen, Lesestatus-Mutation oder Versand aktiv sind. `useCallback` fuer `ladeAeltereNachrichten`, synchroner Guard `scrollAnker.current`, `fetchNextPage({ cancelRefetch: false })`. Cleanup deaktiviert Callback und trennt Observer. Kein regulaerer Button `Ältere Nachrichten laden`. Ladehinweis nur waehrend Abruf; bei Fehler kein automatischer erneuter Observer-Abruf, bestehender Verlauf bleibt; ausdruecklicher Fehler-Retry `Laden erneut versuchen` bleibt moeglich. Initial neueste 50; auf sichtbaren Marker aeltere Seiten (bei sehr grossem Viewport ggf. zum Fuellen auch ohne Scrollen). Keine unbegrenzte Vollabfrage. `useLayoutEffect` behaelt Scrollanker `scrollTop + neueHoehe - alteHoehe`, nicht negative Position; bei neuen Nachrichten bestehende Auto-Scroll-Regel. Vorhandene ID-Deduplizierung, Sicherheitspruefungen, Nachrichtenvalidierung, CSRF, Kontobindung, Read-PATCH und Cache-Invalidierung unveraendert. Offset-Pagination ist keine konsistente Momentaufnahme bei konkurrierenden Einfuegungen; bekannte Grenze bleibt. Keine neue Dependency oder Aenderung von `queries.ts`.
- `frontend/src/test/nachrichten-pagination.test.tsx`: alle sieben bisherigen Faelle erhalten, Ausloeser auf einen lokalen `IntersectionObserver`-Mock umstellen. Test der 125 Nachrichten: nur Seite 0 anfangs; Seiten 1 und 2 nach simuliertem sichtbarem Marker; doppelte Callback-Ausloesung, genau eine Anfrage je Seite; berechnete Scrollposition via synthetischer Hoehe; am Ende kein Observer. Ueberlappungen, erneute Abfrage, alter und neuer Lesestatus, 503-Seitenfehler und expliziter Retry, PATCH-Retry, geladene Seiten nach Versand erhalten. Achter Fall: Haken nur in eigenen Blasen, grauer/ blauer Status, keine sichtbaren Statuswoerter; nach serverseitiger Statusaenderung plus Aktualisieren blau. Realer Observer und echte Geometrie im Browser manuell abnehmen (jsdom simuliert nur).
- Unveraenderte Lesesemantik: PATCH markiert alle noch ungelesenen Nachrichten des anderen Teilnehmers der Unterhaltung, nicht nur den sichtbaren Ausschnitt. Absender sieht den aktualisierten Wert beim naechsten GET/Refresh (z. B. `Aktualisieren`); keine garantierte Live-Synchronisation, kein WebSocket oder Polling.
- Lokale Abnahme: `npm test -- src/test/nachrichten-pagination.test.tsx` (8 Faelle erwartet), `npm test`, `npm run lint`, `npm run build`. Manuell zwei getrennte Sessions: A sendet, B oeffnet, A aktualisiert und sieht blauen Doppelhaken. In Testunterhaltung mit >50 Nachrichten nach Reload GET Seite 0 pruefen; beim Scrollen im Verlauf nach oben GET Seite 1 usw. ohne Klick, Scrollposition, keine Duplikate, letzte Seite, mobil und Light/Dark. Bei Fehler Retry pruefen. Kein erneuter Maven-Test allein wegen UI-Aenderung erforderlich. Die spaetere Entwickler-Rueckmeldung bestaetigt erfolgreiche Tests von B.4; die konkrete Implementierung und der Commit sind im neuen Archiv vorhanden. Kein eigener erfolgreicher Vitest-Lauf.
- Review: Die beiden vollstaendigen vorgeschlagenen TSX-Dateien wurden in die Frontend-Kopie aus dem Archiv vom 17.12.2026 eingesetzt und mit dessen TypeScript `tsc --noEmit` erfolgreich geprueft. Vitest-Start versucht, scheitert vor Ausfuehrung an fehlendem nativen Rolldown-Binding fuer Linux (Windows-node_modules im Archiv; Node 22 statt Projektanforderung >=24). Gezielter ESLint-Lauf fuer die beiden geaenderten TSX-Dateien mit --max-warnings 0 ebenfalls erfolgreich. Kein tatsaechlicher Vitest-, vollstaendiger Lint-, Build- oder Browser-Erfolg fuer B.4. Nur Quellcodeanleitung im Chat und aktualisierte Markdown-Dokumente; kein produktiver Projektstand oder Git-Commit geaendert.
- Nach erfolgreicher Abnahme Commit: `feat(messages): show read receipts in bubbles and load older messages on scroll`. Weitere Entwicklerwuensche vor Abschlussreview.

#### 15.3 B.5 – Separate Chat-Ansicht (laut Entwickler abgenommen; Commit 6863d5d)

- Wunsch: Unterhaltungsuebersicht `/nachrichten` als eigenstaendige Liste; beim Oeffnen einer Unterhaltung oder eines neuen Entwurfs gesamte Browserflaeche ohne Hauptnavigation, Logo, Profilmenue, Footer, Seitenleiste oder Anzeigen-Link. Ein gemeinsamer Gespraechskopf mit Name, Anzeigentitel, Zurueck-Link (immer `/nachrichten`) und Home-Link (`/`). Bestehende Light/Dark-Darstellung beibehalten; Listenbreite auf `max-w-4xl` begrenzen, Chat nicht begrenzen. Keine Browser-Fullscreen-API und kein globales CSS-Scroll-Lock.
- `router.tsx`: lazy `ChatPage` fuer `/nachrichten/:id` und `/nachrichten/neu/:anzeigenId`, `InboxPage` nur fuer `/nachrichten`; alle drei unter `Protected`. `Layout.tsx`: per `matchPath` Chat-Routen erkennen und nur ein `main` mit `h-dvh`, Flex-Container und `Outlet` rendern; alle Hooks davor, normales Layout unveraendert. `InboxPage.tsx`: nur Liste, Suche, Aktualisierung, Vorschauen, Ungelesen-Zaehler, Leer-/Fehlerzustand, Links und eigener Scrollbereich; `useConversations(true,true)`.
- `ChatPage.tsx`: ID validieren, Postfach und bei Entwurf Anzeigendetails laden. Bei 401/403/404 keine Vorschau aus dem Postfach verwenden. Fehler-/Ladezustand und Navigationslinks erhalten; bestehendes `Conversation` oder `NeueUnterhaltung` rendern; keine neue API. `Conversation.tsx`: nur bisherigen Header, `preview`-Prop und jetzt ungenutzte Imports entfernen; Avatar pro Nachricht, Read-PATCH, Zugriffskontrolle, Infinite Scroll, Scrollanker, Deduplizierung, Kontobindung, Versand und Fehlerbehandlung bleiben unveraendert. `NeueUnterhaltung.tsx`: eigenen Gespraechskopf entfernen, Eingabe-Layout angleichen, Hinweis auf Postfach-Pruefung; bei 201/200 bestehende B.2-Regeln beibehalten. Kein Start beim Oeffnen. Keine automatische neue Live-Synchronisation; normale Aktualisierung in der Liste, im Chat erneutes Oeffnen oder Browser-Reload (verwirft ungesendeten Entwurf). Fehler-Retry bleibt.
- Testreparatur: `git restore --source=858dcf5 -- frontend/src/test/flows.test.tsx` stellt die urspruenglichen 16 Testausfuehrungen wieder her. Nur Chat-Routen auf `ChatPage` und `Conversation` ohne `preview` umstellen. `chat-layout.test.tsx` sieben Faelle fuer Liste/Chat/Zurueck, zwei Home-Routen, ungueltige ID, normales Seitenlayout, kein Erfolgstoast, Fehler/Entwurf. `presentation.test.tsx` letzte Pruefung auf Wiedereroeffnung statt entfernten Refresh-Button umstellen, erste drei Tests unveraendert. `nachrichten-pagination.test.tsx` alle acht Faelle erhalten; Route auf `ChatPage`, drei Refresh-Aufrufe per QueryClient-Invalidierung innerhalb `act` statt UI-Button. Vier betroffene Testdateien zusammen 35 erwartete Ausfuehrungen (16+7+4+8), keine behauptete erfolgreiche Testzahl. Alle anderen Tests unveraendert. Die vorherige Doppelung bedeutet, dass auch ein gruener alter Testlauf fehlende Flow-Abdeckung nicht beweist.
- Eigene statische Pruefung: aktuelles Frontend aus neuem ZIP extrahiert; die beschriebenen Aenderungen sowie aus Git wiederhergestellte Tests in einer Arbeitskopie umgesetzt, `tsc --noEmit` und gesamtes `eslint . --max-warnings 0` erfolgreich. Verwendete Paketbasis aus vorheriger lokaler Archiv-Extraktion mit identischem package-lock.json; Node 22 statt Projektanforderung >=24. Vitest-Start fuer vier Dateien scheitert vor Testausfuehrung wegen fehlendem nativen Rolldown-Binding fuer Linux (Windows-node_modules). Kein Build-/Browser-/Backend-Testlauf und keine Aenderung am Benutzerarchiv. Keine neue Dependency oder Backend-/DB-/HTTP-Vertragsaenderung.
- Lokale Abnahme: vier betroffene Testdateien einzeln bzw. gemeinsam pruefen, `npm test`, `npm run lint`, `npm run build`. Browser: Liste oeffnen, bestehender Chat (kein Navbar/Sidebar/Footer), Back zur Liste, Home zur Startseite, direkter Chat von fremder Anzeige ohne leere Unterhaltung, erste Nachricht senden, Chat bleibt vollflaechig. Zwei Konten: blauer Doppelhaken nach neuem Abruf, Infinite Scroll bei >50 Nachrichten, Fehler-Retry, Light/Dark und 320/390 px. Nach Erfolg Commit in deutscher Sprache: `feat(nachrichten): Unterhaltungsliste und Vollbild-Chat trennen`. Weitere individuelle Wuensche erst danach, anschliessend CI/Abschlussreview/Portfolio-Dokumentation.

#### 15.3 B.6 – Anzeigen reaktivieren und Nachrichtenindikator (laut Entwickler abgenommen)

- Aktuelles Archiv 18.12.2026 22:46:55: B.5-Commit 6863d5d, 36 Surefire-Berichte mit 263 Tests/0 Fehlern/0 Skips, Vitest-Cache mit 12 erfolgreichen Testdateien (keine exakte Gesamtfallzahl ableitbar). Der Entwickler meldet alle Tests von B.5 erfolgreich. Der mitgesendete Screenshot dient als Referenz fuer den Punkt; er zeigt noch die fruehere Split-Ansicht. Quellcode und Git-Stand haben Vorrang. Keine Ruecknahme der B.5-Vollbildarchitektur.
- Neue Funktion Reaktivieren: `POST /api/anzeigen/{id}/reaktivieren`, 204, nur Eigentümer, keine gelöschte Anzeige; vorhandene CSRF-/Kontobindungsregeln, 401/403/404/409. `Anzeige.reaktivieren()` aendert CLOSED zu ACTIVE, setzt geschlossenAm null, aktualisiert aktualisiertAm; ACTIVE No-op. `AnzeigeService.anzeigeReaktivieren` nutzt unveraendertes `ladeEigeneAnzeige` mit PESSIMISTIC_WRITE, Eigentümer- und Soft-Delete-Pruefung. ID, erstelltAm, vorhandene Beziehungen und Unterhaltungen bleiben erhalten. Neue Anfragen nach Reaktivierung zulaessig. `AnzeigeController` neue POST-Methode. Keine neue Migration/Enum/Dependency.
- Neues GET `/api/unterhaltungen/ungelesen`, 200 `{ungelesen:boolean}`, 401 ohne gueltigen angemeldeten Benutzer. Session ist alleinige Identitaet. `UngeleseneNachrichtenResponse`, `UnterhaltungController`, `UnterhaltungService` readOnly und `UnterhaltungUebersichtRepository` mit parametrisiertem SELECT EXISTS. Nur eigene Teilnehmer-Unterhaltungen, Absender ist der jeweils andere Teilnehmer, gelesen=false; auch geschlossene/soft-geloeschte Anzeigen. Kein automatischer Read-PATCH, kein Inhaltsabruf; V6-Indizes vorhanden, keine gemessene Performanceaussage.
- Frontend: `api/endpoints.ts` reactivateAnzeige + ungeleseneNachrichten, `queries.ts` useUngeleseneNachrichten mit benutzerspezifischem aktivem Query-Key, gcTime=0, sofort + 10s refetchInterval bei sichtbarem Browser-Tab, Fokus/Reconnect, retry=false, Abbruchsignal; aus bei Gast oder innerhalb Nachrichtenrouten. `Layout.tsx`: roter Punkt an Nachrichten, bei Mobilansicht zusaetzlich Menue-Ausloeser und Menue-Link, aria-label, keine Aenderung der B.5-Chat-Ansicht. `Conversation.tsx`: nach erfolgreichem Read-PATCH zusaetzlich den Indikator invalidieren. Keine separate Notification-Historie, keine Push-Benachrichtigungen, kein Chat-Polling/WebSocket. Der Punkt ist ein Ungelesen-Indikator; Öffnen der Liste allein markiert nichts als gelesen. Fehler unterdruecken unbestaetigten Punkt.
- `OwnActions.tsx` neue Aktion reactivate mit Bestaetigungsdialog und Backend-Request mit Konto-ID; alle Anzeigen- und Profilabfragen invalidieren, alter Close/Delete-Flow bleibt bestehen. `MyAdsPage.tsx` Beschreibung ergaenzen. Mock-Handler fuer beide Endpoints (gleiche Auth-/Teilnehmerregeln) hinzufuegen. Kein Frontend-Kommentar im neu gelieferten Code; Backend-Kommentare in deutscher Sprache; Commit auf Deutsch, Erklaerungen Backend ausfuehrlich, Frontend knapp (Entwicklerwunsch).
- Tests: `AnzeigeSchliessenIntegrationTest` um sieben Ausfuehrungen (Sichtbarkeit/Kontakt/Erhalt von Nachrichten, idempotent, fremd/Teilnehmer, Gast, geloescht/fehlend, CSRF/Kontobindung) ergaenzt. `EigeneUnterhaltungenIntegrationTest` um fuenf Ausfuehrungen (401, leer, Rollen/eigene/fremde/GET/PATCH, geschlossen und geloescht) ergaenzt. Erwartet 275 Backend-Testausfuehrungen bei unveraendertem Altbestand. Neues `produkt-erweiterungen.test.tsx` mit sieben Ausfuehrungen, bestehende Tests unveraendert. TypeScript Typecheck und ESLint ganzes Frontend in extrahierter Arbeitskopie erfolgreich; Vitest-Start wegen fehlendem Linux-Rolldown-Binding nicht moeglich, kein Browser-/Buildlauf. JDK21 statt Projekt-Java25 und kein Maven/Docker im Review-Container; Java-Tests nicht ausgefuehrt. Historischer Stand vor Abnahme: keine Aenderung am Benutzerarchiv, kein eigener Testlauf. Am 19.12.2026 meldet der Entwickler alle Tests erfolgreich.
- Lokale Abnahme: Anzeige schliessen, Reaktivieren in Meine Anzeigen (CLOSED-Filter, danach ACTIVE) und Detail, POST 204 mit CSRF/erwarteter Konto-ID; andere Session sieht Anzeige wieder, alte Chats bleiben, neue Anfrage moeglich. Zwei unabhängige Konten: A auf /anzeigen oder Startseite, B sendet Nachricht, GET ungelesen -> true innerhalb des naechsten Polls; roter Punkt, im Postfach kein Punkt aber Zähler; nach Lesen aller empfangenen Nachrichten und Home GET false; eigene Nachrichten erzeugen keinen Punkt, ungelesene andere Chats bleiben. Gast kein Polling; sichtbarer Tab, Fokus/Reconnect, Light/Dark, Mobilmenue. Test-/Lint-/Buildbefehle und anschliessender Commit `feat: Anzeigen reaktivieren und ungelesene Nachrichten anzeigen`.

Die folgenden Abschnitte dokumentieren fruehere Schritte.

### 15.3 A – Anzeigentyp als optionaler Suchfilter

- Fachliches Ziel: Unterstuetzung suchende und ein Projekt suchende Anzeigen gezielt finden. Nur die oeffentliche Liste `GET /api/anzeigen` wird erweitert; `/api/anzeigen/meine` bleibt unveraendert. Keine neue visuelle Gestaltung, kein neuer Endpoint, keine Migration, keine Dependency. Der Vorschlag ist eine kleine, fachlich begruendete Portfolio-Erweiterung; weitere individuelle Design-/Funktionswuensche sind noch offen.
- Optionaler Query-Parameter `anzeigentyp` mit den bestehenden Enum-Werten `UNTERSTUETZUNG_GESUCHT` und `PROJEKT_GESUCHT`; bei Weglassen oder leerem Wert kein Typfilter. Gross-/Kleinschreibung beachten; ungueltiger Wert: `400 VALIDATION_ERROR` mit `fieldErrors.anzeigentyp`. Kombination mit vorhandenen Filtern per AND. Status, Soft Delete, Ausschluss eigener Anzeigen, Sortierung und serverseitige Pagination bleiben unveraendert. Der Response enthaelt bereits den Typ seit 15.1.
- Backend: `AnzeigeFilter` um `Anzeigentyp anzeigentyp` erweitern, `AnzeigeController.oeffentlicheAnzeigen` nimmt optionalen Enum-RequestParam entgegen und uebergibt ihn an den Record; `AnzeigeSpecifications.oeffentlich` fuegt bei nicht-nullbarem Filter `cb.equal(root.get("anzeigentyp"), filter.anzeigentyp())` zur bestehenden UND-Liste hinzu. Der vorhandene Handler fuer `MethodArgumentTypeMismatchException` bleibt zustaendig. Nur eine Konstruktorstelle im aktuellen Java-Quellcode. Keine Aenderung an Service/Entity/Repository-Interface.
- Frontend: `FilterPanel.tsx` erhaelt einen Select mit den Labels aus `anzeigentypen`, `DiscoverPage.tsx` nimmt `anzeigentyp` in `filterKeys` und `chip()` auf. Vorhandenes `update()` setzt bei Filterwechsel die Seite zurueck und schreibt URL-Parameter; Query-Key und HTTP-Abruf enthalten den Parameter automatisch. Desktop und mobiles Filter-Dialog verwenden dieselbe Komponente. Mock-Handler `/anzeigen` validiert Enum, gibt bei Fehler 400 mit Feldfehler und filtert vor Sortierung/Pagination. Kein neuer Typ und keine neue API-Client-Methode.
- Abnahme laut Entwickler erfolgreich; folgende Testanleitung bleibt als Referenz erhalten: vorhandenen parametrisierten Backend-Test fuer ungueltige Parameter um `anzeigentyp, INVALID` erweitern; neuer `@EnumSource`-Test prueft beide Typen, Kombination mit Suchbegriff, unveraenderte Sichtbarkeit, Weglassen des Filters. Erwartet nach Hinzufuegen: 263 Backend-Testfaelle, nicht gemessen. Frontend: API-/Mock-Tests beider Typen, unbekannter Wert, Kombination und UI-Test Filterauswahl/URL/Seitenreset/Chip-Entfernung. `npm test`, `npm run lint`, `npm run build`, `mvnw.cmd clean test`. Browser unter `http://127.0.0.1:5173/anzeigen`: als Gast beide Typen, kombinierter Filter, Filter entfernen, Reload und Mobil-Dialog; eingeloggter Eigentuemer sieht eigene Anzeigen nicht. Direkter GET mit INVALID liefert 400. Nach erfolgreicher Abnahme Commit `feat(anzeigen): Filterung nach Anzeigentyp ermoeglichen`.
- Dokumente am Ende als vollstaendige Dateien; Quellcode manuell im Chat. Kein eigener Testlauf (Java 21/Node 22, kein Docker/Maven in Review-Umgebung).

### 15.2 A – Abgeschlossene Sitzungssynchronisierung

- `session.ts` uebernimmt die lokale Sitzung, leert den Query-Cache und meldet Wechsel ueber einen zufaelligen, nicht personenbezogenen localStorage-Wert. Andere Tabs desselben Origins laden neu; Fokus/Visibility fuehren eine serverseitige `api.me()`-Pruefung durch. BFCache-Wiederherstellung und Session-Ablauf werden behandelt. Kein Token oder Benutzerprofil im localStorage.
- `Providers.tsx`, `AuthPage.tsx` und `Layout.tsx` sind angebunden, `session.test.ts` vorhanden. Entwickler meldet alle Tests erfolgreich. Kein neuer eigener Lauf; Commit-Status 15.2 A nicht ausdruecklich gemeldet.

### Historische Referenz 15.2 B – Testkorrektur nach dem Lauf vom 2026-12-17 (inzwischen abgenommen)

- Quellen: `Edameh Projekt(20261217-134253).zip`, alle 36 Surefire-XML-Berichte im Archiv sowie `Eingefügtes Markdown(20261217-134211).md` (Maven-Protokoll). 260 Tests, 94 Failures, keine Errors oder Skips. 93 Fehler sind dem noch fehlenden Pflichtheader in Alt-Tests zuzuordnen (darunter ein Folgefehler beim Titel einer geschlossenen Anzeige); ein weiterer Fehler ist ein inkonsistenter erwarteter Anzeigename im neuen Test. Keine erneute Ausfuehrung durch den Assistenten.
- Befunde im Quellcode: `KontobindungsFilter`, `SitzungswechselException`, Exception-Handler, Security-Chain und CORS-Allow-Headers vorhanden. `KontobindungIntegrationTest` (vier Tests) und CORS-Test vorhanden; drei Kontobindungstests und CORS erfolgreich, ein Kontobindungstest fehlerhaft wegen Testdaten. `KontobindungsTesthilfe.java` fehlt; alle 16 bisherigen statischen MockMvc-Authentication-Imports verwenden noch Spring Security direkt. Die sieben authentifizierten POST-Anfragen in `AnzeigeErstellenIntegrationTest` und die Logout-Anfrage in `AnmeldungAbmeldungIntegrationTest` haben noch keinen Konto-Header. Der Frontend-API-Client und `endpoints.ts` enthalten noch kein `bodyFuerBenutzer`. `setup.ts` enthaelt `onUnhandledFrame`; Korrektur der frueheren Empfehlung: dies ist fuer das im neuesten Archiv mitgelieferte MSW 3.0.0 die richtige Option (shared-options.d.ts), nicht auf `onUnhandledRequest` umstellen. Spring-Security-Standard-Logout ist im Archiv noch nicht explizit deaktiviert.
- Korrektur (manuell, noch nicht abgenommen): Testhelper `KontobindungsTesthilfe.authentication` delegiert an originales `SecurityMockMvcRequestPostProcessors.authentication` und setzt fuer schreibende Requests mit `AngemeldeterBenutzer` den kanonischen Header. Alle 16 Alt-Imports auf diesen Helper umstellen; Regex statisch mit genau 16 Treffern geprueft. Bestehende GET-, Gast-, CSRF-, Autorisierungs-, Validierungs- und Domaenen-Assertions behalten. `sitzungsHeader(session)` nutzt die Benutzer-ID aus dem SecurityContext der echten Testsession, nicht eine feste ID; sechs `session(session)`-POSTs und ein `session(angreiferSession)`-POST in AnzeigeErstellen, ein `session(jsessionId)`-POST in AnmeldungAbmeldung ergaenzen. Kein Header fuer Gaeste. Kein automatischer Header in `KontobindungIntegrationTest`, damit explizite Negativtests unveraendert bleiben.
- `KontobindungIntegrationTest.veralteteProfilanfrageWirdAbgelehnt`: `PROFIL_JSON` sendet `Neuer Testname`, die letzte Assertion erwartet jedoch `Neuer Anzeigename`. Erwartung an den tatsaechlich gesendeten Namen angleichen, nicht Sicherheitsassertions entfernen. `AnzeigeBearbeitenIntegrationTest.geschlosseneAnzeigeBleibtGeschlossen`: zusaetzlich HTTP 200 direkt mit `.andExpect(status().isOk())` pruefen, bevor der persistierte Titel geprueft wird. Fehlenden `.logout(AbstractHttpConfigurer::disable)`-Schritt in SecurityConfig nachholen; kein Abschalten des Kontobindungsfilters. Keine neue Migration.
- Abnahme: gezielt `KontobindungIntegrationTest,AnzeigeErstellenIntegrationTest,AnmeldungAbmeldungIntegrationTest,UnterhaltungStartenIntegrationTest`, danach `mvnw.cmd clean test`; erwartete Fallzahl weiterhin 260, Erfolg erst nach lokalem Lauf. Danach ausstehende TypeScript-/Mock-/Frontend-Tests aus 15.2 B umsetzen und gemeinsam mit Backend sowie realem Browser abnehmen. Noch kein Abschlusscommit. Quellcode nur im Chat, vollstaendige Dokumentation am Ende.

### Historische Referenz 15.2 B – Frontend-Umstellung (Anleitung vor der inzwischen erfolgten Abnahme)

- Archiv `Edameh Projekt(20261217-183111).zip`: 36 Surefire-Berichte, 260 Tests, 259 erfolgreich, 1 Failure, keine Errors/Skips. Testhelper und Alt-Testmigration sind vorhanden. Entwickler meldet alle Tests erfolgreich; erneuten Lauf nach der letzten Assertion bestaetigen. Erste Namensassertion nach abgelehntem PUT bleibt `Benutzer Beta`; nur letzte Assertion nach akzeptiertem PUT erwartet `Neuer Testname`. Standard-Logout explizit deaktivieren, falls lokal noch nicht geschehen.
- Client: `bodyFuerBenutzer` prueft positive sichere Integer-ID und setzt `X-DevCo-Benutzer` synchron vor dem CSRF-Abruf. Alle neun geschuetzten Schreibmethoden in `endpoints.ts` erhalten die erwartete Konto-ID explizit. Login/Registrierung und Leseanfragen unveraendert. Keine neue `/api/benutzer/ich`-Abfrage zur Auswahl der Konto-ID unmittelbar vor Mutation.
- `Layout`, `ProfileEditPage` (Profil-ID und Session-ID abgleichen), `AnzeigeFormPage` (Editor an Konto-ID und Anzeige-ID binden), `Protected` (Outlet-Key), `OwnActions`, `MyAdsPage`, `DetailPage` (Key fuer Konto und Anzeigen-ID), `Conversation` (Versand, automatische Lesemarkierung und ausdruecklicher Wiederholungsbutton) und `DevToolbar` anpassen. Konto-ID bei Ausloesung an Mutation uebergeben. Bestehende Navigation, Cache-Invalidierung, Formulare und Pagination erhalten.
- Fehler `409 SESSION_CHANGED`: Client sendet `devco:session-changed`, betroffener Tab laedt einmal neu. Kein automatischer Retry und keine Reload-Reaktion auf sonstige Konflikte. Mock-Handler: CSRF, dann `current()`, dann erwartete Konto-ID vergleichen; Auth-POSTs ausgenommen.
- MSW 3 im Archiv verwendet tatsaechlich `onUnhandledFrame` (siehe `node_modules/msw/lib/_chunks/shared-options.d.ts`). Bestehende Einstellung behalten; fruehere Empfehlung `onUnhandledRequest` war fuer diese Version falsch.
- Direkte API-Tests auf neue Signaturen umstellen; Race-Regression mit Konto-Wechsel waehrend CSRF-Abruf, richtiger Konto-ID, normalem 409 und einmaligem Reload. Alle alten Tests erhalten. Danach Maven, Vitest, Lint, Build und reale Browserpruefung mit zwei Testkonten. Bei direktem Konsolen-fetch kein automatischer UI-Reload; API-Client-Ereignis separat automatisiert pruefen.
- Keine neue Migration/Dependency, kein neuer Endpoint, kein VPS. Keine Ausfuehrung der vorgeschlagenen Aenderungen in der Review-Umgebung; kein Abschlusscommit behauptet. Grenzen: Schutz der Schreiboperationen gegen abweichende Konto-ID, nicht vollstaendige GET-Cache-Isolation, keine Unterscheidung verschiedener Sessions desselben Kontos. Nach gemeinsamer Abnahme: 15.3 individuelle Produktwuensche, anschliessend CI und Abschlussreview.

### 15.2 B – Architektur und Abnahme (implementiert, laut Entwickler erfolgreich)

- Beispiel: ein alter A-Tab sendet eine Profilmutation, waehrend der gemeinsame Session-Cookie bereits B authentifiziert. Client uebergibt die fuer die Aktion vorgesehene Konto-ID explizit und vor dem asynchronen CSRF-Abruf. Keine Ableitung der erwarteten ID aus einer neuen `/api/benutzer/ich`-Abfrage unmittelbar vor dem Request. Form-/Komponentenzustand nach erkanntem Kontowechsel neu initialisieren. Asynchrone TanStack-Mutationen erhalten die Konto-ID als Teil ihrer Variablen.
- Header `X-DevCo-Benutzer` enthaelt genau einmal die kanonische dezimale ID des erwarteten Benutzers. `KontobindungsFilter` (OncePerRequestFilter, keine Servlet-Bean-Doppelregistrierung) wird in `SecurityConfig` nach `AuthorizationFilter` eingefuegt. Geltungsbereich `/api/**` ausser GET/HEAD/OPTIONS und POST `/api/anmeldung`, `/api/registrierung`. Fehlender oder falscher Header bei authentifiziertem Request: `409 SESSION_CHANGED`, leere `fieldErrors`, keine Weiterleitung an Controller. Anonyme geschuetzte Requests weiter 401 bei gueltigem CSRF, fehlender/ungueltiger CSRF weiter 403. CORS-Allow-Headers um den Header erweitern. Standard-Logout `/logout` deaktivieren (bestehender MVC-Logout `/api/abmeldung` bleibt bestehen). Fehler ueber `SitzungswechselException` und `GlobalExceptionHandler`, nicht ueber manuell abweichendes JSON.
- Der Header ist kein Authentifizierungsnachweis, kein Session-Token und keine Eigentuemer-ID fuer Geschaeftslogik. Rechtepruefungen und Principal bleiben unveraendert. Ein gleicher Benutzer nach erneuter Anmeldung ist bewusst nicht unterscheidbar; bereits unter A autorisierte laufende Requests werden nicht rueckwirkend widerrufen. Kein Schutz vor XSS oder absichtlich falschen Clientangaben; konkurrierende Login-/Logout-Operationen sind nicht vollstaendig serialisiert; private GET-Daten, allgemeine Cache-Isolation und parallele Authentifizierung bleiben gesonderte Review-Themen.
- Frontend: `bodyFuerBenutzer` im API-Client, explizite Konto-ID bei `logout`, `updateProfile`, `createAnzeige`, `updateAnzeige`, `closeAnzeige`, `deleteAnzeige`, `startConversation`, `sendMessage`, `readMessages`; neue Ereignismeldung `devco:session-changed` ausschliesslich bei HTTP 409 mit Code `SESSION_CHANGED`. Session-Monitor fordert einmalig Reload nur im betroffenen Tab an; keine automatische Wiederholung und kein neuer Broadcast aufgrund dieses Konflikts. Login/Registrierung bleiben unveraendert. Geschuetztes Outlet und DetailPage bei erkannter Konto-ID-Aenderung remounten; Profil-Editor anhand der Profil-ID binden und fremde Profilantwort im eigenen Editor nicht rendern; Mock-Handler erzwingt denselben Header nach CSRF-Pruefung. Tests alter Fehlercodes/Autorisierung nicht abschalten.
- Backend-Integrationstest `KontobindungIntegrationTest` mit zwei ueber den Registrierungsservice angelegten und per HTTP angemeldeten Konten, gueltiger Session/CSRF von B und erwarteter A-ID: 409, beide Profile unveraendert; korrekte B-ID erlaubt Update. Fehlender, ungueltiger und doppelter Header wird abgelehnt. Alte MockMvc-Tests nutzen `KontobindungsTesthilfe.authentication` (delegiert an SecurityMockMvcRequestPostProcessors und ergaenzt fuer vorhandene AngemeldeterBenutzer-Principal den erwarteten Header bei schreibenden Requests); echte Sessions in AnzeigeErstellenIntegrationTest und AnmeldungAbmeldungIntegrationTest erhalten `sitzungsHeader`. Neue Negativtests benutzen den Header explizit, ohne automatische Ergaenzung; Gast-/Auth-Tests behalten ihre Semantik. CORS-Preflight einschliesslich neuem Header. Frontend-Tests in `api-client.test.ts` pruefen Kontowechsel waehrend CSRF-Abruf, Fehlercode/Ereignis, unveraenderte Daten und Erfolg mit korrekter ID; bestehende Tests erhalten explizite IDs. Session-Listener-Test prueft einmaligen Reload. Test-Setup: MSW 3 behaelt `onUnhandledFrame`; die fruehere Empfehlung `onUnhandledRequest` war fuer diese Version falsch.
- Abnahme: gezielter neuer Java-Test und kompletter `mvnw.cmd clean test`, Frontend `npm test`, `npm run lint`, `npm run build`. Realer Browser: zwei unabhaengige Testkonten mit bekannten IDs, A-ID aus Fenster A merken, im Fenster B mit B-Session und aktuellem B-CSRF einen PUT an `/api/profile/ich` senden, 409 mit `SESSION_CHANGED` pruefen; beide Profile unveraendert. Fehlender Header 409, korrekter B-Header 200, normaler UI-Flow fuer alle neun Schreiboperationen; CSRF-403 und Gast-401 erhalten. Direkte Konsolen-/Postman-Schreibrequests benoetigen nun den Header. Neue API-/Frontend-Versionen gemeinsam bauen; kein alter Frontend-Stand mit neuer Pflichtregel. Keine Volumes loeschen.
- Backend, Testmigration und Frontend-Aenderungen sind im aktuellen Archiv vorhanden. Abnahme laut Entwickler; 260/260 Backend-Tests und neun erfolgreiche Vitest-Dateieintraege im Archiv. Commit im HEAD-Reflog nachgewiesen. Keine eigenstaendige Testausfuehrung. Dokumente vollstaendig am Ende, Quellcode nur im Chat.

### Historische Referenz 15.1 – Listenoptimierung (abgenommen und committed laut Entwickler)

- Ausgangspunkt: letzte direkt gelesene Quellcodebasis `Edameh Projekt(20261215-212655).zip`; `AnzeigeCard.tsx` ruft für jede Karte `useAnzeige(anzeige.id)` auf, obwohl nur die öffentliche Typbezeichnung aus der Detail-Response verwendet wird. Auch eigene Karten erzeugen einen unnötigen Abruf. `Anzeige.anzeigentyp` ist ein nicht-nullbarer Enum und bereits persistent.
- Erweiterung: `GET /api/anzeigen` und `GET /api/anzeigen/meine` enthalten pro `content`-Eintrag zusätzlich `anzeigentyp`: `UNTERSTUETZUNG_GESUCHT` oder `PROJEKT_GESUCHT`. Die Detail-Response bleibt unverändert. Zwei DTOs, beide Service-Mappings, TypeScript-Listenmodell, Mock-List-Mapping und `AnzeigeCard` konsistent ändern. Eigene Karten behalten die bisherigen Status-Badges; öffentliche aktive Karten zeigen den Typ. Kein neuer Endpoint, keine DB-Migration, kein Designwechsel.
- Neue Tests: parametrisierter `AnzeigeListeIntegrationTest.listenLiefernAnzeigentyp` für beide Enum-Werte mit öffentlicher und eigener Liste; zwei Frontend-Tests in `anzeige-listen.test.tsx` (öffentliche Typen und eigene Status-Badges ohne Aufruf von `api.anzeige`). Die vorhandenen Tests bleiben erhalten. Vollständige geänderte Dateien in `edameh-15-1-dateien.zip`, Pfade relativ zum Projektstamm. Keine Secrets oder lokalen Build-Artefakte im Patch-Archiv.
- Tests auf Entwickler-PC: zuerst `backend` mit `.\mvnw.cmd clean test`, dann `frontend` mit `npm test`, `npm run lint`, `npm run build`. Mit realem Backend unter `http://127.0.0.1:5173/anzeigen` in Edge InPrivate als Gast, F12/Network/Fetch-XHR/Disable cache und F5; zwei unterschiedliche aktive Anzeigentypen vorhanden. `/api/anzeigen` liefert 200 mit `content[].anzeigentyp`; keine `/api/anzeigen/{id}`-Requests allein durch Kartenrendering. Beim Klick auf Details ist ein einzelner Detailrequest beabsichtigt. Als Eigentümer `/meine-anzeigen` analog prüfen; Status-Badges sowie Sichtbarkeitsregeln unverändert. Weitere Seite, Suche und Filter prüfen. Den lokalen Docker-Smoke-Build danach neu erstellen, keine Volumes löschen.
- Keine neue unabhängige Maven-/npm-/Docker-Ausführung: Arbeitsumgebung hat Java 21 und Node 22 statt erforderlichem Java 25/Node 24; Docker Engine nicht verfügbar. Änderungen statisch anhand der echten Quellcodebasis abgeglichen. Der Entwickler übernimmt und testet den Stand; Commit erst nach Erfolg: `perf(anzeigen): Anzeigentyp direkt in Listen ausliefern`.
- Danach individuelle visuelle und fachliche Wünsche priorisieren; nicht ungefragt weitere Produktfunktionen erfinden. Bekannte Session-/Cache-Isolation bei Kontowechseln über mehrere Tabs bleibt ein wichtiger Sicherheitsreview-Punkt. Die teilweise offene reale Browserabnahme 13.3 B wird vor dem Portfolio-Release erneut geprüft.

### Historische Referenz 14.2 B.1 – VPS und sichere Grundkonfiguration (nicht im aktuellen Umfang)

- Ziel: ein einzelner Linux-VPS für privates Staging, x86-64, Ubuntu 24.04 LTS, empfohlen 4 vCPU / 8 GB RAM / mindestens 80 GB SSD/NVMe für Image-Builds auf dem Server. Dies ist eine Startdimensionierung, kein Lastnachweis. Ein kleineres System kann für vorgebaute Images reichen. Bevorzugt Deutschland/EU und flexible Abrechnung ohne lange Bindung. Hetzner CX33 wäre passend (Verfügbarkeit laut öffentlicher Produktseite derzeit nicht gegeben); Preise/Verfügbarkeit im Bestellprozess bestätigen. Keine teuren Ersatzpläne allein für diese Übung erzwingen. Kaufentscheidung liegt beim Entwickler. Domain erst bei geklärtem Namen und Bedarf; noch keine DNS- oder öffentliche HTTPS-Aktivierung.
- Lokalen TLS-Stand sichern: `git status --short`, `git check-ignore .env.tls .env.smoke`, IPAM-Korrektur in `compose.tls.yaml` vor Commit prüfen: Subnetz `172.30.82.0/24`, Gateway `172.30.82.1`, dynamischer Pool `172.30.82.128/25`, feste Caddy-IP `172.30.82.2`. Archiv vom 15.12. enthält noch den alten Pool; Korrektur nicht erneut ausführen, wenn lokal bereits vorhanden. Nur geprüfte Dateien committen (`feat(deployment): lokalen HTTPS-Stack mit Caddy absichern`). Keine privaten Schlüssel, Env-Dateien oder lokalen Datenbankdaten übertragen.
- Windows: eigenen passphrasengeschützten Ed25519-Schlüssel für den VPS erstellen, z. B. `$HOME/.ssh/devco_vps`; vorhandenen Schlüssel nicht überschreiben. Nur `.pub` in Anbieter-Konsole eintragen. Private Datei bleibt lokal. Anbieter-Konto möglichst mit MFA absichern. Servername `devco-staging`, Ubuntu 24.04 LTS, öffentliche IPv4 für SSH, IPv6 optional. Zugriff zunächst ausschließlich über SSH. Provider-Firewall vor dem Start bzw. direkt beim Erstellen zuordnen: TCP 22 nur von eigener öffentlicher IPv4 `/32` (oder ausdrücklich berechtigter IPv6 `/128`), keine Freigabe für 80, 443, 8080, 8088, 8443, 5432/5433; ausgehend für Updates und Image-Downloads zulassen. Bei dynamischer IP Regel im Provider-Panel anpassen. Docker-Portfreigaben nicht allein mit UFW absichern.
- Initiale SSH-Verbindung mit Schlüssel zum Anbieter-Standardkonto (bei Hetzner Ubuntu üblicherweise root), Hostkey anhand Anbieter-Konsole bzw. sicherem unabhängigen Fingerabdruck prüfen. Neuen Benutzer `deploy` mit sudo anlegen, öffentlichen autorisierten Schlüssel mit passenden Eigentümer-/Dateirechten kopieren. Zweite SSH-Verbindung als deploy und `sudo -v` erfolgreich prüfen, ursprüngliche Verbindung offen lassen. Erst danach SSH-Passwortlogin, Keyboard-Interactive und direkten Root-SSH-Login per `/etc/ssh/sshd_config.d/00-devco.conf` deaktivieren; `sudo sshd -t`, effektive Werte mit `sudo sshd -T` kontrollieren, `sudo systemctl reload ssh`, dritte neue Verbindung testen. Bei Fehler nicht die bestehende Administratorsitzung schließen; Provider-Konsole/Rescue als Rückfall.
- Ubuntu aktualisieren, bei Bedarf kontrolliert neu starten. Docker Engine aus dem offiziellen APT-Repository (Ubuntu Noble) samt Buildx und Compose-Plugin installieren; Version >=28, `sudo docker run --rm hello-world`, `sudo docker version`, `sudo docker compose version`, `sudo systemctl is-active docker`. Docker-Daemon nicht über TCP öffentlich freigeben. `deploy` nicht pauschal zur root-äquivalenten docker-Gruppe hinzufügen; Docker-Befehle zunächst explizit mit sudo ausführen. Speicher und Plattenplatz (`free -h`, `df -h /`), Listener (`sudo ss -lntup`) und externe Firewall prüfen. Keine Anwendung auf öffentlichen Ports starten.
- Abnahme B.1: VPS mit Kostenentscheidung tatsächlich erstellt oder ausdrücklich verschoben; nur erlaubter SSH-Zugriff, deploy mit sudo, keine Passwort-/Root-SSH-Anmeldung, aktuelle Pakete, Docker/Compose und Testcontainer erfolgreich. Kein Java/Node/PostgreSQL auf Host separat installieren; sie kommen später aus Containern. Keine neue Anwendungsklasse oder Migration. Keine echte VPS-Abnahme behaupten, bevor die Befehle auf dem Server erfolgreich durchgeführt wurden.

### Referenz 14.2 A – lokale Abnahme laut Entwickler; Teilnachweise in Logs

### Dateien und lokaler Ablauf 14.2 A

- Neue `backend/src/main/resources/application-docker-tls.properties`: `server.address=0.0.0.0` und `server.tomcat.remoteip.internal-proxies=172.30.82.2/32`; ursprüngliches `application-prod.properties` unverändert lassen. Keine Java-/TS-Klasse oder Migration ändern.
- Bestehendes `frontend/Dockerfile` vollständig um den Caddy-Stage `tls-runtime` vor dem unveränderten Nginx-Stage erweitern. Neue `frontend/Caddyfile` mit `admin off`, `skip_install_trust`, `{$DEVCO_SITE_ADDRESS}`, API-Proxy zu `backend:8080`, explizitem `X-Forwarded-Port {$DEVCO_PUBLIC_PORT}`, Header-Bereinigung, 64-KiB-Limit, Asset-/SPA-Routing. `compose.tls.yaml` mit eigenem `edameh-tls_postgres_data`, Caddy-Volumes, `prod,docker-tls`, Subnetz und Loopback-Port. Keine Änderungen an `compose.yaml`, `compose.smoke.yaml`, bestehenden DB-Volumes oder Nginx-Konfiguration.
- `.env.tls` lokal erzeugen, falls nicht vorhanden oder leer UND noch kein TLS-DB-Volume existiert. Passwort nicht ändern, wenn Volume besteht. Git-Ignore prüfen; nicht in Git, Chat oder Docker-Build übernehmen.
- Im Projektstamm PowerShell-Funktion `tls { docker compose -p edameh-tls --env-file .env.tls -f compose.tls.yaml @args }`; `tls config --quiet`, `tls up --build -d --wait --wait-timeout 180`, `tls ps`, `tls exec frontend caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile`. `--wait` bestätigt hier nicht die API-Bereitschaft; GET separat prüfen. Bei Fehlern Logs von frontend/backend/postgres lesen, kein Volume löschen.
- Caddy-Root-Zertifikat nur aus dem eigenen lokalen Container per `tls cp frontend:/data/caddy/pki/authorities/local/root.crt` in TEMP kopieren. Mit `curl.exe --ssl-revoke-best-effort --noproxy "*" --resolve devco.localhost:8443:127.0.0.1 --cacert ...` bei Windows-Schannel und ausschließlich lokaler Test-CA HTTPS-Vertrauen prüfen; kein `-k`. Dieselbe lokale Option auch für beide Forwarded-Header-Testrequests verwenden. Für Browserabnahme optional nur dieses lokale Root im CurrentUser-Root-Store importieren, exakten Fingerabdruck notieren und nach dem Test wieder entfernen. Nie die Root-Private-Key-Datei kopieren, nie lokale CA öffentlich verwenden. Keine Zertifikatswarnungen übergehen.
- GET `/api/kategorien` 200 JSON, GET `/api/benutzer/ich` 401 für Gast, direkte React-Route 200 HTML, fehlendes Asset 404. Registrieren, Logout, Login, Anzeige erstellen und ggf. Zwei-Konten-Nachricht auf `https://devco.localhost:8443`. DevTools: JSESSIONID Secure+HttpOnly+SameSite=Lax; XSRF-TOKEN Secure, lesbar, SameSite=Lax. Keine Cross-Origin-Freigabe. POST ohne CSRF 403, regulärer POST Erfolg.
- Manipulierten `X-Forwarded-For: 203.0.113.99`, `X-Forwarded-Proto: http`, `X-Forwarded-Port: 1234` an lokalen GET senden. Tomcat-Accesslog `/tmp/devco-access/*.log` muss die tatsächlich von Caddy beobachtete Adresse (bei Docker Desktop ggf. NAT-/Gateway-IP), nicht die gefälschte IP und möglichst nicht die Caddy-Adresse zeigen. Dies ist ein lokaler Test, keine Garantie der öffentlichen Client-IP-Erfassung. Keine IP-Logs öffentlich ohne Datenschutzprüfung. `tls exec frontend id` und `tls exec backend id` unprivilegiert. `tls down` ohne `-v` nach Abnahme; lokalen Root aus Windows-Trust-Store entfernen. Kein öffentliches HTTP in 14.2 A; Redirect mit realer Domain im späteren 14.2-B-Deployment testen. Bis zur Fortsetzung des lokalen TLS-Tests den temporär vertrauten Root anhand seines exakten Fingerabdrucks aus dem CurrentUser-Root-Store entfernen, sofern noch vorhanden; keine Volumes löschen.

### Abgenommene Referenz 14.1

Schritt 14.1 – Dockerisierung und lokaler Deployment-Test (Erfolg laut Entwickler; keine unabhängige Neuausführung).

### Ziel und Dateien

- Nur neue Infrastrukturdateien: `backend/Dockerfile`, `backend/.dockerignore`, `frontend/Dockerfile`, `frontend/.dockerignore`, `frontend/nginx.conf`, `compose.smoke.yaml` und ignorierte `.env.smoke` mit ausschließlich lokalen, neu erzeugten DB-Zugangsdaten. `compose.yaml`, `.env`, `application-prod.properties`, vorhandene Java-/TypeScript-Dateien und Migrationen unverändert lassen.
- Backend-Image `devco-backend:smoke`: `eclipse-temurin:25-jdk-noble` baut mit Maven Wrapper (`-DskipTests package`, BuildKit-Maven-Cache; Integrationstests vorher auf dem Host), `eclipse-temurin:25-jre-noble` startet `/app/app.jar` als UID/GID 10001. `backend/config/`, lokale Konfigurationen, `.env*`, `target/` u. a. aus dem Build-Kontext ausschließen. Keine Secrets per Build-ARG oder im JAR.
- Frontend-Image `devco-frontend:smoke`: `node:24-bookworm-slim`, `npm ci --include=dev`, explizit reale Same-Origin-API (`VITE_USE_MOCK_API=false`, `VITE_API_BASE_URL=`), `npm run build`, Mock-Service-Worker aus `dist/` entfernen. Nur `dist/` und Nginx-Konfiguration in `ghcr.io/nginx/nginx-unprivileged:stable-alpine`. Keine Host-`node_modules`, keine `.env` im Build. Nginx hört auf 8088, leitet `/api/` ohne Pfadumschreibung an `http://backend:8080` weiter, erhält den Host einschließlich Port, entfernt Forwarded-Header, begrenzt Request-Body auf 64 KiB, liefert React-Routen per `index.html`-Fallback und unbekannte Assets/API-Wurzel nicht als React-HTML aus.
- `compose.smoke.yaml` hat Projektname `edameh-smoke`, Dienste `postgres`, `backend`, `frontend`, Volume `edameh-smoke_postgres_data`, separates internes DB-Netz und Web-Netz. Nur Nginx veröffentlicht `127.0.0.1:8088:8088`, PostgreSQL und Backend haben keine Host-Portfreigabe. Docker Engine >= 28 verwenden. PostgreSQL-Healthcheck per `pg_isready` mit TCP; Backend startet danach. Frontend-Healthcheck über GET `/api/kategorien` durch Nginx, nicht HEAD. Der Backend-Container nutzt das Profil `prod` mit den ausschließlich lokalen Compose-Overrides für Bind-Adresse, unsichere HTTP-Cookies und deaktivierte Forwarded-Verarbeitung. Rate-Limiter bleibt aktiv; alle lokalen Clients teilen die Proxy-IP. Kein öffentlicher Betrieb, kein TLS. Browser-URL `http://localhost:8088` (anderer Host als `127.0.0.1:5173`, Cookies sind nicht portgebunden).
- `.env.smoke` nur einmal anlegen, mit `SMOKE_DB_NAME=edameh_smoke`, `SMOKE_DB_USER=edameh_smoke` und einem lokal erzeugten Zufallswert für `SMOKE_DB_PASSWORD`; ignoriert halten, nicht senden oder committen. Bei bestehendem Volume Passwort nicht beiläufig neu erzeugen. Das Postgres-Initialkonto ist im Smoke-Test gleichzeitig Anwendungs-/Migrationskonto; getrennte Rollen, sichere Secret-Bereitstellung und Backup folgen für den öffentlichen Betrieb.

### Lokale Abnahme 14.1

1. Docker Desktop im Linux-Container-Modus starten, `docker version`/`docker compose version` prüfen; Docker Engine >=28. Im normalen Projektstamm bleiben; laufende IDE-/Vite-Instanzen können gestoppt werden, Entwicklungsdatenbank nicht löschen. Vor Build `backend: .\mvnw.cmd clean test`, `frontend: npm test`, `npm run lint`, `npm run build` ausführen. Die bestehende Freigabelücke 13.3 B bleibt separat offen.
2. Im Projektstamm `.env.smoke` erstellen und `git check-ignore .env.smoke` prüfen. Immer `docker compose -p edameh-smoke --env-file .env.smoke -f compose.smoke.yaml ...` verwenden; keine Verwendung des Entwicklungs-Compose-Files für Smoke-Operationen. `config --quiet`, danach `up --build -d --wait --wait-timeout 180`, anschließend `ps`. Datenbank und Frontend müssen healthy sein, Backend running. Bei Fehlern `logs --tail=100 backend` bzw. `logs --tail=100 frontend`, keine Zugangsdaten veröffentlichen. Bei einem geänderten Backend-Container und 502 gegebenenfalls Nginx neu starten.
3. `curl.exe -i http://localhost:8088/api/kategorien` → 200 JSON; `curl.exe -i http://localhost:8088/api/benutzer/ich` → 401 JSON; direkter Aufruf `/registrieren` → 200 HTML der SPA. Die Browseranfragen müssen auf Port 8088 bleiben. Normales Fenster und InPrivate für zwei neue Testkonten verwenden; keine produktiven personenbezogenen Daten. Registrierung (201), Login (200), Logout (204), Profil, Anzeigenanlage, erste Nachricht (201), Lesen/PATCH (204), Reload der React-Route und persistenter Datenabruf prüfen; keine Mock-Oberfläche. Cookies prüfen: Session HttpOnly, SameSite=Lax, CSRF-Cookie lesbar, Secure absichtlich aus ausschließlich im lokalen HTTP-Smoke-Test. Bei 429 mindestens Retry-After (60 s) abwarten, keine Limiter-Deaktivierung.
4. Nach Anlage einer Testanzeige `docker compose -p edameh-smoke --env-file .env.smoke -f compose.smoke.yaml down` (ohne `-v`), anschließend `up -d --wait --wait-timeout 180` mit denselben Zugangsdaten. Nach erneutem Login gespeicherte Anzeige und Nachrichten prüfen. Alte Session darf nach Prozessneustart nicht vorausgesetzt werden, da kein persistenter Session-Store vorgesehen ist. Entwicklungsdatenbank bleibt getrennt. Nur den Smoke-Stack mit `down` beenden, keine Volumes löschen.
5. Vor Abschluss `docker compose ... exec backend id` (nicht Root) und `exec frontend id` (nicht Root) prüfen, `ps` auf ausschließliche Loopback-Portfreigabe prüfen. Mit Compose `cp backend:/app/app.jar` das tatsächliche Image-JAR in einen temporären Pfad kopieren und per `jar tf` auf `application-local` und `.env` prüfen. Das ist nur eine Dateinamenprüfung, keine vollständige Secret-Prüfung. Lokale Secrets nicht in Git/JAR/Image. Erneute Build-/Abnahmeergebnisse melden. Commit nach Erfolg: `build(deployment): Lokalen Docker-Stack mit Nginx einrichten`.

### Noch offene Referenz: Integration 13.3 B

Integration 13.3 B: abschließende End-to-End-Abnahme am realen lokalen Backend.

13.3 A wurde vom Entwickler vollständig erfolgreich durchgeführt. Der bestätigte Stand kann mit `feat(frontend): Nachrichten-Pagination und Lesestatus-Synchronisierung implementieren` gesichert werden, sofern noch nicht geschehen. Vor `git add -A` den Status und lokale Secrets prüfen. Keine neue Anwendungscodeänderung, Dependency oder Migration in 13.3 B. Die folgenden Prüfergebnisse sind noch offen; keine vorweggenommene Abnahme.

### Vorbereitung

- Vorhandene funktionierende lokale Prozesse weiterverwenden: PostgreSQL via `docker compose up -d postgres`, Backend mit Profil `local` auf Port 8080, Frontend mit `npm run dev` auf `http://127.0.0.1:5173`, Mock deaktiviert. Origin nicht wechseln.
- Konto A im normalen Fenster (Eigentümer), Konto B im InPrivate-Fenster (Teilnehmer). URLs der Testanzeige und Unterhaltung aufbewahren. Testanzeige erst im letzten Abschnitt löschen. Ausschließlich lokale Testdaten verwenden.
- Network/Netzwerk vor den Aktionen mit F12 öffnen, Fetch/XHR auswählen. Bei Fehlern Methode, Pfad, HTTP-Status und Response protokollieren; keine Passwörter, Cookies oder CSRF-Token weitergeben.

### B1 – Profil, Anzeigenbearbeitung und Filter

1. A öffnet `/profil/bearbeiten`, setzt Anzeigename `Test Eins V2`, Über mich `Ich entwickle Backend-Anwendungen mit Java und Spring Boot.`, Standort `Dortmund`, bevorzugte Arbeitsweise `Remote`, Technologien `Java` und `Spring Boot`. Optionalen Links leer lassen. `Änderungen speichern` klicken: PUT `/api/profile/ich` → 200; nach F5 müssen die Daten erhalten sein. B aktualisiert das Gespräch und öffnet A's öffentliches Profil; die neuen öffentlichen Daten sind sichtbar, keine E-Mail oder Passwort-Hashes im öffentlichen DTO.
2. A öffnet `/meine-anzeigen`, bei der Testanzeige `Bearbeiten`: Titel `E2E-Test – Nachrichten V2`, Beschreibung `Dieses Projekt dient der abschließenden Integration von DevCo.`, Kategorie Backend, Projektstand In Entwicklung, genau Java und Spring Boot, Remote, Standort Dortmund. `Änderungen speichern`: PUT `/api/anzeigen/{id}` → 200, Anzeigen-ID bleibt gleich.
3. B öffnet `/anzeigen` und sucht nach dem eindeutigen Titel. Kategorie Backend/Frontend, Technologien Java + Spring Boot bzw. zusätzlich Python (AND), Arbeitsweise Remote/Vor Ort, Standort Dortmund/Berlin jeweils positiv/negativ prüfen. Zwischen negativen Fällen passenden Filter wiederherstellen. `Zurücksetzen` entfernt die Filter. A darf seine eigene Anzeige nicht in der öffentlichen Liste sehen, aber unter `/meine-anzeigen`.

### B2 – Reale Mehrseiten-Pagination, Lesestatus und mobile Darstellung

1. Nur die bereits existierende Testunterhaltung verwenden. A bleibt auf `/nachrichten` ohne ausgewähltes Gespräch. B öffnet die konkrete Gesprächs-URL. 55 nummerierte Testnachrichten zusätzlich zu vorhandenen Nachrichten erzeugen; vorzugsweise über das im Chat bereitgestellte lokale Konsolenskript. Das Skript prüft den lokalen Origin, den Gesprächspfad, den Testtitel und die angemeldete Identität, verlangt Bestätigung, holt den Raw-CSRF-Token aus dem Cookie und sendet 55 aufeinanderfolgende POSTs mit eindeutigem Batch-Präfix. Bei Fehler sofort stoppen, Verlauf aktualisieren und gespeicherte Nachrichten prüfen; keine unkontrollierte Wiederholung. Keine direkten SQL-INSERTs, um Service und echte HTTP-Schnittstelle mitzuprüfen.
2. B lädt die Seite vollständig neu. Bei unverändertem Nachrichtenbestand umfasst Seite 0 die letzten 50 Nachrichten; aus dem neuen Batch sind das 06–55. Ältere Nachrichten 01–05 und der bisherige Verlauf erschienen historisch erst nach `Ältere Nachrichten laden`; ab geplantem B.4 stattdessen im Verlauf nach oben scrollen. In Network Seite 0 und anschließend Seite 1 (`size=50`) mit 200 und plausiblen Pagination-Metadaten prüfen. Bei mehr als 100 Nachrichten sind weitere Seiten möglich. Jede Batch-Nachricht soll genau einmal erscheinen. Den Scrollanker am Übergang von neuer zu älterer Seite prüfen, nicht bloß die neue Gesamtzahl.
3. A klickt auf der unselektierten Inbox `Aktualisieren` und kontrolliert den Ungelesen-Zähler (55 zusätzliche, bei vorher vollständig gelesenem Verlauf genau 55). A öffnet das Gespräch; PATCH `/api/unterhaltungen/{id}/gelesen` → 204; Badge verschwindet. Auch die älteren Seiten müssen gelesen sein, wenn B danach aktualisiert und sie lädt. Bei bereits geladenen älteren Seiten eine neue Nachricht über das UI senden und nach Erfolg prüfen, dass ältere Seiten erhalten bleiben.
4. F12 → Gerätesymbol/Device Toolbar, z. B. 390 px Breite. `/anzeigen`, `/meine-anzeigen`, `/nachrichten` und das Gespräch prüfen: kein horizontaler Seitenüberlauf, bedienbare Filter, Texte und Senden-Button sichtbar; `Zurück zum Postfach` führt in die Liste. Nach der Prüfung Desktopmodus wiederherstellen. Kein Ersatz für echte Gerätetests.

### B3 – Vorübergehender GET-Fehler

- B lässt das Gespräch samt geladenem Verlauf offen. In DevTools Network Request Blocking nur `*/api/unterhaltungen/{gespraechsId}/nachrichten*` blockieren; `Aktualisieren` klicken. Die vorhandenen Nachrichten dürfen nicht verschwinden. Nach dem vorgesehenen Query-Retry soll ein verständlicher Fehler mit Möglichkeit zum erneuten Versuch erscheinen. Keine Schreiboperation durchführen. Blockierregel wieder entfernen/deaktivieren, dann `Erneut versuchen` oder `Aktualisieren`; GET 200, Verlauf verfügbar. Falls Request Blocking nicht verfügbar ist, kann temporär Offline getestet werden; TanStack Query kann offline pausieren, daher nicht zwingend sofort eine Fehlermeldung erwarten. Online wiederherstellen. Keine Container/Volumes löschen.

### B4 – Gäste- und Drittbenutzerzugriff

1. B in InPrivate abmelden. Gesprächs-URL öffnen: Weiterleitung zur Anmeldung. Optional direkter GET auf `/api/unterhaltungen/{id}/nachrichten` im selben Gastfenster: 401. Eine erfundene Gesprächs-ID ist kein Ersatz für die 403-Prüfung.
2. Im selben InPrivate-Fenster ein drittes, nicht beteiligtes Testkonto C anmelden/registrieren. Kein Gespräch mit A starten. A bleibt im normalen Fenster angemeldet. In C `/nachrichten/{id}` der bestehenden A-B-Unterhaltung öffnen: kein privater Verlauf; GET `/api/unterhaltungen/{id}` → 403. Direkter GET `/api/unterhaltungen/{id}/nachrichten?page=0&size=50` → 403, keine `content`-Liste. Optional POST/PATCH mit gültigem CSRF-Header (lokales Prüfsnippet im Chat) ebenfalls 403; keine Nachricht oder Lesestatus-Änderung. Eine sicher nicht vorhandene Gesprächs-ID liefert 404 für angemeldete Benutzer. Bei aktivem Testinserat GET `/api/anzeigen/{id}` → 200; direkter Editor `/anzeigen/{id}/bearbeiten` zeigt Zugriffsschutz, aber das allein ist noch kein serverseitiger PUT-Test. Besitzer-Autorisierung ist automatisiert getestet.

### B5 – Schließen und Soft Delete

1. A öffnet `/meine-anzeigen`, Testanzeige `Schließen` → Dialog `Anzeige schließen`. POST `/api/anzeigen/{id}/schliessen` → 204. A findet sie unter `Geschlossen`, nicht unter `Aktiv`. C findet sie öffentlich nicht mehr und erhält beim direkten Detailabruf 403. Mit gültigem CSRF-Token liefert ein direkter Startversuch durch C `409 ADVERTISEMENT_CLOSED`; kein neues Gespräch. C meldet sich ab, B meldet sich im privaten Fenster wieder an.
2. B öffnet die geschlossene Anzeigen-URL: Hinweis `Diese Anzeige ist geschlossen`, bestehendes `Unterhaltung öffnen`, kein neuer Kontakt. B sendet im bestehenden Gespräch eine Nachricht `Nachricht nach dem Schließen.`; A öffnet/aktualisiert dasselbe Gespräch, Nachricht sichtbar. IDs unverändert.
3. Erst danach A → `/meine-anzeigen` → bei der Testanzeige `Löschen` → `Anzeige löschen`. DELETE `/api/anzeigen/{id}` → 204. Anzeige fehlt jetzt auch in `Alle` und `Geschlossen`. Die alte Anzeigen-URL liefert für A und B 404. Bestehende Unterhaltung bleibt über `/nachrichten/{id}` erreichbar. A sendet `Nachricht nach dem Löschen.`; B aktualisiert und sieht den Text. Der Anzeigen-Link im Gespräch darf 404 liefern; alte Nachrichten und Gesprächs-ID bleiben erhalten.

### Abnahme und Abschluss

- Alle Ergebnisse getrennt festhalten: Profil; Anzeige/Filter; reale Pagination/Scrollposition; Lesestatus über Seiten; mobile Darstellung; temporärer Netzwerkfehler und Wiederherstellung; Gast 401; Nichtteilnehmer 403; Schließen/409; Soft Delete/404 und weiter nutzbares Gespräch.
- Die zuletzt bestätigten 253 Backend-Tests und die erfolgreichen automatisierten Frontend-Tests bleiben die bisherige Basis. Nach eventuellen Änderungen alle betroffenen Tests erneut ausführen; für den finalen Stand `npm test`, `npm run lint`, `npm run build` und `.\mvnw.cmd clean package` bestätigen. Keine neue Testanzahl erfinden. Solange 13.3 B offen ist, keine vollständige Browserabnahme oder öffentliche Freigabe behaupten.
- Ein Fehlschlag ist Anlass zur gezielten Korrektur vor Deployment, nicht zum Ignorieren der Prüfung. Die gleichzeitige Kontoänderung über mehrere normale Tabs ist weiterhin ein eigener Cache-Isolationspunkt und muss vor einer öffentlichen Freigabe bewertet/abgesichert werden.

### Abgenommener Ablauf 13.3 A (Referenz)

Der folgende Ablauf wurde in der vorigen Runde bereitgestellt und laut Entwickler vollständig erfolgreich durchgeführt. Die Anleitung bleibt als reproduzierbare Referenz erhalten.

### Vorbereitung

1. Falls bereits alles läuft, keine zweite Backend-/Frontend-Instanz starten. Andernfalls Docker Desktop starten, im Projektstamm `docker compose up -d postgres` ausführen und die Datenbank starten lassen.
2. In einem eigenen PowerShell-Fenster nach `backend` wechseln und `.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"` starten. Arbeitsverzeichnis bleibt `backend`; auf `Started DevCoApplication` warten. Alternativ die vorhandene funktionierende IntelliJ-Konfiguration mit Profil `local` verwenden.
3. In einem weiteren PowerShell-Fenster nach `frontend` wechseln und `npm run dev` ausführen. Die aktuelle Konfiguration erwartet `http://127.0.0.1:5173` und leitet `/api` an Port 8080 weiter. Keine Änderung der vorhandenen `.env.development.local` notwendig: `VITE_USE_MOCK_API=false`, `VITE_API_BASE_URL=`.
4. In allen Fenstern exakt denselben Origin benutzen. `localhost` und `127.0.0.1` nicht während des Tests wechseln.
5. Ein normales Edge-Fenster für Konto A und ein InPrivate-Fenster für Konto B verwenden. In Edge über `...` → `Neues InPrivate-Fenster` oder `Strg+Umschalt+N`. Zwei normale Tabs oder zwei private Fenster sind kein Ersatz für diese Trennung.
6. Zwei unterschiedliche Testkonten verwenden, beispielsweise Anzeigenamen `Test Eins` und `Test Zwei` mit unterschiedlichen E-Mails. Vorhandene Konten über `/anmelden` anmelden; neue über `/registrieren` anlegen. Registrierungsfelder: `Anzeigename`, `E-Mail`, `Passwort`, `Passwort bestätigen`, danach `Registrieren`.
7. In beiden Fenstern `/profil` öffnen und unterschiedliche Anzeigenamen kontrollieren. Danach in A die Seite neu laden: A muss A bleiben, obwohl B im privaten Fenster angemeldet ist. Beim Nachweis müssen keine Cookie-Werte kopiert werden.

### Network beobachten

- DevTools mit F12 öffnen, `Network`/`Netzwerk` wählen und `Fetch/XHR` anklicken. Den Filter bei Bedarf auf `/api` setzen.
- DevTools vor der zu prüfenden Aktion öffnen. Jede Zeile stellt einen Request dar. Auf die Zeile klicken, unter `Headers` Methode/URL/Status und unter `Response` den Antwortinhalt prüfen. Ein leerer Response-Body ist bei den unten genannten Endpoints ausdrücklich korrekt.
- `GET /api/benutzer/ich` kann vor einer Anmeldung erwartungsgemäß 401 liefern. Das ist getrennt von einem Fehler nach erfolgreicher Anmeldung zu beurteilen.
- Bei einem Fehler Schritt, Fenster/Konto, Request-Methode, URL, Status und Response erfassen. Passwörter und Cookie-/Token-Werte nicht mitsenden. Nach unklarem Versandfehler zuerst den Verlauf aktualisieren; ein POST wird nicht automatisch wiederholt und könnte bereits gespeichert worden sein.

### Ablauf A: Anzeige und erster Kontakt

1. Konto A öffnet `/anzeigen/neu` (`Anzeige aufgeben`).
2. Eine klar erkennbare Testanzeige erstellen: Titel `E2E-Test – Nachrichten`, Kategorie `Backend`, Beschreibung `Diese Anzeige dient nur dem Test von Nachrichten und Lesestatus.`, Projektstand `Idee / Planung`, Technologie `Java`, Arbeitsweise nur `Remote`. Projektlink kann leer bleiben; ein Standort ist bei ausschließlich Remote nicht erforderlich.
3. `Anzeige veröffentlichen` klicken und die URL der Anzeigendetails kopieren. Die Anzeige unter `Meine Anzeigen` kontrollieren; sie gehört nicht in die öffentliche Anzeigenliste von A.
4. A öffnet `/nachrichten` **ohne Gesprächs-ID** und lässt diese Liste geöffnet. So ist der Ungelesen-Zähler vor dem Lesen sichtbar.
5. B öffnet die kopierte Anzeigen-URL im InPrivate-Fenster. `Nachricht senden` klicken. Im Dialog `Deine Nachricht` den Text `Hallo Test Eins, das ist Nachricht 1.` eintragen und `Senden` klicken.
6. B wird in das neue Gespräch unter `/nachrichten/{id}` geführt. Die eigene erste Nachricht muss genau einmal erscheinen. Die Gesprächs-URL für die weiteren Prüfungen aufbewahren. Die Gesprächs-ID und die Anzeigen-ID müssen nicht gleich sein.

### Ablauf B: Eingang, Lesestatus und Antwort

1. A bleibt auf `/nachrichten` ohne ausgewähltes Gespräch und klickt `Aktualisieren`. Das Gespräch mit B muss mit einer ungelesenen Nachricht erscheinen.
2. A klickt auf dieses Gespräch. Die Nachricht wird geladen; der Client markiert eingegangene ungelesene Nachrichten per PATCH und lädt Inbox/Verlauf erneut. Der Ungelesen-Zähler verschwindet. Ein eigenes sichtbares Badge mit der Ziffer 0 ist nicht erforderlich.
3. B klickt im Gespräch `Aktualisieren`. Unter seiner eigenen ersten Nachricht muss jetzt `Gelesen` stehen. Ohne diesen Abruf muss die Änderung nicht sichtbar werden.
4. A schreibt im Feld mit dem Platzhalter `Schreib eine Nachricht …` den Text `Hallo Test Zwei, deine Nachricht ist angekommen.` und klickt `Senden`.
5. B klickt `Aktualisieren`. Die Antwort muss genau einmal erscheinen; die geöffneten Nachrichten werden als gelesen verarbeitet.
6. A klickt danach ebenfalls `Aktualisieren`. Unter A's Antwort muss `Gelesen` stehen.
7. B geht zur gleichen Anzeigen-URL zurück und benutzt `Unterhaltung öffnen`. Es muss dieselbe Gesprächs-ID geöffnet werden. Kein zweites Gespräch und keine zusätzliche Kopie der ersten Nachricht dürfen entstehen. Dieser UI-Test prüft den direkten Wiederöffnungsfluss; der HTTP-200-Wiederverwendungspfad des Start-Endpunkts ist davon getrennt und bereits durch automatisierte Tests abgedeckt.
8. Beide Fenster einmal mit F5 neu laden und das Gespräch wieder öffnen. Identität und bisherige Nachrichten müssen erhalten bleiben. Das bloße Wechseln zwischen Fenstern ersetzt `Aktualisieren` nicht.

### Ablauf C: Abmeldung und erneute Anmeldung

1. Die Gesprächs-URL aufbewahren. B öffnet oben das Benutzermenü (Avatar) und klickt `Abmelden`; in schmaler Ansicht über `Menü` → `Abmelden`.
2. B ruft die aufbewahrte Gesprächs-URL erneut auf. Erwartet: Anmeldung statt privater Gesprächsansicht.
3. A lädt im normalen Fenster `/profil` neu. A muss weiterhin angemeldet sein; B's Abmeldung darf A's unabhängige Session nicht beenden.
4. B meldet sich mit demselben Konto erneut an. Danach dieselbe Gesprächs-URL öffnen und `Nachricht nach erneuter Anmeldung.` senden. A öffnet wieder die aufbewahrte Gesprächs-URL und klickt dort `Aktualisieren`, um diese Nachricht abzurufen. Damit wird eine Schreiboperation nach Session-/CSRF-Erneuerung praktisch geprüft.

### Erwartete API-Ergebnisse

| Aktion | Request | Erwartung |
|---|---|---|
| Token initialisieren | `GET /api/csrf` | 200 |
| Neues Gespräch samt erster Nachricht | `POST /api/anzeigen/{anzeigeId}/unterhaltungen` | 201, JSON mit `id` und `anzeigeId` |
| Zugriff auf bestehendes Gespräch | `GET /api/unterhaltungen/{id}` | 200, leerer Body |
| Inbox laden | `GET /api/unterhaltungen` | 200, JSON-Liste |
| Aktuelle Nachrichtenseite | `GET /api/unterhaltungen/{id}/nachrichten?page=0&size=50` | 200, Seiten-DTO |
| Gelesen markieren | `PATCH /api/unterhaltungen/{id}/gelesen` | 204, leerer Body |
| Weitere Nachricht senden | `POST /api/unterhaltungen/{id}/nachrichten` | 201, leerer Body |
| Abmelden | `POST /api/abmeldung` | 204, leerer Body |

Nur bei tatsächlich ungelesenen empfangenen Nachrichten ist beim Öffnen ein PATCH zu erwarten. Das Backend markiert die gesamte Unterhaltung, nicht nur die gerade sichtbare Seite. Der Nachrichtenverlauf hat kein Polling und keinen WebSocket. B.6 ergaenzt lediglich Polling fuer den globalen Ungelesen-Status ausserhalb der Nachrichtenrouten.

### Arbeitsweise für weitere Schritte

- Antworten auf Persisch. Neue Backend-Klassen und ihre Verantwortlichkeiten nach dem jeweiligen Codeabschnitt ausführlich und verständlich erklären.
- Bei Frontend-Änderungen kurze Erklärung; am Ende vollständigen Inhalt jeder geänderten Datei direkt im Chat bereitstellen. Keine bloßen Ausschnitte oder ausschließlich Download-Dateien für Anwendungscode.
- Für manuelle Aufgaben konkrete Reihenfolge, Ort/Fenster, Namen der Felder/Buttons, Beispieldaten und erwartetes Ergebnis nennen. Erforderliche Vorbereitung und Fehlerbericht ebenfalls erklären.
- Nach jedem abgeschlossenen Abschnitt vollständige aktuelle Fassungen von API Contract und Project Context bereitstellen. Bestätigte, nur statisch geprüfte und noch offene Ergebnisse auseinanderhalten.

---

## Nächster Schritt

1. Schritt 19: README und kanonische Dokumentation übernehmen, tatsächliche Screenshot-/Asset-Nachweise prüfen und Dokumentation committen.
2. Schritt 20: finale Release-Prüfung des aktuellen Commits mit CI, Secret-Scan, Dependency-/Image-Berichten, nachvollziehbarer E2E-/UI-Abnahme und Lizenzentscheidung; anschließend Git-Tag und GitHub-Release `v1.0.0`.
3. Danach neues Portfolio-Projekt beginnen. Keine öffentliche Webbereitstellung oder neue Produktfunktion in DevCo geplant.

## Offene Entscheidungen

- 15.3–18 laut Entwickler abgenommen; 17.3-Quellcode nachgewiesen. Keine neuen Produktwünsche. Vor Release: aktuelle CI-/Scan-Nachweise, Rechte der Assets und Lizenzentscheidung; keine Produktionsfreigabe.

- 14.1 und 14.2 A laut Entwickler erfolgreich; Teilnachweise der TLS-Laufzeit liegen vor, keine unabhängige Neuausführung oder neue Einzelprotokolle. VPS/Domain und öffentliches Webhosting aus dem aktuellen Portfolio-Umfang entfernt. Keine weiteren konkreten Design-/Funktionswuensche laut Entwickler. Keine Produktionsfreigabe. Bewegliche Base-Image-Tags vor Release auf Version/Digest und Schwachstellen prüfen. DB-Initialkonto noch nicht von Anwendung/Migration getrennt. Secrets in Container-Umgebungsvariablen sind für Docker-Administratoren lesbar. Keine öffentlichen Testdaten oder lokale CA verwenden.
- 13.3 B: in der manuellen Abnahme 18 laut Entwickler abgeschlossen; keine unabhängigen Einzelbelege. Nach den jüngsten UI-Änderungen den finalen Kandidaten kurz visuell prüfen.

- 13.2: Offset-Pagination ist keine konsistente Momentaufnahme. Neuere Nachrichten können während des Ladens die Seitengrenzen verschieben; ID-Deduplizierung verhindert doppelte Darstellung, aber keine garantiert lückenlose Historie. Refresh lädt die bereits vorhandenen Seiten erneut. Cursor-Pagination als spätere Optimierung. Infinite Query hält alle geladenen Seiten im Speicher und lädt sie bei Refresh erneut; bei sehr langen Verläufen Skalierungsgrenze prüfen.
- 13.2: Kein Chat-Polling oder WebSocket. B.6 ergaenzt lediglich den Ungelesen-Indikator ausserhalb der Nachrichtenrouten. Neue eingehende Nachrichten im Verlauf werden beim Öffnen, nach manueller Aktualisierung oder nach anderen vorgesehenen Refetch-Auslösern sichtbar. Scrollverhalten muss in einem echten Browser geprüft werden; jsdom hat kein reales Layout.
- 13.1: CSRF-Cookie-Lesen setzt Same-Origin voraus. 15.2 A ist abgenommen; 15.2 B ist server- und clientseitig umgesetzt und laut Entwickler abgenommen. Verbleibende GET-/Cache- und Race-Grenzen separat pruefen; unterschiedliche Testkonten in separaten Browserprofilen verwenden.

- Leere Unterhaltungen sind fachlich nicht zulässig. Die Regel ist auf Anwendungsebene umgesetzt; drei tatsächlich leere Testfixture-Pfade wurden in 12.4 korrigiert. Direkte SQL-Schreibzugriffe können die Regel weiterhin umgehen; kein Deferred-Trigger in V9.
- Reihenfolge der Nachrichtenseiten ist festgelegt. Die UI für ältere Seiten ist in 13.2 implementiert und automatisiert getestet; reale Pagination und Scrollposition laut Entwickler in 18 abgenommen; Cursor-Pagination bleibt eine spätere Option (Offset-Pagination kann bei neuen Nachrichten Seiten verschieben).
- Die reguläre Send-Anfrage ist nicht idempotent; keine automatische Wiederholung ohne gesondertes Konzept zur Deduplizierung.
- Authentifizierung mit realem Backend sowie Nachrichtenfluss und sichtbare Lesestatus-Synchronisation im Zwei-Konten-Grundfluss 13.3 A wurden vom Entwickler bestätigt; reale Mehrseiten- und weitere End-to-End-Prüfungen in 18 laut Entwickler erfolgreich. Der PATCH markiert im MVP die ganze Unterhaltung, einschließlich nicht geladener Seiten und eventuell zwischen GET und PATCH eingegangener Nachrichten. Ein Lesewasserzeichen für tatsächlich gesehene Nachrichten bleibt eine spätere Erweiterung. 13.2 verwendet die geladenen Nachrichten und den Ungelesen-Zähler im Postfach, merkt sich den zuletzt versuchten Lesestatus-Snapshot und invalidiert nach Erfolg beide Caches. Keine automatische Wiederholung desselben fehlgeschlagenen Snapshots.
- Review 12.1: Bytegrenze für BCrypt und Laufzeit-Härtung sind implementiert und getestet. Die Mindestlänge 8 bleibt vorerst bestehen; stärkere Passwortpolitik (insbesondere ohne MFA), kompromittierte Passwörter und eine spätere Migration auf Argon2id vor Veröffentlichung bewerten. Legacy-Konten mit früher akzeptierten Passwörtern über 72 Bytes wären vor einer Umstellung gesondert zu behandeln.
- Die Registrierung liefert weiterhin 409 für bekannte E-Mails; vollständiger Schutz vor Kontoenumeration ist damit nicht erreicht. Review 12.3 hat Limiter und Produktionskonfiguration implementiert; reale Deployment-Abnahme bleibt offen.
- Andere fachliche Dokumente (`domaenenmodell.md`, `datenbankentwurf.md`, `frontend-vorgaben.md`, `user-flows.md`) auf Übereinstimmung mit der Regel „Unterhaltung mit erster Nachricht“ prüfen; in diesem Aktualisierungsschritt wurden nur API Contract und Project Context bearbeitet.

- Review 12.3: Rate-Limit-Budgets sind initiale, nicht lastgetestete Werte. Ein globales Budget kann legitime Auth-Anfragen blockieren; ein E-Mail-Budget kann gezielt ausgeschöpft werden, und NAT-Nutzer teilen IP-Budgets. Nur eine Instanz, Zustand im RAM, keine permanente Sperre, kein Schutz vor sämtlichen Bot-/DDoS-Angriffen. Proxy-Rate-Limits auch für ungültige Requests/CSRF/JSON-Größe, gemeinsamer Zustand bei Skalierung und Monitoring vor öffentlicher Freigabe bewerten. Die E-Mail-Normalisierung deckt nicht sämtliche Provider-Aliase/Unicode-Sonderfälle ab.
- Review 12.3: `SameSite=Lax` passt zum vorgeschlagenen Same-Origin-Deployment. Keine vollständige TLS-/Reverse-Proxy-Installation erfolgt. HTTPS-Weiterleitung, feste zulässige Hosts, Überschreiben der Forwarded-Header, private Backend-Erreichbarkeit, sichere Datenbank-Zugänge, JAR-Prüfung und echte Browser-Cookie-Tests sind Release-Voraussetzungen.
- Review 12.2: Offset-Prüfung verhindert einen nicht darstellbaren JPA-Offset, aber keine teuren tiefen Seiten; bei realer Last Cursor-Pagination und sinnvolle Request-Grenzen evaluieren.
- Die unpaginierte Inbox und die Textsuche mit `lower(...) LIKE '%...%'` sowie lange Technologiefilter können bei wachsender Datenmenge teuer werden. Query-Pläne mit repräsentativen Daten messen; Trigram-Indizes, Filtergrenzen und Inbox-Pagination nicht ohne bewusste Vertragsentscheidung ergänzen.
- V8-Indexwahl und Query-Latenz sind noch nicht nachgewiesen. Hibernate-Statement-Zahl allein ist kein Lasttest und umfasst keine direkten JdbcTemplate-Abfragen. `datenbankentwurf.md` bei der finalen Dokumentationsprüfung an V8 anpassen.
- Datenintegrität: V9 sichert den Anzeige-Eigentümer der Unterhaltung und den Pflicht-Projektstand zusätzlich auf DB-Ebene. Absender-Teilnehmer-Regel und Mindestanzahl Nachrichten bleiben Domain-/Service-Invarianten; Schutz vor beliebigen direkten SQL-Schreibzugriffen ist nicht vollständig. `datenbankentwurf.md` und die übrigen fachlichen Dokumente nach Abnahme mit V9 und dem aktuellen Erstnachrichten-Flow abgleichen.
- Review 12.4: verbleibende Dependency-Warnungen einzeln nach Version, betroffener Funktion und Verwendungsumfang bewerten. Kein vollständiger SCA-Scan durchgeführt. Die neuen Patch-Versionen sind im POM des letzten ZIPs vorhanden; aktuelle JAR-/Dependency-Prüfung und Bewertung verbleibender Warnungen bleiben Release-Aufgaben.
- Weitere bekannte Review-Punkte: einheitliche Behandlung veralteter Sessions auch in Anzeigen/Profil, konsistente HTTP(S)-URL-Validierung, Input-Grenzen für lange Technologiefilter und Protokollierung ohne sensible Daten. Nicht in diesem Schritt umgesetzt; vor öffentlicher Freigabe bewerten.

---

## Änderungsprotokoll

### 2026-12-21 – DevCo, Abnahme 18 und Dokumentationsabschluss 19

- Aktuelle Quellcodebasis `5296980` geprüft; DevCo-Branding, technische Umbenennung, 17.3-Härtung und die E2E-Dokumentation liegen vor. Entwickler meldet erfolgreiche Abnahme; ältere 287 Backend-Testausführungen und 14 fehlerfreie Vitest-Dateieinträge sind in diesem ZIP enthalten.
- Root-/Frontend-README und kanonische Fach-/API-/Abnahmedokumentation vorbereitet. Keine neuen Dependencies, Migrationen oder Codeänderungen. Release 20 und aktuelle Freigabenachweise bleiben offen.

### 2026-12-17 – 15.2 B Backend-Testlauf fehlgeschlagen, Testmigration korrigieren
- Aktuelles ZIP und Maven-Protokoll geprueft: 260 Tests, 94 Failures, 0 Errors, 0 Skips. Fehlende Kontobindungs-Header in Alt-Tests und eine abweichende Namensassertion im neuen Test. Testhelper fehlt noch. Korrektur im Chat, keine Anwendungssicherheit abgeschaltet und keine erwarteten fachlichen HTTP-Statuscodes auf 409 umgestellt. Frontend und erneute Abnahme offen; keine eigene Ausfuehrung.

### 2026-12-17 – 15.2 B vollstaendige Implementierungsanleitung
- Vollstaendige Anleitung im Chat: Filter und Ausnahme, SecurityConfig/CORS, explizite Konto-IDs im Client und UI, Mock-Vertrag, Testmigration, Negativtests, Browserpruefung und gemeinsamer Build. Kein Quellcode-Archiv geliefert; Entwickler uebernimmt die Aenderungen selbst.
- Letztes ZIP vom 2026-12-16 enthaelt 15.2 A; keine neue Ausfuehrung und keine B-Abnahme. Kein VPS, keine Domain, keine oeffentliche Bereitstellung.

### 2026-12-16 – 15.2 A abgenommen, 15.2 B geplant
- Aktuelles ZIP und 255 Backend-Testberichte (35 XML-Dateien, keine Fehler) gelesen; 15.1 und 15.2 A laut Entwickler erfolgreich. Neuer Pflichtheader fuer Kontobindung als Zielvertrag dokumentiert. Keine Migration, keine eigene Testausfuehrung. Quellcodeanleitung im Chat, nur Dokumente als Dateien.

### 2026-12-16 – Portfolio-Fokus und Schritt 15.1
- VPS, Domain und öffentliches Hosting aus dem aktuellen Umfang entfernt; lokaler Docker-/TLS-Stack bleibt. CI, finaler Review, README und GitHub-Release ersetzen die öffentliche Deployment-Abnahme.
- Aus dem ZIP bestätigtes HTTP-N+1-Muster der Anzeigenkarten identifiziert. Additive Erweiterung beider Listen-DTOs, Service-Mappings, Frontend-Typen und Mock; Detailquery aus der Karte entfernt. Zwei neue Frontend-Regressionsfälle und parametrisierter Backend-Vertragstest als vollständige Dateien vorbereitet. Abnahme und Commit stehen aus. Keine Migration und keine Änderung bestehender Sicherheitsregeln. Historische Schritte unverändert dokumentiert.

### 2026-12-15 – Rückkehr zum Deployment-Plan, Beginn 14.2 B.1
- Entwickler meldet alle Tests der aktuellen Phase erfolgreich; lokale TLS-Abnahme 14.2 A laut Rückmeldung akzeptiert. Teilnachweise aus früheren Logs erhalten, keine erfundenen neuen Testzahlen oder eigenen Testläufe. Die nachträgliche IPAM-Korrektur und individuelle Restprüfungen sind nicht in einem neueren ZIP/Protokoll unabhängig nachgewiesen.
- Ursprünglichen Schritt 14.2 B (VPS/Domain/Deployment) wiederhergestellt, in B.1 sichere VPS-Basis und B.2 privates Staging/Domain/TLS unterteilt. Produktüberarbeitung nach Infrastruktur/Betriebsreview, aber zwingend vor Release und erneuter E2E-Abnahme. Kein Kauf, keine externe Bereitstellung, keine Freigabe durch den Chat.
- Ubuntu 24.04 LTS, x86-64, 8 GB RAM als Vorschlag für Staging mit lokalen Image-Builds; flexible Miete, Provider-Firewall, SSH-Key und sudo-Benutzer, Installation offizieller Docker-Pakete. Konkrete Preise und Verfügbarkeit vor Bestellung prüfen. Keine neue Java-/TS-Klasse, Dependency, Migration oder API-Regel. Nur vollständige Dokumente fortgeführt.

### 2026-12-15 – Produktüberarbeitung vor Deployment (14.2 B)
- Auf Entwicklerwunsch Kauf von VPS/Domain und öffentliche Veröffentlichung verschoben. 14.2 B ist jetzt Produktüberarbeitung; bisheriges 14.2 B wird 14.2 C. Konkrete Design-/Funktionswünsche stehen aus; keine ungefragte Erweiterung des MVP.
- Neues Archiv `Edameh Projekt(20261215-212655).zip` und übermittelte TLS-Laufzeitprotokolle berücksichtigt: Build, erfolgreicher Start nach IPAM-Korrektur, Caddy-Validierung, Backend mit V9 und HTTPS-GET 200 belegt. Kein eigener neuer Testlauf, keine komplette TLS-/Proxy-Abnahme behauptet. IPAM-Korrektur liegt noch nicht in einem neueren Archiv vor; lokale CA-Bereinigung und restliche 13.3-B-/14.2-A-Abnahmen bleiben offen.
- Kein Anwendungs- oder Infrastrukturcode verändert; keine neuen API-Regeln, DB-Migrationen oder Dependencies beschlossen. API-Vertrag und vollständiger Project Context dokumentarisch fortgeführt.

### 2026-12-15 – Docker-Smoke-Test gemeldet erfolgreich; Beginn 14.2 A
- Aktuelles ZIP `Edameh Projekt (2)(1).zip` direkt gelesen: Dockerfiles, Nginx, Compose-Smoke, Profile und Git-Ignore vorhanden. Lokale `.env.smoke`-Korrektur und erfolgreicher Ablauf vom Entwickler gemeldet, nicht neu ausgeführt. Keine neue Gesamtzahl von Tests behauptet.
- Caddy als zusätzliche Build-Runtime (nicht zusätzlicher Container) für lokalen HTTPS-Test ausgewählt; Nginx bleibt Smoke-Standard. Fest begrenztes Proxy-Vertrauen, Secure-Cookies, separate lokale DB, lokale CA und temporäre IP-Diagnose vorgeschlagen. YAML/JSON/Topologie statisch geprüft; echter Build und Caddy-Validierung offen.
- Server/Domain nicht gekauft, öffentliche Bereitstellung weiterhin nicht freigegeben. 13.3 B nicht einzeln bestätigt. API-Vertrag fachlich unverändert.

### 2026-12-14 – Beginn Dockerisierung 14.1

- Letztes Archiv erneut gelesen; 253 Tests in 35 Surefire-Berichten ohne Fehler; keine neue Testausführung.
- Separaten lokalen Docker-Stack mit Java-25-/Node-24-Multi-Stage-Builds, Nginx, PostgreSQL-17, eigenem Volume und Loopback-Port 8088 entworfen. YAML und referenzierte Projektpfade statisch geprüft, Docker-Ausführung ausstehend.
- Bestehende Entwicklungsdaten und Produktionsproperties unverändert; HTTP-Overrides nur im Smoke-Compose. 13.3 B nicht ohne ausdrückliche Bestätigung abgenommen.
- Nächste Schritte: lokale Docker-Abnahme, offene E2E-Fälle, dann reale HTTPS-/Serverplanung und Release-Review.

### 2026-12-14 – 13.3 A bestätigt; Beginn der abschließenden End-to-End-Abnahme 13.3 B

- Entwickler bestätigt den vollständigen realen Zwei-Konten-Flow als erfolgreich. Keine neue eigene Ausführung oder neue Testberichte; Grundlage bleibt das zuletzt bereitgestellte Archiv und die aktuelle Rückmeldung.
- Konkrete Prüfanleitung für Profil/Anzeige/Filter, Mehrseiten-Pagination, Scrollposition, Lesestatus, mobile Ansicht, Netzwerkfehler, Gast und Drittbenutzer sowie Schließen und Soft Delete ergänzt.
- Keine Anwendungscode-, API-, Dependency- oder DB-Schema-Änderungen. 13.3 B und öffentliche Freigabe noch offen.

### 2026-12-14 – 13.2 im aktuellen Archiv geprüft, Tests bestätigt; Beginn Browserabnahme 13.3 A

- Neue Quellcodebasis `Edameh Projekt(20261214-162804).zip` gelesen. CSRF-Korrektur sowie vollständiger 13.2-Code vorhanden; keine Anwendungsklassen verändert.
- 253 erfolgreiche Backend-Tests aus 35 Surefire-Berichten gezählt; Vitest-Ergebniscache zeigt sieben Testdateien ohne Fehlschlag. Keine neue eigene Testausführung. Entwickler bestätigt alle Tests als erfolgreich.
- Auth-/Session-/CSRF- und Nachrichtenpfade zwischen Backend, Frontend und Vertrag statisch abgeglichen. In diesem Umfang keine neue blockierende Vertragsabweichung festgestellt.
- Entwickler erklärt ausdrücklich, den Zwei-Konten-Test im Browser noch nicht durchgeführt zu haben. Daher reale Abnahme nicht als erfolgreich dokumentiert.
- Präzise Anleitung für normale/private Session, Testanzeige, erste Nachricht, Ungelesen-Zähler, Antworten, manuelles Aktualisieren, Wiederöffnung, Reload und Logout/Login bereitgestellt. Reale Pagination und weitere MVP-Fälle folgen in 13.3 B.
- Neue Arbeitspräferenzen festgehalten: vollständige Frontend-Dateien im Chat, knappe Frontend-Erklärung und konkrete manuelle Testschritte.
- API-Formate, Backend, Datenbankschema und Dependencies unverändert; vollständige Fassungen beider Fortschrittsdokumente aktualisiert.

### 2026-12-14 – Backend-Review 12.4 und Auth-Integration 13.1 abgenommen; Beginn 13.2

- Neuester ZIP-Stand geprüft: 253/253 Backend-Tests, 35 Klassenberichte; V9, POM-Overrides und CORS-Härtung vorhanden.
- Entwickler meldet erfolgreiche reale Registrierung nach Korrektur der CSRF-Verarbeitung (Cookie-Rohwert statt maskiertem JSON-Token) und erfolgreiche Tests. Diese nachträgliche Korrektur ist nicht im ZIP enthalten.
- Zielcode für Infinite Query, chronologische Darstellung, ID-Deduplizierung, Scrollposition, Lesestatus-/Inbox-Synchronisation und sieben zusätzliche Regressionstests erstellt. TypeScript/ESLint erfolgreich; vollständige Vitest-/Build- und Browserabnahme ausstehend.
- Nächster Schritt nach Abnahme: 13.3 End-to-End-Review; keine neue API oder Migration.

### 2026-12-13 – Production-Review 12.3 abgenommen; Beginn abschließender Review 12.4

- ZIP (10) geprüft: 248 erfolgreiche Backend-Tests in 34 Surefire-Berichten. Keine neue unabhängige vollständige Testausführung. Spring Boot 4.1.3 und Java 25 bestätigt; JAR enthält noch Hibernate 7.4.15.Final und Tomcat 11.0.27, aber keine lokale Konfigurationsdatei bzw. `.env*` nach Dateinamenprüfung.
- Production-Profil, Rate Limiting und Cookie-Tests im Quellcode vorhanden. Fehlender positiver CORS-Test, fehlender Exposed Header, drei leere Testfixture-Pfade und zwei Schema-Lücken identifiziert.
- Zieländerungen für Patch-Updates, CORS-Härtung, V9 und Datenintegritätstests dokumentiert. 12.4 noch nicht abgenommen. Nächster Schritt: echte Frontend-Backend-Integration nach erfolgreicher Abnahme.

### 2026-12-12 – Performance-Review 12.2 abgenommen; Beginn Production-Review 12.3

- Entwickler bestätigt sämtliche Tests von Review 12.2 als erfolgreich. Erwartete Gesamtzahlen 237 Backend / 57 Frontend; keine neue ZIP/Reports zur unabhängigen Kontrolle.
- Ziele für sichere Profile, externe lokale Konfiguration, CORS/Cookies und Rate Limiting (429) dokumentiert. Standalone-Java-Smoke-Test des Limiters erfolgreich; vollständige neue Testabnahme und Deployment offen.
- Nächster Schritt nach erfolgreicher Abnahme: abschließender Backend- und Security-Review (12.4).

### 2026-12-11 – Security-Review 12.1 abgenommen; Beginn Performance-Review 12.2

- ZIP (8) geprüft: 232 erfolgreiche Backend-Tests in 30 Surefire-Berichten, Lesestatus und Passwort-Härtung im Quellcode vorhanden. `markiereAlsGelesen()` hat den Rückgabetyp `void`.
- Vorhandenen Fetch-Plan der Anzeigen- und Nachrichtenlisten bestätigt. Fehlende Anzeigenindizes, OSIV-Konfiguration, Query-Regressionstest und fehlende Offset-Grenze der Anzeigenlisten identifiziert.
- Zieländerungen für V8, Hibernate-Konfiguration, gemeinsame Offset-Prüfung und Performance-Integrationstest dokumentiert. Umsetzung, Testabnahme und Messung der tatsächlichen Query-Pläne ausstehend.

### 2026-12-10 – Lesestatus abgenommen; Beginn Security-Review 12.1

- Entwickler bestätigt sämtliche Tests des Lesestatus-Schritts als erfolgreich. Aktuelle Sourcecode-Version und genaue Gesamtzahl noch nicht erneut vorgelegt.
- Im ZIP (7) Inkonsistenz zwischen BCrypt und erlaubter Passwortlänge sowie potenziellen Login-Laufzeitunterschied festgestellt.
- Zielvertrag für UTF-8-Bytegrenze, generischen Login-Fehler und Dummy-Hash-Prüfung präzisiert. Implementierung und Testabnahme der neuen Änderungen stehen noch aus.
- Review in Authentifizierung, Datenbank/Performance, Production-Konfiguration und abschließenden Review aufgeteilt.

### 2026-12-09 – Nachrichtenversand abgenommen; Lesestatus als nächster Schritt

- Nachrichtenversand einschließlich atomarer Aktivitätsaktualisierung beim Start und beim regulären Versand implementiert; 22 Sendetests erfolgreich.
- Alle 207 Backend-Tests laut Surefire-Berichten im ZIP (7) erfolgreich; kein eigener erneuter Testlauf durch die Dokumentationsaktualisierung.
- Vertrag für PATCH `/api/unterhaltungen/{id}/gelesen` präzisiert: transaktionaler Bulk-UPDATE nur für ungelesene Fremdnachrichten, 204 auch ohne Änderungen, keine Änderung der letzten Aktivität, CSRF und Teilnehmerprüfung.
- Umsetzungs- und Teststatus des PATCH noch offen; danach Backend- und Security-Review.
- Zusätzliches Komma im Mock-Handler entdeckt; lokale Frontend-Korrektur und erneuter Test/Build erforderlich. API-Vertragsdatei ohne versehentliches Leerzeichen im Dateinamen bereitgestellt.

### 2026-12-08 – Nachrichten laden und nächster Schritt Nachrichtenversand (historischer Stand)

- Paginierten Nachrichtenabruf einschließlich Zugriffskontrolle, DTOs und `EntityGraph` umgesetzt; Mock API angepasst. Erfolgreicher Testlauf vom Entwickler bestätigt.
- Neuer Vertrag für `POST /api/unterhaltungen/{id}/nachrichten`: 201 ohne Body, Absender aus Session, ungelesene Nachricht, atomare Aktualisierung der Aktivitätszeit.
- Versandimplementierung und Tests sind noch abzunehmen. Nächster fachlicher Endpoint danach: PATCH `/api/unterhaltungen/{id}/gelesen`.
- API Contract und Project Context auf Basis des letzten ZIP und der bestätigten Folgeschritte abgeglichen; veraltete Beispiele und fehlerhafte Markdown-Escapes im API Contract bereinigt.

### 2026-12-07 – Zugriffskontrolle für Unterhaltungen

- `GET /api/unterhaltungen/{id}`, `UnterhaltungZugriffService`, `Propagation.MANDATORY` und Domain-Methode `istTeilnehmer()` umgesetzt.
- Zugriff nur für die zwei Teilnehmer; bestehende Unterhaltungen inaktiver Anzeigen bleiben verfügbar. Erfolgreiche Tests vom Entwickler bestätigt.

### 2026-12-06 – Unterhaltungen mit erster Nachricht und Übersicht

- Atomarer Start mit erster Nachricht statt leerer Unterhaltung; Nachricht-Entity und Repository, V6-Indizes, V7-Bereinigung und nicht-nullbare letzte Nachricht.
- Übersicht mit letzter Nachricht, stabiler Sortierung und Anzahl ungelesener Fremdnachrichten.
- 157 Backend-Tests im ZIP erfolgreich; Frontend/Mock angepasst, 46 Frontend-Tests, Lint, TypeScript und Build laut Entwickler erfolgreich.

### 2026-11-20 – Spring Boot 4.1.2, Auth-Fehlerfälle und isolierte Testdatenbank
### 2026-11-30 – eigenes Profil

- Anzeigenmodul einschließlich Soft Delete abgeschlossen.
- Profil-Entity um die vorgesehenen Profilfelder erweitert.
- ManyToMany-Beziehung zu Technologien implementiert.
- GET /api/profile/ich implementiert.
- Profilstatistik dynamisch berechnet.
- Session-basierte Zugriffskontrolle sichergestellt.
- API-Vertrag für arbeitsweise vereinheitlicht.
- Integrationstests erfolgreich ausgeführt.
- Nächster Schritt: PUT /api/profile/ich.
- Spring Boot auf `4.1.2` aktualisiert; Java 25 und Maven bleiben unverändert.
- Registrierung, Anmeldung, Abmeldung, Session-/CSRF-Lebenszyklus und einheitliche Fehlerantworten weiter abgesichert.
- Migration V3 (`uq_benutzer_email_lower` auf `lower(benutzer.e_mail)`) vorhanden; reale Unique-Constraint-Verletzung und gezielte Zuordnung zu HTTP `409 EMAIL_ALREADY_EXISTS` in Tests berücksichtigt.
- Rollback nach simuliertem Fehler bei der Profilanlage geprüft. Der echte HTTP-Fehlerpfad wird zusätzlich mit MockMvc und simulierter Service-Exception abgedeckt; dies ist **kein** echter konkurrierender Registrierungstest.
- Testcontainers PostgreSQL 17 als isolierte Datenbank unter Profil `test` eingerichtet; `AbstractPostgresIntegrationTest`, `@DynamicPropertySource` und `application-test.properties` werden verwendet. Der Context-Test wurde nach Entwicklerangabe ebenfalls auf die Testdatenbank umgestellt.
- Laut Entwickler letzter gesamter Maven-Testlauf: **16 Tests erfolgreich, 0 Fehler**. Keine erneute Ausführung durch die Dokumentationsaktualisierung.
- Bekannter ausstehender Schritt: parallele Registrierungsanfragen unter echter Datenbankkonkurrenz testen. Frontend nutzt noch MSW; keine bestätigte React-Backend-Integration.

### 2026-11-17 – Benutzerregistrierung, Session/CSRF und erster Integrationstest-Stand dokumentiert
`auth`/`benutzer`/`profile`-Klassen und ihre tatsächlichen Verantwortlichkeiten aus dem bereitgestellten ZIP dokumentiert; bestehende Architektur, Migrationen und API-Contract nicht geändert.
`POST /api/registrierung`, `GET /api/csrf`, `GET /api/benutzer/ich`, automatische Anmeldung nach Registrierung, Session-Speicherung, CSRF/CORS, BCrypt und globale Fehlerbehandlung als implementierter Stand eingetragen.
Vorhandene MockMvc-Tests: erfolgreicher Registrierungs-/Sessionfluss, `401` ohne Session, `403` ohne CSRF; der Entwickler meldet nach Korrekturen erfolgreiche Testläufe. Die älteren ZIP-Dateien enthalten die zwei jüngsten Code-Korrekturen noch nicht.
Nächste Arbeiten: `POST /api/anmeldung`, `POST /api/abmeldung`, Fehler-/Sicherheits-/Rollback-Tests und isolierte Testdatenbank (Testcontainers). Keine neue Migration und keine automatische Git-Änderung durch diese Dokumentationsaktualisierung.

### 2026-09-30 – kontrollierte Frontend-Designüberarbeitung
Vorhandene Komponenten und Architektur erhalten; Start und Anzeigenliste gezielter gewichtet, Navigation und mobile Aktionen lesbarer gestaltet, wiederholte dekorative Flächen reduziert.
Gemeinsame Design-Tokens, Feldkontraste, Fehler-/Hinweiszuordnung und Dialogfokus verbessert. Kurze CSS-Übergänge ergänzen das vorhandene Motion-Setup mit Reduced-Motion-Unterstützung.
Kontakt-/Verwaltungsaktionen erscheinen mobil vor langen Anzeigentexten. Postfach und Verlauf scrollen getrennt; explizites Aktualisieren lädt auch die Nachrichten des geöffneten Gesprächs.
API-Vertrag, API-Client, DTOs, MSW, Validierung, Backend und Migrationen unverändert. Keine neue Projekt-Dependency. Bereits vorhandene Backend-Arbeitsdateien nicht bearbeitet.
Prüfung: ESLint erfolgreich, TypeScript strict erfolgreich, 40/40 Tests erfolgreich, Produktionsbuild erfolgreich, Diff ohne Whitespace-Fehler.
Visuelle Desktop-/Mobile-Abnahme ist offen: Browserzugriff auf die lokale Vorschau wurde abgelehnt. Nächster Designschritt ist die Browserprüfung beider Themes und der dokumentierten Größen. Details: `docs/design/frontend-review.md`.
Bei der Prüfung fiel die vorhandene Abweichung `arbeitsweise` im eigenen Profil gegenüber `arbeitsweisen` im API-Vertrag auf. Keine Shape-Änderung im Designauftrag; vor Backend-Anbindung separat abstimmen. Der nächste fachliche Backend-Schritt bleibt Benutzer/Registrierung.
### 2026-09-29 – Frontend mit Mock-API
Feature-orientierte React-SPA unter `frontend/` erstellt, einschließlich Anzeigen, Authentifizierung, Profilen und bestehenden Unterhaltungen.
MSW-Daten und Demo-Sitzungen bleiben im Arbeitsspeicher; keine Authentifizierungstoken in localStorage. Backend, Docker und Migrationen unverändert.
Zentraler API-Client, Formularvalidierung, Query-Caching und Verhaltenstests eingerichtet. Abweichende ältere Wireframe-Funktionen außerhalb des MVP nicht übernommen.
API-Vertrag unverändert; offene Gesprächsdetails auf Benutzerwunsch zurückgestellt. Nächster fachlicher Schritt bleibt Java-Backend: Benutzer und Registrierung.
### 2026-09-28 – Lokale PostgreSQL-Verbindung
- Authentifizierungsfehler auf einen Portkonflikt mit dem laufenden Windows-PostgreSQL 18 zurückgeführt; Compose-Port auf `5433:5432` und lokale Spring-URL entsprechend angepasst.
- TCP-Anmeldung von Windows und einem temporären PostgreSQL-Client-Container über den Host-Port erfolgreich gegen PostgreSQL 17.11 geprüft.
- Start mit Profil `local` inklusive Hikari, Flyway und JPA erfolgreich; `Started DevCoApplication` bestätigt und Anwendung anschließend gestoppt. Flyway hat seine History-Tabelle angelegt; fachliche Migrationen sind noch nicht vorhanden.
- `mvnw test`: ein Test, ein Fehler wegen fehlender DataSource-Konfiguration im Default-Profil. Keine Test-Workarounds, Dependency-Änderungen oder Passwortänderungen vorgenommen.
### 2026-09-27 – Fachliche Präzisierungen
- Zugriff auf Anzeigendetails nach Status, Soft Delete und Unterhaltungsteilnahme festgelegt.
- Start-Endpoint auf aktive, nicht gelöschte Anzeigen begrenzt; bei geschlossenen oder gelöschten Anzeigen immer `409 Conflict`, auch bei bestehender Unterhaltung.
- Direkter Zugriff auf bestehende Unterhaltungen über die Unterhaltungs-Endpunkte dokumentiert.
- Bearbeitung des Anzeigenamens über den Profil-Endpoint bei unveränderter Speicherung in `benutzer` und Validierung von 3 bis 50 Zeichen festgelegt.
- API-Vertrag, Domänenmodell, User Flows, Datenbankentwurf und Frontend-Vorgaben abgeglichen. Die Backend-Implementierung hat weiterhin nicht begonnen.
### 2026-11-19 – Authentifizierung und E-Mail-Eindeutigkeit

- Registrierung mit automatischer Anmeldung, Anmeldung bestehender Benutzer und Abmeldung über HTTP-Session implementiert.
- Session-, Cookie- und CSRF-Verhalten durch Integrationstests geprüft.
- Fehlerfälle für doppelte E-Mail-Adressen, ungültige Eingaben und falsche Passwörter getestet.
- Transaktionales Rollback bei simuliertem Fehler während der Profilspeicherung erfolgreich getestet.
- Alle 12 Backend-Tests erfolgreich ausgeführt.
- Flyway-Migration V3 ergänzt: eindeutiger Index auf `lower(benutzer.e_mail)` zur Durchsetzung der E-Mail-Eindeutigkeit unabhängig von Groß-/Kleinschreibung.
- Nächster Schritt: Datenbankseitige Unique-Constraint-Verletzungen gezielt behandeln und als `409 Conflict` zurückgeben; anschließend Integrationstests mit echter PostgreSQL-Constraint-Verletzung.
- 
### 2026-12-04 – Unterhaltung starten

- Unterhaltung-Entity und Repository implementiert.
- Start-Endpoint für Unterhaltungen erstellt.
- Wiederverwendung bestehender Unterhaltungen umgesetzt.
- Dynamische HTTP-Statuscodes 200 und 201 implementiert.
- Pessimistische Sperre für den Startvorgang verwendet.
- Geschlossene und gelöschte Anzeigen ausgeschlossen.
- Doppelte Unterhaltungen durch Unique Constraint verhindert.
- Native Queries aus ProfilRepository und AnzeigeRepository
  durch Methoden im UnterhaltungRepository ersetzt.
- Parallele Startanfragen und Datenbank-Constraints getestet.
- Integrationstests erfolgreich ausgeführt.
- Nächster Schritt: GET /api/unterhaltungen.

### Initialer Stand

- MVP definiert
- User Flows definiert
- Domänenmodell definiert
- Datenbankentwurf definiert
- API Contract definiert
- Frontend-Vorgaben definiert
- Backend-Architektur vorbereitet

### Backend-Fortschritt – 22.11.2026

- Die Module `Kategorie` und `Technologie` sind implementiert.
- `GET /api/kategorien` liefert die Kategorien öffentlich.
- `GET /api/technologien` unterstützt eine optionale Suche.
- Flyway V4 und V5 stellen die initialen Katalogdaten bereit.
- Das Modul `Anzeige` enthält Entity, Enums, Repository, Service und Controller.
- `POST /api/anzeigen` erstellt Anzeigen für den angemeldeten Benutzer.
- Der Eigentümer wird ausschließlich anhand der Session bestimmt.
- Anzeigen unterstützen mehrere Arbeitsweisen und Technologien.
- Die Erstellung validiert Pflichtfelder, Kategorie, Technologien und Standort.
- JPA- und HTTP-Integrationstests laufen mit PostgreSQL/Testcontainers.
- erfolgreichen vollständigen Testlauf bestätigt.
- Offen: zusätzliche Validierungs- und Sicherheitstests, Anzeigenliste,
  Detailansicht, Bearbeitung und Schließen von Anzeigen.

### Backend-Fortschritt – 25.11.2026

- Öffentliche Anzeigenliste implementiert.
- Paginierung und stabile Sortierung implementiert.
- Dynamische Filterung mit JPA Specifications implementiert.
- Kombinierte Filter und AND-Technologiefilter getestet.
- Geschlossene und weich gelöschte Anzeigen werden ausgeschlossen.
- Eigene Anzeigen werden in der öffentlichen Liste ausgeblendet.
- Einheitliche Fehlerbehandlung für ungültige Request-Parameter.
- Alle Integrationstests erfolgreich ausgeführt.

### Damaliger nächster Schritt (historisch)

- GET /api/anzeigen/{id}
- Detailansicht einer Anzeige
- Zugriffsregeln und Integrationstests

### 2026-12-17 – 15.2 B abgeschlossen; 15.3 A geplant

- Archiv `Edameh Projekt(20261217-185924).zip`: 36 Surefire-Berichte, 260/260 erfolgreich; neun Vitest-Cache-Eintraege ohne Failure. Kontobindung in Backend, Frontend, Mock und Regressionstests vorhanden. Entwickler meldet erfolgreiche Tests; HEAD-Reflog enthaelt den Abschlusscommit.
- Zielvertrag 15.3 A: optionaler Typfilter in oeffentlicher Anzeigenliste, Test- und Browserabnahme offen. Keine selbst ausgefuehrten Tests oder geaenderte Anwendungsdateien.


### 2026-12-17 – 15.3 A laut Entwickler abgenommen; Uebergang zu 15.3 B

- Der Entwickler bestaetigt erfolgreiche Implementierung und Tests der Typfilter-Erweiterung. Keine neue Quellcodekopie oder Testberichte fuer diese Aenderungen, keine eigene Testausfuehrung und kein bestaetigter Abschlusscommit. Die letzte direkt gepruefte Basis bleibt das Archiv vom 2026-12-17 18:59:24 (260/260 Backend-Tests; neun Vitest-Dateieintraege ohne Failure).
- Keine neuen Anwendungsdateien, Dependencies, Migrationen oder Endpoints in dieser Dokumentationsrunde. Vor der naechsten Implementierung den konkreten Wunsch und den betroffenen aktuellen Quellcode pruefen.
- Prioritaet: individuelle visuelle und funktionale Aenderungen; danach CI, Code-/Security-Review, abschliessende E2E-Abnahme, README und GitHub-Release. Kein VPS, keine Domain, keine oeffentliche Webbereitstellung.


### 2026-12-18 – B.5 Neustart mit aktuellem Quellarchiv

- Neues Archiv `Edameh Projekt(20261218-212047).zip` tatsaechlich gelesen; B.4-Commit `23d0da9` vorhanden. B.5 noch nicht implementiert, `ChatPage.tsx` leer. `flows.test.tsx` dupliziert seit `5949efe` die Layout-Tests; urspruengliche Flow-Tests in `858dcf5` gefunden und fuer die neue Architektur angepasst. Neue Anleitung mit vollstaendigen kurzen Dateien und praezisen Aenderungsstellen fuer lange Dateien. Keine Anwendungsaenderung im Benutzerarchiv, lokale Abnahme offen.


### 2026-12-18 – B.5 abgenommen, B.6 begonnen

Entwickler meldet alle Tests erfolgreich und liefert neues Archiv mit B.5-Commit. Zwei explizite neue Produktwünsche (Reaktivieren und roter Nachrichtenindikator). Dokumentation auf aktuelle Archivbasis aktualisiert; B.6-Codeanleitung und statische Frontend-Pruefung, lokale Ausfuehrung und Commit noch offen. Keine Rueckkehr zum alten Split-Chat.


### 2026-12-19 – B.6 laut Entwickler abgenommen; Beginn 16.1

Alle Tests laut Entwickler erfolgreich; Produktwunschphase beendet. Kein neuer B.6-Archivstand, keine unabhängigen Testprotokolle oder bestätigter Abschlusscommit. CI-Anleitung auf Basis des B.5-Archivs und der B.6-Rueckmeldung; YAML statisch geprueft, GitHub-Workflow noch nicht ausgefuehrt. API unveraendert.

### 2026-12-19 – 16.1 laut Entwickler abgenommen; Beginn 16.2

Neues Archiv `Edameh Projekt(20261219-181833).zip` tatsaechlich gelesen; B.6 und CI-Commit vorhanden. 36 Surefire-Berichte 274/274 erfolgreich. Ein geplanter Reaktivierungs-Idempotenztest fehlt im Quellcode. Bestehende HTTP-/TLS-Compose-Dateien und korrigiertes Caddy-IPAM vorhanden. Neue Anleitung fuer Docker-Job und CI-Smoke-Skript, statisch geprueft, kein realer Docker-/Runner-Lauf. API und Anwendungslogik unveraendert.


### 2026-12-19 – 16.2 laut Entwickler abgenommen; Beginn 17.1

Erster Docker-Build scheiterte beim Maven-Download; Entwickler bestaetigt kompletten erfolgreichen Re-Run ohne Codeaenderung. Statische Secret-Vorpruefung in letzter Archivkopie (43 Commits, 579 Blobs, 11 binaer uebersprungen) ohne Treffer in spezifischen Token-/Key-Mustern und ohne exakte aktuelle Credential-Werttreffer. Konfigurationshaertung der Ignore-Regeln und Loopback-Bindung fuer lokale PostgreSQL-Portfreigabe vorgeschlagen und statisch geprueft. Gitleaks, Docker-Lokalabnahme und erneuter CI-Lauf offen. API unveraendert.


### 2026-12-19 – 17.1 laut Entwickler erfolgreich; Beginn 17.2

Der Entwickler meldet vollstaendigen Erfolg der vorigen Phase. Dependency- und Image-Inventar erneut aus letztem verfuegbarem Archiv gelesen; lokale SCA-Anleitung mit Maven, npm, Trivy sowie GitHub-Action-SHA-Pinning und Dependabot erstellt. Keine tatsaechlichen CVE-Berichte, keine neuen Projektdateien oder Commit-Nachweise und keine unabhaengige Runner-Ausfuehrung. API unveraendert.

### 2026-12-20 – 17.3 begonnen

Aktuelles Archiv tatsaechlich gelesen; 275 erfolgreiche Backend-Testausfuehrungen, 13 Vitest-Cache-Dateieintraege, SHA-Pinning, Dependabot und aktualisierter Lockfile vorhanden. Scan-Abschlussberichte fehlen. Konkrete URL-Validierungs- und HTML-Sicherheitsheader-Haertung vorgeschlagen, Zod direkt und Nginx isoliert erfolgreich geprueft. Vollstaendige Laufzeitabnahme und CI offen.

### 2026-12-20 - 18 begonnen

Neues Archiv `Edameh Projekt(20261220-142507).zip` gelesen: main `411e20e`, 275/275 Surefire-Testausfuehrungen, 13 fehlerfreie Vitest-Cache-Dateieintraege. 17.3-Aenderungen fehlen im Archiv; aktuelle lokale Implementierung und CI vor E2E nachweisen. Manueller Abnahmeplan erstellt, noch kein echter Browser- oder Docker-Lauf durch den Assistenten. Keine Anwendungs- oder REST-Aenderung.
