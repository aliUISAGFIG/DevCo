import { describe, it, expect, vi } from 'vitest';
import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { focusManager } from '@tanstack/react-query';
import { Layout } from '@/components/layout/Layout';
import { DetailPage } from '@/features/anzeigen/DetailPage';
import { MyAdsPage } from '@/features/anzeigen/MyAdsPage';
import { InboxPage } from '@/features/unterhaltungen/InboxPage';
import { ChatPage } from '@/features/unterhaltungen/ChatPage';
import { api } from '@/api/endpoints';
import { db } from '@/mocks/data';
import { renderPage } from './render';

function oeffneSeite(pfad: string) {
    return renderPage(<Layout />, pfad, [{
        element: <Layout />,
        children: [
            { path: '/anzeigen', element: <p>Anzeigenansicht</p> },
            { path: '/nachrichten', element: <InboxPage /> },
            { path: '/nachrichten/:id', element: <ChatPage /> },
        ],
    }]);
}

function hauptnavigation() {
    return within(screen.getByRole('navigation', { name: 'Hauptnavigation' }));
}

function indikator() {
    return hauptnavigation().queryByRole('link', {
        name: 'Nachrichten – ungelesene Nachrichten',
    });
}

describe('Anzeigen reaktivieren', () => {
    it.each(['/meine-anzeigen?status=CLOSED', '/anzeigen/9'])(
        'reaktiviert die eigene Anzeige in %s', async pfad => {
            db.sessionId = 1;
            const user = userEvent.setup();
            const anzahl = db.conversations.length;
            renderPage(<p />, pfad, [
                { path: '/meine-anzeigen', element: <MyAdsPage /> },
                { path: '/anzeigen/:id', element: <DetailPage /> },
            ]);
            await user.click(await screen.findByRole('button', { name: 'Reaktivieren' }));
            expect(db.ads[8]!.data.status).toBe('CLOSED');
            await user.click(within(screen.getByRole('dialog')).getByRole('button', {
                name: 'Anzeige reaktivieren',
            }));
            await waitFor(() => expect(db.ads[8]!.data.status).toBe('ACTIVE'));
            if (pfad.startsWith('/meine-anzeigen')) {
                expect(await screen.findByText('Keine Anzeigen in dieser Auswahl')).toBeVisible();
                await user.click(screen.getByRole('button', { name: 'Aktiv' }));
            }
            expect(await screen.findAllByRole('button', { name: 'Schließen' })).not.toHaveLength(0);
            expect(db.conversations).toHaveLength(anzahl);
            db.sessionId = 4;
            expect((await api.anzeigen('size=50')).content.some(a => a.id === 9)).toBe(true);
        },
    );
    it('verweigert fremde und gelöschte Anzeigen', async () => {
        db.sessionId = 3;
        await expect(api.reactivateAnzeige(9, 3)).rejects.toMatchObject({ status: 403 });
        db.sessionId = 1;
        db.ads[8]!.geloeschtAm = new Date().toISOString();
        await expect(api.reactivateAnzeige(9, 1)).rejects.toMatchObject({ status: 404 });
        expect(db.ads[8]!.data.status).toBe('CLOSED');
    });
});

describe('Nachrichtenindikator', () => {
    it('meldet nur eigene empfangene ungelesene Nachrichten', async () => {
        db.sessionId = 1;
        expect(await api.ungeleseneNachrichten()).toEqual({ ungelesen: true });
        await api.readMessages(1, 1);
        expect(await api.ungeleseneNachrichten()).toEqual({ ungelesen: true });
        await api.readMessages(2, 1);
        expect(await api.ungeleseneNachrichten()).toEqual({ ungelesen: false });
        await api.sendMessage(1, 'Neue eigene Nachricht', 1);
        expect(await api.ungeleseneNachrichten()).toEqual({ ungelesen: false });
        db.sessionId = 2;
        expect(await api.ungeleseneNachrichten()).toEqual({ ungelesen: true });
        db.sessionId = 4;
        expect(await api.ungeleseneNachrichten()).toEqual({ ungelesen: false });
    });

    it('fragt als Gast keinen Nachrichtenindikator ab', async () => {
        const spy = vi.spyOn(api, 'ungeleseneNachrichten');
        const { client } = oeffneSeite('/anzeigen');
        await waitFor(() => expect(client.getQueryData(['session'])).toBeNull());
        expect(await screen.findAllByRole('link', { name: 'Anmelden' })).not.toHaveLength(0);
        expect(indikator()).not.toBeInTheDocument();
        expect(spy).not.toHaveBeenCalled();
    });

    it('zeigt den Punkt nach dem Lesen nicht mehr und blendet ihn im Postfach aus', async () => {
        db.sessionId = 1;
        db.conversations[1]!.nachrichten.forEach(m => { m.gelesen = true; });
        const user = userEvent.setup();
        const { router, client } = oeffneSeite('/anzeigen');
        await waitFor(() => expect(indikator()).toBeVisible());
        expect(screen.getByRole('button', { name: 'Menü öffnen – ungelesene Nachrichten' })).toBeInTheDocument();
        await user.click(indikator()!);
        await screen.findByRole('navigation', { name: 'Unterhaltungen' });
        expect(indikator()).not.toBeInTheDocument();
        await act(async () => { await router.navigate('/nachrichten/1'); });
        await waitFor(() => expect(db.conversations[0]!.nachrichten[2]!.gelesen).toBe(true));
        await user.click(screen.getByRole('link', { name: 'Zur Startseite' }));
        await waitFor(() => expect(client.getQueryData(['unterhaltungen', 'ungelesen', 1])).toEqual({ ungelesen: false }));
        expect(hauptnavigation().getByRole('link', { name: 'Nachrichten' })).toBeVisible();
        expect(indikator()).not.toBeInTheDocument();
    });

    it('erkennt neue Nachrichten ohne Seitenwechsel automatisch', async () => {
        db.sessionId = 1;
        db.conversations.forEach(c => c.nachrichten.forEach(m => { m.gelesen = true; }));
        focusManager.setFocused(true);
        try {
            const spy = vi.spyOn(api, 'ungeleseneNachrichten');
            const { client } = oeffneSeite('/anzeigen');
            await waitFor(() => expect(client.getQueryData(['unterhaltungen', 'ungelesen', 1])).toEqual({ ungelesen: false }));
            expect(indikator()).not.toBeInTheDocument();
            db.conversations[0]!.nachrichten[2]!.gelesen = false;
            await waitFor(() => expect(indikator()).toBeVisible(), { timeout: 12_000 });
            expect(spy.mock.calls.length).toBeGreaterThanOrEqual(2);
        } finally {
            focusManager.setFocused(undefined);
        }
    }, 20_000);
});
