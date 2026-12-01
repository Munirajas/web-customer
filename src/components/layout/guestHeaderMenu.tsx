'use client';
import { Modal } from '@hlt/react-component-library';
import { useState } from 'react';
import OtpForm from '@/modules/auth/components/otpForm';
import VerifyOtpForm from '@/modules/auth/components/verifyOTPForm';
import { useOtpStore } from '@/modules/auth/store/otpStore';

export default function GuestHeaderMenu() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showOtp = useOtpStore((state) => state.otp);
  const resetOtpFlow = useOtpStore((state) => state.resetFlow);

  const closeModal = () => {
    setIsModalOpen(false);
    resetOtpFlow();
  };

  return (
    <>
      <div className="flex flex-row justify-between cursor-pointer relative">
        <div className="flex flex-row items-center h-5 uppercase">
          <button
            className="uppercase text-md"
            type="button"
            data-testid="header-login-btn"
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.stopPropagation();
              setIsModalOpen(true);
            }}
          >
            Login
          </button>
        </div>
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        size="sm"
        data-testid="header-modal-otp"
      >
        {showOtp ? <VerifyOtpForm onLoginSuccess={closeModal} /> : <OtpForm />}
      </Modal>
    </>
  );
}
