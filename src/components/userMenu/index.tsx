'use client';
import { ChevronRightIcon, Icon } from '@hlt/react-component-library';
import Link from 'next/link';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface ISection {
  name: string;
  path: string;
  icon: string;
}

export default function UserMenu() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  //Load section from configuration or GraphQl

  const sections = [
    { name: 'Dashboard', icon: 'Home', path: '/dashboard' },
    { name: 'Account Details', icon: 'users', path: '/profile' },
    { name: 'Addresses', icon: 'link', path: '/addresses' },
    { name: 'Order History', icon: 'Receipt', path: '/orders' },
  ];

  const mobileMenu = (
    <div className="w-full inline-flex justify-start items-center overflow-auto gap-2">
      {sections.map((s: ISection) => (
        <div
          key={s.name}
          className="w-full text-nowrap px-4 py-2 rounded-[20px] outline outline-1 outline-offset-[-1px] outline-gray-400 flex justify-center items-center gap-2"
        >
          <Link
            data-testid="components-usermenu--link--i1"
            href={s.path}
            className="flex flex-row w-full content-between items-center gap-4"
          >
            <div
              data-icon="Settings"
              className="w-6 h-6 relative overflow-hidden"
            >
              <div data-svg-wrapper>
                <Icon
                  data-testid="components-usermenu--icon--i1"
                  name={s?.icon}
                />
              </div>
            </div>
            <div className="text-center justify-start text-text-primary text-xs font-normal font-['Mulish']">
              {s.name}
            </div>
          </Link>
        </div>
      ))}
    </div>
  );

  const deskMenu = (
    <div className="w-full inline-flex flex-col justify-start items-start gap-2 bg-surface-primary text-text-primary mb-8">
      {sections.map((s: ISection) => (
        <div
          key={s.name}
          className="self-stretch p-4 border-b border-gray-200 inline-flex justify-start items-center gap-4"
        >
          <Link
            data-testid="components-usermenu--link--i2"
            href={s.path}
            className="flex flex-row w-full content-between gap-4"
          >
            <div data-icon="Grid" className="w-6 h-6 relative overflow-hidden">
              <div data-svg-wrapper>
                <Icon
                  data-testid="components-usermenu--icon--i2"
                  name={s?.icon}
                />
              </div>
            </div>
            <div className="flex-1 inline-flex flex-col justify-start items-start gap-1">
              <div className="inline-flex justify-start items-start gap-1">
                <div className="justify-start text-Schemes-On-Surface text-sm font-semibold font-['Mulish']">
                  {s.name}
                </div>
              </div>
            </div>
            <div className="h-4 flex justify-start items-center gap-1">
              <div
                data-icon="Chevron Right"
                className="w-6 h-6 relative overflow-hidden"
              >
                <div className="w-6 h-6 left-0 top-0 absolute" />
                <div
                  data-svg-wrapper
                  className="left-[8.25px] top-[1.50px] absolute"
                >
                  <ChevronRightIcon data-testid="components-usermenu--chevronrighticon--i1" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );

  return <>{isMobile ? mobileMenu : deskMenu}</>;
}
