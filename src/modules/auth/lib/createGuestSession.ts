import { serverClient } from '@/lib/graphql-client';
import type { GuestSessionResponse } from '@/types/auth.types';
import { START_GUEST_SESSION_MUTATION } from '../graphql/mutations';

export async function createGuestSessionId(): Promise<string | null> {
  try {
    const data = await serverClient().request<{
      startSession: GuestSessionResponse;
    }>(START_GUEST_SESSION_MUTATION, {
      type: 'GUEST',
      queryString: '?q=start-guest-session',
    });

    if (data.startSession.success && data.startSession.data) {
      return data.startSession.data;
    }

    console.error(
      '[createGuestSession] failed:',
      data.startSession.message ?? 'unknown error',
    );
    return null;
  } catch (error) {
    console.error('[createGuestSession] failed:', error);
    return null;
  }
}
