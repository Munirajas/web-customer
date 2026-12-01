import clsx from 'clsx';
import Image from 'next/image';
import { ActionHeader } from '@/components/atoms/ActionHeader';
import UserMenu from '@/components/userMenu';
import { verifySession } from '@/lib/dal';
import TicketsBar from '@/modules/tickets/components/TicketsBar';
import { bodoni } from '../fonts';

export default async function PrivateLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { user } = await verifySession();

  return (
    <div className="mx-auto max-w-7xl content-between flex-grow">
      <div className="flex w-full justify-between h-40 p-4 text-text-secondary bg-surface-primary">
        <div
          className={clsx(
            bodoni.className,
            ` text-4xl content-center font-semibold text-text-primary hidden md:block`,
          )}
        >
          My Account
        </div>
        <div className="content-center flex flex-row gap-4">
          <div className="self-center">
            <div className="text-xl font-bold">{user?.name}</div>
            <div className="text-sm">{user?.email}</div>
          </div>
          <div className="self-center bg-surface-secondary rounded-full">
            <Image
              data-testid="app-protected-layout--image--i1"
              width={120}
              height={120}
              src={'https://placehold.co/120x120/000000/FFFFFF/png'}
              alt="usr"
              className="rounded-full"
            ></Image>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-8 ">
        <div className="md:basis-1/3 flex flex-col gap-4">
          <UserMenu />
          <TicketsBar>
            <ActionHeader>My Tickets</ActionHeader>
          </TicketsBar>
        </div>
        <div className="w-full md:basis-2/3 min-h-full bg-surface-primary text-text-primary">
          {children}
        </div>
      </div>
    </div>
  );
}
