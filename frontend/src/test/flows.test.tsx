import {describe, it, expect} from 'vitest';

import {
    screen,
    waitFor,
    within,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import {renderPage} from './render';

import {LoginForm, RegisterForm} from '@/features/auth/AuthPage';
import {DiscoverPage} from '@/features/anzeigen/DiscoverPage';
import {DetailPage} from '@/features/anzeigen/DetailPage';
import {Protected} from '@/features/auth/Protected';

import {Conversation} from '@/features/unterhaltungen/Conversation';
import {InboxPage} from '@/features/unterhaltungen/InboxPage';
import {ChatPage} from '@/features/unterhaltungen/ChatPage';

import {db, demoPassword} from '@/mocks/data';
import {api} from '@/api/endpoints';
import {http, HttpResponse} from 'msw';
import {server} from './setup';
import {apiBase} from '@/app/config/env';


describe('Authentifizierung', () => {

    it('validiert die Registrierung und erstellt bei Erfolg ein leeres Profil mit Session', async () => {

        const user = userEvent.setup();

        renderPage(<RegisterForm/>, '/', [
            {
                path: '/anzeigen',
                element: <p>Registrierung erfolgreich</p>,
            },
        ]);

        await user.type(
            screen.getByLabelText('Anzeigename'),
            'Jo',
        );

        await user.type(
            screen.getByLabelText('E-Mail'),
            'neu@example.com',
        );

        await user.type(
            screen.getByLabelText('Passwort', {exact: true}),
            'Passwort123',
        );

        await user.type(
            screen.getByLabelText('Passwort bestätigen'),
            'Anders123',
        );

        await user.click(
            screen.getByRole('button', {name: 'Registrieren'}),
        );

        expect(
            await screen.findByText('Anzeigename: mindestens 3 Zeichen.'),
        ).toBeVisible();

        expect(
            screen.getByText('Die Passwörter stimmen nicht überein.'),
        ).toBeVisible();

        expect(db.sessionId).toBeNull();

        await user.clear(
            screen.getByLabelText('Anzeigename'),
        );

        await user.type(
            screen.getByLabelText('Anzeigename'),
            'Johanna',
        );

        await user.clear(
            screen.getByLabelText('Passwort bestätigen'),
        );

        await user.type(
            screen.getByLabelText('Passwort bestätigen'),
            'Passwort123',
        );

        await user.click(
            screen.getByRole('button', {name: 'Registrieren'}),
        );

        expect(
            await screen.findByText('Registrierung erfolgreich'),
        ).toBeVisible();

        expect(
            (await api.profile()).technologien,
        ).toEqual([]);

    });


    it('zeigt falsche Zugangsdaten und kehrt nach Anmeldung zum Ziel zurück', async () => {

        const user = userEvent.setup();

        renderPage(<LoginForm/>, '/?weiter=%2Fziel', [
            {
                path: '/ziel',
                element: <p>Zielanzeige</p>,
            },
        ]);

        await user.type(
            screen.getByLabelText('E-Mail'),
            'lena@example.com',
        );

        await user.type(
            screen.getByLabelText('Passwort'),
            'wrong-password',
        );

        await user.click(
            screen.getByRole('button', {name: 'Anmelden'}),
        );

        expect(
            await screen.findByRole('alert'),
        ).toHaveTextContent(
            'E-Mail oder Passwort ist nicht korrekt.',
        );

        await user.clear(
            screen.getByLabelText('Passwort'),
        );

        await user.type(
            screen.getByLabelText('Passwort'),
            demoPassword,
        );

        await user.click(
            screen.getByRole('button', {name: 'Anmelden'}),
        );

        expect(
            await screen.findByText('Zielanzeige'),
        ).toBeVisible();

        expect(db.sessionId).toBe(1);

    });


    it('zeigt eine verständliche Meldung bei zu vielen Anmeldeversuchen', async () => {

        const meldung =
            'Zu viele Anfragen. Bitte versuche es in einer Minute erneut.';

        server.use(
            http.post(`${apiBase}/api/anmeldung`, () =>
                HttpResponse.json(
                    {
                        timestamp: new Date().toISOString(),
                        status: 429,
                        code: 'RATE_LIMIT_EXCEEDED',
                        message: meldung,
                        path: '/api/anmeldung',
                        fieldErrors: {},
                    },
                    {
                        status: 429,
                        headers: {
                            'Retry-After': '60',
                        },
                    },
                ),
            ),
        );

        const user = userEvent.setup();

        renderPage(<LoginForm/>);

        await user.type(
            screen.getByLabelText('E-Mail'),
            'lena@example.com',
        );

        await user.type(
            screen.getByLabelText('Passwort'),
            'TestPasswort123',
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Anmelden',
            }),
        );

        expect(
            await screen.findByRole('alert'),
        ).toHaveTextContent(meldung);

        expect(db.sessionId).toBeNull();

    });


    it('leitet Gäste von geschützten Seiten zur Anmeldung weiter', async () => {

        const result = renderPage(<Protected/>, '/', [
            {
                path: '/anmelden',
                element: <p>Bitte anmelden</p>,
            },
        ]);

        expect(
            await screen.findByText('Bitte anmelden'),
        ).toBeVisible();

        expect(
            result.router.state.location.search,
        ).toContain('weiter=');

    });

});


