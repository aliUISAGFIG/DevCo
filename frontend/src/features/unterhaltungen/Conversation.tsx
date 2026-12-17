import {
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
} from 'react';
import {Link} from 'react-router';
import {
    useMutation,
    useQuery,
    useQueryClient,
} from '@tanstack/react-query';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {ArrowUpRight, Check, CheckCheck, Send} from 'lucide-react';
import {motion} from 'motion/react';
import {toast} from 'sonner';
import {api} from '@/api/endpoints';
import {useConversations, useMe, useMessages} from '@/api/queries';
import {ApiError} from '@/api/client';
import {nachrichtSchema} from '@/lib/validation';
import {applyFormError} from '@/lib/form-errors';
import {datum} from '@/lib/labels';
import {cn} from '@/lib/utils';
import {Avatar, ErrorState, Skeleton} from '@/components/shared/common';
import {Button} from '@/components/ui/button';
import type {Nachricht, UnterhaltungVorschau} from '@/types/api';

export function Conversation({
                                 id,
                                 preview,
                             }: {
    id: number;
    preview?: UnterhaltungVorschau;
}) {
    const me = useMe();
    const client = useQueryClient();

    const verlauf = useRef<HTMLDivElement>(null);

    const scrollAnker = useRef<{
        oben: number;
        hoehe: number;
    } | null>(null);

    const naheAmEnde = useRef(true);
    const letzteId = useRef<number | undefined>(undefined);
    const zumEndeScrollen = useRef(false);

    const letzterLeseversuch = useRef<string | null>(null);

    const access = useQuery({
        queryKey: ['unterhaltungen', 'access', id],

        queryFn: async () => {
            await api.conversationAccess(id);
            return true;
        },

        enabled: !!me.data,
        retry: false,
        refetchOnMount: 'always',
    });

    const messages = useMessages(
        id,
        !!me.data && access.isSuccess && !access.isFetching,
    );

    // Verwendet denselben Cache wie das Postfach,
    // auch für ungelesene ältere Seiten.
    const inbox = useConversations(
        !!me.data && access.isSuccess,
    );

    const nachrichten = useMemo(() => {
        const eindeutig = new Map<number, Nachricht>();

        // Ältere Seiten zuerst; neuere Seiten dürfen
        // überlappende Werte ersetzen.
        for (
            const seite of [...(messages.data?.pages ?? [])].reverse()
            ) {
            for (const nachricht of seite.content) {
                eindeutig.set(nachricht.id, nachricht);
            }
        }

        return [...eindeutig.values()];
    }, [messages.data]);

    const markRead = useMutation({
        mutationFn: (benutzerId: number) =>
            api.readMessages(id, benutzerId),

        onSuccess: async () => {
            // Liest den tatsächlichen Serverzustand erneut,
            // statt ihn zu erraten.
            await Promise.all([
                client.invalidateQueries({
                    queryKey: ['nachrichten', id],
                    exact: true,
                }),

                client.invalidateQueries({
                    queryKey: ['unterhaltungen'],
                    exact: true,
                }),
            ]);
        },
    });

    const {
        mutate: mark,
        isPending: markPending,
    } = markRead;

    const ungeleseneIds = nachrichten
        .filter(
            (m) => !m.gelesen && m.absender.id !== me.data?.id,
        )
        .map((m) => m.id);

    const ungelesenImPostfach =
        inbox.data?.find(
            (c) => c.id === id,
        )?.ungeleseneNachrichten ?? 0;

    const hatUngelesene =
        ungeleseneIds.length > 0 ||
        ungelesenImPostfach > 0;

    const leseSnapshot = JSON.stringify([
        ungeleseneIds,
        ungelesenImPostfach,
    ]);

    const benutzerId = me.data?.id;

    const darfMarkieren =
        !!me.data &&
        access.isSuccess &&
        !access.isFetching &&
        messages.isSuccess &&
        !messages.isFetching &&
        !inbox.isFetching;

    useEffect(() => {

        if (
            !darfMarkieren ||
            markPending ||
            benutzerId === undefined
        ) {
            return;
        }

        if (!hatUngelesene) {
            letzterLeseversuch.current = null;
            return;
        }

        // Wiederholt denselben fehlgeschlagenen
        // Versuch nicht automatisch.
        if (letzterLeseversuch.current === leseSnapshot) {
            return;
        }

        letzterLeseversuch.current = leseSnapshot;

        mark(benutzerId);

    }, [
        darfMarkieren,
        markPending,
        hatUngelesene,
        leseSnapshot,
        mark,
        benutzerId,
    ]);

    useLayoutEffect(() => {
        const element = verlauf.current;

        if (!element || nachrichten.length === 0) return;

        if (scrollAnker.current) {

            if (!messages.isFetchingNextPage) {
                const {oben, hoehe} = scrollAnker.current;

                element.scrollTop =
                    oben + element.scrollHeight - hoehe;

                scrollAnker.current = null;
            }

        } else if (
            letzteId.current === undefined ||
            zumEndeScrollen.current ||
            (
                letzteId.current !== nachrichten.at(-1)?.id &&
                naheAmEnde.current
            )
        ) {
            element.scrollTop = element.scrollHeight;

            zumEndeScrollen.current = false;
        }

        letzteId.current = nachrichten.at(-1)?.id;

    }, [
        nachrichten,
        messages.isFetchingNextPage,
        access.isFetching,
        messages.isPending,
    ]);

    function ladeAeltereNachrichten() {

        if (!messages.hasNextPage || messages.isFetching) return;

        const element = verlauf.current;

        if (element) {
            scrollAnker.current = {
                oben: element.scrollTop,
                hoehe: element.scrollHeight,
            };
        }

        void messages.fetchNextPage({
            cancelRefetch: false,
        });
    }

    const form = useForm<{ inhalt: string }>({
        resolver: zodResolver(nachrichtSchema),
        defaultValues: {inhalt: ''},
    });

    async function submit(data: { inhalt: string }) {

        if (!me.data) return;

        const kontoId = me.data.id;

        try {
            await api.sendMessage(
                id,
                data.inhalt,
                kontoId,
            );

            form.reset();

            zumEndeScrollen.current = true;

            await Promise.all([
                client.invalidateQueries({
                    queryKey: ['nachrichten', id],
                    exact: true,
                }),

                client.invalidateQueries({
                    queryKey: ['unterhaltungen'],
                    exact: true,
                }),
            ]);

            toast.success('Nachricht wurde gesendet.');

        } catch (e) {
            applyFormError(e, form.setError);
        }
    }

    const zugriffVerweigert =
        messages.error instanceof ApiError &&
        [401, 403, 404].includes(messages.error.status);

    if (
        me.error ||
        access.error ||
        zugriffVerweigert ||
        (messages.error && !messages.data)
    )
        return (
            <div className="w-full overflow-y-auto p-5">
                <ErrorState
                    error={me.error ?? access.error ?? messages.error}
                    retry={() => {
                        if (me.error) void me.refetch();
                        else if (access.error) void access.refetch();
                        else void messages.refetch();
                    }}
                />
            </div>
        );

    if (!me.isPending && !me.data)
        return (
            <ErrorState
                error={new ApiError({
                    timestamp: new Date().toISOString(),
                    status: 401,
                    code: 'UNAUTHORIZED',
                    message: 'Bitte melde dich an.',
                    path: `/api/unterhaltungen/${id}`,
                    fieldErrors: {},
                })}
            />
        );

    if (
        me.isPending ||
        access.isPending ||
        access.isFetching ||
        messages.isPending
    )
        return (
            <div className="w-full overflow-y-auto p-5">
                <Skeleton/>
            </div>
        );

    return (
        <div className="flex min-h-0 w-full flex-col">

            <header className="flex shrink-0 flex-wrap items-center gap-3 border-b p-4 sm:p-5">
                {preview && (
                    <>
                        <Avatar name={preview.anderePerson.anzeigename}/>

                        <div className="min-w-0 flex-1">
                            <Link
                                className="text-sm font-semibold hover:text-primary"
                                to={`/profile/${preview.anderePerson.id}`}
                            >
                                {preview.anderePerson.anzeigename}
                            </Link>

                            <p className="mt-1 truncate text-xs text-muted-foreground">
                                {preview.anzeige.titel}
                            </p>
                        </div>

                        <Link
                            to={`/anzeigen/${preview.anzeige.id}`}
                            aria-label="Anzeige ansehen"
                            className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-xs text-primary hover:bg-accent"
                        >
                            Anzeige
                            <ArrowUpRight size={17}/>
                        </Link>
                    </>
                )}
            </header>

            <div
                className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain [overflow-anchor:none] bg-background/50 p-4 md:p-7"
                ref={verlauf}
                onScroll={(event) => {
                    const element = event.currentTarget;

                    naheAmEnde.current =
                        element.scrollHeight -
                        element.scrollTop -
                        element.clientHeight < 80;
                }}
                tabIndex={0}
                role="region"
                aria-label="Nachrichtenverlauf"
            >

                {messages.hasNextPage && (
                    <div className="flex flex-col items-center gap-2">

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={
                                messages.isFetching ||
                                markPending ||
                                form.formState.isSubmitting
                            }
                            onClick={ladeAeltereNachrichten}
                        >
                            {messages.isFetchingNextPage
                                ? 'Wird geladen …'
                                : 'Ältere Nachrichten laden'}
                        </Button>

                        {messages.isFetchNextPageError && (
                            <p role="alert" className="text-xs text-destructive">
                                Ältere Nachrichten konnten nicht geladen werden.
                            </p>
                        )}

                    </div>
                )}

                {nachrichten.map((m) => {
                    const own = m.absender.id === me.data?.id;

                    return (
                        <motion.article
                            initial={{opacity: 0, y: 3}}
                            animate={{opacity: 1, y: 0}}
                            transition={{duration: 0.18}}
                            key={m.id}
                            className={cn(
                                'max-w-[88%] sm:max-w-[78%]',
                                own ? 'ml-auto' : 'mr-auto',
                            )}
                        >
                            <p
                                className={cn(
                                    'mb-1.5 text-[11px] text-muted-foreground',
                                    own && 'text-right',
                                )}
                            >
                                {own ? 'Du' : m.absender.anzeigename}
                            </p>

                            <p
                                className={cn(
                                    'whitespace-pre-wrap break-words rounded-xl px-4 py-3 text-sm',
                                    own
                                        ? 'rounded-br-sm bg-primary text-primary-foreground'
                                        : 'rounded-bl-sm border bg-card',
                                )}
                            >
                                {m.inhalt}
                            </p>

                            <div
                                className={cn(
                                    'mt-1.5 flex items-center gap-1 text-[10px] text-muted-foreground',
                                    own && 'justify-end',
                                )}
                            >
                                <time dateTime={m.gesendetAm}>
                                    {datum(m.gesendetAm, 'dd. MMM · HH:mm')}
                                </time>

                                {own &&
                                    (m.gelesen ? (
                                        <>
                                            <CheckCheck size={13}/>
                                            Gelesen
                                        </>
                                    ) : (
                                        <>
                                            <Check size={13}/>
                                            Gesendet
                                        </>
                                    ))}
                            </div>

                        </motion.article>
                    );
                })}

            </div>

            {messages.isRefetchError &&
                !messages.isFetchNextPageError && (
                    <button
                        type="button"
                        className="p-3 text-xs text-destructive"
                        onClick={() => void messages.refetch()}
                    >
                        Nachrichten konnten nicht aktualisiert werden.
                        Erneut versuchen.
                    </button>
                )}

            {hatUngelesene && markRead.isError && (
                <button
                    type="button"
                    className="p-3 text-xs text-destructive"
                    disabled={
                        markPending ||
                        messages.isFetching ||
                        benutzerId === undefined
                    }
                    onClick={() => {
                        if (benutzerId === undefined) return;

                        letzterLeseversuch.current = leseSnapshot;
                        mark(benutzerId);
                    }}
                >
                    Lesestatus konnte nicht aktualisiert werden.
                    Erneut versuchen.
                </button>
            )}

            <form
                noValidate
                onSubmit={form.handleSubmit(submit)}
                className="shrink-0 border-t p-4"
            >
                <label htmlFor="inhalt" className="sr-only">
                    Nachricht
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">

          <textarea
              id="inhalt"
              rows={2}
              maxLength={2000}
              placeholder="Schreib eine Nachricht …"
              className="field min-h-16 max-h-40 flex-1 resize-y"
              aria-invalid={!!form.formState.errors.inhalt}
              aria-describedby={
                  form.formState.errors.inhalt ||
                  form.formState.errors.root
                      ? 'inhalt-error'
                      : 'inhalt-hint'
              }
              {...form.register('inhalt')}
          />

                    <Button
                        aria-label={
                            form.formState.isSubmitting
                                ? 'Wird gesendet …'
                                : 'Senden'
                        }
                        disabled={
                            form.formState.isSubmitting ||
                            messages.isFetchingNextPage
                        }
                        className="mb-0.5 self-end"
                    >
                        <Send/>

                        <span>
              {form.formState.isSubmitting
                  ? 'Wird gesendet …'
                  : 'Senden'}
            </span>
                    </Button>

                </div>

                {(form.formState.errors.inhalt ||
                    form.formState.errors.root) && (
                    <p
                        id="inhalt-error"
                        role="alert"
                        className="mt-2 text-xs text-destructive"
                    >
                        {form.formState.errors.inhalt?.message ??
                            form.formState.errors.root?.message}
                    </p>
                )}

                <p
                    id="inhalt-hint"
                    className="mt-2 text-xs text-muted-foreground"
                >
                    Nur Text · maximal 2000 Zeichen
                </p>

            </form>
        </div>
    );
}