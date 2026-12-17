import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { api } from '@/api/endpoints';
import { db } from '@/mocks/data';
import { DiscoverPage } from '@/features/anzeigen/DiscoverPage';
import { renderPage } from './render';

describe('Anzeigentyp-Filter', () => {

    // Beide Typen müssen korrekt gefiltert werden.
    it.each([
        'UNTERSTUETZUNG_GESUCHT',
        'PROJEKT_GESUCHT',
    ] as const)(
        'filtert Anzeigen nach %s',
        async (typ) => {

            const ergebnis = await api.anzeigen(
                `anzeigentyp=${typ}&size=50`,
            );

            const erwarteteIds = db.ads
                .filter(
                    (a) =>
                        !a.geloeschtAm &&
                        a.data.status === 'ACTIVE' &&
                        a.data.anzeigentyp === typ,
                )
                .map((a) => a.data.id);

            expect(ergebnis.content.length)
                .toBeGreaterThan(0);

            expect(ergebnis.totalElements)
                .toBe(erwarteteIds.length);

            expect(
                new Set(ergebnis.content.map((a) => a.id)),
            ).toEqual(
                new Set(erwarteteIds),
            );

            expect(
                ergebnis.content.every(
                    (a) => a.anzeigentyp === typ,
                ),
            ).toBe(true);
        },
    );

    // Mehrere Filter werden mit AND kombiniert.
    it('kombiniert Anzeigentyp und Kategorie', async () => {

        const ergebnis = await api.anzeigen(
            'anzeigentyp=PROJEKT_GESUCHT&kategorieId=1',
        );

        expect(ergebnis.totalElements).toBe(1);

        expect(ergebnis.content[0]).toMatchObject({
            id: 5,
            anzeigentyp: 'PROJEKT_GESUCHT',
            kategorie: {
                id: 1,
            },
        });
    });

    // Ein leerer Filter entspricht der ungefilterten Liste.
    it('behandelt einen leeren Typfilter als inaktiv', async () => {

        const ohneFilter = await api.anzeigen(
            'size=50',
        );

        const leererFilter = await api.anzeigen(
            'anzeigentyp=&size=50',
        );

        expect(leererFilter).toEqual(ohneFilter);
    });

    // Unbekannte Typen müssen abgelehnt werden.
    it('lehnt einen ungültigen Anzeigentyp ab', async () => {

        await expect(
            api.anzeigen('anzeigentyp=INVALID'),
        ).rejects.toMatchObject({
            status: 400,
            details: {
                code: 'VALIDATION_ERROR',
                fieldErrors: {
                    anzeigentyp:
                        "Ungültiger Wert für den Parameter 'anzeigentyp'.",
                },
            },
        });
    });

    // Prüft Filterauswahl, URL, Seitenwechsel und Entfernen.
    it('filtert über die Oberfläche und setzt die Seite zurück', async () => {

        const user = userEvent.setup();

        const { router } = renderPage(
            <DiscoverPage />,
            '/?page=1',
        );

        const select = screen.getByRole('combobox', {
            name: 'Anzeigentyp',
        });

        await user.selectOptions(
            select,
            'PROJEKT_GESUCHT',
        );

        expect(
            await screen.findByText('1 passende Anzeigen'),
        ).toBeVisible();

        expect(
            screen.getByRole('heading', {
                name: 'Python-Kenntnisse suchen ein sinnvolles Projekt',
            }),
        ).toBeVisible();

        const params = new URLSearchParams(
            router.state.location.search,
        );

        expect(params.get('anzeigentyp'))
            .toBe('PROJEKT_GESUCHT');

        expect(params.has('page')).toBe(false);

        await user.click(
            screen.getByRole('button', {
                name: 'Filter Suche ein Projekt entfernen',
            }),
        );

        await waitFor(() => {

            expect(select).toHaveValue('');

            const neueParams = new URLSearchParams(
                router.state.location.search,
            );

            expect(neueParams.has('anzeigentyp'))
                .toBe(false);
        });

        expect(
            await screen.findByRole('heading', {
                name: 'Gemeinsam eine Lernplattform weiterbauen',
            }),
        ).toBeVisible();
    });
});