import { describe, it, expect } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import type { InfiniteData } from '@tanstack/react-query';
import { InboxPage } from '@/features/unterhaltungen/InboxPage';
import { apiBase } from '@/app/config/env';
import { db } from '@/mocks/data';

import type {
    Nachricht,
    Seite,
    UnterhaltungVorschau,
} from '@/types/api';

import { renderPage } from './render';
import { server } from './setup';

// Erzeugt eine reproduzierbare Historie ohne
// ID-Kollisionen mit anderen Gesprächen.
function testNachrichten(anzahl: number) {

    db.sessionId = 1;

    const unterhaltung = db.conversations[0]!;
    const absender = unterhaltung.nachrichten[0]!.absender;

    unterhaltung.nachrichten = Array.from(
        { length: anzahl },
        (_, i) => ({
            id: 1001 + i,
            absender,
            inhalt: `Nachricht ${i + 1}`,
            gesendetAm: new Date(
                Date.UTC(2026, 0, 1, 12, i),
            ).toISOString(),
            gelesen: true,
        }),
    );

    db.nextId = 2000;

    return unterhaltung.nachrichten;
}

function oeffnePostfach() {

    return renderPage(<p />, '/nachrichten/1', [
        {
            path: '/nachrichten/:id',
            element: <InboxPage />,
        },
    ]);
}

function verlauf() {

    return screen.getByRole('region', {
        name: 'Nachrichtenverlauf',
    });
}

function nummerierteNachrichten() {

    return within(verlauf())
        .getAllByText(/^Nachricht \d+$/)
        .map((e) => e.textContent);
}

function erwarteteNachrichten(von: number, bis: number) {

    return Array.from(
        { length: bis - von + 1 },
        (_, i) => `Nachricht ${von + i}`,
    );
}

async function aeltereLaden(
    user: ReturnType<typeof userEvent.setup>,
) {

    const button = await screen.findByRole('button', {
        name: 'Ältere Nachrichten laden',
    });

    await waitFor(() => expect(button).toBeEnabled());

    await user.click(button);
}

async function aktualisieren(
    user: ReturnType<typeof userEvent.setup>,
) {

    const button = await screen.findByRole('button', {
        name: 'Aktualisieren',
    });

    await waitFor(() => expect(button).toBeEnabled());

    await user.click(button);
}

