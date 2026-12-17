import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { QueryClient } from '@tanstack/react-query';
import { api } from '@/api/endpoints';
import type { Benutzer } from '@/types/api';

import {
    SITZUNGSWECHSEL_KEY,
    sitzungUebernehmen,
    sitzungSynchronisieren,
} from '@/api/session';

const benutzerA: Benutzer = {
    id: 1,
    anzeigename: 'Test Eins',
    eMail: 'test-a@example.com',
};

const benutzerB: Benutzer = {
    id: 2,
    anzeigename: 'Test Zwei',
    eMail: 'test-b@example.com',
};

describe('Sitzungssynchronisierung', () => {

    let client: QueryClient;

    let stoppen: (() => void) | undefined;

    beforeEach(() => {

        client = new QueryClient();

        localStorage.removeItem(SITZUNGSWECHSEL_KEY);

        vi.spyOn(document, 'visibilityState', 'get')
            .mockReturnValue('visible');
    });

    afterEach(() => {

        stoppen?.();

        stoppen = undefined;

        client.clear();

        vi.restoreAllMocks();

        localStorage.removeItem(SITZUNGSWECHSEL_KEY);
    });


    it('entfernt alte Cache-Daten und übernimmt den neuen Benutzer', () => {

        client.setQueryData(['session'], benutzerA);

        client.setQueryData(
            ['nachrichten', 1],
            ['Private Nachricht'],
        );

        client.setQueryData(
            ['unterhaltungen'],
            ['Private Unterhaltung'],
        );

        sitzungUebernehmen(client, benutzerB);

        expect(
            client.getQueryData(['session']),
        ).toEqual(benutzerB);

        expect(
            client.getQueryData(['nachrichten', 1]),
        ).toBeUndefined();

        expect(
            client.getQueryData(['unterhaltungen']),
        ).toBeUndefined();

        const signal =
            localStorage.getItem(SITZUNGSWECHSEL_KEY);

        expect(signal).toBeTruthy();

        expect(signal).not.toContain(benutzerB.eMail);
    });

    it(
        'lädt bei einem Kontokonflikt genau einmal neu',

        () => {

            client.setQueryData(
                ['session'],
                benutzerA,
            );

            const reload = vi.fn();

            stoppen = sitzungSynchronisieren(
                client,
                reload,
            );

            window.dispatchEvent(
                new Event('edameh:session-changed'),
            );

            window.dispatchEvent(
                new Event('edameh:session-changed'),
            );

            expect(
                reload,
            ).toHaveBeenCalledTimes(1);
        },
    );


    it('funktioniert bei gesperrtem localStorage', () => {

        vi.spyOn(Storage.prototype, 'setItem')
            .mockImplementationOnce(() => {
                throw new Error('Storage unavailable');
            });

        expect(() => {

            sitzungUebernehmen(client, benutzerA);

        }).not.toThrow();

        expect(
            client.getQueryData(['session']),
        ).toEqual(benutzerA);
    });


    it('lädt bei einem externen Sitzungswechsel genau einmal neu', () => {

        const reload = vi.fn();

        stoppen = sitzungSynchronisieren(client, reload);

        window.dispatchEvent(
            new StorageEvent('storage', {
                key: SITZUNGSWECHSEL_KEY,
                newValue: 'wechsel-1',
            }),
        );

        window.dispatchEvent(
            new StorageEvent('storage', {
                key: SITZUNGSWECHSEL_KEY,
                newValue: 'wechsel-2',
            }),
        );

        expect(reload).toHaveBeenCalledTimes(1);
    });


    it('ignoriert andere Storage-Ereignisse', () => {

        const reload = vi.fn();

        stoppen = sitzungSynchronisieren(client, reload);

        window.dispatchEvent(
            new StorageEvent('storage', {
                key: 'edameh-theme',
                newValue: 'dark',
            }),
        );

        expect(reload).not.toHaveBeenCalled();
    });


    it.each([benutzerB, null])(
        'erkennt eine geänderte Sitzung beim Fokus',
        async (aktuell) => {

            client.setQueryData(['session'], benutzerA);

            const meSpy = vi.spyOn(api, 'me')
                .mockResolvedValue(aktuell);

            const reload = vi.fn();

            stoppen = sitzungSynchronisieren(client, reload);

            window.dispatchEvent(new Event('focus'));

            await vi.waitFor(() => {

                expect(reload).toHaveBeenCalledTimes(1);
            });

            expect(meSpy).toHaveBeenCalledTimes(1);
        },
    );


    it('lädt bei demselben Benutzer nicht neu', async () => {

        client.setQueryData(['session'], benutzerA);

        const antwort = Promise.resolve(benutzerA);

        vi.spyOn(api, 'me').mockReturnValue(antwort);

        const reload = vi.fn();

        stoppen = sitzungSynchronisieren(client, reload);

        window.dispatchEvent(new Event('focus'));

        await antwort;

        expect(reload).not.toHaveBeenCalled();
    });


    it('reagiert auf eine abgelaufene Sitzung', () => {

        client.setQueryData(['session'], benutzerA);

        const reload = vi.fn();

        stoppen = sitzungSynchronisieren(client, reload);

        window.dispatchEvent(
            new Event('edameh:session-expired'),
        );

        expect(reload).toHaveBeenCalledTimes(1);

        expect(
            localStorage.getItem(SITZUNGSWECHSEL_KEY),
        ).toBeTruthy();
    });


    it('entfernt die Event-Listener beim Cleanup', () => {

        const reload = vi.fn();

        stoppen = sitzungSynchronisieren(client, reload);

        stoppen();

        window.dispatchEvent(
            new StorageEvent('storage', {
                key: SITZUNGSWECHSEL_KEY,
                newValue: 'wechsel',
            }),
        );

        expect(reload).not.toHaveBeenCalled();
    });

});