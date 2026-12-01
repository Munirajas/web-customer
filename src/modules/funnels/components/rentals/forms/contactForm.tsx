import { Input } from '@hlt/react-component-library';
import type { ChangeEvent } from 'react';
import type {
  RentalFieldErrors,
  RentalInquiryFormValues,
} from '../rentalInquiryForm';

type ContactFormProps = {
  values: Pick<
    RentalInquiryFormValues,
    | 'firstName'
    | 'lastName'
    | 'email'
    | 'phone'
    | 'referredBy'
    | 'clientCustomerId'
  >;
  errors?: RentalFieldErrors;
  onChange: (field: keyof RentalInquiryFormValues, value: string) => void;
};

/** Prefill when the user is logged in (handled by FunnelRentalSteps). */
export default function ContactForm({
  values,
  errors,
  onChange,
}: ContactFormProps) {
  function handleChange(
    field: keyof RentalInquiryFormValues,
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    onChange(field, e.target.value);
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <Input
        type="text"
        name="firstName"
        label="Contact First Name"
        required
        value={values.firstName}
        error={errors?.firstName}
        data-testid="rentals-contact-form-first-name"
        onChange={(e) => handleChange('firstName', e)}
      />
      <Input
        type="text"
        name="lastName"
        label="Contact Last Name"
        value={values.lastName}
        error={errors?.lastName}
        required
        data-testid="rentals-contact-form-last-name"
        onChange={(e) => handleChange('lastName', e)}
      />
      <Input
        type="email"
        name="email"
        required
        label="Contact Email"
        value={values.email}
        error={errors?.email}
        data-testid="rentals-contact-form-email"
        onChange={(e) => handleChange('email', e)}
      />
      <Input
        type="tel"
        name="phone"
        label="Contact Personal Phone"
        required
        value={values.phone}
        error={errors?.phone}
        data-testid="rentals-contact-form-phone"
        onChange={(e) => handleChange('phone', e)}
      />
      <Input
        type="text"
        name="referredBy"
        label="Referred By"
        value={values.referredBy}
        error={errors?.referredBy}
        data-testid="rentals-contact-form-referred-by"
        onChange={(e) => handleChange('referredBy', e)}
      />
      <Input
        type="hidden"
        name="clientCustomerId"
        value={values.clientCustomerId}
        data-testid="rentals-contact-form-client-customer-id"
        onChange={(e) => handleChange('clientCustomerId', e)}
      />
    </div>
  );
}
