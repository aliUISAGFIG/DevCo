# DevCo Frontend

React-SPA mit TypeScript, Vite, Tailwind CSS, TanStack Query, React Router und Zod. Das Frontend unterstützt Anzeigen, Profile, die separate Nachrichtenübersicht, Vollbild-Chat, Lesestatus und den Ungelesen-Indikator. Es verwendet standardmäßig die echte REST-API.

Die Übersicht über das Gesamtprojekt, Docker-Start und Backend-Konfiguration stehen im [Haupt-README](../README.md). Verbindliche HTTP-Regeln: [API Contract](../docs/design/api-contract.md).

## Voraussetzungen und Installation

Node.js 24 (wie im CI), npm und Git. Aus `frontend/`:

```bash
npm ci --include=dev --include=optional
```

## Entwicklung mit echtem Backend

1. PostgreSQL und Java-Backend gemäß Haupt-README starten (Backend auf `127.0.0.1:8080`).
2. Sofern noch keine lokale Konfiguration existiert, `.env.example` als `.env.development.local` kopieren. Für den echten Modus:

   ```dotenv
   VITE_USE_MOCK_API=false
   VITE_API_BASE_URL=
   ```

3. Entwicklungsserver starten:

   ```bash
   npm run dev
   ```

Anwendung: <http://127.0.0.1:5173>. Vite leitet `/api` an `http://127.0.0.1:8080` weiter. Die leere API-Basis verwendet die Origin des Frontends. Niemals Datenbankpasswörter oder andere Secrets in Vite-Variablen speichern, da sie in Client-Code gelangen können. Bei Änderungen der Umgebungsvariablen den Entwicklungsserver neu starten.

## Optional: Mock-Demo ohne Backend

Nur für lokale UI-Entwicklung `.env.development.local` auf `VITE_USE_MOCK_API=true` setzen, `VITE_API_BASE_URL` leer lassen und `npm run dev` ausführen. MSW simuliert API-Antworten und Testzustände im Browser. Der Demo-Modus ist ausdrücklich auf `import.meta.env.DEV` beschränkt; Produktionsbuilds nutzen echte HTTP-Aufrufe.

Fiktive Demo-Konten: `lena@example.com`, `jonas@example.com`, `mia@example.com`, `noah@example.com`, `clara@example.com`. Das gemeinsame öffentliche Demo-Passwort lautet `DevCoDemo2026!`; es ist ausschließlich ein Mock-Testdatum, kein echtes Zugangspasswort. Diese Konten existieren nicht automatisch in PostgreSQL.

## Befehle

| Befehl | Aufgabe |
| --- | --- |
| `npm run dev` | Vite-Entwicklungsserver |
| `npm test` | Vitest einmalig |
| `npm run test:watch` | Vitest im Watch-Modus |
| `npm run lint` | ESLint ohne tolerierte Warnungen |
| `npm run build` | TypeScript-Prüfung und Vite-Build |
| `npm run preview` | Lokale Vorschau des Builds; kein vollständiger API-Reverse-Proxy-Stack |
| `npm run format:check` | Formatierungsprüfung mit Prettier |

Für einen vollständigen Build mit echtem Backend-Proxy den Nginx- bzw. Caddy-Stack aus dem Haupt-README verwenden. Der CI-Workflow prüft Test, Lint, Build und Docker-Smoke-Tests.

## Aufbau

- `src/api/`: HTTP-Client, Endpunkte, Query-Hooks und Session-/Cache-Behandlung.
- `src/features/`: Anzeigen, Authentifizierung, Profile und Unterhaltungen.
- `src/components/`: Layout, wiederverwendbare UI-Komponenten und gemeinsame Zustände.
- `src/app/`: Routing, Provider und Konfiguration.
- `src/lib/`: Hilfsfunktionen, Formvalidierung und Labels.
- `src/assets/`: DevCo-Logos, Hero-Bild und Technologie-Icons.
- `src/mocks/` und `src/test/`: Mock-API, fiktive Testdaten und Frontend-Testfälle.

## Integrationsregeln

- Session-Cookie und CSRF-Token kommen vom Backend. Geschützte Schreibrequests senden zusätzlich `X-DevCo-Benutzer`; bei `409 SESSION_CHANGED` erfolgt kein automatischer erneuter Versand.
- `/nachrichten` zeigt nur das Postfach. `/nachrichten/:id` und `/nachrichten/neu/:anzeigenId` sind eigenständige Chatseiten ohne Hauptnavigation, Sidebar oder Footer.
- Eine neue Unterhaltung entsteht erst beim Senden der ersten Nachricht. Ältere Nachrichten werden beim Scrollen nach oben seitenweise geladen. Ein Lesestatus-Icon spiegelt den vom Backend gelieferten Status wider.
- Der Ungelesen-Indikator wird außerhalb der Nachrichtenrouten im sichtbaren Tab ungefähr alle zehn Sekunden abgefragt. Es gibt keine automatische Live-Synchronisation des offenen Chats.

Weitere Produktregeln: [User Flows](../docs/product/user-flows.md) und [Frontend-Vorgaben](../docs/design/frontend-vorgaben.md).
