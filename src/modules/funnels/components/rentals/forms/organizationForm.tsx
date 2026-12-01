import { Input } from '@hlt/react-component-library';
import type { ChangeEvent } from 'react';
import type {
  RentalFieldErrors,
  RentalInquiryFormValues,
} from '../rentalInquiryForm';

type OrganizationFormProps = {
  values: Pick<
    RentalInquiryFormValues,
    | 'companyName'
    | 'companyPhone'
    | 'addressLine1'
    | 'addressLine2'
    | 'city'
    | 'country'
    | 'state'
    | 'zipCode'
    | 'companyWebsite'
  >;
  errors?: RentalFieldErrors;
  onChange: (field: keyof RentalInquiryFormValues, value: string) => void;
};

export default function OrganizationForm({
  values,
  errors,
  onChange,
}: OrganizationFormProps) {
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
        required
        name="companyName"
        label="Company Name"
        value={values.companyName}
        error={errors?.companyName}
        data-testid="rentals-organization-form-company-name"
        onChange={(e) => handleChange('companyName', e)}
      />
      <Input
        type="tel"
        required
        name="companyPhone"
        label="Company Main Phone"
        value={values.companyPhone}
        error={errors?.companyPhone}
        data-testid="rentals-organization-form-company-phone"
        onChange={(e) => handleChange('companyPhone', e)}
      />
      <Input
        type="text"
        required
        name="addressLine1"
        label="Company Address Line 1"
        value={values.addressLine1}
        error={errors?.addressLine1}
        data-testid="rentals-organization-form-address-line1"
        onChange={(e) => handleChange('addressLine1', e)}
      />
      <Input
        type="text"
        name="addressLine2"
        label="Company Address Line 2"
        value={values.addressLine2}
        error={errors?.addressLine2}
        data-testid="rentals-organization-form-address-line2"
        onChange={(e) => handleChange('addressLine2', e)}
      />
      <Input
        type="text"
        required
        name="city"
        label="Company City"
        value={values.city}
        error={errors?.city}
        data-testid="rentals-organization-form-city"
        onChange={(e) => handleChange('city', e)}
      />
      <Input
        type="text"
        required
        name="country"
        label="Company Country"
        value={values.country}
        error={errors?.country}
        data-testid="rentals-organization-form-country"
        onChange={(e) => handleChange('country', e)}
      />
      <Input
        type="text"
        name="state"
        label="Company State"
        value={values.state}
        error={errors?.state}
        data-testid="rentals-organization-form-state"
        onChange={(e) => handleChange('state', e)}
      />
      <Input
        type="number"
        required
        name="zipCode"
        label="Company Postal Code"
        value={values.zipCode}
        error={errors?.zipCode}
        data-testid="rentals-organization-form-zip-code"
        onChange={(e) => handleChange('zipCode', e)}
      />
      <Input
        type="url"
        name="companyWebsite"
        label="Company Website"
        value={values.companyWebsite}
        error={errors?.companyWebsite}
        data-testid="rentals-organization-form-website"
        onChange={(e) => handleChange('companyWebsite', e)}
      />
    </div>
  );
}
