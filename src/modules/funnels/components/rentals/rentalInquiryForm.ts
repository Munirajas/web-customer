import type { CustomerFunnelAmenity } from '@/types/amenities';
import { getAmenityScheduleDates } from '@/types/amenities';
import type { CreateRentalInquiryInput } from '../../funnel.actions';

export type RentalInquiryFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  referredBy: string;
  clientCustomerId: string;
  companyName: string;
  companyPhone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  country: string;
  state: string;
  zipCode: string;
  companyWebsite: string;
  rentalStartAt: string;
  rentalEndAt: string;
  isRentalDateFlexible: boolean;
  isAudioVisualServicesRequired: boolean;
  totalAttendees: string;
  eventTitle: string;
  eventDescription: string;
  eventSetUpDescription: string;
  additionalInformation: string;
  timezone: string;
  amenityId: number;
};

export type RentalFieldErrors = Partial<
  Record<keyof RentalInquiryFormValues, string>
>;

export function getClientTimezone(): string {
  try {
    return (
      Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York'
    );
  } catch {
    return 'America/New_York';
  }
}

export const INITIAL_RENTAL_INQUIRY_VALUES: RentalInquiryFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  referredBy: '',
  clientCustomerId: '',
  companyName: '',
  companyPhone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  country: '',
  state: '',
  zipCode: '',
  companyWebsite: '',
  rentalStartAt: '',
  rentalEndAt: '',
  isRentalDateFlexible: false,
  isAudioVisualServicesRequired: false,
  totalAttendees: '',
  eventTitle: '',
  eventDescription: '',
  eventSetUpDescription: '',
  additionalInformation: '',
  timezone: 'America/New_York',
  amenityId: 0,
};

function required(value: string, label: string): string | null {
  if (!value.trim()) return `${label} is required`;
  return null;
}

export function validateContactStep(
  values: RentalInquiryFormValues,
): RentalFieldErrors {
  const errors: RentalFieldErrors = {};
  const firstName = required(values.firstName, 'First name');
  const lastName = required(values.lastName, 'Last name');
  const email = required(values.email, 'Email');
  const phone = required(values.phone, 'Phone');
  if (firstName) errors.firstName = firstName;
  if (lastName) errors.lastName = lastName;
  if (email) errors.email = email;
  if (phone) errors.phone = phone;
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email';
  }
  return errors;
}

export function validateOrganizationStep(
  values: RentalInquiryFormValues,
): RentalFieldErrors {
  const errors: RentalFieldErrors = {};
  const companyName = required(values.companyName, 'Company name');
  const addressLine1 = required(values.addressLine1, 'Address');
  const city = required(values.city, 'City');
  const country = required(values.country, 'Country');
  const zipCode = required(values.zipCode, 'Postal code');
  if (companyName) errors.companyName = companyName;
  if (addressLine1) errors.addressLine1 = addressLine1;
  if (city) errors.city = city;
  if (country) errors.country = country;
  if (zipCode) errors.zipCode = zipCode;
  return errors;
}

function toDateOnly(value: string): string {
  return value.includes('T') ? value.split('T')[0] : value;
}

export function getAvailableDateOptions(
  amenity?: CustomerFunnelAmenity | null,
  extraDates: string[] = [],
): string[] {
  const dates = new Set<string>();
  if (amenity) {
    for (const slot of getAmenityScheduleDates(amenity)) {
      if (!slot.startDateTime) continue;
      const day = toDateOnly(slot.startDateTime);
      if (day) dates.add(day);
    }
  }
  for (const day of extraDates) {
    const normalized = toDateOnly(day);
    if (normalized) dates.add(normalized);
  }
  return [...dates].sort();
}

export function validateSpaceStep(
  values: RentalInquiryFormValues,
): RentalFieldErrors {
  if (!values.amenityId) {
    return { amenityId: 'Please select a space' };
  }
  return {};
}

