import { ClientError } from 'graphql-request';
import { NextResponse } from 'next/server';
import { serverClient } from '@/lib/graphql-client';
import { END_SESSION_MUTATION } from '@/modules/auth/graphql/mutations';
import { clearAuthCookies, getAccessToken } from '@/modules/auth/lib/session';

export async function POST() {
  const token = await getAccessToken();

  // Step 1: Tell BE to invalidate tokens server-side
  // Do this BEFORE clearing cookies so we still have the token
  if (token) {
    try {
      await serverClient(token).request(END_SESSION_MUTATION, {});
    } catch (error) {
      // Log but never block logout — cookies must always be cleared
      if (error instanceof ClientError) {
        console.warn(
          '[logoutAction] endSession failed:',
          error.response?.errors?.[0]?.message,
        );
      }
    }
  }

  await clearAuthCookies();

  return NextResponse.json({ success: true });
}
