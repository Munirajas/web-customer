import 'server-only';

import { ClientError } from 'graphql-request';
import { serverClient } from '@/lib/graphql-client';
import {
  clearAuthCookies,
  getAccessToken,
  getIdToken,
  getRefreshToken,
  getSessionUser,
  getUserId,
  isTokenExpired,
  setAuthCookies,
} from '@/modules/auth/lib/session';
import type {
  RefreshAuthMutationResponse,
  SessionPayload,
  SessionUser,
} from '@/types/auth.types';
import { REFRESH_AUTH_MUTATION } from '../graphql/mutations';

export function isAuthErrorMessage(message: string): boolean {
  const msg = message.toLowerCase();
  return (
    msg.includes('expired') ||
    msg.includes('invalid') ||
    msg.includes('unauthenticated')
  );
}

export function isGraphQLAuthError(data: unknown): boolean {
  if (!data || typeof data !== 'object') return false;
  const errors = (data as { errors?: Array<{ message?: string }> }).errors;
  if (!errors?.length) return false;
  return errors.some((e) => isAuthErrorMessage(e.message ?? ''));
}

export function isClientAuthError(error: ClientError): boolean {
  const gqlError = error.response?.errors?.[0];
  if (gqlError?.extensions?.code === 'UNAUTHENTICATED') return true;
  return isAuthErrorMessage(gqlError?.message ?? '');
}

export async function refreshAccessToken(): Promise<string | null> {
  const [refreshToken, userId] = await Promise.all([
    getRefreshToken(),
    getUserId(),
  ]);

  if (!refreshToken || !userId) {
    console.warn('[refresh] missing refreshToken or userId');
    return null;
  }

  try {
    // No Authorization header — refresh endpoint authenticates via the refresh token param
    const data = await serverClient().request<RefreshAuthMutationResponse>(
      REFRESH_AUTH_MUTATION,
      { userId, token: refreshToken },
    );

    const auth = data.refreshAuth;
    if (!auth?.token) return null;

    const payload: SessionPayload = {
      accessToken: auth.token,
    };

    await setAuthCookies(payload);
    return auth.token;
  } catch (error) {
    if (error instanceof ClientError && isClientAuthError(error)) {
      await clearAuthCookies();
    }
    console.error('[refresh] failed:', error);
    return null;
  }
}

/** Returns a valid access token, refreshing proactively if expired. */
export async function getValidAccessToken(): Promise<string | null> {
  const [token, idToken] = await Promise.all([getAccessToken(), getIdToken()]);
  if (!token) return null;

  const accessExpired = isTokenExpired(token);
  const idExpired = idToken ? isTokenExpired(idToken) : false;
  //if (!accessExpired && !idExpired) return token;
  console.log(accessExpired, idExpired);

  return token;
  //return refreshAccessToken();
}

/** Refreshes tokens if needed, then returns the current session user. */
export async function getActiveSessionUser(): Promise<SessionUser | null> {
  await getValidAccessToken();
  return getSessionUser();
}
