import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Logo } from '@/components/layout/Layout';
import logo from '@/assets/edameh-logo.png';
import { renderPage } from './render';

describe('Edameh Branding', () => {


    it('zeigt das originale Logo ohne zusätzlichen Punkt', () => {

        renderPage(<Logo />);

        const link = screen.getByRole('link', {
            name: 'Edameh – Startseite',
        });

        const bild = within(link).getByRole('img', {
            name: 'Edameh',
        });

        expect(bild).toBeVisible();

        expect(bild).toHaveAttribute('src', logo);

        expect(link).toHaveAttribute('href', '/');

        expect(link.textContent).toBe('');
    });


    it('navigiert beim Klick auf das Logo zur Startseite', async () => {

        const user = userEvent.setup();

        const { router } = renderPage(
            <p>Startseite geöffnet</p>,
            '/anzeigen',
            [
                {
                    path: '/anzeigen',
                    element: <Logo />,
                },
            ],
        );

        await user.click(
            screen.getByRole('link', {
                name: 'Edameh – Startseite',
            }),
        );

        expect(
            await screen.findByText('Startseite geöffnet'),
        ).toBeVisible();

        expect(router.state.location.pathname).toBe('/');
    });
});