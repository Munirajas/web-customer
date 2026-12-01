import { ClientError } from 'graphql-request';
import { NextResponse } from 'next/server';
import { serverClient } from '@/lib/graphql-client';
import { VERIFY_OTP_MUTATION } from '@/modules/auth/graphql/mutations';
import {
  getGuestSession,
  getSessionUser,
  setAuthCookies,
} from '@/modules/auth/lib/session';
import type { SessionPayload } from '@/types/auth.types';

export async function POST(req: Request) {
  const { email, otp, session } = (await req.json()) as {
    email: string;
    otp: string;
    session: string;
  };

  if (!email || !otp || !session) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  try {
    const guestSessionKey = await getGuestSession();
    const data = await serverClient().request<{ verifyOtp: SessionPayload }>(
      VERIFY_OTP_MUTATION,
      {
        email,
        otp,
        session,
        guestSessionKey: guestSessionKey ?? null,
      },
    );

    if (data.verifyOtp.status?.toLowerCase() !== 'success') {
      return NextResponse.json(
        { error: data.verifyOtp.message ?? 'Verification failed' },
        { status: 401 },
      );
    }

    await setAuthCookies(data.verifyOtp);
    const user = await getSessionUser();

    return NextResponse.json({
      success: true,
      isNewUser: data.verifyOtp.isNewUser,
      isProfileComplete: data.verifyOtp.isProfileComplete,
      user,
    });
  } catch (err) {
    if (err instanceof ClientError) {
      const gqlError = err.response.errors?.[0];
      if (gqlError?.extensions?.code === 'REGISTRATION_REQUIRED') {
        return NextResponse.json(
          { error: 'REGISTRATION_REQUIRED' },
          { status: 422 },
        );
      }
      return NextResponse.json(
        { error: gqlError?.message ?? 'Login failed' },
        { status: 401 },
      );
    }
    console.error('[verify-otp route]', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
