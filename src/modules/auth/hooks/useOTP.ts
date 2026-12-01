'use client';

import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { sendOtpAction } from '../actions/otp';

export const sendOtpSchema = z.object({
  email: z.email('Invalid email address'),
});

export type SendOtpInput = z.infer<typeof sendOtpSchema>;

export function useOTP() {
  return useMutation({
    mutationFn: async (variables: SendOtpInput) => {
      const result = await sendOtpAction(variables.email);
      if (!result.success) throw new Error(result.error);
      return result;
    },
  });
}
