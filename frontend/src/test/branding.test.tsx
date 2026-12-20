import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Logo } from '@/components/layout/Layout';
import logoLight from '@/assets/devco-logo-light.webp';
import logoDark from '@/assets/devco-logo-dark.webp';
import { renderPage } from './render';

describe('DevCo Branding', () => {


    it('zeigt das originale Logo ohne zusätzlichen Punkt', () => {

        renderPage(<Logo />);

        const link = screen.getByRole('link', {
            name: 'DevCo – Startseite',
        });

        const [hellesLogo, dunklesLogo] = within(link).getAllByAltText('');

        expect(hellesLogo).toBeVisible();
        expect(hellesLogo).toHaveAttribute('src', logoLight);
        expect(dunklesLogo).toHaveAttribute('src', logoDark);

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
                name: 'DevCo – Startseite',
            }),
        );

        expect(
            await screen.findByText('Startseite geöffnet'),
        ).toBeVisible();

        expect(router.state.location.pathname).toBe('/');
    });
});