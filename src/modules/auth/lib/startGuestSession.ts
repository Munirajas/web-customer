'use server';
import { cookies } from 'next/headers';
import { COOKIE_KEYS, GUEST_SESSION } from '@/lib/constants';
import { createGuestSessionId } from './createGuestSession';
import { setGuestSession } from './session';

export async function startGuestSession(): Promise<boolean> {
  const cookieStore = await cookies();

  if (cookieStore.get(GUEST_SESSION)?.value) return true;

  if (cookieStore.get(COOKIE_KEYS.ACCESS_TOKEN)?.value) return false;

  const sessionId = await createGuestSessionId();
  if (!sessionId) return false;

  await setGuestSession(sessionId);
  return true;
}
