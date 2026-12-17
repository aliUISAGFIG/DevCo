import type { QueryClient } from '@tanstack/react-query';
import type { Benutzer } from '@/types/api';
import { useMockApi } from '@/app/config/env';
import { api } from './endpoints';

export const SITZUNGSWECHSEL_KEY = 'edameh:session-change';

/**
 * Informiert andere Browser-Tabs über einen Sitzungswechsel.
 * Es werden keine personenbezogenen Daten gespeichert.
 */
function meldeSitzungswechsel(): void {

    if (useMockApi) return;

    try {
        localStorage.setItem(
            SITZUNGSWECHSEL_KEY,
            crypto.randomUUID(),
        );
    } catch {
        // Der Browser kann den Zugriff auf localStorage verweigern.
        // Die lokale Anmeldung muss trotzdem funktionieren.
    }
}

/**
 * Entfernt Daten der vorherigen Sitzung und übernimmt
 * den aktuellen Benutzer.
 */
export function sitzungUebernehmen(
    client: QueryClient,
    benutzer: Benutzer | null,
): void {

    client.clear();

    client.setQueryData(['session'], benutzer);

    meldeSitzungswechsel();
}

/**
 * Synchronisiert Sitzungsänderungen zwischen Browser-Tabs.
 */
export function sitzungSynchronisieren(
    client: QueryClient,
    neuLaden: () => void = () => window.location.reload(),
): () => void {

    let aktiv = true;
    let pruefungLaeuft = false;
    let neuLadenAngefordert = false;

    // Verhindert mehrere Reloads durch gleichzeitige Ereignisse.
    function einmalNeuLaden(): void {

        if (!aktiv || neuLadenAngefordert) return;

        neuLadenAngefordert = true;

        neuLaden();
    }

    // Reagiert auf Sitzungsänderungen in anderen Tabs.
    function storageGeaendert(event: StorageEvent): void {

        if (
            event.key === SITZUNGSWECHSEL_KEY &&
            event.newValue !== null
        ) {
            einmalNeuLaden();
        }
    }

    // Überprüft die Sitzung direkt beim Backend.
    async function pruefeSitzung(): Promise<void> {

        if (
            !aktiv ||
            pruefungLaeuft ||
            neuLadenAngefordert ||
            document.visibilityState === 'hidden'
        ) {
            return;
        }

        const vorher =
            client.getQueryData<Benutzer | null>(['session']);

        // Die erste Sitzungsabfrage ist noch nicht abgeschlossen.
        if (vorher === undefined) return;

        pruefungLaeuft = true;

        try {
            const aktuell = await api.me();

            if (!aktiv || neuLadenAngefordert) return;

            // Ignoriert eine veraltete Antwort nach einem lokalen Wechsel.
            if (
                client.getQueryData(['session']) !== vorher
            ) {
                return;
            }

            if (vorher?.id !== aktuell?.id) {
                einmalNeuLaden();
            }

        } catch {
            // Ein Netzwerkfehler bedeutet nicht automatisch,
            // dass der Benutzer abgemeldet wurde.
        } finally {
            pruefungLaeuft = false;
        }
    }

    function fokusErhalten(): void {
        void pruefeSitzung();
    }

    // Verhindert die dauerhafte Wiederanzeige alter Seitenzustände
    // nach einer Wiederherstellung aus dem Browser-Cache.
    function seiteAngezeigt(event: PageTransitionEvent): void {

        if (event.persisted) {
            einmalNeuLaden();
        }
    }

    function sitzungAbgelaufen(): void {

        if (useMockApi) {
            sitzungUebernehmen(client, null);
            return;
        }

        if (
            neuLadenAngefordert ||
            !client.getQueryData<Benutzer | null>(['session'])
        ) {
            return;
        }

        meldeSitzungswechsel();

        einmalNeuLaden();
    }

    // Mock-Sitzungen werden unabhängig pro Tab verwaltet.
    if (!useMockApi) {

        window.addEventListener('storage', storageGeaendert);

        window.addEventListener('focus', fokusErhalten);

        document.addEventListener(
            'visibilitychange',
            fokusErhalten,
        );

        window.addEventListener('pageshow', seiteAngezeigt);
    }

    window.addEventListener(
        'edameh:session-expired',
        sitzungAbgelaufen,
    );

    window.addEventListener(
        'edameh:session-changed',
        einmalNeuLaden,
    );

    // Entfernt alle Listener beim Unmount.
    return () => {

        aktiv = false;

        window.removeEventListener('storage', storageGeaendert);

        window.removeEventListener('focus', fokusErhalten);

        document.removeEventListener(
            'visibilitychange',
            fokusErhalten,
        );

        window.removeEventListener('pageshow', seiteAngezeigt);

        window.removeEventListener(
            'edameh:session-expired',
            sitzungAbgelaufen,
        );

        window.removeEventListener(
            'edameh:session-changed',
            einmalNeuLaden,
        );
    };
}