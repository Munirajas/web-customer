'use client';
import {
  CartIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  DarkModeToggle,
  DonateIcon,
  Drawer,
  TicketIcon,
  UserAltIcon,
  UsersIcon,
} from '@hlt/react-component-library';
import { MenuIcon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { BrandIcon } from '@/components/atoms/brandIcon';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { SessionUser } from '@/types/auth.types';
import GuestHeaderMenu from '../guestHeaderMenu';
import UserHeaderMenu from '../userHeaderMenu';

export default function HeaderMenu({
  session,
}: {
  session: SessionUser | null;
}) {
  const [toggleMenu, setToggleMenu] = useState(false);

  const menuActions: string[] = ['visit', 'learn', 'events', 'theater', 'shop'];
  const isMobile = useMediaQuery('(max-width: 768px)');

  const ticketsBtn = (
    <div className="inline-flex flex-col justify-start items-start">
      <div
        data-hierarchy="Secondary"
        data-icon-left="true"
        data-icon-right="true"
        data-size="Small"
        data-state="Default"
        className="h-10 flex flex-col justify-center items-center gap-2.5"
      >
        <div
          data-icon-left="false"
          data-icon-right="true"
          className="flex-1 px-4 rounded-lg outline outline-2 outline-offset-[-2px] outline-topaz-200 flex flex-col justify-center items-center gap-1"
        >
          <div className="flex-1 md:px-4  md:py-2 rounded-lg inline-flex justify-center items-center gap-2">
            <div className="py-2.5 flex justify-center items-center gap-2.5">
              <div className="justify-center text-text-primary text-sm font-semibold font-['Mulish'] uppercase tracking-widest">
                tickets
              </div>
            </div>
            <div className="flex justify-center items-center">
              <div
                data-icon="Ticket"
                className="w-6 h-6 relative overflow-hidden"
              >
                <div data-svg-wrapper className="text-text-accent">
                  <TicketIcon data-testid="components-layout-header-headermenu--ticketicon--i1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const cartIcon = (
    <div data-property-1="default" className="w-8 h-8 relative">
      <div data-property-1="cart" className="w-8 h-8 left-0 top-0 absolute">
        <div
          data-icon="Cart"
          className="w-6 h-6 left-0 top-[8px] absolute overflow-hidden"
        >
          <div data-svg-wrapper>
            <CartIcon
              data-testid="components-layout-header-headermenu--carticon--i1"
              className="cart"
            />
          </div>
        </div>
        <div className="w-4 h-4 left-[20px] top-0 absolute bg-red-200 dark:bg-red-600 rounded-[50px] inline-flex flex-col justify-center items-center overflow-hidden">
          <div className="text-center justify-center text-white text-[10px] font-semibold font-['Mulish']">
            99
          </div>
        </div>
      </div>
    </div>
  );

  const mobileMenu = (
    <>
      <div className="w-full p-4 flex flex-row items-center justify-between border-b border-gray-200 shadow-sm">
        <BrandIcon />
        {ticketsBtn}
        {cartIcon}
        <MenuIcon
          data-testid="components-layout-header-headermenu--menuicon--i1"
          onClick={() => {
            setToggleMenu(true);
          }}
        />
      </div>
      <Drawer
        data-testid="components-layout-header-headermenu--drawer--i1"
        width="sm"
        className=""
        title=""
        isOpen={toggleMenu}
        onClose={() => setToggleMenu(false)}
      >
        <div className="divide-y divide-gray-200">
          {menuActions.map((action) => (
            <div
              key={action}
              data-state="Default"
              className="flex flex-row justify-between items-start p-4"
            >
              <div
                data-opened="false"
                data-property-1="menu-title"
                data-show-icon="true"
                className="w-full inline-flex flex-col justify-between gap-1"
              >
                <div className="inline-flex justify-between items-center gap-1">
                  <div className="justify-start text-Text-text-primary text-base font-semibold font-['Mulish'] capitalize">
                    <Link href={`${action === 'events' ? 'rentals' : action}`}>
                      {action}
                    </Link>
                  </div>
                  <div data-icon="Chevron Down" className="w-6 h-6">
                    <ChevronRightIcon data-testid="components-layout-header-headermenu--chevronrighticon--i1" />
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="p-4 flex flex-row w-full gap-4">
            <DonateIcon data-testid="components-layout-header-headermenu--donateicon--i1" />
            <span>Give</span>
          </div>
          <div className="p-4 flex flex-row w-full gap-4">
            <UsersIcon data-testid="components-layout-header-headermenu--usersicon--i1" />
            <span>Join</span>
          </div>
          <div className="p-4 flex flex-row w-full gap-4">
            <UserAltIcon data-testid="components-layout-header-headermenu--useralticon--i1" />
            {session ? <UserHeaderMenu {...session} /> : <GuestHeaderMenu />}
          </div>
          <div className="p-4 flex flex-row w-full items-center justify-between">
            <span>Theme</span>
            <DarkModeToggle showLabel={false} />
          </div>
        </div>
      </Drawer>
    </>
  );

  const deskMenu = (
    <div className="w-full px-2.5 py-4 bg-surface-primary border-t border-b border-gray-300 inline-flex justify-between items-center">
      <div className="h-20 px-8 border-r border-gray-300 inline-flex flex-col justify-between items-center">
        <Link
          data-testid="components-layout-header-headermenu--link--home"
          href="/home"
        >
          <BrandIcon />
        </Link>
      </div>
      <div
        data-property-1="menu-actions"
        className="flex justify-start items-start"
      >
        <div
          data-property-1="menu-actions"
          data-show-burger-menu="false"
          data-show-menus="true"
          className="h-14 px-6 bg-Gray-scale-white flex justify-end items-center gap-6"
        >
          <div className="flex justify-end items-center gap-6">
            {menuActions.map((action) => (
              <div
                key={action}
                data-state="Default"
                className="flex justify-start items-start"
              >
                <div
                  data-opened="false"
                  data-property-1="menu-title"
                  data-show-icon="true"
                  className="inline-flex flex-col justify-center items-start gap-1"
                >
                  <div className="inline-flex justify-start items-center gap-1">
                    <div className="justify-start text-Text-text-primary text-base font-semibold font-['Mulish'] capitalize">
                      <Link
                        href={`${action === 'events' ? '/rentals' : `/${action}`}`}
                      >
                        {action}
                      </Link>
                    </div>
                    <div data-icon="Chevron Down" className="w-6 h-6">
                      <ChevronDownIcon data-testid="components-layout-header-headermenu--chevrondownicon--i1" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {ticketsBtn}
          {cartIcon}
        </div>
      </div>
    </div>
  );

  return <>{isMobile ? mobileMenu : deskMenu}</>;
}
