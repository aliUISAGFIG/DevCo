import { describe, expect, it, vi } from 'vitest';
import { act, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { toast } from 'sonner';
import { http, HttpResponse } from 'msw';

import { Layout } from '@/components/layout/Layout';
import { Protected } from '@/features/auth/Protected';
import { InboxPage } from '@/features/unterhaltungen/InboxPage';
import { db } from '@/mocks/data';
import { apiBase } from '@/app/config/env';

import { renderPage } from './render';
import { server } from './setup';

function oeffneChat(pfad: string) {

    db.sessionId = 1;

    return renderPage(
        <p />,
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
                                element: <InboxPage />,
                            },
                            {
                                path: '/nachrichten/neu/:anzeigenId',
                                element: <InboxPage />,
                            },
                        ],
                    },
                ],
            },
        ],
    );
}

describe('Vollflächiger Nachrichtenbereich', () => {

    // Prüft das Layout bestehender und neuer Unterhaltungen.
    it.each([
        '/nachrichten/1',
        '/nachrichten/neu/4',
    ])(
        'nutzt bei %s das Chat-Layout ohne Footer',
        async (pfad) => {

            const { router } = oeffneChat(pfad);

            await screen.findByRole('textbox', {
                name: 'Nachricht',
            });

            expect(
                screen.getByRole('main'),
            ).toHaveClass('min-h-0', 'overflow-hidden');

            expect(
                screen.getByRole('navigation', {
                    name: 'Unterhaltungen',
                }),
            ).toHaveClass('overflow-y-auto');

            expect(
                screen.queryByRole('contentinfo'),
            ).not.toBeInTheDocument();

            if (pfad === '/nachrichten/1') {

                expect(
                    screen.getByRole('region', {
                        name: 'Nachrichtenverlauf',
                    }),
                ).toHaveClass('overflow-y-auto');
            }

            // Andere Seiten behalten das ursprüngliche Layout.
            await act(async () => {
                await router.navigate('/anzeigen');
            });

            // Wartet auf das Ende der Seitenanimation.
            await waitFor(() => {
                expect(
                    screen.getByText('Anzeigenansicht'),
                ).toBeVisible();
            });

            expect(
                screen.getByRole('contentinfo'),
            ).toBeInTheDocument();

            expect(
                screen.getByRole('main'),
            ).toHaveClass('container-app');
        },
    );

    // Erfolgreicher Nachrichtenversand ohne zusätzlichen Toast.
    it('zeigt die Nachricht ohne Erfolgstoast', async () => {

        const erfolg = vi.spyOn(toast, 'success');

        try {

            const user = userEvent.setup();

            oeffneChat('/nachrichten/1');

            const feld = await screen.findByRole('textbox', {
                name: 'Nachricht',
            });

            await user.type(feld, 'Nachricht ohne Toast');

            await user.click(
                screen.getByRole('button', {
                    name: 'Senden',
                }),
            );

            // Wartet, bis die Nachricht tatsächlich sichtbar ist.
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

    // Fehlermeldungen dürfen nicht zusammen mit dem Toast verschwinden.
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

        oeffneChat('/nachrichten/1');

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