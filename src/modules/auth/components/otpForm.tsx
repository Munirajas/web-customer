'use client';

import { useState } from 'react';
import './styles.css';
import { CTA, Input } from '@hlt/react-component-library';
import { useOtpStore } from '@/modules/auth/store/otpStore';
import { sendOtpSchema, useOTP } from '../hooks/useOTP';

export default function OtpForm() {
  const { mutate: sendOTP, isPending } = useOTP();
  const { setEmail: setOtpEmail, showOtp, setSession } = useOtpStore();

  const [emailInput, setEmailInput] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    const validation = sendOtpSchema.safeParse({ email: emailInput });
    if (!validation.success) {
      setFormError(validation.error.issues[0]?.message ?? 'Invalid input');
      return;
    }

    sendOTP(validation.data, {
      onSuccess: (data) => {
        setOtpEmail(emailInput);
        setSession(data.session);
        showOtp();
      },
      onError: (err) => setFormError(err.message),
    });
  };

  return (
    <div className="">
      <h1
        data-testid="modules-auth-components-otpform--h1--i1"
        className="logoText text-text-secondary"
      >
        SIGN IN
      </h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 mx-auto max-w-md mt"
        data-testid="auth-sendotp-form"
      >
        <div className="mb-1">
          <Input
            label="Email"
            type="email"
            value={emailInput}
            onChange={(
              e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
            ) => setEmailInput(e.target.value)}
            placeholder="your@email.com"
            disabled={isPending}
            data-testid="auth-sendotp-form-email"
            className="w-full"
          />
        </div>

        {formError ? (
          <div
            className="text-red-400 text-sm"
            data-testid="auth-sendotp-form-error"
          >
            {formError}
          </div>
        ) : null}

        <CTA
          className="border w-3xs mx-auto inline-block py-2 mb-5 text-white bg-blue-500 hover:bg-blue-700 rounded-sm"
          type="submit"
          data-testid="auth-sendotp-form-submit"
          disabled={isPending}
        >
          {isPending ? 'Sending...' : 'Send code'}
        </CTA>
      </form>
    </div>
  );
}
