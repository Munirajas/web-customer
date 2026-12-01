'use client';

import {
  type UseQueryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { ClientError, GraphQLClient } from 'graphql-request';
import { useRouter } from 'next/navigation';
import { GQL_ENDPOINT } from '@/lib/constants';

async function getToken(): Promise<string | null> {
  try {
    const res = await fetch('/api/auth/token');
    if (!res.ok) return null;
    const { accessToken } = (await res.json()) as {
      accessToken: string | null;
    };
    return accessToken;
  } catch {
    return null;
  }
}

export async function tryRefresh(): Promise<string | null> {
  try {
    const res = await fetch('/api/auth/refresh', { method: 'POST' });
    if (!res.ok) return null;
    const { accessToken } = (await res.json()) as {
      accessToken: string | null;
    };
    return accessToken;
  } catch {
    return null;
  }
}

function isAuthError(error: unknown): boolean {
  if (error instanceof ClientError) {
    const code = error.response?.errors?.[0]?.extensions?.code as
      | string
      | undefined;
    return error.response?.status === 401 || code === 'UNAUTHENTICATED';
  }
  return false;
}

async function gqlFetch<TData>(
  query: string,
  variables?: object,
  onExpired?: () => void,
): Promise<TData> {
  let token = await getToken();
  if (!token) {
    token = await tryRefresh();
    if (!token) {
      onExpired?.();
      throw new Error('SESSION_EXPIRED');
    }
  }

  const client = new GraphQLClient(GQL_ENDPOINT, {
    headers: {
      Authorization: `${token}`,
      'Content-Type': 'application/json',
    },
  });

  try {
    return await client.request<TData>(query, variables);
  } catch (error) {
    if (isAuthError(error)) {
      const newToken = await tryRefresh();
      if (!newToken) {
        onExpired?.();
        throw new Error('SESSION_EXPIRED');
      }
      return new GraphQLClient(GQL_ENDPOINT, {
        headers: {
          Authorization: `${newToken}`,
          'Content-Type': 'application/json',
        },
      }).request<TData>(query, variables);
    }
    throw error;
  }
}

export function useAuthQuery<TData, TSelected = TData>(
  queryKey: readonly unknown[],
  query: string,
  variables?: object,
  options?: Omit<
    UseQueryOptions<TData, Error, TSelected>,
    'queryKey' | 'queryFn'
  >,
) {
  const router = useRouter();
  return useQuery<TData, Error, TSelected>({
    queryKey,
    queryFn: () =>
      gqlFetch<TData>(query, variables, () =>
        router.push('/login?reason=your-session-is-expired'),
      ),
    staleTime: 1000 * 60 * 5,
    retry: 1,
    ...options,
  });
}

export function useAuthMutation<TData, TVars extends object = object>(
  mutation: string,
  options?: {
    onSuccess?: (data: TData) => void;
    onError?: (error: Error) => void;
    invalidateKeys?: unknown[][];
  },
) {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation<TData, Error, TVars>({
    mutationFn: (variables: TVars) =>
      gqlFetch<TData>(mutation, variables, () =>
        router.push('/login?reason=expired'),
      ),
    onSuccess: (data) => {
      options?.invalidateKeys?.forEach((key) => {
        queryClient.invalidateQueries({ queryKey: key });
      });
      options?.onSuccess?.(data);
    },
    onError: options?.onError,
  });
}
