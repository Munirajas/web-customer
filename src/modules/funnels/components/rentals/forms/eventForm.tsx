import { Input, Toggle } from '@hlt/react-component-library';
import DateRangePicker from '@wojtekmaj/react-daterange-picker';
import '@wojtekmaj/react-daterange-picker/dist/DateRangePicker.css';
import 'react-calendar/dist/Calendar.css';
import './CalendarOverrides.css';
import type { ChangeEvent } from 'react';
import type {
  RentalFieldErrors,
  RentalInquiryFormValues,
} from '../rentalInquiryForm';

type EventFormProps = {
  values: Pick<
    RentalInquiryFormValues,
    | 'rentalStartAt'
    | 'rentalEndAt'
    | 'isRentalDateFlexible'
    | 'isAudioVisualServicesRequired'
    | 'totalAttendees'
    | 'eventTitle'
    | 'eventDescription'
    | 'eventSetUpDescription'
    | 'additionalInformation'
  >;
  errors?: RentalFieldErrors;
  availableDates?: string[];
  timezoneLabel?: string | null;
  onChange: (
    field: keyof RentalInquiryFormValues,
    value: string | boolean,
  ) => void;
};

export default function EventForm({
  values,
  errors,
  availableDates = [],
  onChange,
}: EventFormProps) {
  function handleChange(
    field: keyof RentalInquiryFormValues,
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    onChange(field, e.target.value);
  }

  function changeDate(
    field: keyof RentalInquiryFormValues,
    value: string | boolean,
  ) {
    onChange(field, value);
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <p className="text-sm">Prefered Start Date</p>
      <p className="text-sm">Preferred End Date</p>
      <DateRangePicker
        className="col-span-2 col-start-1 border border-gray-400 p-2 rounded-md "
        name="rentalDates"
        calendarProps={{
          tileDisabled: ({ date }) =>
            !availableDates.includes(date.toISOString().split('T')[0]),
        }}
        required
        calendarAriaLabel="Rental preffered dates"
        rangeDivider=" to "
        value={[values.rentalStartAt, values.rentalEndAt]}
        onChange={(e) => {
          if (!e) return null;
          changeDate('rentalStartAt', e[0]?.toISOString() ?? '');
          changeDate('rentalEndAt', e[1]?.toISOString() ?? '');
        }}
      />
      <div data-testid="rentals-event-form-date-flexible">
        <Toggle
          size="sm"
          label="Is Rental Date Flexible"
          checked={values.isRentalDateFlexible}
          onChange={(checked) => onChange('isRentalDateFlexible', checked)}
        />
      </div>
      <div data-testid="rentals-event-form-av-required">
        <Toggle
          size="sm"
          label="Is Audio Visual Services Required"
          checked={values.isAudioVisualServicesRequired}
          onChange={(checked) =>
            onChange('isAudioVisualServicesRequired', checked)
          }
        />
      </div>
      <Input
        type="number"
        required
        name="totalAttendees"
        label="Total Attendance"
        value={values.totalAttendees}
        error={errors?.totalAttendees}
        data-testid="rentals-event-form-total-attendees"
        onChange={(e) => handleChange('totalAttendees', e)}
      />
      <Input
        type="text"
        required
        name="eventTitle"
        label="Event Title"
        value={values.eventTitle}
        error={errors?.eventTitle}
        data-testid="rentals-event-form-title"
        onChange={(e) => handleChange('eventTitle', e)}
      />
      <Input
        type="textarea"
        required
        name="eventDescription"
        label="Event Description"
        value={values.eventDescription}
        error={errors?.eventDescription}
        data-testid="rentals-event-form-description"
        onChange={(e) => handleChange('eventDescription', e)}
      />
      <Input
        className="col-span-2"
        type="textarea"
        name="eventSetUpDescription"
        label="Event Setup Description"
        value={values.eventSetUpDescription}
        error={errors?.eventSetUpDescription}
        data-testid="rentals-event-form-setup-description"
        onChange={(e) => handleChange('eventSetUpDescription', e)}
      />
      <div className="col-span-2">
        <p>
          Is your Event a meeting, dinner, lunch, breakfast, gala, conference?
        </p>
        <Input
          type="textarea"
          name="additionalInformation"
          label="Additional Information"
          value={values.additionalInformation}
          error={errors?.additionalInformation}
          data-testid="rentals-event-form-additional-information"
          onChange={(e) => handleChange('additionalInformation', e)}
        />
      </div>
    </div>
  );
}
