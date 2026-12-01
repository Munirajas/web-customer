'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { queryKeys } from '@/hooks/queryKeys';
import { useOtpStore } from '@/modules/auth/store/otpStore';

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const resetOtpFlow = useOtpStore((s) => s.resetFlow);

  return useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });

      if (!res.ok) {
        throw new Error('Log out failed');
      }
    },
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.session, null);
      queryClient.removeQueries({ queryKey: queryKeys.session });
      resetOtpFlow();
      router.refresh();
    },
  });
}
