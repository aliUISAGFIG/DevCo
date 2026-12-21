# Datenbankentwurf – DevCo

## Übersicht

```text
benutzer
├── profile
│   └── profil_technologien
│       └── technologien
└── anzeigen
    ├── kategorien
    ├── anzeige_arbeitsweisen
    ├── anzeige_technologien
    │   └── technologien
    └── unterhaltungen
        └── nachrichten
```

Stand 21.12.2026: Die tatsächlich ausgeführten Flyway-Migrationen V1–V9 sind die verbindliche Grundlage des Schemas. TEXT-Spalten werden durch CHECK-Constraints und die Anwendungsvalidierung in ihrer Länge begrenzt.

---

## Tabelle: benutzer

|Spalte|Typ|Regeln|Beschreibung|
|-|-|-|-|
|id|BIGINT|PRIMARY KEY|Eindeutige ID|
|e\_mail|VARCHAR(254)|NOT NULL, UNIQUE|E-Mail für Anmeldung|
|passwort\_hash|VARCHAR(255)|NOT NULL|Passwort-Hash|
|anzeigename|VARCHAR(50)|NOT NULL|Öffentlicher Anzeigename|
|erstellt\_am|TIMESTAMP|NOT NULL|Registrierung|
|aktualisiert\_am|TIMESTAMP|NOT NULL|Letzte Änderung|

### Geschäftsregeln

* `e_mail` ist eindeutig; V3 erzwingt zusätzlich Eindeutigkeit unabhängig von Groß-/Kleinschreibung mit `lower(e_mail)`.
* Anzeigename: 3–50 Zeichen.
* Änderungen über `PUT /api/profile/ich` werden weiterhin in `benutzer.anzeigename` gespeichert; `profile` erhält dafür keine zusätzliche Spalte.
* Passwort wird niemals im Klartext gespeichert.
* Passwortbestätigung wird nicht gespeichert.

---

## Tabelle: profile

|Spalte|Typ|Regeln|Beschreibung|
|-|-|-|-|
|id|BIGINT|PRIMARY KEY|Eindeutige Profil-ID|
|benutzer\_id|BIGINT|NOT NULL, UNIQUE, FOREIGN KEY|Verweis auf `benutzer.id`|
|ueber\_mich|TEXT|optional, CHECK max. 1000 Zeichen|Profilbeschreibung|
|standort|VARCHAR(120)|optional|Standort|
|arbeitsweise|VARCHAR(20)|optional|Bevorzugte Arbeitsweise|
|github\_link|VARCHAR(500)|optional|GitHub-Link|
|linkedin\_link|VARCHAR(500)|optional|LinkedIn-Link|
|erstellt\_am|TIMESTAMP|NOT NULL|Profilerstellung|
|aktualisiert\_am|TIMESTAMP|NOT NULL|Letzte Änderung|

### Geschäftsregeln

* Pro Benutzer existiert genau ein Profil.
* `arbeitsweise`: `REMOTE`, `VOR_ORT` oder `HYBRID`.
* Beim Registrieren wird ein leeres Profil erstellt.

---

## Tabelle: kategorien

|Spalte|Typ|Regeln|Beschreibung|
|-|-|-|-|
|id|BIGINT|PRIMARY KEY|Eindeutige Kategorie-ID|
|name|VARCHAR|NOT NULL, UNIQUE|Kategoriename|

### Beispiele

* BACKEND
* FRONTEND
* FULL\_STACK
* MOBILE
* DEVOPS
* UI\_UX
* SONSTIGES

---

## Tabelle: anzeigen

|Spalte|Typ|Regeln|Beschreibung|
|-|-|-|-|
|id|BIGINT|PRIMARY KEY|Eindeutige Anzeige-ID|
|eigentuemer\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `benutzer.id`|
|kategorie\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `kategorien.id`|
|titel|VARCHAR(120)|NOT NULL|Titel|
|beschreibung|TEXT|NOT NULL, CHECK 20–5000 Zeichen|Beschreibung|
|anzeigentyp|VARCHAR(40)|NOT NULL|Art der Anzeige|
|projektstand|VARCHAR(40)|NOT NULL|Projektstand|
|standort|VARCHAR(120)|optional|Standort|
|projektlink|VARCHAR(500)|optional|Projektlink|
|status|VARCHAR(20)|NOT NULL|`ACTIVE` oder `CLOSED`|
|erstellt\_am|TIMESTAMP|NOT NULL|Erstellung|
|aktualisiert\_am|TIMESTAMP|NOT NULL|Letzte Änderung|
|geschlossen\_am|TIMESTAMP|optional|Zeitpunkt des aktuellen Schließens; bei Reaktivierung NULL|
|geloescht\_am|TIMESTAMP|optional|Zeitpunkt des Soft Deletes|

### Erlaubte Werte

`anzeigentyp`:

* `UNTERSTUETZUNG_GESUCHT`
* `PROJEKT_GESUCHT`

