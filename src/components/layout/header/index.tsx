import { getSessionUser } from '@/modules/auth/lib/session';
import './styles.css';
import type { LocationHoursInfo } from '@/modules/funnels/lib/locationHours';
import HeaderMenu from './headerMenu';
import TopHeaderBar from './topHeader';

type HeaderProps = {
  hours?: LocationHoursInfo | null;
};

export async function Header({ hours = null }: HeaderProps) {
  const session = await getSessionUser();
  return (
    <div className="inline-flex flex-col justify-start items-start w-full">
      <div
        data-show-top-header="true"
        className="w-full flex flex-col justify-start items-start"
      >
        <div className="hidden md:block w-full">
          <TopHeaderBar session={session} openHours={hours} />
        </div>
        <HeaderMenu session={session} />
      </div>
    </div>
  );
}