describe('Nachrichten-Pagination und Lesestatus', () => {

    it('lädt die neuesten 50 Nachrichten und stellt ältere Seiten davor', async () => {

        testNachrichten(125);

        const user = userEvent.setup();

        oeffnePostfach();

        await within(
            await screen.findByRole('region', {
                name: 'Nachrichtenverlauf',
            }),
        ).findByText('Nachricht 125');

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(76, 125),
        );

        await aeltereLaden(user);

        await within(verlauf()).findByText('Nachricht 26');

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(26, 125),
        );

        await aeltereLaden(user);

        await within(verlauf()).findByText('Nachricht 1');

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(1, 125),
        );

        expect(
            screen.queryByRole('button', {
                name: 'Ältere Nachrichten laden',
            }),
        ).not.toBeInTheDocument();
    });

    it('entfernt Seitenüberlappungen und lädt beim Aktualisieren alle Seiten neu', async () => {

        const daten = testNachrichten(55);
        const user = userEvent.setup();

        oeffnePostfach();

        await within(
            await screen.findByRole('region', {
                name: 'Nachrichtenverlauf',
            }),
        ).findByText('Nachricht 55');

        // Eine neue Nachricht verschiebt die Offset-Grenze
        // zwischen zwei Abrufen.
        daten.push({
            ...daten.at(-1)!,
            id: 1056,
            inhalt: 'Nachricht 56',
            gesendetAm: '2026-01-01T13:00:00Z',
        });

        await aeltereLaden(user);

        await within(verlauf()).findByText('Nachricht 1');

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(1, 55),
        );

        await aktualisieren(user);

        await within(verlauf()).findByText('Nachricht 56');

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(1, 56),
        );
    });

    it('markiert auch ungelesene ältere Nachrichten, aber keine eigenen Nachrichten', async () => {

        const daten = testNachrichten(55);

        daten[0]!.gelesen = false;

        const eigene = db.accounts[0]!.user;

        daten[54]!.absender = eigene;
        daten[54]!.gelesen = false;

        const user = userEvent.setup();

        const { client } = oeffnePostfach();

        await within(
            await screen.findByRole('region', {
                name: 'Nachrichtenverlauf',
            }),
        ).findByText('Nachricht 55');

        await waitFor(() =>
            expect(daten[0]!.gelesen).toBe(true),
        );

        await waitFor(() => {

            const inbox =
                client.getQueryData<UnterhaltungVorschau[]>(
                    ['unterhaltungen'],
                );

            expect(
                inbox?.find((c) => c.id === 1)
                    ?.ungeleseneNachrichten,
            ).toBe(0);
        });

        expect(daten[54]!.gelesen).toBe(false);

        await aeltereLaden(user);

        await within(verlauf()).findByText('Nachricht 1');

        const cache =
            client.getQueryData<InfiniteData<Seite<Nachricht>>>(
                ['nachrichten', 1],
            );

        expect(
            cache?.pages[1]?.content[0]?.gelesen,
        ).toBe(true);

        expect(
            cache?.pages[0]?.content.at(-1)?.gelesen,
        ).toBe(false);
    });

    it('aktualisiert den Lesestatus bei einer später eingetroffenen Nachricht erneut', async () => {

        const daten = testNachrichten(2);

        daten[1]!.gelesen = false;

        const user = userEvent.setup();

        const { client } = oeffnePostfach();

        await within(
            await screen.findByRole('region', {
                name: 'Nachrichtenverlauf',
            }),
        ).findByText('Nachricht 2');

        await waitFor(() => {

            const cache =
                client.getQueryData<InfiniteData<Seite<Nachricht>>>(
                    ['nachrichten', 1],
                );

            expect(
                cache?.pages[0]?.content.at(-1)?.gelesen,
            ).toBe(true);
        });

        daten.push({
            ...daten[1]!,
            id: 1003,
            inhalt: 'Nachricht 3',
            gesendetAm: '2026-01-01T13:00:00Z',
            gelesen: false,
        });

        await aktualisieren(user);

        await within(verlauf()).findByText('Nachricht 3');

        await waitFor(() =>
            expect(daten[2]!.gelesen).toBe(true),
        );

        await waitFor(() => {

            const cache =
                client.getQueryData<InfiniteData<Seite<Nachricht>>>(
                    ['nachrichten', 1],
                );

            expect(
                cache?.pages[0]?.content.at(-1)?.gelesen,
            ).toBe(true);
        });
    });

    it('behält den Verlauf bei einem Fehler beim Laden einer älteren Seite', async () => {

        testNachrichten(55);

        let ersterFehler = true;

        server.use(
            http.get(
                `${apiBase}/api/unterhaltungen/1/nachrichten`,
                ({ request }) => {

                    if (
                        new URL(request.url).searchParams.get('page') === '1' &&
                        ersterFehler
                    ) {
                        ersterFehler = false;

                        return new HttpResponse(null, {
                            status: 503,
                        });
                    }
                },
            ),
        );

        const user = userEvent.setup();

        oeffnePostfach();

        await within(
            await screen.findByRole('region', {
                name: 'Nachrichtenverlauf',
            }),
        ).findByText('Nachricht 55');

        await aeltereLaden(user);

        expect(
            await screen.findByRole('alert'),
        ).toHaveTextContent(
            'Ältere Nachrichten konnten nicht geladen werden.',
        );

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(6, 55),
        );

        await aeltereLaden(user);

        await within(verlauf()).findByText('Nachricht 1');

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(1, 55),
        );
    });

    it('wiederholt einen fehlgeschlagenen PATCH erst nach ausdrücklichem Klick', async () => {

        const daten = testNachrichten(1);

        daten[0]!.gelesen = false;

        let patchAnfragen = 0;

        server.use(
            http.patch(
                `${apiBase}/api/unterhaltungen/1/gelesen`,
                () => {

                    patchAnfragen++;

                    if (patchAnfragen === 1)
                        return new HttpResponse(null, {
                            status: 503,
                        });
                },
            ),
        );

        const user = userEvent.setup();

        oeffnePostfach();

        const retry = await screen.findByRole('button', {
            name: 'Lesestatus konnte nicht aktualisiert werden. Erneut versuchen.',
        });

        expect(patchAnfragen).toBe(1);

        expect(daten[0]!.gelesen).toBe(false);

        await user.click(retry);

        await waitFor(() =>
            expect(daten[0]!.gelesen).toBe(true),
        );

        await waitFor(() =>
            expect(retry).not.toBeInTheDocument(),
        );

        expect(patchAnfragen).toBe(2);
    });

    it('behält bereits geladene ältere Seiten nach dem Nachrichtenversand', async () => {

        testNachrichten(55);

        const user = userEvent.setup();

        oeffnePostfach();

        await within(
            await screen.findByRole('region', {
                name: 'Nachrichtenverlauf',
            }),
        ).findByText('Nachricht 55');

        await aeltereLaden(user);

        await within(verlauf()).findByText('Nachricht 1');

        await user.type(
            screen.getByLabelText('Nachricht', { exact: true }),
            'Neue eigene Nachricht',
        );

        await user.click(
            screen.getByRole('button', { name: 'Senden' }),
        );

        await waitFor(() => {
            expect(
                within(verlauf()).getByText('Neue eigene Nachricht'),
            ).toBeVisible();
        });

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(1, 55),
        );

        expect(
            db.conversations[0]!.nachrichten,
        ).toHaveLength(56);

        expect(
            screen.getByLabelText('Nachricht', { exact: true }),
        ).toHaveValue('');
    });
});