import { Link } from 'react-router';
import {
    ArrowUpRight,
    MapPin,
    Layers3,
    Code2,
    Database,
    Smartphone,
    Palette,
    Boxes,
    MessageSquare,
} from 'lucide-react';

import type { AnzeigeListe, Anzeigenstatus } from '@/types/api';
import {
    anzeigentypen,
    arbeitsweisen,
    datum,
    kategorieName,
    projektstaende,
} from '@/lib/labels';

import { Avatar } from '@/components/shared/common';
import { TechnologieIcon } from '@/components/shared/TechnologieIcon';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function StatusBadge({ status }: { status: Anzeigenstatus }) {
    return (
        <Badge
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
                status === 'ACTIVE'
                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'bg-muted text-muted-foreground',
            )}
        >
            <span className="size-1.5 rounded-full bg-current" />
            {status === 'ACTIVE' ? 'Aktiv' : 'Geschlossen'}
        </Badge>
    );
}

export function AnzeigeCard({
                                anzeige,
                                name,
                                kontakt = false,
                                children,
                            }: {
    anzeige: AnzeigeListe;
    name?: string;
    kontakt?: boolean;
    children?: React.ReactNode;
}) {
    const Icon =
        (
            {
                BACKEND: Database,
                FRONTEND: Code2,
                FULL_STACK: Boxes,
                MOBILE: Smartphone,
                UI_UX: Palette,
            } as Record<string, typeof Code2>
        )[anzeige.kategorie.name] ?? Layers3;

    return (
        <article className="anzeige-card panel flex h-full min-w-0 flex-col p-3.5 transition-colors duration-200 focus-within:border-primary/60 sm:p-4">

            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

                <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-primary">
                        <Icon size={16} />
                    </span>

                    {kategorieName(anzeige.kategorie.name)}
                </span>

                {anzeige.status === 'CLOSED' || !name ? (
                    <StatusBadge status={anzeige.status} />
                ) : (
                    <span className="rounded-full border border-primary/30 px-2.5 py-1 text-xs font-medium text-primary">
                        {anzeigentypen[anzeige.anzeigentyp]}
                    </span>
                )}

            </div>

            <Link
                to={`/anzeigen/${anzeige.id}`}
                className="group/title rounded-sm"
            >
                <h2 className="text-base leading-snug font-semibold group-hover/title:text-primary">
                    {anzeige.titel}
                </h2>
            </Link>

            <p className="mt-1.5 mb-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {anzeige.beschreibungKurz}
            </p>

            <div className="mb-3 flex flex-wrap gap-1.5">

                {anzeige.technologien.map((t) => (
                    <span
                        key={t.id}
                        className="badge px-2 py-0.5"
                    >
                        {t.name}
                        <TechnologieIcon name={t.name} />
                    </span>
                ))}

            </div>

            <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">

                {anzeige.standort && (
                    <p className="flex items-center gap-1.5">
                        <MapPin size={13} />
                        {anzeige.standort}
                    </p>
                )}

                <div
                    className="flex flex-wrap gap-1.5"
                    aria-label="Arbeitsweisen"
                >
                    {anzeige.arbeitsweisen.map((value) => (
                        <span
                            key={value}
                            className="badge px-2 py-0.5"
                        >
                            {arbeitsweisen[value]}
                        </span>
                    ))}
                </div>

                <p className="flex items-center gap-1.5">
                    <Layers3 size={13} />
                    {projektstaende[anzeige.projektstand]}
                </p>

            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">

                <div className="flex min-w-0 items-center gap-2">

                    {name && <Avatar name={name} />}

                    <div className="min-w-0">

                        {name && (
                            <p className="text-xs font-medium">
                                {name}
                            </p>
                        )}

                        <p className="text-xs text-muted-foreground">
                            {datum(anzeige.erstelltAm)}
                        </p>

                    </div>

                </div>

                <Link
                    aria-label={`${anzeige.titel} öffnen`}
                    to={`/anzeigen/${anzeige.id}`}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-primary transition-colors hover:bg-accent"
                >
                    Details
                    <ArrowUpRight size={14} />
                </Link>

            </div>

            {kontakt && anzeige.status === 'ACTIVE' && (
                <Button
                    asChild
                    size="sm"
                    className="mt-3 w-full"
                >
                    <Link to={`/nachrichten/neu/${anzeige.id}`}>
                        <MessageSquare />
                        Nachricht senden
                    </Link>
                </Button>
            )}

            {children}

        </article>
    );
}