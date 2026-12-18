import {
    afterAll,
    beforeEach,
    describe,
    it,
    expect,
    vi,
} from 'vitest';

import {
    act,
    screen,
    waitFor,
    within,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import type {
    InfiniteData,
    QueryClient,
} from '@tanstack/react-query';

import { ChatPage } from '@/features/unterhaltungen/ChatPage';
import { apiBase } from '@/app/config/env';
import { db } from '@/mocks/data';

import type {
    Nachricht,
    Seite,
    UnterhaltungVorschau,
} from '@/types/api';

import { renderPage } from './render';
import { server } from './setup';

function testNachrichten(anzahl: number) {

    db.sessionId = 1;

    const unterhaltung = db.conversations[0]!;

    const absender =
        unterhaltung.nachrichten[0]!.absender;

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

    return renderPage(
        <p />,
        '/nachrichten/1',
        [
            {
                path: '/nachrichten/:id',
                element: <ChatPage />,
            },
        ],
    );
}

function verlauf() {

    return screen.getByRole('region', {
        name: 'Nachrichtenverlauf',
    });
}

async function warteAufNachricht(inhalt: string) {

    const region = await screen.findByRole('region', {
        name: 'Nachrichtenverlauf',
    });

    return within(region).findByText(
        inhalt,
        { exact: true },
    );
}

function nummerierteNachrichten() {

    return within(verlauf())
        .getAllByText(/^Nachricht \d+$/)
        .map((e) => e.textContent);
}

function erwarteteNachrichten(
    von: number,
    bis: number,
) {

    return Array.from(
        { length: bis - von + 1 },
        (_, i) => `Nachricht ${von + i}`,
    );
}


const originalObserver =
    globalThis.IntersectionObserver;

const beobachter = new Set<TestBeobachter>();

class TestBeobachter {

    constructor(
        private callback: IntersectionObserverCallback,
    ) {}

    observe() {
        beobachter.add(this);
    }

    disconnect() {
        beobachter.delete(this);
    }

    anfangSichtbar() {

        this.callback(
            [
                {
                    isIntersecting: true,
                } as IntersectionObserverEntry,
            ],
            this as unknown as IntersectionObserver,
        );
    }
}

beforeEach(() => {

    beobachter.clear();

    vi.stubGlobal(
        'IntersectionObserver',
        TestBeobachter,
    );

});

afterAll(() => {

    vi.stubGlobal(
        'IntersectionObserver',
        originalObserver,
    );

});

async function aeltereLaden() {

    await waitFor(() =>
        expect(beobachter.size).toBe(1),
    );

    const observer = [...beobachter][0]!;

    act(() => {


        observer.anfangSichtbar();

        observer.anfangSichtbar();

    });
}

async function aktualisieren(client: QueryClient) {

    await act(async () => {

        await Promise.all([

            client.invalidateQueries({
                queryKey: ['unterhaltungen'],
                exact: true,
            }),

            client.invalidateQueries({
                queryKey: ['nachrichten', 1],
                exact: true,
            }),

        ]);

    });
}

describe('Nachrichten-Pagination und Lesestatus', () => {

    it('lädt die neuesten 50 Nachrichten und stellt ältere Seiten automatisch davor', async () => {

        testNachrichten(125);

        const seiten: string[] = [];

        server.use(

            http.get(
                `${apiBase}/api/unterhaltungen/1/nachrichten`,
                ({ request }) => {

                    seiten.push(
                        new URL(request.url)
                            .searchParams.get('page') ?? '0',
                    );

                },
            ),

        );

        oeffnePostfach();

        await warteAufNachricht('Nachricht 125');

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(76, 125),
        );

        expect(
            screen.queryByRole('button', {
                name: 'Ältere Nachrichten laden',
            }),
        ).not.toBeInTheDocument();

        expect(seiten).toEqual(['0']);

        const element = verlauf();

        Object.defineProperty(element, 'scrollHeight', {
            configurable: true,
            get: () =>
                element.querySelectorAll('article').length * 40,
        });

        element.scrollTop = 20;

        await aeltereLaden();

        await warteAufNachricht('Nachricht 26');

        expect(element.scrollTop).toBe(2020);

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(26, 125),
        );

        await aeltereLaden();

        await warteAufNachricht('Nachricht 1');

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(1, 125),
        );

        expect(seiten).toEqual(['0', '1', '2']);

        await waitFor(() =>
            expect(beobachter.size).toBe(0),
        );

    });

    it('entfernt Seitenüberlappungen und lädt beim Aktualisieren alle Seiten neu', async () => {

        const daten = testNachrichten(55);

        const { client } = oeffnePostfach();

        await warteAufNachricht('Nachricht 55');

        daten.push({
            ...daten.at(-1)!,
            id: 1056,
            inhalt: 'Nachricht 56',
            gesendetAm: '2026-01-01T13:00:00Z',
        });

        await aeltereLaden();

        await warteAufNachricht('Nachricht 1');

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(1, 55),
        );

        await aktualisieren(client);

        await warteAufNachricht('Nachricht 56');

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(1, 56),
        );

    });

    it('markiert auch ungelesene ältere Nachrichten, aber keine eigenen Nachrichten', async () => {

        const daten = testNachrichten(55);

        daten[0]!.gelesen = false;

        daten[54]!.absender = db.accounts[0]!.user;

        daten[54]!.gelesen = false;

        const { client } = oeffnePostfach();

        await warteAufNachricht('Nachricht 55');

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

        await aeltereLaden();

        await warteAufNachricht('Nachricht 1');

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

        const { client } = oeffnePostfach();

        await warteAufNachricht('Nachricht 2');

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

        await aktualisieren(client);

        await warteAufNachricht('Nachricht 3');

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
                        new URL(request.url)
                            .searchParams.get('page') === '1' &&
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

        await warteAufNachricht('Nachricht 55');

        await aeltereLaden();

        expect(
            await screen.findByRole('alert'),
        ).toHaveTextContent(
            'Ältere Nachrichten konnten nicht geladen werden.',
        );

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(6, 55),
        );

        await waitFor(() =>
            expect(beobachter.size).toBe(0),
        );

        const retry = screen.getByRole('button', {
            name: 'Laden erneut versuchen',
        });

        await waitFor(() =>
            expect(retry).toBeEnabled(),
        );

        await user.click(retry);

        await warteAufNachricht('Nachricht 1');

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

                    if (patchAnfragen === 1) {
                        return new HttpResponse(null, {
                            status: 503,
                        });
                    }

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

        await warteAufNachricht('Nachricht 55');

        await aeltereLaden();

        await warteAufNachricht('Nachricht 1');

        const feld = screen.getByLabelText('Nachricht', {
            exact: true,
        });

        await user.type(
            feld,
            'Neue eigene Nachricht',
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Senden',
            }),
        );

        await waitFor(() => {
            const verlauf = screen.getByRole('region', {
                name: 'Nachrichtenverlauf',
            });

            expect(
                within(verlauf).getByText('Neue eigene Nachricht'),
            ).toBeVisible();
        });

        expect(nummerierteNachrichten()).toEqual(
            erwarteteNachrichten(1, 55),
        );

        expect(
            db.conversations[0]!.nachrichten,
        ).toHaveLength(56);

        expect(feld).toHaveValue('');

    });

    it('zeigt nur bei eigenen Nachrichten einen Status innerhalb der Nachrichtenblase', async () => {

        const daten = testNachrichten(3);

        const eigene = db.accounts[0]!.user;

        daten[0]!.absender = eigene;
        daten[0]!.gelesen = false;

        daten[1]!.absender = eigene;
        daten[1]!.gelesen = true;

        daten[2]!.absender = db.accounts[1]!.user;
        daten[2]!.gelesen = true;

        const { client } = oeffnePostfach();

        await warteAufNachricht('Nachricht 1');

        const blase = (inhalt: string) =>
            within(verlauf())
                .getByText(inhalt, { exact: true })
                .parentElement!;


        await waitFor(() => {


            expect(
                within(blase('Nachricht 1')).getByRole('img', {
                    name: 'Gesendet',
                }),
            ).toHaveClass('text-muted-foreground');

            expect(
                within(blase('Nachricht 2')).getByRole('img', {
                    name: 'Gelesen',
                }),
            ).toHaveClass(
                'text-blue-600',
                'dark:text-blue-400',
            );


            expect(
                within(blase('Nachricht 3')).queryByRole('img'),
            ).not.toBeInTheDocument();


            expect(
                within(verlauf()).queryByText('Gesendet', {
                    exact: true,
                }),
            ).not.toBeInTheDocument();

            expect(
                within(verlauf()).queryByText('Gelesen', {
                    exact: true,
                }),
            ).not.toBeInTheDocument();

        });

        daten[0]!.gelesen = true;

        await aktualisieren(client);

        await waitFor(() => {

            expect(
                within(blase('Nachricht 1')).getByRole('img', {
                    name: 'Gelesen',
                }),
            ).toHaveClass(
                'text-blue-600',
                'dark:text-blue-400',
            );

            expect(
                within(blase('Nachricht 1')).queryByRole('img', {
                    name: 'Gesendet',
                }),
            ).not.toBeInTheDocument();

        });

    });

});