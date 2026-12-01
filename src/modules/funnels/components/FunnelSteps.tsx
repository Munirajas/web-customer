'use client';

import { Accordion, Button } from '@hlt/react-component-library';
import { type ReactNode, useEffect, useState } from 'react';
import { notify } from '@/lib/notify';
import type { CustomerFunnelAmenity } from '@/types/amenities';
import { formatVisitDate, type VisitDate } from '../lib/dates';
import FunnelDate from './FunnelDate';
import FunnelDetail, { priceKey } from './FunnelDetail';

type FunnelStepsProps = {
  dateRequired: boolean;
  amenities: CustomerFunnelAmenity[];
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
  dateRequired,
  amenities,
}: FunnelStepsProps) {
  const firstStepId = dateRequired ? 1 : 2;
  const [activeStep, setActiveStep] = useState(firstStepId);
  const [maxReached, setMaxReached] = useState(firstStepId);
  const [selectedDate, setSelectedDate] = useState<VisitDate | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => {
    setSelectedDate((current) => current ?? formatVisitDate(new Date()));
  }, []);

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

  function handleQuantityChange(key: string, quantity: number) {
    setQuantities((current) => ({ ...current, [key]: quantity }));
  }

  function handleAddTicketsToCart() {
    const selected = amenities.flatMap((amenity) =>
      (amenity.pricing ?? [])
        .map((price) => {
          const key = priceKey(amenity.amenityId, price.amenityPriceTypeId);
          const quantity = quantities[key] ?? 0;
          return { amenity, price, quantity };
        })
        .filter((item) => item.quantity > 0),
    );

    if (selected.length === 0) {
      notify.info('Select at least one ticket to add to cart.');
      return;
    }

    notify.success('Tickets added to cart.');
    goToStep(3);
  }

  function handleAddStepToCart(nextStepId?: number) {
    notify.success('Added to cart.');
    if (nextStepId) goToStep(nextStepId);
  }

  const dateTitle =
    dateRequired && selectedDate
      ? `Choose Date · ${selectedDate}`
      : 'Choose Date';

  const steps: WizardStep[] = [
    {
      id: 1,
      headerTitle: dateTitle,
      bodyContent: dateRequired ? (
        <FunnelDate
          value={selectedDate}
          onChange={setSelectedDate}
          onNext={() => goToStep(2)}
        />
      ) : (
        'Date is not required for this funnel.'
      ),

      headerBadgeContent: '1',
      isActive: activeStep === 1,
      disabled: !dateRequired,
    },
    {
      id: 2,
      headerTitle: 'Add Tickets',
      bodyContent: (
        <FunnelDetail
          selectedDate={selectedDate}
          amenities={amenities}
          quantities={quantities}
          onQuantityChange={handleQuantityChange}
          onAddToCart={handleAddTicketsToCart}
        />
      ),

      headerBadgeContent: '2',
      isActive: activeStep === 2,
      disabled: maxReached < 2,
    },
    {
      id: 3,
      headerTitle: 'Elevate Experience',
      bodyContent: (
        <div className="flex flex-col gap-4">
          <p>Add-ons to be added later</p>
          <Button
            data-testid="modules-funnels-components-funnelsteps--button--i1"
            onClick={() => handleAddStepToCart(4)}
            variant="ctaAccent"
            size="md"
            fullWidth
          >
            Add to cart
          </Button>
        </div>
      ),

      headerBadgeContent: '3',
      isActive: activeStep === 3,
      disabled: maxReached < 3,
    },
    {
      id: 4,
      headerTitle: 'Exclusive Events',
      bodyContent: (
        <div className="flex flex-col gap-4">
          <p>Maybe some pinned events?</p>
          <Button
            data-testid="modules-funnels-components-funnelsteps--button--i2"
            onClick={() => handleAddStepToCart()}
            variant="ctaAccent"
            size="md"
            fullWidth
          >
            Add to cart
          </Button>
        </div>
      ),

      headerBadgeContent: '4',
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
