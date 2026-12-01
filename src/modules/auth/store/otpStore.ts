import { create } from 'zustand';

interface OtpState {
  otp: boolean;
  email: string;
  session: string;
  setEmail: (email: string) => void;
  setSession: (session: string) => void;
  showOtp: () => void;
  resetFlow: () => void;
}

export const useOtpStore = create<OtpState>((set) => ({
  otp: false,
  email: '',
  session: '',
  setEmail: (email) => set({ email }),
  setSession: (session) => set({ session }),
  showOtp: () => set({ otp: true }),
  resetFlow: () => set({ otp: false, email: '' }),
}));
