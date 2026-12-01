import { QueryClient } from '@tanstack/react-query';
import { cache } from 'react';

/**
 * One QueryClient per server request (React cache() memoizes per request).
 * Used to prefetch queries in Server Components and then dehydrate them
 * for the client via HydrationBoundary.
 */
export const getQueryClient = cache(
  () =>
    new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 1000 * 60 * 5,
        },
      },
    }),
);
