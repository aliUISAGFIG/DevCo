# Project Context – Edameh

## Aktueller Stand

Stand: 2026-12-14, Frontend-Backend-Integration 13.2 (Nachrichten, Pagination und Cache).

- Alle fachlichen MVP-Backend-Endpunkte sind implementiert. Letzte direkt geprüfte Quellcodebasis: `Edameh Projekt(20261214-140558).zip`.
- 35 Surefire-XML-Berichte: **253 Backend-Tests, 0 Failures, 0 Errors, 0 Skipped**. Spring Boot 4.1.3, Java 25; Hibernate 7.4.18.Final und Tomcat 11.0.29 als gezielte POM-Overrides. Flyway V1–V9 vorhanden. Expliziter CORS-Bean, leere Basis-Allowlist, Exposed Header `Retry-After`, V9 und Test-Fixture-Helfer sind im ZIP vorhanden. Keine vollständige unabhängige SCA- oder Produktionsprüfung.
- Review 12.1–12.4 abgeschlossen nach Entwicklerbestätigung und den vorliegenden Backend-Testberichten. Historische Details bleiben im Änderungsprotokoll.
- Integration 13.1: echter lokaler API-Zugriff via Vite-Proxy (127.0.0.1:5173 → 127.0.0.1:8080), Mock API nur ausdrücklich in Development. API-Client normalisiert HTTP-Fehler, verwendet den echten Status, lädt CSRF vor Schreiboperationen und wiederholt Mutationen nicht automatisch.
- Bei der ersten realen Registrierung trat HTTP 403 auf: `csrf.spa()` erwartet im Header den Raw-Token des Cookies `XSRF-TOKEN`, nicht den maskierten JSON-Token aus `/api/csrf`. Client, Mock-Handler, Test-Setup und API-Client-Tests wurden darauf angepasst. Diese Korrektur liegt nach dem neuesten ZIP; der Entwickler bestätigt erfolgreiche Registrierung und Tests. Keine aktuelle Frontend-Gesamtzahl unabhängig belegt.
- Schritt 13.2 (Ziel, noch nicht abgenommen): Infinite Query mit 50 Nachrichten pro Seite, ältere Seiten voranstellen, ID-Deduplizierung, Scrollposition erhalten, Lesestatus/Inbox und Verlauf nach PATCH/POST erneut abrufen, Ladefehler mit vorhandenen Daten behandeln. Sieben neue UI-/Cache-Regressionstests. TypeScript-Strict-Check und ESLint der geänderten Dateien erfolgreich auf einer lokalen Kopie mit korrigiertem CSRF-Client; Vitest konnte wegen fehlender Linux-Rolldown-Bindings nicht starten. Lokale Test-, Build- und reale Browserabnahme bleiben erforderlich.
- Keine neue Dependency, kein Backend-Endpoint und keine Migration in 13.2. Kein Echtzeit-Chat und keine öffentliche Produktionsfreigabe.

Dokumentationsbasis: letzter verfügbarer ZIP-Quellcode, Surefire-Berichte und Entwicklerbestätigung für die nachträgliche CSRF-Korrektur; lokaler Zielcode für Schritt 13.2. Keine Secrets übernommen. Projektarchive mit lokalen Konfigurationen nicht öffentlich weitergeben.

---

## Wichtige Architekturentscheidungen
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
- Integrationstests: MockMvc mit Testcontainers/PostgreSQL 17, `@ActiveProfiles("test")` über `de.edameh.auth.AbstractPostgresIntegrationTest` und `@DynamicPropertySource`; keine Verwendung der Entwicklungsdatenbank für die migrierten Tests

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
- Integration 13.2 (Ziel): `useMessages` mit `useInfiniteQuery`, Cache-Key `['nachrichten', id]`, `initialPageParam=0`, `staleTime=0`, weitere Seiten anhand von `totalPages`. Chronologische Darstellung durch umgekehrte Seitenreihenfolge und Map nach Nachrichten-ID; Original-Cache nicht mutieren. Neuere Seiten ersetzen bei Überlappungen die Nachrichtendaten. Scrollposition beim Voranstellen älterer Seiten erhalten; bei Öffnen bzw. eigenem Versand zum Ende scrollen. Kein automatischer Nachrichten-Polling-Mechanismus.
- Integration 13.2 (Ziel): Lesestatus-PATCH erst nach erfolgreicher Teilnehmerprüfung und Laden der Nachrichten; eingehende ungelesene Nachrichten oder Ungelesen-Zähler im Postfach auswerten. `useRef` verhindert Wiederholung desselben Snapshot-Versuchs, auch bei erneutem Rendern; manueller Wiederholungsbutton bei Fehler. Nach PATCH/POST beide Cache-Keys exakt invalidieren, tatsächliche Serverwerte laden. Vorhandene Historie bei normalen Ladefehlern behalten, bei 401/403/404 ausblenden. Manuelle Aktualisierung lädt Postfach und bereits geladene Nachrichtenseiten; Ladebutton während laufender Requests sperren.

