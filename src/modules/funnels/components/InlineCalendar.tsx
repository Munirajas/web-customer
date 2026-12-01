'use client';

import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { startOfDay } from '../lib/dates';

type InlineCalendarProps = {
  value: Date;
  onChange: (date: Date) => void;
};

function selectedDate(nextValue: unknown): Date | null {
  const candidate = Array.isArray(nextValue) ? nextValue[0] : nextValue;
  return candidate instanceof Date ? startOfDay(candidate) : null;
}

export default function InlineCalendar({
  value,
  onChange,
}: InlineCalendarProps) {
  return (
    <div className="w-full py-2 sm:p-4 flex justify-center overflow-x-auto">
      <Calendar
        className="!w-full max-w-full text-text-secondary"
        tileClassName="text-text-secondary p-1 sm:p-4 border border-gray-400"
        onChange={(nextValue) => {
          const date = selectedDate(nextValue);
          if (date) onChange(date);
        }}
        minDate={startOfDay()}
        value={startOfDay(value)}
        locale="en-US"
        selectRange={false}
      />
    </div>
  );
}
