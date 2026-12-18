import {
    Fragment,
    useCallback,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
} from 'react';

import { Link } from 'react-router';

import {
    useMutation,
    useQuery,
    useQueryClient,
} from '@tanstack/react-query';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
    ArrowUpRight,
    Check,
    CheckCheck,
    LoaderCircle,
    Send,
} from 'lucide-react';

import { motion } from 'motion/react';
import { api } from '@/api/endpoints';
import { useConversations, useMe, useMessages } from '@/api/queries';
import { ApiError } from '@/api/client';
import { nachrichtSchema } from '@/lib/validation';
import { applyFormError } from '@/lib/form-errors';
import { datum } from '@/lib/labels';
import { cn } from '@/lib/utils';
import { Avatar, ErrorState, Skeleton } from '@/components/shared/common';
import { Button } from '@/components/ui/button';

import type {
    Nachricht,
    UnterhaltungVorschau,
} from '@/types/api';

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

    const verlaufAnfang = useRef<HTMLDivElement>(null);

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
        !!me.data &&
        access.isSuccess &&
        !access.isFetching,
    );

    const inbox = useConversations(
        !!me.data && access.isSuccess,
    );

    const nachrichten = useMemo(() => {

        const eindeutig = new Map<number, Nachricht>();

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

    // حفظ موقعیت اسکرول بعد از اضافه شدن پیام‌های قدیمی.
    useLayoutEffect(() => {

        const element = verlauf.current;

        if (!element || nachrichten.length === 0) return;

        if (scrollAnker.current) {

            if (!messages.isFetching) {

                const { oben, hoehe } = scrollAnker.current;

                element.scrollTop = Math.max(
                    0,
                    oben + element.scrollHeight - hoehe,
                );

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
        messages.isFetching,
        messages.isFetchingNextPage,
        messages.isFetchNextPageError,
        access.isFetching,
        messages.isPending,
    ]);

    const form = useForm<{ inhalt: string }>({
        resolver: zodResolver(nachrichtSchema),
        defaultValues: { inhalt: '' },
    });

    const zugriffVerweigert =
        messages.error instanceof ApiError &&
        [401, 403, 404].includes(messages.error.status);

    // بررسی می‌کنیم که آیا امکان دریافت صفحه قدیمی‌تر وجود دارد.
    const darfAeltereLaden =
        !!me.data &&
        !me.error &&
        access.isSuccess &&
        !access.isFetching &&
        !zugriffVerweigert &&
        !!messages.hasNextPage &&
        !messages.isFetching &&
        !markPending &&
        !form.formState.isSubmitting;

    const fetchNextPage = messages.fetchNextPage;

    const ladeAeltereNachrichten = useCallback(() => {

        const element = verlauf.current;

        if (
            !darfAeltereLaden ||
            !element ||
            scrollAnker.current
        ) {
            return;
        }

        // موقعیت فعلی قبل از اضافه شدن پیام‌های قدیمی ذخیره می‌شود.
        scrollAnker.current = {
            oben: element.scrollTop,
            hoehe: element.scrollHeight,
        };

        void fetchNextPage({
            cancelRefetch: false,
        });

    }, [
        darfAeltereLaden,
        fetchNextPage,
    ]);

    // بارگذاری خودکار پیام‌های قدیمی هنگام رسیدن به بالای چت.
    useEffect(() => {

        const element = verlauf.current;

        const anfang = verlaufAnfang.current;

        if (
            !element ||
            !anfang ||
            !darfAeltereLaden ||
            messages.isFetchNextPageError
        ) {
            return;
        }

        let aktiv = true;

        const observer = new IntersectionObserver(

            (entries) => {

                if (
                    aktiv &&
                    entries.some((entry) => entry.isIntersecting)
                ) {
                    ladeAeltereNachrichten();
                }

            },

            {
                root: element,
                rootMargin: '80px 0px 0px 0px',
            },

        );

        observer.observe(anfang);

        return () => {
            aktiv = false;
            observer.disconnect();
        };

    }, [
        darfAeltereLaden,
        messages.isFetchNextPageError,
        ladeAeltereNachrichten,
    ]);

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

        } catch (e) {

            applyFormError(e, form.setError);

        }
    }

    if (
        me.error ||
        access.error ||
        zugriffVerweigert ||
        (messages.error && !messages.data)
    ) {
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
    }

    if (!me.isPending && !me.data) {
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
    }

    if (
        me.isPending ||
        access.isPending ||
        access.isFetching ||
        messages.isPending
    ) {
        return (
            <div className="w-full overflow-y-auto p-5">
                <Skeleton />
            </div>
        );
    }

    return (
        <div className="flex min-h-0 min-w-0 w-full flex-1 flex-col">

            <header className="flex shrink-0 flex-wrap items-center gap-3 border-b bg-card p-3 sm:px-5 sm:py-4">

                {preview && (
                    <>

                        <Avatar name={preview.anderePerson.anzeigename} />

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
                            Anzeige ansehen

                            <ArrowUpRight size={17} />
                        </Link>

                    </>
                )}

            </header>

            <div
                ref={verlauf}
                tabIndex={0}
                role="region"
                aria-label="Nachrichtenverlauf"
                className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain [overflow-anchor:none] bg-background/50 px-3 py-5 sm:px-6 lg:px-8"
                onScroll={(event) => {

                    const element = event.currentTarget;

                    naheAmEnde.current =
                        element.scrollHeight -
                        element.scrollTop -
                        element.clientHeight < 80;

                }}
            >

                {/* نشانگر نامرئی برای بارگذاری خودکار پیام‌های قدیمی. */}
                {messages.hasNextPage && (
                    <div
                        ref={verlaufAnfang}
                        aria-hidden="true"
                        className="h-px shrink-0"
                    />
                )}

                {/* فقط هنگام بارگذاری پیام‌های قدیمی نمایش داده می‌شود. */}
                {messages.isFetchingNextPage && (

                    <p
                        role="status"
                        className="flex shrink-0 items-center justify-center gap-2 text-xs text-muted-foreground"
                    >

                        <LoaderCircle
                            size={16}
                            aria-hidden="true"
                            className="motion-safe:animate-spin"
                        />

                        Wird geladen …

                    </p>
                )}

                {messages.isFetchNextPageError &&
                    !messages.isFetchingNextPage && (

                        <div className="flex shrink-0 flex-col items-center gap-2">

                            <p
                                role="alert"
                                className="text-xs text-destructive"
                            >
                                Ältere Nachrichten konnten nicht geladen werden.
                            </p>

                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={!darfAeltereLaden}
                                onClick={ladeAeltereNachrichten}
                            >
                                Laden erneut versuchen
                            </Button>

                        </div>

                    )}

                {nachrichten.map((m, index) => {

                    const own = m.absender.id === me.data?.id;

                    const tag = datum(
                        m.gesendetAm,
                        'yyyy-MM-dd',
                    );

                    const vorher = nachrichten[index - 1];

                    const neuerTag =
                        !vorher ||
                        datum(vorher.gesendetAm, 'yyyy-MM-dd') !== tag;

                    const lesestatus =
                        m.gelesen ? 'Gelesen' : 'Gesendet';

                    return (
                        <Fragment key={m.id}>

                            {neuerTag && (

                                <div className="flex shrink-0 justify-center">

                                    <time
                                        dateTime={tag}
                                        className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
                                    >
                                        {datum(m.gesendetAm, 'dd. MMMM yyyy')}
                                    </time>

                                </div>

                            )}

                            <motion.article
                                initial={{ opacity: 0, y: 3 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.18 }}
                                className={cn(
                                    'flex w-full min-w-0 shrink-0 items-start gap-2 sm:gap-3',
                                    own && 'flex-row-reverse',
                                )}
                            >

                                <Avatar name={m.absender.anzeigename} />

                                <div className="min-w-0 max-w-[80%] sm:max-w-[74%]">

                                    <div
                                        className={cn(
                                            'mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground',
                                            own && 'justify-end',
                                        )}
                                    >

                    <span className="font-medium text-foreground">
                      {own
                          ? 'Du'
                          : m.absender.anzeigename}
                    </span>

                                        <time dateTime={m.gesendetAm}>
                                            {datum(m.gesendetAm, 'HH:mm')}
                                        </time>

                                    </div>

                                    {/* متن پیام و وضعیت ارسال داخل یک حباب قرار دارند. */}
                                    <div
                                        className={cn(
                                            'rounded-xl px-4 py-3 text-sm text-foreground',
                                            own
                                                ? 'rounded-tr-sm bg-accent'
                                                : 'rounded-tl-sm bg-muted',
                                        )}
                                    >

                                        <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                                            {m.inhalt}
                                        </p>

                                        {/* تیک‌ها فقط برای پیام‌های خود کاربر نمایش داده می‌شوند. */}
                                        {own && (

                                            <span
                                                role="img"
                                                aria-label={lesestatus}
                                                title={lesestatus}
                                                className={cn(
                                                    'mt-1 flex justify-end',
                                                    m.gelesen
                                                        ? 'text-blue-600 dark:text-blue-400'
                                                        : 'text-muted-foreground',
                                                )}
                                            >

                        {m.gelesen ? (

                            <CheckCheck
                                size={16}
                                aria-hidden="true"
                            />

                        ) : (

                            <Check
                                size={16}
                                aria-hidden="true"
                            />

                        )}

                      </span>

                                        )}

                                    </div>

                                </div>

                            </motion.article>

                        </Fragment>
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
                className="shrink-0 border-t bg-card p-3 sm:p-4"
            >

                <label
                    htmlFor="inhalt"
                    className="sr-only"
                >
                    Nachricht
                </label>

                <div className="flex min-w-0 items-end gap-2 sm:gap-3">

          <textarea
              id="inhalt"
              rows={2}
              maxLength={2000}
              placeholder="Schreib eine Nachricht …"
              className="field min-h-11 max-h-32 flex-1 resize-none"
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

                        <Send />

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