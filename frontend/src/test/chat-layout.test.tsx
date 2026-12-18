import { describe, expect, it, vi } from 'vitest';
import { act, screen, within, waitFor } from '@testing-library/react';

import userEvent from '@testing-library/user-event';
import { toast } from 'sonner';
import { http, HttpResponse } from 'msw';

import { Layout } from '@/components/layout/Layout';
import { Protected } from '@/features/auth/Protected';
import { InboxPage } from '@/features/unterhaltungen/InboxPage';
import { ChatPage } from '@/features/unterhaltungen/ChatPage';

import { db } from '@/mocks/data';
import { apiBase } from '@/app/config/env';

import { renderPage } from './render';
import { server } from './setup';


function oeffneSeite(pfad: string) {

    db.sessionId = 1;

    return renderPage(
        <p>Startseite</p>,
        pfad,
        [
            {
                element: <Layout />,

                children: [
                    {
                        path: '/anzeigen',
                        element: <p>Anzeigenansicht</p>,
                    },
                    {
                        element: <Protected />,

                        children: [
                            {
                                path: '/nachrichten',
                                element: <InboxPage />,
                            },
                            {
                                path: '/nachrichten/:id',
                                element: <ChatPage />,
                            },
                            {
                                path: '/nachrichten/neu/:anzeigenId',
                                element: <ChatPage />,
                            },
                        ],
                    },
                ],
            },
        ],
    );
}


function pruefeChatLayout() {

    expect(
        screen.getByRole('main'),
    ).toHaveClass('h-dvh', 'overflow-hidden');

    expect(
        document.querySelector(
            'nav[aria-label="Hauptnavigation"]',
        ),
    ).not.toBeInTheDocument();

    expect(
        document.querySelector(
            'nav[aria-label="Unterhaltungen"]',
        ),
    ).not.toBeInTheDocument();

    expect(
        screen.queryByRole('contentinfo'),
    ).not.toBeInTheDocument();

    expect(
        screen.queryByRole('textbox', {
            name: 'Unterhaltungen durchsuchen',
        }),
    ).not.toBeInTheDocument();

    expect(
        screen.queryByRole('link', {
            name: 'Anzeige ansehen',
        }),
    ).not.toBeInTheDocument();

    const navigation = screen.getByRole('navigation', {
        name: 'Chatnavigation',
    });

    expect(
        within(navigation).getAllByRole('link'),
    ).toHaveLength(2);

    expect(
        within(navigation).getByRole('link', {
            name: 'Zurück zum Postfach',
        }),
    ).toHaveAttribute('href', '/nachrichten');

    expect(
        within(navigation).getByRole('link', {
            name: 'Zur Startseite',
        }),
    ).toHaveAttribute('href', '/');
}