describe('Anzeigen', () => {

    it('wendet Suche und Technologie-AND-Filter über HTTP an', async () => {

        const user = userEvent.setup();

        renderPage(<DiscoverPage/>);

        expect(
            await screen.findByRole('heading', {
                name: 'Gemeinsam eine Lernplattform weiterbauen',
            }),
        ).toBeVisible();

        await user.click(
            screen.getByRole('checkbox', {
                name: 'React',
            }),
        );

        await user.click(
            screen.getByRole('checkbox', {
                name: 'Spring Boot',
            }),
        );

        await waitFor(() =>
            expect(
                screen.getByText('2 passende Anzeigen'),
            ).toBeVisible(),
        );

        expect(
            screen.queryByRole('heading', {
                name: 'Open Source für eine grünere Stadt',
            }),
        ).not.toBeInTheDocument();

        await user.type(
            screen.getByRole('textbox', {
                name: 'Anzeigen suchen',
            }),
            'nirgendwo',
        );

        expect(
            await screen.findByText('Keine passenden Anzeigen gefunden'),
        ).toBeVisible();

        await user.click(
            screen.getByRole('button', {
                name: 'Filter zurücksetzen',
            }),
        );

        expect(
            await screen.findByRole('heading', {
                name: 'Gemeinsam eine Lernplattform weiterbauen',
            }),
        ).toBeVisible();

    });


    it('zeigt Eigentümeraktionen statt Kontakt und bestätigt Schließen', async () => {

        db.sessionId = 1;

        const user = userEvent.setup();

        renderPage(<p/>, '/anzeigen/1', [
            {
                path: '/anzeigen/:id',
                element: <DetailPage/>,
            },
        ]);

        await waitFor(() => {

            expect(
                screen.getByRole('heading', {
                    name: 'Deine Anzeige',
                }),
            ).toBeVisible();

        });

        expect(
            screen.queryByRole('link', {
                name: 'Nachricht senden',
            }),
        ).not.toBeInTheDocument();

        await user.click(
            screen.getByRole('button', {
                name: 'Schließen',
            }),
        );

        expect(
            screen.getByRole('dialog'),
        ).toBeVisible();

        expect(
            db.ads[0]!.data.status,
        ).toBe('ACTIVE');

        await user.click(
            screen.getByRole('button', {
                name: 'Anzeige schließen',
            }),
        );

        await waitFor(() =>
            expect(
                db.ads[0]!.data.status,
            ).toBe('CLOSED'),
        );

        expect(
            await screen.findByText('Geschlossen'),
        ).toBeVisible();

    });

});


describe('Nachrichten', () => {

    it('sendet Text über die API und markiert nur fremde Nachrichten als gelesen', async () => {

        db.sessionId = 1;

        const user = userEvent.setup();

        renderPage(<Conversation id={1}/>);

        expect(
            await screen.findByText(
                'Das passt gut. Gibt es schon erste Entwürfe, die ich mir anschauen kann?',
            ),
        ).toBeInTheDocument();

        await waitFor(() =>
            expect(
                db.conversations[0]!.nachrichten[2]!.gelesen,
            ).toBe(true),
        );

        await user.type(
            screen.getByLabelText('Nachricht', {
                exact: true,
            }),
            'Ja, ich schicke dir gleich die Entwürfe.',
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Senden',
            }),
        );

        expect(
            await screen.findByText(
                'Ja, ich schicke dir gleich die Entwürfe.',
            ),
        ).toBeInTheDocument();

        const last =
            db.conversations[0]!.nachrichten.at(-1)!;

        expect(last.absender.id).toBe(1);

        expect(last.gelesen).toBe(false);

        expect(
            screen.getByLabelText('Nachricht', {
                exact: true,
            }),
        ).toHaveValue('');

    });

});


