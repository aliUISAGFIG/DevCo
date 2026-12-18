import { useState } from 'react';
import { Link } from 'react-router';

import {
    ChevronRight,
    RefreshCw,
    Search,
} from 'lucide-react';

import { ApiError } from '@/api/client';
import { useConversations } from '@/api/queries';

import {
    Avatar,
    EmptyState,
    ErrorState,
    Skeleton,
} from '@/components/shared/common';

import { Button } from '@/components/ui/button';
import { datum } from '@/lib/labels';
import { cn } from '@/lib/utils';

export function InboxPage() {

    const conversations = useConversations(true, true);

    const [term, setTerm] = useState('');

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

    const filtered = conversations.data.filter(
        (c) =>
            `${c.anderePerson.anzeigename} ${c.anzeige.titel}`
                .toLowerCase()
                .includes(term.trim().toLowerCase()),
    );

    return (
        <div className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col gap-3">

            {conversations.isRefetchError && (
                <p
                    role="alert"
                    className="shrink-0 text-sm text-destructive"
                >
                    Das Postfach konnte nicht aktualisiert werden.
                    Bitte erneut versuchen.
                </p>
            )}

            <section className="panel flex min-h-0 flex-1 flex-col overflow-hidden">

                <div className="shrink-0 border-b p-4 sm:p-5">

                    <div className="flex items-center justify-between gap-3">

                        <h1 className="text-2xl font-semibold">
                            Nachrichten
                        </h1>

                        <Button
                            variant="outline"
                            size="icon"
                            aria-label={
                                conversations.isFetching
                                    ? 'Wird aktualisiert …'
                                    : 'Aktualisieren'
                            }
                            title="Aktualisieren"
                            disabled={conversations.isFetching}
                            onClick={() => void conversations.refetch()}
                        >
                            <RefreshCw
                                className={cn(
                                    conversations.isFetching &&
                                    'motion-safe:animate-spin',
                                )}
                            />
                        </Button>

                    </div>

                    <label className="relative mt-4 block">

                        <Search
                            aria-hidden="true"
                            className="absolute left-3 top-3 size-4 text-muted-foreground"
                        />

                        <input
                            aria-label="Unterhaltungen durchsuchen"
                            className="field pl-9"
                            placeholder="Unterhaltungen durchsuchen …"
                            value={term}
                            onChange={(event) =>
                                setTerm(event.target.value)
                            }
                        />

                    </label>

                </div>

                <nav
                    aria-label="Unterhaltungen"
                    className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain p-2 sm:p-3"
                >

                    {filtered.map((c) => (

                        <Link
                            key={c.id}
                            to={`/nachrichten/${c.id}`}
                            className="flex min-w-0 items-center gap-3 rounded-lg p-3 transition-colors hover:bg-muted sm:p-4"
                        >

                            <Avatar name={c.anderePerson.anzeigename} />

                            <div className="min-w-0 flex-1">

                                <div className="flex items-center justify-between gap-2">

                                    <h2 className="truncate text-sm font-semibold">
                                        {c.anderePerson.anzeigename}
                                    </h2>

                                    <time
                                        dateTime={c.letzteNachricht.gesendetAm}
                                        className="shrink-0 text-xs text-muted-foreground"
                                    >
                                        {datum(
                                            c.letzteNachricht.gesendetAm,
                                            'dd. MMM',
                                        )}
                                    </time>

                                </div>

                                <p className="mt-1 truncate text-xs text-primary">
                                    {c.anzeige.titel}
                                </p>

                                <div className="mt-1 flex items-center justify-between gap-2">

                                    <p className="truncate text-sm text-muted-foreground">
                                        {c.letzteNachricht.inhalt}
                                    </p>

                                    {c.ungeleseneNachrichten > 0 && (
                                        <span
                                            aria-label={`${c.ungeleseneNachrichten} ungelesene Nachrichten`}
                                            className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground"
                                        >
                                            {c.ungeleseneNachrichten}
                                        </span>
                                    )}

                                </div>

                            </div>

                            <ChevronRight
                                aria-hidden="true"
                                className="size-4 shrink-0 text-muted-foreground"
                            />

                        </Link>

                    ))}

                    {filtered.length === 0 && (

                        conversations.data.length === 0 ? (

                            <EmptyState
                                title="Dein Postfach wartet auf die erste Begegnung"
                                description="Entdecke Projekte und Menschen, mit denen du gemeinsam weiterbauen möchtest."
                                action={
                                    <Button asChild>
                                        <Link to="/anzeigen">
                                            Anzeigen entdecken
                                        </Link>
                                    </Button>
                                }
                            />

                        ) : (

                            <div className="p-6 text-center text-sm text-muted-foreground">

                                <p>Keine Unterhaltung gefunden.</p>

                                <Button
                                    variant="ghost"
                                    className="mt-2"
                                    onClick={() => setTerm('')}
                                >
                                    Suche zurücksetzen
                                </Button>

                            </div>

                        )

                    )}

                </nav>

            </section>

        </div>
    );
}