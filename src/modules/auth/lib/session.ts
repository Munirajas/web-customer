import 'server-only';

import { cookies } from 'next/headers';
import {
  COOKIE_KEYS,
  COOKIE_OPTIONS,
  GUEST_SESSION,
  REFRESH_COOKIE_OPTIONS,
} from '@/lib/constants';
import { getCurrentUser } from '@/modules/users/lib/getCurrentUser';
import type { SessionPayload, SessionUser } from '@/types/auth.types';

// ── Decode JWT payload
export function decodeToken<T>(token: string): T | null {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(Buffer.from(base64, 'base64').toString('utf-8')) as T;
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string, bufferSeconds = 60): boolean {
  const p = decodeToken<{ exp?: number }>(token);
  if (!p?.exp) return true;
  return p.exp * 1000 < Date.now() + bufferSeconds * 1000;
}

// called after login or token refresh ───────────────
export async function setAuthCookies(payload: SessionPayload): Promise<void> {
  const store = await cookies();
  if (payload.sessionKey) {
    store.set(COOKIE_KEYS.SESSION_KEY, payload.sessionKey, COOKIE_OPTIONS);
  }
  if (payload.refreshToken) {
    store.set(
      COOKIE_KEYS.REFRESH_TOKEN,
      payload.refreshToken,
      REFRESH_COOKIE_OPTIONS,
    );
  }
  if (payload.idToken) {
    store.set(COOKIE_KEYS.ID_TOKEN, payload.idToken, COOKIE_OPTIONS);
  }
  if (payload.cognitoUserId) {
    store.set(COOKIE_KEYS.USER_ID, payload.cognitoUserId, COOKIE_OPTIONS);
  }

  store.set(COOKIE_KEYS.ACCESS_TOKEN, payload.accessToken, COOKIE_OPTIONS);

  store.delete(GUEST_SESSION);
}

// to READ
export async function getAccessToken() {
  return (await cookies()).get(COOKIE_KEYS.ACCESS_TOKEN)?.value;
}
export async function getRefreshToken() {
  return (await cookies()).get(COOKIE_KEYS.REFRESH_TOKEN)?.value;
}
export async function getIdToken() {
  return (await cookies()).get(COOKIE_KEYS.ID_TOKEN)?.value;
}
export async function getUserId() {
  return (await cookies()).get(COOKIE_KEYS.USER_ID)?.value;
}
export async function getSessionKey() {
  return (await cookies()).get(COOKIE_KEYS.SESSION_KEY)?.value;
}

/** User sessionKey if logged in, otherwise guest session. */
export async function getActiveSessionKey(): Promise<string | null> {
  return (await getSessionKey()) ?? (await getGuestSession()) ?? null;
}

// ── Get decoded session user — used by /api/auth/session ─────
export async function getSessionUser(): Promise<SessionUser | null> {
  return await getCurrentUser();
}

// ── CLEAR — called on logout ──────────────────────────────────
export async function clearAuthCookies(): Promise<void> {
  const store = await cookies();
  Object.values(COOKIE_KEYS).forEach((k) => {
    store.delete(k);
  });
  store.delete(GUEST_SESSION);
}

export async function getGuestSession() {
  return (await cookies()).get(GUEST_SESSION)?.value;
}

export async function setGuestSession(sessionId: string): Promise<void> {
  const store = await cookies();
  store.set(GUEST_SESSION, sessionId, COOKIE_OPTIONS);
}
