'use client';

import { Button } from '@hlt/react-component-library';
import { Calendar } from 'lucide-react';
import { useState } from 'react';
import {
  addVisitDays,
  formatVisitDate,
  parseVisitDate,
  toVisitDate,
  type VisitDate,
} from '../lib/dates';
import InlineCalendar from './InlineCalendar';

type FunnelDateProps = {
  value?: VisitDate | null;
  onChange: (date: VisitDate) => void;
  onNext: () => void;
};

export default function FunnelDate({
  value,
  onChange,
  onNext,
}: FunnelDateProps) {
  const [openCalendar, setOpenCalendar] = useState(false);

  function selectDate(next: VisitDate) {
    onChange(next);
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2">
        <Button
          data-testid="modules-funnels-components-funneldate--button--i1"
          variant="ctaAccent"
          className="rounded-full uppercase w-full"
          onClick={() => selectDate(formatVisitDate(new Date()))}
          size="md"
        >
          TODAY
        </Button>
        <Button
          data-testid="modules-funnels-components-funneldate--button--i2"
          variant="ctaAccent"
          className="rounded-full uppercase w-full"
          size="md"
          onClick={() =>
            selectDate(addVisitDays(formatVisitDate(new Date()), 1))
          }
        >
          TOMORROW
        </Button>
        <Button
          data-testid="modules-funnels-components-funneldate--button--i3"
          variant="ctaAccent"
          className="rounded-full uppercase w-full"
          size="md"
          rightIcon={<Calendar />}
          onClick={() => setOpenCalendar((open) => !open)}
        >
          LATER
        </Button>
      </div>

      {openCalendar && value && (
        <InlineCalendar
          value={parseVisitDate(value)}
          onChange={(date) => selectDate(toVisitDate(date))}
        />
      )}

      <div className="py-4 self-stretch justify-start text-text-secondary text-xs font-normal font-['Mulish']">
        Ticket is valid for a single entry on the selected date.
      </div>

      <Button
        data-testid="modules-funnels-components-funneldate--button--i4"
        onClick={onNext}
        variant="ctaAccent"
        size="md"
        fullWidth
        disabled={!value}
      >
        Next
      </Button>
    </div>
  );
}
