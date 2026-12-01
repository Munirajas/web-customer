'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { queryKeys } from '@/hooks/queryKeys';
import type { SessionUser } from '@/types/auth.types';

export const verifyOtpSchema = z.object({
  email: z.email('Invalid email address'),
  otp: z.string().trim().min(4, 'Enter the code from your email'),
  session: z.string().trim().min(4, 'Session not set'),
});

export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;

type VerifyOtpResponse = {
  success: boolean;
  isNewUser: boolean;
  isProfileComplete: boolean;
  user: SessionUser | null;
  error?: string;
};

async function callVerifyOtp(
  email: string,
  otp: string,
  session: string,
): Promise<VerifyOtpResponse> {
  const res = await fetch('/api/auth/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp, session }),
  });

  const json = (await res.json()) as VerifyOtpResponse;

  if (!res.ok) {
    throw new Error(json.error ?? 'Verification failed');
  }

  return json;
}

export function useVerifyOTP() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variables: VerifyOtpInput) =>
      callVerifyOtp(variables.email, variables.otp, variables.session),
    onSuccess: (data) => {
      // New users must complete registration first — calling router.refresh()
      // here would cause GuestHeaderMenu → UserHeaderMenu swap, closing the modal.
      if (data.isNewUser || !data.isProfileComplete) return;

      queryClient.setQueryData(queryKeys.session, data.user);
      router.refresh();
    },
  });
}
