import { describe, it, expect, vi } from 'vitest';
import { http, HttpResponse } from 'msw';
import { api } from '@/api/endpoints';
import { db } from '@/mocks/data';
import { apiBase } from '@/app/config/env';
import { server } from './setup';

// Simuliert einen Raw-Token im Cookie und einen anderen Token im JSON.
function csrfAntwort(token: string) {
    document.cookie = `XSRF-TOKEN=${token}; Path=/; SameSite=Lax`;

    return HttpResponse.json({
        token: `masked-${token}`,
    });
}

describe('API-Client', () => {

    // Prüft den erneuten Token-Abruf vor Schreiboperationen.
    it('verwendet bei aufeinanderfolgenden Anfragen aktuelle CSRF-Tokens', async () => {
        let token = 'token-1';
        let csrfAufrufe = 0;

        const gesendeteTokens: string[] = [];

        server.use(
            http.get(`${apiBase}/api/csrf`, () => {
                csrfAufrufe++;

                return csrfAntwort(token);
            }),

            http.post(
                `${apiBase}/api/unterhaltungen/1/nachrichten`,
                ({ request }) => {
                    gesendeteTokens.push(
                        request.headers.get('X-XSRF-TOKEN') ?? '',
                    );

                    return new HttpResponse(null, {
                        status: 201,
                    });
                },
            ),
        );

        await api.sendMessage(1, 'Erste Nachricht', 1);

        token = 'token-2';

        await api.sendMessage(1, 'Zweite Nachricht', 1);

        expect(csrfAufrufe).toBe(2);

        expect(gesendeteTokens).toEqual([
            'token-1',
            'token-2',
        ]);
    });

    it(
        'verhindert eine alte Profilanfrage nach einem Kontowechsel',

        async () => {

            db.sessionId = 1;

            const alteNamen = db.accounts.map(
                konto => konto.user.anzeigename,
            );

            const sessionChanged = vi.fn();

            window.addEventListener(
                'edameh:session-changed',
                sessionChanged,
            );

            // Während des CSRF-Abrufs wechselt die Sitzung zu B.
            server.use(

                http.get(`${apiBase}/api/csrf`, () => {

                    db.sessionId = 2;

                    return csrfAntwort('edameh-demo-csrf');
                }),
            );

            try {

                await expect(

                    api.updateProfile(
                        {
                            anzeigename: 'Neuer Anzeigename',
                            ueberMich: null,
                            standort: null,
                            arbeitsweise: null,
                            githubLink: null,
                            linkedinLink: null,
                            technologieIds: [],
                        },

                        1,
                    ),

                ).rejects.toMatchObject({

                    status: 409,

                    details: {
                        code: 'SESSION_CHANGED',
                    },
                });

                expect(
                    db.accounts.map(
                        konto => konto.user.anzeigename,
                    ),
                ).toEqual(alteNamen);

                expect(
                    sessionChanged,
                ).toHaveBeenCalledTimes(1);

            } finally {

                window.removeEventListener(
                    'edameh:session-changed',
                    sessionChanged,
                );
            }
        },
    );

    it(
        'erlaubt eine Profiländerung mit der richtigen Konto-ID',

        async () => {

            db.sessionId = 2;

            await api.updateProfile(
                {
                    anzeigename: 'Neuer Benutzername',
                    ueberMich: null,
                    standort: null,
                    arbeitsweise: null,
                    githubLink: null,
                    linkedinLink: null,
                    technologieIds: [],
                },

                2,
            );

            expect(
                (await api.me())?.anzeigename,
            ).toBe('Neuer Benutzername');
        },
    );
    it(
        'behandelt andere Konflikte nicht als Sitzungswechsel',

        async () => {

            const sessionChanged = vi.fn();

            window.addEventListener(
                'edameh:session-changed',
                sessionChanged,
            );

            server.use(

                http.post(
                    `${apiBase}/api/anzeigen/1/unterhaltungen`,

                    () => HttpResponse.json(
                        {
                            code: 'ADVERTISEMENT_CLOSED',
                            message: 'Die Anzeige ist geschlossen.',
                        },
                        {
                            status: 409,
                        },
                    ),
                ),
            );

            try {

                await expect(
                    api.startConversation(
                        1,
                        'Hallo!',
                        2,
                    ),
                ).rejects.toMatchObject({

                    status: 409,

                    details: {
                        code: 'ADVERTISEMENT_CLOSED',
                    },
                });

                expect(
                    sessionChanged,
                ).not.toHaveBeenCalled();

            } finally {

                window.removeEventListener(
                    'edameh:session-changed',
                    sessionChanged,
                );
            }
        },
    );


    // Parallele Schreibanfragen teilen einen laufenden Token-Abruf.
    it('verwendet einen gemeinsamen laufenden CSRF-Abruf', async () => {
        let csrfAufrufe = 0;

        const gesendeteTokens: string[] = [];

        server.use(
            http.get(`${apiBase}/api/csrf`, () => {
                csrfAufrufe++;

                return csrfAntwort('gemeinsamer-token');
            }),

            http.post(
                `${apiBase}/api/unterhaltungen/1/nachrichten`,
                ({ request }) => {
                    gesendeteTokens.push(
                        request.headers.get('X-XSRF-TOKEN') ?? '',
                    );

                    return new HttpResponse(null, {
                        status: 201,
                    });
                },
            ),
        );

        await Promise.all([
            api.sendMessage(1, 'Nachricht A' , 1),
            api.sendMessage(1, 'Nachricht B' , 1),
        ]);

        expect(csrfAufrufe).toBe(1);

        expect(gesendeteTokens).toEqual([
            'gemeinsamer-token',
            'gemeinsamer-token',
        ]);
    });

    // Ein fehlgeschlagener Schreibrequest darf nicht
    // automatisch erneut ausgeführt werden.
    it('wiederholt fehlgeschlagene Schreibanfragen nicht automatisch', async () => {
        let csrfAufrufe = 0;
        let postAufrufe = 0;

        server.use(
            http.get(`${apiBase}/api/csrf`, () => {
                csrfAufrufe++;

                return csrfAntwort(`token-${csrfAufrufe}`);
            }),

            http.post(
                `${apiBase}/api/unterhaltungen/1/nachrichten`,
                () => {
                    postAufrufe++;

                    if (postAufrufe === 1) {
                        return HttpResponse.json(
                            {
                                code: 'FORBIDDEN',
                                message: 'Zugriff verweigert.',
                            },
                            {
                                status: 403,
                            },
                        );
                    }

                    return new HttpResponse(null, {
                        status: 201,
                    });
                },
            ),
        );

        await expect(
            api.sendMessage(1, 'Testnachricht' , 1),
        ).rejects.toMatchObject({
            status: 403,
        });

        expect(postAufrufe).toBe(1);

        // Ein ausdrücklich erneuter Versuch ist erlaubt.
        await api.sendMessage(1, 'Testnachricht' , 1);

        expect(postAufrufe).toBe(2);
        expect(csrfAufrufe).toBe(2);
    });

    // Auch Proxy-Fehler ohne JSON werden korrekt behandelt.
    it('normalisiert HTTP-Fehler ohne JSON-Body', async () => {
        server.use(
            http.get(`${apiBase}/api/kategorien`, () =>
                new HttpResponse(
                    '<html>Bad Gateway</html>',
                    {
                        status: 502,
                        headers: {
                            'Content-Type': 'text/html',
                        },
                    },
                ),
            ),
        );

        await expect(
            api.categories(),
        ).rejects.toMatchObject({
            status: 502,
            details: {
                code: 'HTTP_ERROR',
                fieldErrors: {},
            },
        });
    });

    it('meldet ungültige JSON-Erfolgsantworten verständlich', async () => {
        server.use(
            http.get(`${apiBase}/api/kategorien`, () =>
                new HttpResponse(
                    '<html>Keine API-Antwort</html>',
                    {
                        status: 200,
                        headers: {
                            'Content-Type': 'text/html',
                        },
                    },
                ),
            ),
        );

        await expect(
            api.categories(),
        ).rejects.toThrow(
            'Der Server hat keine gültige JSON-Antwort geliefert.',
        );
    });

    // Prüft den tatsächlichen HTTP-Status und unterscheidet
    // falsche Zugangsdaten, Gaststatus und Session-Ablauf.
    it('behandelt HTTP 401 abhängig vom Endpoint', async () => {
        const sessionExpired = vi.fn();

        window.addEventListener(
            'edameh:session-expired',
            sessionExpired,
        );

        const unberechtigt = () =>
            HttpResponse.json(
                {
                    status: 200,
                    code: 'UNAUTHORIZED',
                    message: 'Anmeldung erforderlich.',
                },
                {
                    status: 401,
                },
            );

        server.use(
            http.post(
                `${apiBase}/api/anmeldung`,
                unberechtigt,
            ),

            http.get(
                `${apiBase}/api/benutzer/ich`,
                unberechtigt,
            ),

            http.get(
                `${apiBase}/api/profile/ich`,
                unberechtigt,
            ),
        );

        try {
            await expect(
                api.login({
                    eMail: 'test@example.com',
                    passwort: 'TestPasswort123',
                }),
            ).rejects.toMatchObject({
                status: 401,
            });

            await expect(api.me()).resolves.toBeNull();

            expect(sessionExpired).not.toHaveBeenCalled();

            await expect(
                api.profile(),
            ).rejects.toMatchObject({
                status: 401,
            });

            expect(sessionExpired).toHaveBeenCalledTimes(1);

        } finally {
            window.removeEventListener(
                'edameh:session-expired',
                sessionExpired,
            );
        }
    });

    it('sendet ohne gültigen CSRF-Token keine Schreibanfrage', async () => {
        let postAufrufe = 0;

        server.use(
            http.get(`${apiBase}/api/csrf`, () =>
                HttpResponse.json({
                    token: 'masked-only-token',
                }),
            ),

            http.post(
                `${apiBase}/api/unterhaltungen/1/nachrichten`,
                () => {
                    postAufrufe++;

                    return new HttpResponse(null, {
                        status: 201,
                    });
                },
            ),
        );

        await expect(
            api.sendMessage(1, 'Testnachricht' , 1),
        ).rejects.toThrow(
            'Der CSRF-Token fehlt.',
        );

        expect(postAufrufe).toBe(0);
    });

    it('meldet Netzwerkfehler verständlich', async () => {
        const fetchMock = vi
            .spyOn(globalThis, 'fetch')
            .mockRejectedValueOnce(
                new TypeError('Network error'),
            );

        try {
            await expect(
                api.categories(),
            ).rejects.toThrow(
                'Keine Verbindung zum Server.',
            );

            expect(fetchMock).toHaveBeenCalledTimes(1);

        } finally {
            fetchMock.mockRestore();
        }
    });
});