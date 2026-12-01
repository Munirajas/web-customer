'use client';

import { Button } from '@hlt/react-component-library';
import { LogOut } from 'lucide-react';
import Link from 'next/link';
import { useLogout } from '@/modules/auth/hooks/useLogout';
import type { SessionUser } from '@/types/auth.types';

export default function UserHeaderMenu({ email, name }: SessionUser) {
  const { mutate: logout, isPending } = useLogout();

  return (
    <div className="flex flex-row items-center h-5">
      <Link
        data-testid="components-layout-userheadermenu--link--profile"
        href="/profile"
        tabIndex={0}
      >
        <span
          data-testid="components-layout-userheadermenu--span--i1"
          title={email}
        >
          {name}
        </span>
      </Link>
      <Button
        data-testid="components-layout-userheadermenu--button--logout"
        title="LogOut"
        rightIcon={<LogOut />}
        size="xs"
        variant="ghost"
        tabIndex={0}
        onClick={() => !isPending && logout()}
      />
    </div>
  );
}
