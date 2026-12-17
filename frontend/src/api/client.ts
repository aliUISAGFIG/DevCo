import { apiBase } from '@/app/config/env';
import type { ApiFehler } from '@/types/api';

export class ApiError extends Error {
    constructor(public readonly details: ApiFehler) {
        super(details.message);
    }

    get status() {
        return this.details.status;
    }
}

// Nur ein laufender Token-Abruf wird gemeinsam verwendet.
let csrfAnfrage: Promise<string> | undefined;

function holeCsrfToken(): Promise<string> {
    if (!csrfAnfrage) {
        csrfAnfrage = empty('/api/csrf')
            .then(() => {
                // Liest den unveränderten CSRF-Token aus dem Cookie.
                const cookie = document.cookie
                    .split(';')
                    .map(wert => wert.trim())
                    .find(wert => wert.startsWith('XSRF-TOKEN='));

                const token = cookie?.slice('XSRF-TOKEN='.length);

                if (!token) {
                    throw new Error(
                        'Der CSRF-Token fehlt. Bitte erneut versuchen.',
                    );
                }

                return decodeURIComponent(token);
            })
            .finally(() => {
                csrfAnfrage = undefined;
            });
    }

    return csrfAnfrage;
}

function istObjekt(
    wert: unknown,
): wert is Record<string, unknown> {
    return (
        typeof wert === 'object' &&
        wert !== null &&
        !Array.isArray(wert)
    );
}

// Verwendet den tatsächlichen HTTP-Status und normalisiert Fehlerantworten.
function alsApiFehler(
    payload: unknown,
    status: number,
    path: string,
): ApiFehler {
    const daten = istObjekt(payload) ? payload : {};

    const felder = istObjekt(daten.fieldErrors)
        ? daten.fieldErrors
        : {};

    return {
        timestamp:
            typeof daten.timestamp === 'string'
                ? daten.timestamp
                : new Date().toISOString(),

        status,

        code:
            typeof daten.code === 'string'
                ? daten.code
                : 'HTTP_ERROR',

        message:
            typeof daten.message === 'string'
                ? daten.message
                : 'Die Anfrage konnte nicht verarbeitet werden.',

        path,

        fieldErrors: Object.fromEntries(
            Object.entries(felder).filter(
                (eintrag): eintrag is [string, string] =>
                    typeof eintrag[1] === 'string',
            ),
        ),
    };
}

async function response(
    path: string,
    init: RequestInit = {},
) {
    const method = (init.method ?? 'GET').toUpperCase();
    const headers = new Headers(init.headers);

    if (init.body) {
        headers.set('Content-Type', 'application/json');
    }

    // Holt vor jedem schreibenden Request einen aktuellen CSRF-Token.
    if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
        headers.set('X-XSRF-TOKEN', await holeCsrfToken());
    }

    let result: Response;

    try {
        result = await fetch(`${apiBase}${path}`, {
            ...init,
            method,
            headers,
            credentials: 'include',
            cache: 'no-store',
        });
    } catch {
        throw new Error(
            'Keine Verbindung zum Server. Bitte erneut versuchen.',
        );
    }

    if (!result.ok) {
        const payload: unknown = await result
            .json()
            .catch(() => null);

        const details = alsApiFehler(
            payload,
            result.status,
            path,
        );

        if (
            result.status === 409 &&
            details.code === 'SESSION_CHANGED'
        ) {

            window.dispatchEvent(
                new Event('edameh:session-changed'),
            );
        }


        if (
            result.status === 401 &&
            !['/api/benutzer/ich', '/api/anmeldung'].includes(path)
        ) {
            window.dispatchEvent(
                new Event('edameh:session-expired'),
            );
        }


        throw new ApiError(details);
    }

    return result;
}

async function liesJson<T>(
    result: Response,
): Promise<T> {
    try {
        return (await result.json()) as T;
    } catch {
        throw new Error(
            'Der Server hat keine gültige JSON-Antwort geliefert.',
        );
    }
}

export async function json<T>(
    path: string,
    init?: RequestInit,
): Promise<T> {
    return liesJson<T>(await response(path, init));
}

// Erfolgreiche Antworten ohne Body werden nicht als JSON gelesen.
export async function empty(
    path: string,
    init?: RequestInit,
): Promise<void> {
    await response(path, init);
}

export const body = (
    method: string,
    value?: unknown,
): RequestInit => ({
    method,
    ...(value === undefined
        ? {}
        : { body: JSON.stringify(value) }),
});

export function bodyFuerBenutzer(
    method: string,
    benutzerId: number,
    value?: unknown,
): RequestInit {

    if (
        !Number.isSafeInteger(benutzerId) ||
        benutzerId <= 0
    ) {
        throw new Error(
            'Kein gültiges Benutzerkonto ausgewählt.',
        );
    }

    return {
        ...body(method, value),

        headers: {
            'X-Edameh-Benutzer': String(benutzerId),
        },
    };
}

export async function jsonWithStatus<T>(
    path: string,
    init?: RequestInit,
) {
    const result = await response(path, init);

    return {
        data: await liesJson<T>(result),
        status: result.status,
    };
}