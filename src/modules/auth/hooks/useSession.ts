import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/hooks/queryKeys';
import type { SessionUser } from '@/types/auth.types';

async function fetchSession(): Promise<SessionUser | null> {
  const res = await fetch('/api/auth/session');
  if (!res.ok) return null;
  return res.json() as Promise<SessionUser | null>;
}

const SESSION_REFETCH_INTERVAL = 4 * 60 * 1000; // 4 min — refresh tokens before the 1h expiry

export function useSession() {
  const { data: user = null, isLoading } = useQuery({
    queryKey: queryKeys.session,
    queryFn: fetchSession,
    staleTime: SESSION_REFETCH_INTERVAL,
    refetchInterval: SESSION_REFETCH_INTERVAL,
    refetchIntervalInBackground: false,
    retry: false,
  });

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
  };
}