---
## Umgesetzte Backend-Module und Authentifizierungsfluss (Stand 2026-12-14)

- `de.edameh.auth.controller`: `RegistrierungController` (`POST /api/registrierung`), `AnmeldungController` (`POST /api/anmeldung`), `AbmeldungController` (`POST /api/abmeldung`) und `CsrfController` (`GET /api/csrf`).
- `de.edameh.auth.dto`: `RegistrierungRequest`, `AnmeldungRequest`, `CsrfResponse`; `de.edameh.benutzer.dto.BenutzerResponse` ist das sichere API-Ausgabeformat ohne Passwort/Hash.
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
- Tests: `RegistrierungIntegrationTest`, `AnmeldungAbmeldungIntegrationTest`, `RegistrierungFehlerIntegrationTest`, `RegistrierungRollbackIntegrationTest`, `BenutzerEmailUniqueIntegrationTest`, `RegistrierungHttpFehlerIntegrationTest`, `TestDatenbankIntegrationTest` sowie `EdamehApplicationTests` (Context-Start). Dazu gehören Session-/CSRF-Lebenszyklus, Login/Logout, fehlerhafte Eingaben, simuliertes Profil-Speicherproblem mit Transaktions-Rollback, echte PostgreSQL-Unique-Verletzung und HTTP-Fehlerzuordnung.
- Testinfrastruktur: `de.edameh.auth.AbstractPostgresIntegrationTest` startet ein PostgreSQL-17-Testcontainer und gibt JDBC-Verbindungsdaten über `@DynamicPropertySource` weiter; `backend/src/test/resources/application-test.properties` aktiviert Flyway und Schema-Validierung. Integrationstests und Context-Test verwenden normalerweise das Testprofil. Ausnahme in Review 12.3: `ProdProfilIntegrationTest` aktiviert absichtlich `prod`, verwendet aber weiterhin ausschließlich die dynamischen Testcontainer-Datenbankzugänge; niemals die Produktionsdatenbank. Historischer Stand (November): 16/16 erfolgreiche Tests nach Anpassung des Context-Tests; der aktuelle bestätigte Stand ist oben dokumentiert.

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

Frontend-Backend-Integration, Teil 13.2: Nachrichten-Pagination, Lesestatus und Cache.

- `frontend/src/api/queries.ts`: `useMessages(id, enabled)` mit Infinite Query ergänzen; bestehende Hooks erhalten.
- `Conversation.tsx`: auf `useMessages` umstellen, Seiten chronologisch zusammenführen, IDs deduplizieren, ältere Nachrichten per Button laden und Scrollposition möglichst erhalten. Leseoperation nur bei vorhandener Session und erfolgreicher Zugriffskontrolle starten, ungelesene ältere Nachrichten über Inbox-Zähler berücksichtigen. Gleichen automatischen Leseversuch nicht unkontrolliert wiederholen. Nach erfolgreichem PATCH/POST Nachrichten und Inbox parallel invalidieren. Alte Historie bei temporären Ladefehlern sichtbar lassen.
- `InboxPage.tsx`: exakte Nachrichten-Invalidierung, Aktualisieren während laufender Abfragen deaktivieren, temporäre Refetch-Fehler anzeigen ohne vorhandene Daten zu verwerfen. Zugriffsfehler weiterhin als Fehleransicht behandeln.
- `nachrichten-pagination.test.tsx`: sieben neue Tests für drei Seiten (125 Nachrichten), Überlappung bei Offset-Verschiebung und Refresh, ungelesene ältere Nachrichten/eigene Nachrichten, wiederholte neue eingehende Nachricht und Cache, Fehler beim Laden älterer Seiten, manueller Retry nach PATCH-Fehler, Erhalt älterer Seiten nach Versand. Bestehenden Refresh-Test in `presentation.test.tsx` auf aktivierten Button warten lassen.
- TypeScript und ESLint der geänderten Dateien in lokaler Kopie erfolgreich. Vitest-Start wegen fehlender Linux-Native-Bindings nicht möglich. `npm test`, `npm run lint`, `npm run build` lokal ausführen und zwei reale Konten in getrennten Browserprofilen prüfen; Scrollverhalten, Mehrseiten-Refresh, Lesestatus und Nachrichteneingang kontrollieren. Erst nach erfolgreicher Abnahme committen. Keine API-, Backend- oder Schemaänderung.

