import { describe, expect, it } from 'vitest';

import {
    anzeigeSchema,
    profilSchema,
} from '@/lib/validation';

const felder = [
    anzeigeSchema.shape.projektlink,
    profilSchema.shape.githubLink,
    profilSchema.shape.linkedinLink,
];

describe('Linkvalidierung', () => {

    it.each([
        '',
        '   ',
        'http://example.com',
        'https://example.com/projekt',
        '  https://example.com  ',
    ])('akzeptiert einen gültigen oder leeren Link: %s', (link) => {

        for (const feld of felder) {

            expect(
                feld.safeParse(link).success,
            ).toBe(true);
        }
    });

    it.each([
        'ftp://example.com/projekt',
        'file:///tmp/projekt',
        'javascript:void(0)',
        'data:text/plain,example',
        '//example.com',
        'https://',
        'https://example.com/a b',
    ])('lehnt einen ungültigen Link ab: %s', (link) => {

        for (const feld of felder) {

            expect(
                feld.safeParse(link).success,
            ).toBe(false);
        }
    });

});