// Gemeinsame Test-Routen für den direkten Einstieg in einen Chat.
function renderKontakt(initialPath: string) {

    return renderPage(
        <DiscoverPage/>,
        initialPath,
        [
            {
                path: '/anzeigen/:id',
                element: <DetailPage/>,
            },
            {
                path: '/anmelden',
                element: <p>Bitte anmelden</p>,
            },
            {
                element: <Protected/>,

                children: [
                    {
                        path: '/nachrichten',
                        element: <InboxPage/>,
                    },
                    {
                        path: '/nachrichten/neu/:anzeigenId',
                        element: <ChatPage/>,
                    },
                    {
                        path: '/nachrichten/:id',
                        element: <ChatPage/>,
                    },
                ],
            },
        ],
    );

}


describe('Direkter Chat von einer Anzeige', () => {

    // Prüft den Einstieg sowohl über die Karte
    // als auch über die Detailansicht.
    it.each([
        '/',
        '/anzeigen/4',
    ])(
        'öffnet von %s den Chat und erstellt ihn erst beim Senden',
        async (pfad) => {

            db.sessionId = 1;

            const user = userEvent.setup();

            const {router} = renderKontakt(pfad);

            const titel = db.ads.find(
                (a) => a.data.id === 4,
            )!.data.titel;

            const heading = await screen.findByRole(
                'heading',
                {
                    name: titel,
                },
            );

            const kontakt = pfad === '/'
                ? within(
                    heading.closest('article')!,
                ).getByRole('link', {
                    name: 'Nachricht senden',
                })
                : screen.getByRole('link', {
                    name: 'Nachricht senden',
                });

            expect(
                screen.queryByRole('textbox', {
                    name: 'Nachricht',
                }),
            ).not.toBeInTheDocument();

            expect(
                db.conversations,
            ).toHaveLength(3);

            await user.click(kontakt);

            const feld = await screen.findByRole(
                'textbox',
                {
                    name: 'Nachricht',
                },
            );

            expect(
                router.state.location.pathname,
            ).toBe('/nachrichten/neu/4');

            expect(
                screen.queryByRole('dialog'),
            ).not.toBeInTheDocument();

            expect(
                screen.getByRole('button', {
                    name: 'Senden',
                }),
            ).toBeDisabled();

            await user.type(feld, '   ');

            expect(
                screen.getByRole('button', {
                    name: 'Senden',
                }),
            ).toBeDisabled();

            await user.clear(feld);

            const text =
                'Hallo, ich möchte mithelfen.';

            await user.type(feld, text);

            expect(
                db.conversations,
            ).toHaveLength(3);

            await waitFor(() =>
                expect(
                    screen.getByRole('button', {
                        name: 'Senden',
                    }),
                ).toBeEnabled(),
            );

            await user.click(
                screen.getByRole('button', {
                    name: 'Senden',
                }),
            );

            await waitFor(() =>
                expect(
                    router.state.location.pathname,
                ).toMatch(/^\/nachrichten\/\d+$/),
            );

            // Wartet, bis die Nachricht tatsächlich sichtbar ist.
            await waitFor(() => {

                const verlauf = screen.getByRole(
                    'region',
                    {
                        name: 'Nachrichtenverlauf',
                    },
                );

                expect(
                    within(verlauf).getByText(text),
                ).toBeVisible();

            });

            expect(
                db.conversations,
            ).toHaveLength(4);

            expect(
                db.conversations.at(-1)?.nachrichten,
            ).toHaveLength(1);

        },
    );


    it('leitet Gäste zur Anmeldung mit Chat-Rücksprung weiter', async () => {

        const user = userEvent.setup();

        const {router} =
            renderKontakt('/anzeigen/4');

        await user.click(
            await screen.findByRole('link', {
                name: 'Nachricht senden',
            }),
        );

        expect(
            await screen.findByText('Bitte anmelden'),
        ).toBeVisible();

        expect(
            new URLSearchParams(
                router.state.location.search,
            ).get('weiter'),
        ).toBe('/nachrichten/neu/4');

        expect(
            db.conversations,
        ).toHaveLength(3);

    });


    it.each([
        {
            konto: 1,
            anzeige: 2,
            chat: 3,
        },
        {
            konto: 3,
            anzeige: 9,
            chat: 2,
        },
    ])(
        'öffnet vorhandenes Gespräch $chat ohne neue Nachricht',
        async ({konto, anzeige, chat}) => {

            db.sessionId = konto;

            const {router} = renderKontakt(
                `/nachrichten/neu/${anzeige}`,
            );

            await waitFor(() =>
                expect(
                    router.state.location.pathname,
                ).toBe(`/nachrichten/${chat}`),
            );

            expect(
                db.conversations,
            ).toHaveLength(3);

            expect(
                db.conversations.find(
                    (c) => c.id === chat,
                )?.nachrichten,
            ).toHaveLength(1);

        },
    );


    it('verhindert einen Chat mit der eigenen Anzeige', async () => {

        db.sessionId = 1;

        renderKontakt('/nachrichten/neu/1');

        expect(
            await screen.findByText(
                'Du kannst dir selbst keine Nachricht senden',
            ),
        ).toBeVisible();

        expect(
            screen.queryByRole('textbox', {
                name: 'Nachricht',
            }),
        ).not.toBeInTheDocument();

        expect(
            db.conversations,
        ).toHaveLength(3);

    });


    it('zeigt den Entwurf auch bei leerem Postfach', async () => {

        db.sessionId = 1;

        db.conversations.splice(0);

        renderKontakt('/nachrichten/neu/4');

        expect(
            await screen.findByRole('textbox', {
                name: 'Nachricht',
            }),
        ).toBeVisible();

        expect(
            db.conversations,
        ).toHaveLength(0);

    });


    it('behält den Text bei einer konkurrierend angelegten Unterhaltung', async () => {

        db.sessionId = 1;

        const user = userEvent.setup();

        const {router} =
            renderKontakt('/nachrichten/neu/4');

        const feld = await screen.findByRole(
            'textbox',
            {
                name: 'Nachricht',
            },
        );

        await user.type(
            feld,
            'Mein Entwurf',
        );

        await waitFor(() =>
            expect(
                screen.getByRole('button', {
                    name: 'Senden',
                }),
            ).toBeEnabled(),
        );

        const neu = await api.startConversation(
            4,
            'Nachricht aus anderem Tab',
            1,
        );

        expect(neu.neuErstellt).toBe(true);

        await user.click(
            screen.getByRole('button', {
                name: 'Senden',
            }),
        );

        expect(
            await screen.findByText(
                /Dein Entwurf wurde nicht erneut gesendet/,
            ),
        ).toBeVisible();

        expect(feld).toHaveValue('Mein Entwurf');

        expect(
            router.state.location.pathname,
        ).toBe('/nachrichten/neu/4');

        expect(
            screen.getByRole('link', {
                name: 'Unterhaltung öffnen',
            }),
        ).toHaveAttribute(
            'href',
            `/nachrichten/${neu.id}`,
        );

        expect(
            db.conversations.at(-1)?.nachrichten,
        ).toHaveLength(1);

    });


    it('behält den Entwurf bei einem Sendefehler', async () => {

        db.sessionId = 1;

        server.use(
            http.post(
                `${apiBase}/api/anzeigen/4/unterhaltungen`,
                () => HttpResponse.json(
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

        renderKontakt('/nachrichten/neu/4');

        const feld = await screen.findByRole(
            'textbox',
            {
                name: 'Nachricht',
            },
        );

        await user.type(
            feld,
            'Mein Entwurf',
        );

        await waitFor(() =>
            expect(
                screen.getByRole('button', {
                    name: 'Senden',
                }),
            ).toBeEnabled(),
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Senden',
            }),
        );

        expect(
            await screen.findByRole('alert'),
        ).toHaveTextContent(
            'Versand fehlgeschlagen.',
        );

        expect(
            feld,
        ).toHaveValue('Mein Entwurf');

        expect(
            db.conversations,
        ).toHaveLength(3);

    });

});