`projektstand`:

* `IDEE_PLANUNG`
* `IN_ENTWICKLUNG`
* `PROTOTYP_VORHANDEN`

`arbeitsweise`:

* `REMOTE`
* `VOR_ORT`
* `HYBRID`

`status`:

* `ACTIVE`
* `CLOSED`

### Geschäftsregeln

* Titel: 5–120 Zeichen.
* Beschreibung: 20–5000 Zeichen.
* Kategorie ist erforderlich.
* Projektstand ist erforderlich.
* Mindestens eine und höchstens zehn Technologien werden einer Anzeige zugeordnet.
* Enthält die Menge der Arbeitsweisen `VOR_ORT` oder `HYBRID`, ist `standort` erforderlich. Mindestens eine Arbeitsweise wird auf Anwendungsebene verlangt.
* Neue Anzeigen erhalten `ACTIVE`.
* Geschlossene Anzeigen setzen `geschlossen_am`.
* B.6 (implementiert): Bei Reaktivierung einer geschlossenen, nicht gelöschten Anzeige wird `status = ACTIVE`, `geschlossen_am = NULL`, `aktualisiert_am = jetzt` gesetzt. `erstellt_am` und Beziehungen bleiben unverändert. Keine Migration.
* Löschen erfolgt als Soft Delete über `geloescht_am`.
* Gelöschte Anzeigen werden in normalen Benutzerabfragen ausgeschlossen.
* Anzeigendetails mit `status = ACTIVE` und ohne `geloescht_am` sind öffentlich sichtbar.
* Anzeigendetails mit `status = CLOSED` und ohne `geloescht_am` sind nur für den Eigentümer oder Teilnehmer einer bestehenden Unterhaltung zu dieser Anzeige sichtbar. Die Berechtigung wird anhand von `eigentuemer_id` und `unterhaltungen` geprüft.
* Ist `geloescht_am` gesetzt, liefert der Detailabruf immer `404 Not Found`, unabhängig von Eigentümerschaft oder Unterhaltungsteilnahme.

---

## Tabelle: technologien

|Spalte|Typ|Regeln|Beschreibung|
|-|-|-|-|
|id|BIGINT|PRIMARY KEY|Eindeutige Technologie-ID|
|name|VARCHAR|NOT NULL, UNIQUE|Name|

Technologien werden kontrolliert gepflegt und im MVP nicht als freier Benutzertext angelegt.

---

## Tabelle: anzeige_arbeitsweisen

Seit V2 werden die Arbeitsweisen einer Anzeige in einer eigenen Tabelle gespeichert. Die ursprüngliche Spalte `anzeigen.arbeitsweise` wurde entfernt.

| Spalte | Typ | Regeln | Beschreibung |
| --- | --- | --- | --- |
| anzeige_id | BIGINT | NOT NULL, FOREIGN KEY | Verweis auf `anzeigen.id` |
| arbeitsweise | VARCHAR(20) | NOT NULL, CHECK | `REMOTE`, `VOR_ORT`, `HYBRID` |

**Primärschlüssel:** (`anzeige_id`, `arbeitsweise`). Dieser verhindert doppelte Arbeitsweisen innerhalb einer Anzeige. Mindestens eine Arbeitsweise pro Anzeige ist eine Anwendungsregel; ein einfacher Fremdschlüssel erzwingt die Mindestanzahl nicht.

---

## Tabelle: anzeige\_technologien

|Spalte|Typ|Regeln|Beschreibung|
|-|-|-|-|
|anzeige\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `anzeigen.id`|
|technologie\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `technologien.id`|

**Primärschlüssel:** (`anzeige_id`, `technologie_id`)

Dies verhindert doppelte Technologie-Zuordnungen innerhalb derselben Anzeige.

---

## Tabelle: profil\_technologien

|Spalte|Typ|Regeln|Beschreibung|
|-|-|-|-|
|profil\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `profile.id`|
|technologie\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `technologien.id`|

**Primärschlüssel:** (`profil_id`, `technologie_id`)

Für ein Profil sind im MVP höchstens 20 Technologien vorgesehen.

---

## Tabelle: unterhaltungen

|Spalte|Typ|Regeln|Beschreibung|
|-|-|-|-|
|id|BIGINT|PRIMARY KEY|Eindeutige Unterhaltung-ID|
|anzeige\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `anzeigen.id`|
|eigentuemer\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `benutzer.id`|
|interessent\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `benutzer.id`|
|erstellt\_am|TIMESTAMP|NOT NULL|Erstellung|
|aktualisiert\_am|TIMESTAMP|NOT NULL|Letzte Änderung|

### Constraints

* `UNIQUE (anzeige_id, interessent_id)`
* `eigentuemer_id <> interessent_id`
* V9: zusammengesetzter Fremdschlüssel `fk_unterhaltungen_anzeige_eigentuemer` (`anzeige_id`, `eigentuemer_id`) auf `anzeigen (id, eigentuemer_id)`. Das referenzierte Spaltenpaar ist durch `uq_anzeigen_id_eigentuemer` eindeutig. Die Konsistenz wird zusätzlich im Service geprüft.

