import {useState} from 'react';
import {Link, Navigate} from 'react-router';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import {MessageSquare, Send} from 'lucide-react';

import {api} from '@/api/endpoints';
import {useAnzeige, useMe} from '@/api/queries';
import {
    EmptyState,
    ErrorState,
    Skeleton,
} from '@/components/shared/common';
import {Button} from '@/components/ui/button';
import type {UnterhaltungVorschau} from '@/types/api';

/**
 * Zeigt einen Chat-Entwurf, ohne eine leere
 * Unterhaltung in der Datenbank anzulegen.
 */
export function NeueUnterhaltung({
                                     anzeigenId,
                                     bestehend,
                                     postfachBereit,
                                 }: {
    anzeigenId: number;
    bestehend?: UnterhaltungVorschau;
    postfachBereit: boolean;
}) {

    const gueltigeId =
        Number.isSafeInteger(anzeigenId) &&
        anzeigenId > 0;

    const anzeige = useAnzeige(
        gueltigeId ? anzeigenId : NaN,
    );

    const me = useMe();
    const client = useQueryClient();

    const [inhalt, setInhalt] = useState('');

    // Erst beim Senden wird eine Unterhaltung angelegt.
    const start = useMutation({

        mutationFn: ({
                         text,
                         benutzerId,
                     }: {
            text: string;
            benutzerId: number;
        }) =>
            api.startConversation(
                anzeigenId,
                text,
                benutzerId,
            ),

        onSuccess: async () => {

            await Promise.all([
                client.invalidateQueries({
                    queryKey: ['unterhaltungen'],
                    exact: true,
                }),

                client.invalidateQueries({
                    queryKey: ['profile'],
                }),
            ]);
        },
    });

    if (!gueltigeId) {
        return (
            <EmptyState
                title="Ungültige Anzeige"
                description="Diese Anzeige ist nicht verfügbar."
            />
        );
    }

    if (anzeige.isPending || me.isPending) {
        return <Skeleton count={1}/>;
    }

    if (anzeige.error) {
        return (
            <ErrorState
                error={anzeige.error}
                retry={() => void anzeige.refetch()}
            />
        );
    }

    if (!anzeige.data || !me.data) return null;

    const a = anzeige.data;

    // Eigene Anzeigen dürfen nicht kontaktiert werden.
    if (a.eigentuemer.id === me.data.id) {
        return (
            <EmptyState
                title="Du kannst dir selbst keine Nachricht senden"
                description="Wähle die Anzeige einer anderen Person."
            />
        );
    }

    // Nach erfolgreichem Versand die echte Unterhaltung öffnen.
    if (start.data?.neuErstellt) {
        return (
            <Navigate
                replace
                to={`/nachrichten/${start.data.id}`}
            />
        );
    }

    const chatId =
        start.data?.neuErstellt === false
            ? start.data.id
            : bestehend?.id;

    // Vorhandene Unterhaltung ohne Start-POST öffnen.
    if (
        chatId &&
        !start.isPending &&
        !inhalt.trim()
    ) {
        return (
            <Navigate
                replace
                to={`/nachrichten/${chatId}`}
            />
        );
    }

    if (a.status !== 'ACTIVE' && !chatId) {
        return (
            <EmptyState
                title="Diese Anzeige ist geschlossen"
                description="Neue Anfragen sind nicht mehr möglich."
            />
        );
    }

    const kannSenden =
        postfachBereit &&
        !anzeige.isFetching &&
        a.status === 'ACTIVE' &&
        !chatId &&
        !start.isPending &&
        inhalt.trim().length > 0 &&
        inhalt.trim().length <= 2000;

    return (
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">

            {/* Noch keine Nachrichten vorhanden. */}
            <div
                className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto bg-background/50 p-4 text-center">

                <MessageSquare className="mb-3 size-10 text-primary/50"/>

                <p className="font-medium">
                    Beginne eure Unterhaltung.
                </p>

                <p className="mt-2 text-sm text-muted-foreground">
                    Schreib deine erste Nachricht.
                </p>

            </div>

            {/* Eingabe ausschließlich im Nachrichtenbereich. */}
            <form
                className="shrink-0 space-y-3 border-t bg-card p-3 sm:p-4"
                onSubmit={(event) => {

                    event.preventDefault();

                    if (kannSenden && me.data) {

                        start.mutate({
                            text: inhalt.trim(),
                            benutzerId: me.data.id,
                        });
                    }
                }}
            >

                <label
                    htmlFor="ersteNachricht"
                    className="sr-only"
                >
                    Nachricht
                </label>

                <div className="flex min-w-0 items-end gap-2 sm:gap-3">

                    <textarea
                        id="ersteNachricht"
                        rows={2}
                        maxLength={2000}
                        required
                        className="field min-h-11 max-h-32 flex-1 resize-none"
                        placeholder="Schreib eine Nachricht …"
                        value={inhalt}
                        readOnly={start.isPending || !!chatId}
                        onChange={(event) =>
                            setInhalt(event.target.value)
                        }
                        aria-describedby="nachrichtZeichen"
                    />

                    {!chatId && (
                        <Button
                            type="submit"
                            disabled={!kannSenden}
                            className="self-end"
                        >
                            <Send/>

                            {start.isPending
                                ? 'Wird gesendet …'
                                : 'Senden'}
                        </Button>
                    )}

                </div>

                <p
                    id="nachrichtZeichen"
                    className="text-xs text-muted-foreground"
                >
                    {inhalt.length}/2000 Zeichen
                </p>

                {!postfachBereit &&
                    !start.isPending &&
                    !chatId && (
                        <p
                            role="status"
                            className="text-xs text-muted-foreground"
                        >
                            Das Postfach muss vor dem Versand erfolgreich geprüft sein.
                        </p>
                    )}

                {start.isError && (
                    <p
                        role="alert"
                        className="text-sm text-destructive"
                    >
                        {start.error.message}
                    </p>
                )}

                {chatId && !start.isPending && (
                    <>

                        <p
                            role="status"
                            className="text-sm text-muted-foreground"
                        >
                            Die Unterhaltung besteht bereits.
                            Dein Entwurf wurde nicht erneut gesendet.
                            Du kannst ihn kopieren.
                        </p>

                        <Button asChild>
                            <Link to={`/nachrichten/${chatId}`}>
                                Unterhaltung öffnen
                            </Link>
                        </Button>

                    </>
                )}

            </form>

        </div>
    );
}