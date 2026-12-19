import {
    body,
    bodyFuerBenutzer,
    empty,
    json,
    jsonWithStatus,
    ApiError,
} from './client';

import type {
    Anmeldung,
    Registrierung,
    Benutzer,
    Profil,
    EigenesProfil,
    ProfilEingabe,
    Anzeige,
    AnzeigeListe,
    OeffentlicheAnzeige,
    AnzeigeEingabe,
    Seite,
    Katalogeintrag,
    UnterhaltungVorschau,
    UnterhaltungStartResponse,
    UnterhaltungStartErgebnis,
    Nachricht,
    NachrichtEingabe,
} from '@/types/api';

export const api = {

    me: async () => {
        try {
            return await json<Benutzer>(
                '/api/benutzer/ich',
            );
        } catch (e) {
            if (
                e instanceof ApiError &&
                e.status === 401
            ) return null;

            throw e;
        }
    },

    login: (data: Anmeldung) =>
        json<Benutzer>(
            '/api/anmeldung',
            body('POST', data),
        ),

    register: (data: Registrierung) =>
        json<Benutzer>(
            '/api/registrierung',
            body('POST', data),
        ),

    logout: (benutzerId: number) =>
        empty(
            '/api/abmeldung',
            bodyFuerBenutzer('POST', benutzerId),
        ),

    profile: () =>
        json<EigenesProfil>('/api/profile/ich'),

    publicProfile: (id: number) =>
        json<Profil>(`/api/profile/${id}`),

    updateProfile: (
        data: ProfilEingabe,
        benutzerId: number,
    ) =>
        empty(
            '/api/profile/ich',
            bodyFuerBenutzer('PUT', benutzerId, data),
        ),

    categories: () =>
        json<Katalogeintrag[]>('/api/kategorien'),

    technologies: () =>
        json<Katalogeintrag[]>('/api/technologien'),

    anzeigen: (query: string) =>
        json<Seite<OeffentlicheAnzeige>>(
            `/api/anzeigen?${query}`,
        ),

    meine: (query: string) =>
        json<Seite<AnzeigeListe>>(
            `/api/anzeigen/meine?${query}`,
        ),

    anzeige: (id: number) =>
        json<Anzeige>(`/api/anzeigen/${id}`),

    createAnzeige: (
        data: AnzeigeEingabe,
        benutzerId: number,
    ) =>
        json<{ id: number }>(
            '/api/anzeigen',
            bodyFuerBenutzer('POST', benutzerId, data),
        ),

    updateAnzeige: (
        id: number,
        data: AnzeigeEingabe,
        benutzerId: number,
    ) =>
        empty(
            `/api/anzeigen/${id}`,
            bodyFuerBenutzer('PUT', benutzerId, data),
        ),

    closeAnzeige: (
        id: number,
        benutzerId: number,
    ) =>
        empty(
            `/api/anzeigen/${id}/schliessen`,
            bodyFuerBenutzer('POST', benutzerId),
        ),
    reactivateAnzeige: (
        id: number,
        benutzerId: number,
    ) =>
        empty(
            `/api/anzeigen/${id}/reaktivieren`,
            bodyFuerBenutzer('POST', benutzerId),
        ),

    deleteAnzeige: (
        id: number,
        benutzerId: number,
    ) =>
        empty(
            `/api/anzeigen/${id}`,
            bodyFuerBenutzer('DELETE', benutzerId),
        ),

    conversations: () =>
        json<UnterhaltungVorschau[]>(
            '/api/unterhaltungen',
        ),
    ungeleseneNachrichten: (signal?: AbortSignal) =>
        json<{ ungelesen: boolean }>(
            '/api/unterhaltungen/ungelesen',
            {signal},
        ),

    conversationAccess: (id: number) =>
        empty(`/api/unterhaltungen/${id}`),

    startConversation: async (
        id: number,
        inhalt: string,
        benutzerId: number,
    ): Promise<UnterhaltungStartErgebnis> => {

        const request: NachrichtEingabe = {inhalt};

        const {data, status} =
            await jsonWithStatus<UnterhaltungStartResponse>(
                `/api/anzeigen/${id}/unterhaltungen`,
                bodyFuerBenutzer(
                    'POST',
                    benutzerId,
                    request,
                ),
            );

        return {
            ...data,
            neuErstellt: status === 201,
        };
    },

    messages: (id: number, page: number) =>
        json<Seite<Nachricht>>(
            `/api/unterhaltungen/${id}/nachrichten?page=${page}&size=50`,
        ),

    sendMessage: (
        id: number,
        inhalt: string,
        benutzerId: number,
    ) =>
        empty(
            `/api/unterhaltungen/${id}/nachrichten`,
            bodyFuerBenutzer(
                'POST',
                benutzerId,
                {inhalt},
            ),
        ),

    readMessages: (
        id: number,
        benutzerId: number,
    ) =>
        empty(
            `/api/unterhaltungen/${id}/gelesen`,
            bodyFuerBenutzer('PATCH', benutzerId),
        ),
};