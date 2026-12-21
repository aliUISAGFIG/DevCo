# MVP – DevCo

## Teil des MVP

1. Registrierung
2. Anmeldung / Abmeldung
3. Session-basierte Authentifizierung
4. Benutzerprofil
5. Profil bearbeiten
6. Öffentliche Profile ansehen
7. Anzeige erstellen
8. Anzeige bearbeiten
9. Anzeige schließen
10. Anzeige per Soft Delete löschen
11. Öffentliche Anzeigenliste
12. Anzeigendetails
13. Suche
14. Kategorie-Filter
15. Technologie-Filter
16. Standort-Filter
17. Arbeitsweise-Filter
18. Sortierung und Pagination
19. Private Unterhaltungen
20. Nachrichtenübersicht
21. Textnachrichten senden und lesen
22. Gelesen-/Ungelesen-Status
23. Kategorien und Technologien als serverseitig geladene Auswahldaten
24. Reaktivieren geschlossener eigener Anzeigen (B.6, implementiert)
25. Einfacher Ungelesen-Indikator am Nachrichten-Link (B.6, implementiert; keine Push-Benachrichtigungen)
26. Anzeigentyp-Filter und eigenständige Vollbild-Chatansicht mit automatisch nachgeladenen älteren Nachrichten

## Feste MVP-Werte

### Anzeigentyp

- `UNTERSTUETZUNG_GESUCHT`
- `PROJEKT_GESUCHT`

### Projektstand

- `IDEE_PLANUNG`
- `IN_ENTWICKLUNG`
- `PROTOTYP_VORHANDEN`

### Arbeitsweise

Eine Anzeige muss mindestens eine und kann mehrere Arbeitsweisen enthalten.

Mögliche Werte:

- `REMOTE`
- `VOR_ORT`
- `HYBRID`

Eine Anzeige kann eine, zwei oder alle drei Arbeitsweisen auswählen.

### Anzeigenstatus

- `ACTIVE`
- `CLOSED`

## Nicht Teil des MVP

- WebSocket / Echtzeit-Chat
- Online-Status
- „tippt gerade …“
- Datei-Upload im Chat
- Sprachnachrichten
- Videoanrufe
- Gruppenchat
- Profilbild-Upload
- eigenes Benachrichtigungssystem / funktionale Notification-Bell (der einfache Ungelesen-Punkt aus B.6 ist davon ausgenommen)
- Bewertungen / Sterne
- Followers
- Social Feed
- KI-Empfehlungen
- automatisches Matching
- Bezahlung
- Verträge
- GitHub-Integration
- Mobile App
- Microservices
- Kubernetes
- Elasticsearch
- Kafka
- RabbitMQ
- Redis

## UI-Hinweis

UI-Elemente aus den Mockups, die nicht Teil des MVP sind, werden im ersten Frontend entweder ausgeblendet oder klar als nicht funktionale Platzhalter behandelt. Dazu gehören insbesondere:

- Kamera-/Profilbild-Upload
- Notification-Bell
- Datei-Anhang im Chat

Benutzer werden im MVP durch Initialen dargestellt.
