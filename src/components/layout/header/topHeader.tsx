'use client';
import {
  ClockIcon,
  DarkModeToggle,
  DonateIcon,
  SearchIcon,
  UserAltIcon,
  UsersIcon,
} from '@hlt/react-component-library';
import { formatTime } from '@/modules/funnels/lib/dates';
import type { LocationHoursInfo } from '@/modules/funnels/lib/locationHours';
import type { SessionUser } from '@/types/auth.types';
import GuestHeaderMenu from '../guestHeaderMenu';
import UserHeaderMenu from '../userHeaderMenu';

export default function TopHeaderBar({
  session,
  openHours,
}: {
  session: SessionUser | null;
  openHours: LocationHoursInfo | null;
}) {
  const today = openHours?.hours.filter(
    (oh) =>
      new Date(oh.startAt ?? '').toDateString() === new Date().toDateString(),
  );

  return (
    <div
      data-show-top-actions="true"
      data-type="unlogged"
      className="w-full bg-surface-primary flex flex-col md:flex-row  justify-between items-start"
    >
      <div className="flex sm:flex-cols flex justify-start w-full">
        <div className="p-2.5 flex justify-start items-start gap-2.5">
          <div data-icon="Clock" className="w-6 h-6 relative overflow-hidden">
            <ClockIcon data-testid="components-layout-header-topheader--clockicon--i1" />
          </div>
        </div>
        <div className="p-2.5 flex justify-center items-center gap-2.5">
          <div className="justify-start text-text-primary text-sm font-semibold font-['Mulish']">
            {today?.map((oh) => (
              <div className="uppercase" key={oh.scheduleType}>
                {oh.scheduleType} TODAY {formatTime(oh.startAt ?? '')} {' - '}
                {formatTime(oh.endAt ?? '')}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full flex justify-end items-center gap-6">
        <div className="flex justify-end items-center gap-2">
          <div data-icon="Donate" className="w-6 h-6 relative overflow-hidden">
            <div data-svg-wrapper>
              <DonateIcon data-testid="components-layout-header-topheader--donateicon--i1" />
            </div>
          </div>
          <div className="justify-start text-text-primary text-sm font-semibold font-['Mulish']">
            GIVE
          </div>
        </div>
        <div className="flex justify-center items-center gap-2">
          <div
            data-icon="User Group"
            className="w-6 h-6 relative overflow-hidden"
          >
            <div data-svg-wrapper>
              <UsersIcon data-testid="components-layout-header-topheader--usersicon--i1" />
            </div>
          </div>
          <div className="justify-start text-text-primary text-sm font-semibold font-['Mulish']">
            JOIN
          </div>
        </div>
        <div className="flex justify-center items-center gap-2">
          <div
            data-icon="User Alt"
            className="w-6 h-6 relative overflow-hidden"
          >
            <div data-svg-wrapper>
              <UserAltIcon data-testid="components-layout-header-topheader--useralticon--i1" />
            </div>
          </div>
          <div className="justify-start text-text-primary text-sm font-semibold font-['Mulish'] cursor-pointer">
            {session ? <UserHeaderMenu {...session} /> : <GuestHeaderMenu />}
          </div>
        </div>
        <DarkModeToggle showLabel={false} />
        <div className="p-2.5 border-l border-Border-border-medium-gray flex justify-start items-start gap-2.5">
          <div data-icon="Search" className="w-6 h-6 relative overflow-hidden">
            <div className="w-6 h-6 left-0 top-0 absolute" />
            <div data-svg-wrapper>
              <SearchIcon data-testid="components-layout-header-topheader--searchicon--i1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
