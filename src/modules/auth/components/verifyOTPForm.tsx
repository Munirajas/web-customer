'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import './styles.css';
import { CTA, Input } from '@hlt/react-component-library';
import { queryKeys } from '@/hooks/queryKeys';
import { useOtpStore } from '@/modules/auth/store/otpStore';
import { completeRegistrationAction } from '../actions/registration';
import { useVerifyOTP, verifyOtpSchema } from '../hooks/useVerifyOTP';

type VerifyOTPFormProps = {
  onLoginSuccess?: () => void;
};

export default function VerifyOtpForm({ onLoginSuccess }: VerifyOTPFormProps) {
  const email = useOtpStore((s) => s.email);
  const session = useOtpStore((s) => s.session);
  const setOtpEmail = useOtpStore((s) => s.setEmail);
  const resetFlow = useOtpStore((s) => s.resetFlow);

  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate: verifyOtp, isPending: isVerifying } = useVerifyOTP();
  const [isRegistering, startRegistration] = useTransition();

  const [otp, setOTP] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [needsRegistration, setNeedsRegistration] = useState(false);
  const [formError, setFormError] = useState('');

  const isPending = isVerifying || isRegistering;

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    if (needsRegistration) {
      if (!firstName.trim()) {
        setFormError('Please enter your first name.');
        return;
      }
      startRegistration(async () => {
        const result = await completeRegistrationAction(
          firstName.trim(),
          lastName.trim() || undefined,
          '', //Phone Number can be added later, should not be requier now
        );
        if (!result.success) {
          setFormError(result.error);
        } else {
          await queryClient.invalidateQueries({ queryKey: queryKeys.session });
          router.refresh();
          onLoginSuccess?.();
        }
      });
      return;
    }

    //Get the session for zustand
    const validation = verifyOtpSchema.safeParse({ email, otp, session });
    if (!validation.success) {
      setFormError(validation.error.issues[0]?.message ?? 'Invalid input');
      return;
    }

    verifyOtp(validation.data, {
      onSuccess: (data) => {
        if (data.isNewUser || !data.isProfileComplete) {
          setNeedsRegistration(true);
        } else {
          onLoginSuccess?.();
        }
      },
      onError: (err) => {
        setFormError(err.message);
      },
    });
  };

  return (
    <div className="">
      <h1
        data-testid="modules-auth-components-verifyotpform--h1--i1"
        className="logoText text-text-secondary"
      >
        {needsRegistration ? 'CREATE ACCOUNT' : 'VERIFY CODE'}
      </h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 mx-auto max-w-md mt"
        data-testid="auth-verifyotp-form"
      >
        <div className="mb-1">
          <Input
            className="w-full"
            label="Email"
            type="email"
            value={email}
            onChange={(
              e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
            ) => setOtpEmail(e.target.value)}
            placeholder="your@email.com"
            disabled={isPending}
            data-testid="auth-verifyotp-form-email"
          />
        </div>

        {!needsRegistration && (
          <div className="mb-1">
            <Input
              className="w-full"
              label="Verification code"
              type="text"
              autocomplete="one-time-code"
              value={otp}
              onChange={(
                e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
              ) => setOTP(e.target.value)}
              placeholder="Enter the code"
              disabled={isPending}
              data-testid="auth-verifyotp-form-otp"
            />
          </div>
        )}

        {needsRegistration && (
          <>
            <p className="text-sm text-gray-500 -mt-1">
              Complete your profile to finish creating your account.
            </p>
            <div className="mb-1">
              <Input
                className="w-full"
                label="First Name"
                type="text"
                value={firstName}
                onChange={(
                  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
                ) => setFirstName(e.target.value)}
                placeholder="First Name"
                disabled={isPending}
                data-testid="auth-verifyotp-form-first_name"
              />

              <Input
                className="w-full"
                label="Last Name"
                type="text"
                value={lastName}
                onChange={(
                  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
                ) => setLastName(e.target.value)}
                placeholder="Last Name"
                disabled={isPending}
                data-testid="auth-verifyotp-form-last_name"
              />
            </div>
          </>
        )}

        {formError ? (
          <div
            className="text-red-400 text-sm"
            data-testid="auth-verifyotp-form-error"
          >
            {formError}
          </div>
        ) : null}

        <div className="flex flex-col gap-2 items-center">
          <CTA
            className="border w-3xs mx-auto inline-block py-2 mb-2 text-white bg-blue-500 hover:bg-blue-700 rounded-sm"
            type="submit"
            disabled={isPending}
            data-testid="auth-verifyotp-form-submit"
          >
            {isPending
              ? needsRegistration
                ? 'Creating account...'
                : 'Verifying...'
              : needsRegistration
                ? 'Create account & sign in'
                : 'Verify & sign in'}
          </CTA>
          <button
            type="button"
            className="text-sm text-blue-400 underline mb-5"
            onClick={() => {
              resetFlow();
              setNeedsRegistration(false);
              setFirstName('');
              setLastName('');
              setFormError('');
            }}
            disabled={isPending}
            data-testid="auth-verifyotp-form-reset"
          >
            Use a different email
          </button>
        </div>
      </form>
    </div>
  );
}
