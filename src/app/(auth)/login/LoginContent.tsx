'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import OtpForm from '@/modules/auth/components/otpForm';
import VerifyOtpForm from '@/modules/auth/components/verifyOTPForm';
import { useOtpStore } from '@/modules/auth/store/otpStore';

export default function LoginContent() {
  const showOtp = useOtpStore((s) => s.otp);
  const resetFlow = useOtpStore((s) => s.resetFlow);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSuccess = async () => {
    resetFlow();
    const from = searchParams.get('from');
    router.replace(from ?? '/profile');
  };

  return showOtp ? (
    <VerifyOtpForm onLoginSuccess={handleSuccess} />
  ) : (
    <OtpForm />
  );
}