describe('Eigenständiger Nachrichtenbereich', () => {

    it('öffnet eine Unterhaltung von der Liste und kehrt zur Liste zurück', async () => {

        const user = userEvent.setup();

        const { router } = oeffneSeite('/nachrichten');

        const liste = await screen.findByRole('navigation', {
            name: 'Unterhaltungen',
        });

        expect(
            document.querySelector(
                'nav[aria-label="Hauptnavigation"]',
            ),
        ).toBeInTheDocument();

        expect(
            screen.queryByRole('textbox', {
                name: 'Nachricht',
            }),
        ).not.toBeInTheDocument();

        const link = within(liste)
            .getAllByRole('link')
            .find(
                (element) =>
                    element.getAttribute('href') === '/nachrichten/1',
            );

        expect(link).toBeDefined();

        await user.click(link!);

        await screen.findByRole('textbox', {
            name: 'Nachricht',
        });

        expect(router.state.location.pathname)
            .toBe('/nachrichten/1');

        pruefeChatLayout();

        expect(
            screen.getByRole('region', {
                name: 'Nachrichtenverlauf',
            }),
        ).toHaveClass('overflow-y-auto');

        await user.click(
            screen.getByRole('link', {
                name: 'Zurück zum Postfach',
            }),
        );

        await screen.findByRole('navigation', {
            name: 'Unterhaltungen',
        });

        expect(router.state.location.pathname)
            .toBe('/nachrichten');

        expect(
            document.querySelector(
                'nav[aria-label="Hauptnavigation"]',
            ),
        ).toBeInTheDocument();

    });


    it.each([
        '/nachrichten/1',
        '/nachrichten/neu/4',
    ])(
        'zeigt bei %s nur den Chat und erlaubt die Rückkehr zur Startseite',
        async (pfad) => {

            const user = userEvent.setup();

            const anzahl = db.conversations.length;

            const { router } = oeffneSeite(pfad);

            await screen.findByRole('textbox', {
                name: 'Nachricht',
            });

            pruefeChatLayout();

            expect(db.conversations)
                .toHaveLength(anzahl);

            await user.click(
                screen.getByRole('link', {
                    name: 'Zur Startseite',
                }),
            );

            await waitFor(() => {

                expect(
                    screen.getByText('Startseite'),
                ).toBeVisible();

            });

            expect(router.state.location.pathname)
                .toBe('/');

            expect(db.conversations)
                .toHaveLength(anzahl);

        },
    );


    it('behält die Navigation bei einer ungültigen Unterhaltung', async () => {

        oeffneSeite('/nachrichten/ungueltig');

        expect(
            await screen.findByText('Ungültige Unterhaltung'),
        ).toBeVisible();

        pruefeChatLayout();

        expect(
            screen.queryByRole('textbox', {
                name: 'Nachricht',
            }),
        ).not.toBeInTheDocument();

    });


    it('stellt das normale Seitenlayout nach Verlassen des Chats wieder her', async () => {

        const { router } = oeffneSeite('/nachrichten/1');

        await screen.findByRole('textbox', {
            name: 'Nachricht',
        });

        await act(async () => {
            await router.navigate('/anzeigen');
        });

        await waitFor(() => {

            expect(
                screen.getByText('Anzeigenansicht'),
            ).toBeVisible();

        });

        expect(
            document.querySelector(
                'nav[aria-label="Hauptnavigation"]',
            ),
        ).toBeInTheDocument();

        expect(
            screen.getByRole('contentinfo'),
        ).toBeInTheDocument();

        expect(
            screen.getByRole('main'),
        ).toHaveClass('container-app');

    });


    it('zeigt die Nachricht ohne Erfolgstoast', async () => {

        const erfolg = vi.spyOn(toast, 'success');

        try {

            const user = userEvent.setup();

            oeffneSeite('/nachrichten/1');

            const feld = await screen.findByRole('textbox', {
                name: 'Nachricht',
            });

            await user.type(
                feld,
                'Nachricht ohne Toast',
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
                    within(verlauf).getByText(
                        'Nachricht ohne Toast',
                    ),
                ).toBeVisible();

            });

            await waitFor(() => {

                expect(
                    screen.getByRole('button', {
                        name: 'Senden',
                    }),
                ).toBeEnabled();

            });

            expect(feld).toHaveValue('');

            expect(erfolg).not.toHaveBeenCalled();

        } finally {

            erfolg.mockRestore();

        }

    });


    it('zeigt Versandfehler weiterhin an und erhält die Eingabe', async () => {

        server.use(
            http.post(
                `${apiBase}/api/unterhaltungen/1/nachrichten`,
                () =>
                    HttpResponse.json(
                        {
                            code: 'HTTP_ERROR',
                            message: 'Versand fehlgeschlagen.',
                        },
                        {
                            status: 503,
                        },
                    ),
            ),
        );

        const user = userEvent.setup();

        oeffneSeite('/nachrichten/1');

        const feld = await screen.findByRole('textbox', {
            name: 'Nachricht',
        });

        await user.type(
            feld,
            'Nicht gesendeter Entwurf',
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Senden',
            }),
        );

        expect(
            await screen.findByText(
                'Versand fehlgeschlagen.',
            ),
        ).toBeVisible();

        expect(feld).toHaveValue(
            'Nicht gesendeter Entwurf',
        );

        expect(
            db.conversations[0]!.nachrichten.some(
                (n) => n.inhalt === 'Nicht gesendeter Entwurf',
            ),
        ).toBe(false);

    });

});