### Geschäftsregeln

* Eine geschlossene oder gelöschte Anzeige erlaubt keine neue Unterhaltung.
* Der Start-Endpoint prüft `status = ACTIVE` und ein nicht gesetztes `geloescht_am` vor einer Wiederverwendung. Bei geschlossenen oder gelöschten Anzeigen liefert er immer `409 Conflict`, auch wenn bereits eine Unterhaltung existiert.
* Eine neue Unterhaltung entsteht atomar mit der ersten Nachricht. V7 entfernt historische leere Unterhaltungen; die Mindestanzahl wird im Service, nicht durch einen Deferred-Trigger, durchgesetzt.
* Bestehende Unterhaltungen bleiben erhalten.
* Nach dem Schließen bleiben bestehende Unterhaltungen nutzbar und werden direkt über die Unterhaltungs-Endpunkte geöffnet.
* Nur Eigentümer und Interessent dürfen zugreifen.

---

## Tabelle: nachrichten

|Spalte|Typ|Regeln|Beschreibung|
|-|-|-|-|
|id|BIGINT|PRIMARY KEY|Eindeutige Nachricht-ID|
|unterhaltung\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `unterhaltungen.id`|
|absender\_id|BIGINT|NOT NULL, FOREIGN KEY|Verweis auf `benutzer.id`|
|inhalt|TEXT|NOT NULL, CHECK 1–2000 Zeichen|Textnachricht|
|gesendet\_am|TIMESTAMP|NOT NULL|Versandzeitpunkt|
|gelesen|BOOLEAN|NOT NULL|Lesestatus|

### Geschäftsregeln

* Nachrichteninhalt: 1–2000 Zeichen.
* Eine neue Nachricht startet mit `gelesen = false`.
* `absender_id` muss Teilnehmer der Unterhaltung sein.

---

## Wichtige Indizes und Constraints

Neben den durch Primär- und Unique-Constraints erzeugten Indizes existieren folgende explizite Indizes:

| Migration | Index | Spalten / Bedingung |
| --- | --- | --- |
| V3 | `uq_benutzer_email_lower` | UNIQUE auf `lower(e_mail)` |
| V6 | `idx_unterhaltungen_eigentuemer_id` | `eigentuemer_id` |
| V6 | `idx_unterhaltungen_interessent_id` | `interessent_id` |
| V6 | `idx_nachrichten_unterhaltung_gesendet` | `unterhaltung_id, gesendet_am DESC, id DESC` |
| V6 | `idx_nachrichten_ungelesen` | `unterhaltung_id, absender_id` WHERE `gelesen = false` |
| V8 | `idx_anzeigen_status_erstellt_nicht_geloescht` | `status, erstellt_am DESC, id DESC` WHERE `geloescht_am IS NULL` |
| V8 | `idx_anzeigen_eigentuemer_erstellt_nicht_geloescht` | `eigentuemer_id, erstellt_am DESC, id DESC` WHERE `geloescht_am IS NULL` |

Die Verwendung der Indizes hängt vom PostgreSQL-Abfrageplan ab; es wird keine gemessene Latenzverbesserung behauptet.

## Flyway-Migrationen

| Version | Inhalt |
| --- | --- |
| V1 | Initiales relationales Schema mit CHECK-, UNIQUE- und FOREIGN-KEY-Constraints |
| V2 | Mehrere Arbeitsweisen pro Anzeige, Migration der alten Spalte in `anzeige_arbeitsweisen` |
| V3 | Case-insensitive E-Mail-Eindeutigkeit |
| V4/V5 | Initiale Kategorien und Technologien |
| V6 | Indizes für Unterhaltungsübersicht und Nachrichten |
| V7 | Bereinigung leerer historischer Unterhaltungen |
| V8 | Partielle Indizes für öffentliche und eigene Anzeigenlisten |
| V9 | NOT NULL für `projektstand` und zusammengesetzter Fremdschlüssel für Anzeige/Eigentümer |

### Ungelesen-Indikator (B.6, implementiert)

`SELECT EXISTS` über `unterhaltungen` und `nachrichten` prüft ausschließlich die Teilnahme des angemeldeten Benutzers, den jeweils anderen Teilnehmer als Absender und `gelesen = false`. Keine Filterung nach Anzeigenstatus oder Soft Delete. Die vorhandenen Indizes aus V6 (`idx_unterhaltungen_eigentuemer_id`, `idx_unterhaltungen_interessent_id`, partieller `idx_nachrichten_ungelesen`) stehen zur Verfügung; die tatsächliche Abfrageplanung ist von PostgreSQL abhängig. Keine neue Tabelle, Migration oder Benachrichtigungsspalte.
