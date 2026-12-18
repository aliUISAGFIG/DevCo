import { Link, useParams } from 'react-router';
import { ArrowLeft, House } from 'lucide-react';

import { ApiError } from '@/api/client';
import { useAnzeige, useConversations } from '@/api/queries';

import {
    Avatar,
    EmptyState,
    ErrorState,
    Skeleton,
} from '@/components/shared/common';

import { Button } from '@/components/ui/button';

import { Conversation } from './Conversation';
import { NeueUnterhaltung } from './NeueUnterhaltung';


export function ChatPage() {

    const { id, anzeigenId } = useParams();

    const istEntwurf = anzeigenId !== undefined;

    const nummer = Number(
        istEntwurf ? anzeigenId : id,
    );

    const gueltigeId =
        Number.isSafeInteger(nummer) &&
        nummer > 0;

    const conversations = useConversations(
        gueltigeId,
        true,
    );

    const anzeige = useAnzeige(
        istEntwurf && gueltigeId ? nummer : NaN,
    );

    const zugriffVerweigert =
        conversations.error instanceof ApiError &&
        [401, 403, 404].includes(conversations.error.status);

    const preview =
        !zugriffVerweigert && !istEntwurf
            ? conversations.data?.find(
                (c) => c.id === nummer,
            )
            : undefined;

    const entwurfAnzeige =
        istEntwurf &&
        !anzeige.error &&
        !zugriffVerweigert
            ? anzeige.data
            : undefined;

    const name =
        preview?.anderePerson.anzeigename ??
        entwurfAnzeige?.eigentuemer.anzeigename;

    const titel =
        preview?.anzeige.titel ??
        entwurfAnzeige?.titel;

    return (
        <section
            aria-label="Gespräch"
            className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden"
        >

            {/* Gemeinsamer Gesprächskopf für bestehende und neue Unterhaltungen. */}
            <header className="flex shrink-0 items-center gap-3 border-b bg-card px-3 py-3 sm:px-6">

                {name && (
                    <Avatar name={name} />
                )}

                <div className="min-w-0 flex-1">

                    <h1 className="truncate text-base font-semibold">
                        {name ?? 'Unterhaltung'}
                    </h1>

                    {titel && (
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                            {titel}
                        </p>
                    )}

                </div>

                {/* Navigation bleibt auch beim Laden und bei Fehlern erreichbar. */}
                <nav
                    aria-label="Chatnavigation"
                    className="flex shrink-0 items-center gap-2"
                >

                    <Button
                        asChild
                        variant="ghost"
                        size="icon"
                    >
                        <Link
                            to="/nachrichten"
                            aria-label="Zurück zum Postfach"
                            title="Zurück zum Postfach"
                        >
                            <ArrowLeft aria-hidden="true" />
                        </Link>
                    </Button>

                    <Button
                        asChild
                        variant="ghost"
                        size="icon"
                    >
                        <Link
                            to="/"
                            aria-label="Zur Startseite"
                            title="Zur Startseite"
                        >
                            <House aria-hidden="true" />
                        </Link>
                    </Button>

                </nav>

            </header>

            {/* Fehler beim erneuten Laden des Postfachs. */}
            {gueltigeId &&
                !zugriffVerweigert &&
                conversations.isRefetchError &&
                conversations.data && (

                    <p
                        role="alert"
                        className="shrink-0 px-3 py-2 text-sm text-destructive"
                    >
                        Das Postfach konnte nicht aktualisiert werden.

                        <button
                            type="button"
                            className="ml-1 underline"
                            disabled={conversations.isFetching}
                            onClick={() => void conversations.refetch()}
                        >
                            Erneut versuchen
                        </button>

                    </p>

                )}

            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto">

                {!gueltigeId ? (

                    <EmptyState
                        title="Ungültige Unterhaltung"
                        description="Diese Unterhaltung ist nicht verfügbar."
                    />

                ) : conversations.isPending ? (

                    <Skeleton />

                ) : !conversations.data || zugriffVerweigert ? (

                    <ErrorState
                        error={conversations.error}
                        retry={() => void conversations.refetch()}
                    />

                ) : istEntwurf ? (

                    <NeueUnterhaltung
                        key={nummer}
                        anzeigenId={nummer}
                        bestehend={conversations.data.find(
                            (c) => c.anzeige.id === nummer,
                        )}
                        postfachBereit={
                            conversations.isSuccess &&
                            !conversations.isFetching
                        }
                    />

                ) : (

                    <Conversation
                        key={nummer}
                        id={nummer}
                    />

                )}

            </div>

        </section>
    );
}