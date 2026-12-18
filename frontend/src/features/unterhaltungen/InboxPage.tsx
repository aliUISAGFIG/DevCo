import { useState } from 'react';
import { Link, useParams } from 'react-router';
import {
    Search,
    MessageSquare,
    RefreshCw,
    ArrowLeft,
} from 'lucide-react';

import {
    useIsFetching,
    useQueryClient,
} from '@tanstack/react-query';

import { ApiError } from '@/api/client';
import { useConversations } from '@/api/queries';
import { Avatar, ErrorState, Skeleton } from '@/components/shared/common';
import { Button } from '@/components/ui/button';
import { datum } from '@/lib/labels';
import { cn } from '@/lib/utils';
import { Conversation } from './Conversation';
import { NeueUnterhaltung } from './NeueUnterhaltung';

export function InboxPage() {

    const client = useQueryClient();

    const { id, anzeigenId } = useParams();

    const chatOffen = Boolean(id || anzeigenId);

    const conversations = useConversations(
        true,
        !!anzeigenId,
    );

    const [term, setTerm] = useState('');

    const nachrichtenWerdenGeladen = useIsFetching({
        queryKey: ['nachrichten', Number(id)],
        exact: true,
    }) > 0;

    const wirdAktualisiert =
        conversations.isFetching ||
        nachrichtenWerdenGeladen;

    const zugriffVerweigert =
        conversations.error instanceof ApiError &&
        [401, 403, 404].includes(conversations.error.status);

    if (conversations.isPending) {
        return <Skeleton />;
    }

    if (!conversations.data || zugriffVerweigert) {
        return (
            <ErrorState
                error={conversations.error}
                retry={() => void conversations.refetch()}
            />
        );
    }

    const selected = conversations.data.find(
        (c) => c.id === Number(id),
    );

    const filtered = conversations.data.filter(
        (c) =>
            `${c.anderePerson.anzeigename} ${c.anzeige.titel}`
                .toLowerCase()
                .includes(term.toLowerCase()),
    );

    return (
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2">

            {conversations.isRefetchError && (
                <p
                    role="alert"
                    className="shrink-0 text-sm text-destructive"
                >
                    Das Postfach konnte nicht aktualisiert werden.
                    Bitte erneut versuchen.
                </p>
            )}

            <div
                className={cn(
                    'panel grid min-h-0 min-w-0 flex-1 overflow-hidden lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)]',
                    chatOffen
                        ? 'grid-rows-[auto_minmax(0,1fr)]'
                        : 'grid-rows-[minmax(0,1fr)]',
                )}
            >

                {/* Linker Bereich: Liste der Unterhaltungen. */}
                <aside className="flex min-h-0 min-w-0 flex-col overflow-hidden lg:border-r">

                    {/* Kopf und Suche bleiben stehen, nur die Liste scrollt. */}
                    <div className="shrink-0 border-b p-3 sm:p-4">

                        <div className="flex items-center justify-between gap-2">

                            {chatOffen && (
                                <Link
                                    to="/nachrichten"
                                    className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm text-primary lg:hidden"
                                >
                                    <ArrowLeft size={16} />
                                    Zurück zum Postfach
                                </Link>
                            )}

                            <h1
                                className={cn(
                                    'text-xl font-semibold',
                                    chatOffen && 'hidden lg:block',
                                )}
                            >
                                Nachrichten
                            </h1>

                            <Button
                                variant="outline"
                                size="icon"
                                aria-label={
                                    wirdAktualisiert
                                        ? 'Wird aktualisiert …'
                                        : 'Aktualisieren'
                                }
                                title="Aktualisieren"
                                disabled={wirdAktualisiert}
                                onClick={() => {

                                    void conversations.refetch();

                                    if (id) {
                                        void client.invalidateQueries({
                                            queryKey: ['nachrichten', Number(id)],
                                            exact: true,
                                        });
                                    }
                                }}
                            >
                                <RefreshCw
                                    className={cn(
                                        wirdAktualisiert &&
                                        'motion-safe:animate-spin',
                                    )}
                                />
                            </Button>

                        </div>

                        <label
                            className={cn(
                                'relative mt-3 block',
                                chatOffen && 'hidden lg:block',
                            )}
                        >
                            <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />

                            <input
                                aria-label="Unterhaltungen durchsuchen"
                                className="field pl-9"
                                placeholder="Unterhaltungen durchsuchen …"
                                value={term}
                                onChange={(e) => setTerm(e.target.value)}
                            />

                        </label>

                    </div>

                    {/* Unabhängig scrollbare Unterhaltungsliste. */}
                    <nav
                        aria-label="Unterhaltungen"
                        className={cn(
                            'min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain p-2',
                            chatOffen && 'hidden lg:block',
                        )}
                    >

                        {filtered.map((c) => (
                            <Link
                                key={c.id}
                                to={`/nachrichten/${c.id}`}
                                aria-current={
                                    Number(id) === c.id
                                        ? 'page'
                                        : undefined
                                }
                                className={cn(
                                    'flex min-w-0 gap-3 rounded-lg border-l-2 border-transparent p-3 transition-colors hover:bg-muted',
                                    Number(id) === c.id &&
                                    'border-primary bg-accent/70',
                                )}
                            >

                                <Avatar name={c.anderePerson.anzeigename} />

                                <div className="min-w-0 flex-1">

                                    <div className="flex items-center justify-between gap-2">

                                        <h2 className="truncate text-sm font-semibold">
                                            {c.anderePerson.anzeigename}
                                        </h2>

                                        <time
                                            dateTime={c.letzteNachricht.gesendetAm}
                                            className="shrink-0 text-[10px] text-muted-foreground"
                                        >
                                            {datum(
                                                c.letzteNachricht.gesendetAm,
                                                'dd. MMM',
                                            )}
                                        </time>

                                    </div>

                                    <p className="mt-0.5 truncate text-xs text-primary">
                                        {c.anzeige.titel}
                                    </p>

                                    <div className="mt-1 flex items-center justify-between gap-2">

                                        <p className="truncate text-xs text-muted-foreground">
                                            {c.letzteNachricht.inhalt}
                                        </p>

                                        {c.ungeleseneNachrichten > 0 && (
                                            <span
                                                aria-label={`${c.ungeleseneNachrichten} ungelesene Nachrichten`}
                                                className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground"
                                            >
                        {c.ungeleseneNachrichten}
                      </span>
                                        )}

                                    </div>
                                </div>
                            </Link>
                        ))}

                        {filtered.length === 0 && (
                            <div className="p-5 text-center text-sm text-muted-foreground">

                                {conversations.data.length === 0 ? (
                                    <>
                                        <p>
                                            Dein Postfach wartet auf die erste Begegnung.
                                        </p>

                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                            className="mt-3"
                                        >
                                            <Link to="/anzeigen">
                                                Anzeigen entdecken
                                            </Link>
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <p>Keine Unterhaltung gefunden.</p>

                                        <Button
                                            variant="ghost"
                                            className="mt-2"
                                            onClick={() => setTerm('')}
                                        >
                                            Suche zurücksetzen
                                        </Button>
                                    </>
                                )}

                            </div>
                        )}

                    </nav>

                </aside>

                {/* Rechter Bereich: bestehender Chat oder neuer Chat-Entwurf. */}
                <section
                    aria-label="Gespräch"
                    className={cn(
                        'min-h-0 min-w-0 overflow-y-auto',
                        chatOffen
                            ? 'flex'
                            : 'hidden lg:flex',
                    )}
                >

                    {anzeigenId ? (
                        <NeueUnterhaltung
                            key={anzeigenId}
                            anzeigenId={Number(anzeigenId)}
                            bestehend={conversations.data.find(
                                (c) =>
                                    c.anzeige.id === Number(anzeigenId),
                            )}
                            postfachBereit={
                                conversations.isSuccess &&
                                !conversations.isFetching
                            }
                        />

                    ) : id ? (
                        <Conversation
                            key={id}
                            id={Number(id)}
                            preview={selected}
                        />

                    ) : (
                        <div className="m-auto p-6 text-center">

                            <MessageSquare className="mx-auto mb-4 size-12 text-primary/50" />

                            <h2 className="text-xl font-semibold">
                                Raum für gute Gespräche
                            </h2>

                            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
                                Wähle eine Unterhaltung und setze euren Austausch fort.
                            </p>

                        </div>
                    )}

                </section>

            </div>

        </div>
    );
}