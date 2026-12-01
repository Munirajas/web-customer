import { formatTime } from '@/modules/funnels/lib/dates';
import type { LocationHoursInfo } from '@/modules/funnels/lib/locationHours';

type HoursOfOperationProps = {
  info: LocationHoursInfo | null;
};

export default function HoursOfOperation({ info }: HoursOfOperationProps) {
  if (!info) {
    return (
      <p
        className="text-sm text-gray-500"
        data-testid="footer-hours-unavailable"
      >
        Hours currently unavailable.
      </p>
    );
  }

  const today = info.hours.filter(
    (oh) =>
      new Date(oh.startAt ?? '').toDateString() === new Date().toDateString(),
  );

  return (
    <div data-testid="footer-hours-of-operation" className="space-y-2">
      <p className="text-md font-bold uppercase">Museum Hours</p>
      {today.length === 0 ? (
        <p className="text-sm" data-testid="footer-hours-empty">
          Check back soon for todays hours.
        </p>
      ) : (
        <ul className="text-sm leading-7" data-testid="footer-hours-list">
          {today.map((row) => (
            <li
              key={`${row.scheduleType}-${row.startAt}-${row.endAt}`}
              data-testid="footer-hours-row"
            >
              <span className="font-medium">{row.scheduleType ?? ''}</span>
              {': '}
              {formatTime(row.startAt ?? '-')} – {formatTime(row.endAt ?? '')}{' '}
              {info.timezone}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
