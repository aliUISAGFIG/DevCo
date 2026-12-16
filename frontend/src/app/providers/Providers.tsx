import { useEffect, type ReactNode } from 'react';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { MotionConfig } from 'motion/react';
import { ApiError } from '@/api/client';
import { sitzungSynchronisieren } from '@/api/session';
import { Toaster } from 'sonner';

export const queryClient = new QueryClient({

  defaultOptions: {

    queries: {

      staleTime: 30_000,

      retry: (failureCount, error) => {

        if (
            error instanceof ApiError &&
            error.status >= 400 &&
            error.status < 500
        ) {
          return false;
        }

        return failureCount < 1;
      },

      refetchOnWindowFocus: false,
    },

    mutations: {
      retry: false,
    },
  },
});

export function Providers({
                            children,
                          }: {
  children: ReactNode;
}) {

  // Aktiviert die globale Sitzungsüberwachung.
  useEffect(() => {
    return sitzungSynchronisieren(queryClient);
  }, []);

  return (

      <QueryClientProvider client={queryClient}>

        <MotionConfig reducedMotion="user">

          {children}

          <Toaster
              richColors
              position="bottom-right"
              closeButton
          />

        </MotionConfig>

      </QueryClientProvider>
  );
}