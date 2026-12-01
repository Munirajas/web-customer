'use server';

import { ClientError } from 'graphql-request';
import { serverClient } from '@/lib/graphql-client';
import type { ActionResult } from '@/types/auth.types';
import { SEND_OTP_MUTATION } from '../graphql/mutations';

export async function sendOtpAction(email: string): Promise<ActionResult> {
  if (!email) return { success: false, error: 'Missing email' };

  try {
    const data = await serverClient().request<{
      sendOtp: { status: string; message: string; session: string };
    }>(SEND_OTP_MUTATION, { email });

    if (data.sendOtp?.status.toLowerCase() !== 'success') {
      return { success: false, error: 'Could not send verification code' };
    }

    return { success: true, data: undefined, session: data.sendOtp?.session };
  } catch (err) {
    const message =
      err instanceof ClientError
        ? (err.response.errors?.[0]?.message ?? 'Send OTP failed')
        : 'Internal error';
    return { success: false, error: message };
  }
}