export function validateEventStep(
  values: RentalInquiryFormValues,
  amenity?: CustomerFunnelAmenity | null,
  availableDates: string[] = [],
): RentalFieldErrors {
  const errors: RentalFieldErrors = {};
  const rentalStartAt = required(values.rentalStartAt, 'Start date');
  const rentalEndAt = required(values.rentalEndAt, 'End date');
  const totalAttendees = required(values.totalAttendees, 'Total attendance');
  const eventTitle = required(values.eventTitle, 'Event title');
  const eventDescription = required(
    values.eventDescription,
    'Event description',
  );

  if (rentalStartAt) errors.rentalStartAt = rentalStartAt;
  if (rentalEndAt) errors.rentalEndAt = rentalEndAt;
  if (totalAttendees) errors.totalAttendees = totalAttendees;
  if (eventTitle) errors.eventTitle = eventTitle;
  if (eventDescription) errors.eventDescription = eventDescription;

  const attendees = Number(values.totalAttendees);
  if (
    values.totalAttendees.trim() &&
    (!Number.isFinite(attendees) || attendees <= 0)
  ) {
    errors.totalAttendees = 'Total attendance must be a positive number';
  }

  if (values.rentalStartAt && values.rentalEndAt) {
    if (toDateOnly(values.rentalEndAt) < toDateOnly(values.rentalStartAt)) {
      errors.rentalEndAt = 'End date must be on or after start date';
    }
  }

  const available =
    availableDates.length > 0
      ? availableDates
      : getAvailableDateOptions(amenity);
  if (available.length > 0 && !values.isRentalDateFlexible) {
    if (
      values.rentalStartAt &&
      !available.includes(toDateOnly(values.rentalStartAt))
    ) {
      errors.rentalStartAt = `Start date is not in the available schedule ${values.rentalStartAt}`;
    }
    if (
      values.rentalEndAt &&
      !available.includes(toDateOnly(values.rentalEndAt))
    ) {
      errors.rentalEndAt = `End date is not in the available schedule ${values.rentalEndAt}`;
    }
  }

  return errors;
}
function toDateTime(dateValue: string, endOfDay: boolean): string {
  if (dateValue.includes('T')) return dateValue;
  return endOfDay ? `${dateValue}T23:59:00` : `${dateValue}T00:00:00`;
}

export function firstErrorMessage(errors: RentalFieldErrors): string | null {
  const first = Object.values(errors).find(Boolean);
  return first ?? null;
}

export function toCreateRentalInquiryInput(
  values: RentalInquiryFormValues,
): CreateRentalInquiryInput | { error: string } {
  if (!values.amenityId) {
    return { error: 'Please select a space' };
  }

  const totalAttendees = Number(values.totalAttendees);
  if (!Number.isFinite(totalAttendees) || totalAttendees <= 0) {
    return { error: 'Total attendance must be a positive number' };
  }

  const clientCustomerId = values.clientCustomerId.trim()
    ? Number(values.clientCustomerId)
    : null;
  if (
    clientCustomerId !== null &&
    (!Number.isFinite(clientCustomerId) || clientCustomerId <= 0)
  ) {
    return { error: 'Invalid customer id' };
  }

  return {
    amenityId: values.amenityId,
    clientCustomerId,
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    companyName: values.companyName.trim() || null,
    addressLine1: values.addressLine1.trim() || null,
    addressLine2: values.addressLine2.trim() || null,
    city: values.city.trim() || null,
    state: values.state.trim() || null,
    country: values.country.trim() || null,
    zipCode: values.zipCode.trim() || null,
    timezone: values.timezone || getClientTimezone(),
    rentalStartAt: toDateTime(values.rentalStartAt, false),
    rentalEndAt: toDateTime(values.rentalEndAt, true),
    isRentalDateFlexible: values.isRentalDateFlexible,
    totalAttendees,
    eventTitle: values.eventTitle.trim(),
    eventDescription: values.eventDescription.trim(),
    eventSetUpDescription: values.eventSetUpDescription.trim() || null,
    isAudioVisualServicesRequired: values.isAudioVisualServicesRequired,
    additionalInformation: values.additionalInformation.trim() || null,
    referredBy: values.referredBy.trim() || null,
  };
}
