import 'server-only';

import { redirect } from 'next/navigation';
import { cache } from 'react';
import { getActiveSessionUser } from '@/modules/auth/lib/refresh';

export const verifySession = cache(async () => {
  const user = await getActiveSessionUser();

  if (!user) {
    redirect('/home');
  }

  return { isAuth: true as const, userId: user.userId, user };
});
