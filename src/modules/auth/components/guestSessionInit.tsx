'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { startGuestSession } from '../lib/startGuestSession';

let requested = false;

export default function GuestSessionInit({ enabled }: { enabled: boolean }) {
  const router = useRouter();

  useEffect(() => {
    if (!enabled || requested) return;
    requested = true;
    startGuestSession()
      .then((ok) => {
        if (ok) {
          router.refresh();
          return;
        }
        requested = false;
      })
      .catch(() => {
        requested = false;
      });
  }, [enabled, router]);

  return null;
}
