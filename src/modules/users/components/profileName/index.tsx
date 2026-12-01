'use client';

import { userDisplayName } from '@/modules/users/lib/userDisplayName';
import type { SessionUser } from '@/types/auth.types';

interface ILogout {
  sessionData?: null;
  user: SessionUser | null;
}

export default function UserProfile(props: ILogout) {
  const { user } = props;

  return (
    <div>
      <div className="text-center justify-center text-gray-900 text-xl font-semibold font-['Muli']">
        Welcome {userDisplayName(user) || 'User'}{' '}
      </div>
    </div>
  );
}
