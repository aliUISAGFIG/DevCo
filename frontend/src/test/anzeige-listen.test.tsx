import { afterEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';

import { renderPage } from './render';
import { AnzeigeCard } from '@/features/anzeigen/AnzeigeCard';
import { api } from '@/api/endpoints';
import { db } from '@/mocks/data';

afterEach(() => {
    vi.restoreAllMocks();
});

describe('Anzeigenlisten ohne zusätzliche Detailanfragen', () => {


    it.each([
        {
            typ: 'UNTERSTUETZUNG_GESUCHT',
            label: 'Suche Unterstützung',
        },
        {
            typ: 'PROJEKT_GESUCHT',
            label: 'Suche ein Projekt',
        },
    ] as const)(
        'zeigt $label ohne Detailanfrage',
        async ({ typ, label }) => {

            const detailSpy = vi.spyOn(api, 'anzeige');

            const liste = await api.anzeigen('size=50');

            const anzeige = liste.content.find(
                (a) => a.anzeigentyp === typ,
            )!;

            expect(anzeige).toBeDefined();

            renderPage(
                <AnzeigeCard
                    anzeige={anzeige}
                    name={anzeige.anzeigename}
                />,
            );

            expect(screen.getByText(label)).toBeVisible();

            expect(detailSpy).not.toHaveBeenCalled();
        },
    );


    it('zeigt eigene Anzeigen ohne Detailanfrage', async () => {

        db.sessionId = 1;

        const detailSpy = vi.spyOn(api, 'anzeige');

        const liste = await api.meine('size=50');

        const anzeige = liste.content.find(
            (a) => a.id === 1,
        )!;

        expect(anzeige).toBeDefined();

        expect(anzeige.anzeigentyp).toBe(
            'UNTERSTUETZUNG_GESUCHT',
        );

        renderPage(
            <AnzeigeCard anzeige={anzeige} />,
        );

        expect(screen.getByText('Aktiv')).toBeVisible();

        expect(detailSpy).not.toHaveBeenCalled();
    });

});