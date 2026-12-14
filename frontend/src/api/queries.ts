import {useInfiniteQuery, useQuery} from '@tanstack/react-query';
import {api} from './endpoints';

export const useMe = () =>
    useQuery({
        queryKey: ['session'],
        queryFn: api.me,
        retry: false,
        staleTime: 60_000,
    });

export const useCategories = () =>
    useQuery({
        queryKey: ['kategorien'],
        queryFn: api.categories,
        staleTime: 300_000,
    });

export const useTechnologies = () =>
    useQuery({
        queryKey: ['technologien'],
        queryFn: api.technologies,
        staleTime: 300_000,
    });

export const useAnzeige = (id: number) =>
    useQuery({
        queryKey: ['anzeigen', 'detail', id],
        queryFn: () => api.anzeige(id),
        enabled: Number.isFinite(id),
        retry: false,
    });

export const useConversations = (enabled = true) =>
    useQuery({
        queryKey: ['unterhaltungen'],
        queryFn: api.conversations,
        enabled,
    });

// Seite 0 enthält die neuesten Nachrichten,
// weitere Seiten enthalten ältere Nachrichten.
export const useMessages = (id: number, enabled: boolean) =>
    useInfiniteQuery({
        queryKey: ['nachrichten', id],

        queryFn: ({pageParam}) =>
            api.messages(id, pageParam),

        initialPageParam: 0,

        getNextPageParam: (lastPage) =>
            lastPage.page + 1 < lastPage.totalPages
                ? lastPage.page + 1
                : undefined,

        enabled,

        staleTime: 0,

        refetchOnMount: 'always',
    });