'use client';

import { Accordion, Button } from '@hlt/react-component-library';
import { ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  type ReactNode,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from 'react';
import { notify } from '@/lib/notify';
import { useSession } from '@/modules/auth/hooks/useSession';
import type {
  CustomerFunnelAmenity,
  CustomerScheduleDate,
} from '@/types/amenities';
import {
  createRentalInquiryAction,
  getAvailableAmenityDatesAction,
} from '../../funnel.actions';
import FunnelRentalDetail from './FunnelRentalDetail';
import ContactForm from './forms/contactForm';
import EventForm from './forms/eventForm';
import OrganizationForm from './forms/organizationForm';
import {
  firstErrorMessage,
  getAvailableDateOptions,
  getClientTimezone,
  INITIAL_RENTAL_INQUIRY_VALUES,
  type RentalFieldErrors,
  type RentalInquiryFormValues,
  toCreateRentalInquiryInput,
  validateContactStep,
  validateEventStep,
  validateOrganizationStep,
  validateSpaceStep,
} from './rentalInquiryForm';

type FunnelStepsProps = {
  amenities: CustomerFunnelAmenity[];
  locationTimezone?: string | null;
};

type WizardStep = {
  id: number;
  headerTitle: string;
  bodyContent: ReactNode;
  headerBadgeContent: string;
  isActive: boolean;
  disabled?: boolean;
};

export default function FunnelSteps({
  amenities,
  locationTimezone,
}: FunnelStepsProps) {
  const router = useRouter();
  const { user, isAuthenticated } = useSession();
  const [isPending, startTransition] = useTransition();
  const firstStepId = 1;
  const [activeStep, setActiveStep] = useState(firstStepId);
  const [maxReached, setMaxReached] = useState(firstStepId);
  const [fieldErrors, setFieldErrors] = useState<RentalFieldErrors>({});
  const [formValues, setFormValues] = useState<RentalInquiryFormValues>(() => ({
    ...INITIAL_RENTAL_INQUIRY_VALUES,
    timezone: locationTimezone?.trim() || getClientTimezone(),
  }));

  useEffect(() => {
    if (!isAuthenticated || !user) return;
    setFormValues((current) => ({
      ...current,
      firstName: current.firstName || user.firstName || '',
      lastName: current.lastName || user.lastName || '',
      email: current.email || user.email || '',
      phone: current.phone || user.phone || '',
      clientCustomerId:
        current.clientCustomerId ||
        (user.userId && /^\d+$/.test(user.userId) ? user.userId : ''),
    }));
  }, [isAuthenticated, user]);

  useEffect(() => {
    const nextTimezone =
      locationTimezone?.trim() ||
      amenities.find((a) => a.amenityId === formValues.amenityId)
        ?.amenityTimezone ||
      getClientTimezone();
    setFormValues((current) =>
      current.timezone === nextTimezone
        ? current
        : { ...current, timezone: nextTimezone },
    );
  }, [locationTimezone, amenities, formValues.amenityId]);

  const selectedAmenity = useMemo(
    () => amenities.find((a) => a.amenityId === formValues.amenityId) ?? null,
    [amenities, formValues.amenityId],
  );

  const [remoteScheduleDates, setRemoteScheduleDates] = useState<
    CustomerScheduleDate[]
  >([]);

  useEffect(() => {
    if (!selectedAmenity?.amenityId) {
      setRemoteScheduleDates([]);
      return;
    }

    let cancelled = false;
    const timezone =
      formValues.timezone ||
      selectedAmenity.amenityTimezone ||
      getClientTimezone();

    void getAvailableAmenityDatesAction({
      amenityId: selectedAmenity.amenityId,
      timezone,
    }).then((result) => {
      if (cancelled) return;
      setRemoteScheduleDates(result.success ? result.dates : []);
    });

    return () => {
      cancelled = true;
    };
  }, [
    selectedAmenity?.amenityId,
    selectedAmenity?.amenityTimezone,
    formValues.timezone,
  ]);

  const availableDates = useMemo(() => {
    const fromAmenity = getAvailableDateOptions(selectedAmenity);
    if (remoteScheduleDates.length === 0) return fromAmenity;
    const merged = new Set(fromAmenity);
    for (const slot of remoteScheduleDates) {
      if (!slot.startDateTime) continue;
      const day = slot.startDateTime.includes('T')
        ? slot.startDateTime.split('T')[0]
        : slot.startDateTime;
      if (day) merged.add(day);
    }
    return [...merged].sort();
  }, [selectedAmenity, remoteScheduleDates]);

  function goToStep(stepId: number) {
    setActiveStep(stepId);
    setMaxReached((current) => Math.max(current, stepId));
  }

  function handleActiveChange(id: string | number | null) {
    if (id == null) return;
    const stepId = typeof id === 'number' ? id : Number(id);
    if (Number.isNaN(stepId)) return;
    setActiveStep(stepId);
  }

  function updateField(
    field: keyof RentalInquiryFormValues,
    value: string | boolean | number,
  ) {
    setFormValues((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleNext(nextStepId: number, errors: RentalFieldErrors) {
    setFieldErrors(errors);
    const message = firstErrorMessage(errors);
    if (message) {
      notify.error(message);
      return;
    }
    goToStep(nextStepId);
  }

  function handleSubmit() {
    const errors = {
      ...validateSpaceStep(formValues),
      ...validateContactStep(formValues),
      ...validateOrganizationStep(formValues),
      ...validateEventStep(formValues, selectedAmenity, availableDates),
    };
    setFieldErrors(errors);
    const message = firstErrorMessage(errors);
    if (message) {
      notify.error(message);
      return;
    }

    const payload = toCreateRentalInquiryInput(formValues);
    if ('error' in payload) {
      notify.error(payload.error);
      return;
    }

    startTransition(async () => {
      const result = await createRentalInquiryAction(payload);
      if (!result.success) {
        notify.error(result.error);
        return;
      }

      notify.success(result.message ?? 'Inquiry sent. Thank you.');
      router.push('/');
    });
  }

  const steps: WizardStep[] = [
    {
      id: 1,
      headerTitle: 'Space Selection',
      bodyContent: (
        <div className="flex flex-col gap-4">
          <p>Please specify which space you are interested in</p>
          <FunnelRentalDetail
            amenities={amenities}
            selectedAmenityId={formValues.amenityId}
            submitting={isPending}
            confirmLabel="Next"
            onSelect={(amenityId) => updateField('amenityId', amenityId)}
            onConfirm={(amenityId) => {
              updateField('amenityId', amenityId);
              handleNext(2, validateSpaceStep({ ...formValues, amenityId }));
            }}
          />
        </div>
      ),
      headerBadgeContent: '',
      isActive: activeStep === 1,
      disabled: false,
    },
    {
      id: 2,
      headerTitle: 'About You',
      bodyContent: (
        <div className="flex flex-col gap-4">
          <p>Name / Point of Contact</p>
          <ContactForm
            values={formValues}
            errors={fieldErrors}
            onChange={updateField}
          />
          <Button
            data-testid="rentals-steps-contact-next"
            onClick={() => handleNext(3, validateContactStep(formValues))}
            variant="ctaAccent"
            size="md"
            fullWidth
            rightIcon={<ChevronRight />}
            disabled={isPending}
          >
            Next
          </Button>
        </div>
      ),
      headerBadgeContent: '',
      isActive: activeStep === 2,
      disabled: maxReached < 2,
    },
    {
      id: 3,
      headerTitle: 'Organization Details',
      bodyContent: (
        <>
          <OrganizationForm
            values={formValues}
            errors={fieldErrors}
            onChange={updateField}
          />
          <br />
          <Button
            data-testid="rentals-steps-organization-next"
            onClick={() => handleNext(4, validateOrganizationStep(formValues))}
            variant="ctaAccent"
            size="md"
            fullWidth
            disabled={isPending}
          >
            Next
          </Button>
        </>
      ),
      headerBadgeContent: '',
      isActive: activeStep === 3,
      disabled: maxReached < 3,
    },
    {
      id: 4,
      headerTitle: 'Event Details',
      bodyContent: (
        <div className="flex flex-col gap-4">
          <p>Please tell us more about your event.</p>
          <EventForm
            values={formValues}
            errors={fieldErrors}
            availableDates={availableDates}
            timezoneLabel={formValues.timezone}
            onChange={updateField}
          />
          <br />
          <Button
            data-testid="rentals-steps-submit"
            onClick={handleSubmit}
            variant="ctaAccent"
            size="md"
            fullWidth
            disabled={isPending}
          >
            {isPending ? 'Submitting…' : 'Submit Inquiry'}
          </Button>
        </div>
      ),
      headerBadgeContent: '',
      isActive: activeStep === 4,
      disabled: maxReached < 4,
    },
  ];

  return (
    <div className="w-full min-w-0 max-w-[600px] mx-auto lg:mx-0">
      <Accordion
        data-testid="modules-funnels-components-funnelsteps--accordion--i1"
        className=""
        isSingleActive
        defaultActive={activeStep}
        onActiveChange={handleActiveChange}
        data={steps as never}
      />
    </div>
  );
}
