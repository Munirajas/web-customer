'use client';

import { Button, Card } from '@hlt/react-component-library';
import Image from 'next/image';
import {
  type CustomerFunnelAmenity,
  //getAmenityScheduleDates,
  isRentalConfiguration,
} from '@/types/amenities';

//import { formatTime } from '../../lib/dates';

type FunnelDetailProps = {
  amenities: CustomerFunnelAmenity[];
  selectedAmenityId: number;
  submitting?: boolean;
  confirmLabel?: string;
  onSelect: (amenityId: number) => void;
  onConfirm: (amenityId: number) => void;
};

export function priceKey(amenityId: number, priceTypeId?: number | null) {
  return `${amenityId}-${priceTypeId ?? 'unknown'}`;
}

function rentalDetails(amenity: CustomerFunnelAmenity) {
  const config = amenity.configuration ?? null;
  if (!isRentalConfiguration(config)) return null;
  return config;
}

export default function FunnelDetail({
  amenities,
  selectedAmenityId,
  submitting = false,
  confirmLabel = 'Next',
  onSelect,
  onConfirm,
}: FunnelDetailProps) {
  const rentalAmenities =
    amenities.length > 0
      ? amenities
      : ([
          {
            amenityName: 'World Stage Theater',
            amenityDescription:
              'The World Stage Theater delivers immersive 3D projection and 4k media in a high-tech amphitheater setting.',
            amenityTypeName: 'Rentals',
            amenityId: 1,
            amenityTimezone: 'America/New_York',
            configuration: {
              __typename: 'RentalConfiguration',
              squareFootage: 2500,
              maxCapacityStanding: 475,
              maxCapacitySitting: 400,
              maxCapacityRoundTable: 300,
              isGeneralAdmissionIncluded: false,
            },
          },
        ] as CustomerFunnelAmenity[]);

  return (
    <div className="flex flex-col items-stretch justify-between gap-4 py-2 sm:p-4 md:p-8">
      <div className="grid grid-cols-2 gap-2">
        {rentalAmenities.map((amenity) => {
          const details = rentalDetails(amenity);
          //const scheduleDates = getAmenityScheduleDates(amenity);
          const selected = selectedAmenityId === amenity.amenityId;

          return (
            <button
              type="button"
              key={amenity.amenityId}
              onClick={() => onSelect(amenity.amenityId)}
              className="cursor-pointer text-left"
              data-testid={`rentals-space-card-${amenity.amenityId}`}
            >
              <Card
                data-testid="modules-funnels-components-funneldetail--card--i1"
                variant="flat"
                bgVariant="white"
                className={`${selected ? '!border-green-600 border-1 text-green-600' : 'text-text-secondary'} items-start min-w-0 overflow-hidden`}
              >
                <Image
                  src="/images/rent2.png"
                  alt={amenity.amenityName ?? 'Amenity'}
                  width={500}
                  height={300}
                />
                <h1 className="text-2xl">{amenity.amenityName}</h1>
                <br />
                <span
                  className="text-ellipsis"
                  // biome-ignore lint/security/noDangerouslySetInnerHtml: amenity descriptions may include HTML from CMS
                  dangerouslySetInnerHTML={{
                    __html: amenity.amenityDescription ?? '',
                  }}
                />
                {details ? (
                  <div
                    className="mt-3 w-full text-xs text-gray-600 space-y-1"
                    data-testid={`rentals-space-capacity-${amenity.amenityId}`}
                  >
                    {details.squareFootage != null ? (
                      <p>Square footage: {details.squareFootage}</p>
                    ) : null}
                    {details.maxCapacityStanding != null ? (
                      <p>Max standing: {details.maxCapacityStanding}</p>
                    ) : null}
                    {details.maxCapacitySitting != null ? (
                      <p>Max sitting: {details.maxCapacitySitting}</p>
                    ) : null}
                    {details.maxCapacityRoundTable != null ? (
                      <p>Max round table: {details.maxCapacityRoundTable}</p>
                    ) : null}
                    <p>
                      Includes general admission:{' '}
                      {details.isGeneralAdmissionIncluded ? 'Yes' : 'No'}
                    </p>
                  </div>
                ) : null}
                {/* Maybe for other type of rentals that have pricing
                {amenity.pricing && amenity.pricing.length > 0 ? (
                  <div
                    className="mt-3 w-full text-xs text-gray-600 space-y-1"
                    data-testid={`rentals-space-pricing-${amenity.amenityId}`}
                  >
                    {amenity.pricing.map((price) => (
                      <p
                        key={`${amenity.amenityId}-${price.amenityPriceTypeId}`}
                      >
                        {price.amenityPriceTypeName ?? 'Rate'}
                        {price.amenityPriceTypeBasePrice != null
                          ? `: $${price.amenityPriceTypeBasePrice}`
                          : ''}
                      </p>
                    ))}
                  </div>
                ) : null} */}

                {/* Should we present like this instead??
                 {scheduleDates.length > 0 ? (
                  <div className="mt-3 w-full text-xs">
                    <span className="text-gray-600">
                      * Available dates ({amenity.amenityTimezone ?? 'local'})
                    </span>
                    <div className="flex flex-wrap gap-2 py-2">
                      {scheduleDates.slice(0, 6).map((slot) => (
                        <span
                          key={`${amenity.amenityId}-${slot.startDateTime}`}
                          className="rounded-full border border-gray-300 px-2 py-1"
                        >
                          {slot.startDateTime?.split('T')[0]}
                          {slot.startDateTime?.includes('T')
                            ? ` · ${formatTime(
                              slot.startDateTime,
                              amenity.amenityTimezone ?? undefined,
                            )}`
                            : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null} */}
              </Card>
            </button>
          );
        })}
      </div>
      <Button
        data-testid="modules-funnels-components-funneldetail--button--i1"
        onClick={() => onConfirm(selectedAmenityId)}
        variant="ctaAccent"
        size="md"
        fullWidth
        disabled={submitting || selectedAmenityId <= 0}
      >
        {submitting ? 'Submitting…' : confirmLabel}
      </Button>
    </div>
  );
}