---

## Nächster Schritt

1. Integration 13.2 implementieren und lokal abnehmen: sieben neue UI-/Cache-Tests plus alle bestehenden Tests, ESLint, TypeScript/Vite-Build und realer Nachrichtenfluss mit zwei Konten. Danach committen.
2. Integration 13.3: End-to-End-Abnahme aller realen MVP-Workflows (Registrierung, Anmeldung, Profil, Anzeigen erstellen/bearbeiten/schließen/löschen, Gespräch starten/wiederverwenden, Versand/Lesestatus, Pagination, Zugriffsschutz, Session-/CSRF-Fehler). Restliche Vertragsabweichungen, mobile/desktop Darstellung und Cache-Isolation bei Kontowechseln prüfen.
3. Deployment/MVP vorbereiten: HTTPS, Proxy-Vertrauensgrenze, Request-Body-Limit und zusätzliche Edge-Rate-Limits, DB-Sicherheit/Backups, Monitoring, Passwortpolitik, aktuelle Dependency-/Security-Abnahme und Lasttests. Erst nach Freigabe öffentlich bereitstellen.

---

## Offene Entscheidungen

- 13.2: Offset-Pagination ist keine konsistente Momentaufnahme. Neuere Nachrichten können während des Ladens die Seitengrenzen verschieben; ID-Deduplizierung verhindert doppelte Darstellung, aber keine garantiert lückenlose Historie. Refresh lädt die bereits vorhandenen Seiten erneut. Cursor-Pagination als spätere Optimierung. Infinite Query hält alle geladenen Seiten im Speicher und lädt sie bei Refresh erneut; bei sehr langen Verläufen Skalierungsgrenze prüfen.
- 13.2: Kein Polling oder WebSocket. Neue eingehende Nachrichten werden beim Öffnen, nach manueller Aktualisierung oder nach anderen vorgesehenen Refetch-Auslösern sichtbar. Scrollverhalten muss in einem echten Browser geprüft werden; jsdom hat kein reales Layout.
- 13.1: CSRF-Cookie-Lesen setzt Same-Origin voraus. Ein gleichzeitiger Kontowechsel in mehreren Tabs bleibt ein gesondertes Sicherheits-/Cache-Thema; unterschiedliche Testkonten in separaten Browserprofilen verwenden.

- Leere Unterhaltungen sind fachlich nicht zulässig. Die Regel ist auf Anwendungsebene umgesetzt; drei tatsächlich leere Testfixture-Pfade wurden in 12.4 korrigiert. Direkte SQL-Schreibzugriffe können die Regel weiterhin umgehen; kein Deferred-Trigger in V9.
- Reihenfolge der Nachrichtenseiten ist festgelegt. Die UI für ältere Seiten ist Ziel von 13.2 und noch lokal abzunehmen; Cursor-Pagination bleibt eine spätere Option (Offset-Pagination kann bei neuen Nachrichten Seiten verschieben).
- Die reguläre Send-Anfrage ist nicht idempotent; keine automatische Wiederholung ohne gesondertes Konzept zur Deduplizierung.
- Authentifizierung mit realem Backend wurde vom Entwickler bestätigt; Nachrichtenintegration und Lesestatus-Synchronisation werden in 13.2 implementiert und müssen real abgenommen werden. Der PATCH markiert im MVP die ganze Unterhaltung, einschließlich nicht geladener Seiten und eventuell zwischen GET und PATCH eingegangener Nachrichten. Ein Lesewasserzeichen für tatsächlich gesehene Nachrichten bleibt eine spätere Erweiterung. 13.2 verwendet die geladenen Nachrichten und den Ungelesen-Zähler im Postfach, merkt sich den zuletzt versuchten Lesestatus-Snapshot und invalidiert nach Erfolg beide Caches. Keine automatische Wiederholung desselben fehlgeschlagenen Snapshots.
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
- Start mit Profil `local` inklusive Hikari, Flyway und JPA erfolgreich; `Started EdamehApplication` bestätigt und Anwendung anschließend gestoppt. Flyway hat seine History-Tabelle angelegt; fachliche Migrationen sind noch nicht vorhanden.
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
