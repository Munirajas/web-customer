'use client';

import { Button, Card } from '@hlt/react-component-library';
import { useState } from 'react';
import {
  type CustomerFunnelAmenity,
  getAmenityScheduleDates,
} from '@/types/amenities';
import { formatTime, type VisitDate } from '../lib/dates';
import { QuantitySelector } from './QuantitySelector';

type FunnelDetailProps = {
  selectedDate?: VisitDate | null;
  amenities: CustomerFunnelAmenity[];
  quantities: Record<string, number>;
  onQuantityChange: (key: string, quantity: number) => void;
  onAddToCart: () => void;
};

export function priceKey(amenityId: number, priceTypeId?: number | null) {
  return `${amenityId}-${priceTypeId ?? 'unknown'}`;
}

export default function FunnelDetail({
  selectedDate,
  amenities,
  quantities,
  onQuantityChange,
  onAddToCart,
}: FunnelDetailProps) {
  const [selectedHours, setSelectedHours] = useState(['']);

  function toggleHour(hr?: string): void {
    if (!hr) return;
    if (selectedHours.find((h) => h === hr)) {
      setSelectedHours(selectedHours.filter((h) => h !== hr));
    } else {
      setSelectedHours([...selectedHours, hr]);
    }
  }

  const enableTimeSelection = true;

  const availableHours = (amenity: CustomerFunnelAmenity) => {
    return getAmenityScheduleDates(amenity).filter((d) => {
      if (!d?.startDateTime) return false;
      const date = new Date(d.startDateTime);
      if (Number.isNaN(date.getTime())) return false;
      return date.toISOString().split('T')[0] === selectedDate;
    });
  };

  return (
    <div className="flex flex-col items-stretch justify-between gap-4 py-2 sm:p-4 md:p-8">
      {amenities?.map((amenity) => (
        <Card
          data-testid="modules-funnels-components-funneldetail--card--i1"
          variant="bordered"
          bgVariant="white"
          key={amenity.amenityId}
          className="text-text-secondary items-start w-full min-w-0 overflow-hidden"
        >
          {amenity.amenityName}
          <br />
          <span className="text-xs text-gray-300">
            {amenity.amenityTypeName}
          </span>
          <br />
          <span
            // biome-ignore lint/security/noDangerouslySetInnerHtml: amenity descriptions may include HTML from CMS
            dangerouslySetInnerHTML={{
              __html: amenity.amenityDescription ?? '',
            }}
          />

          <br />
          <div className="w-full">
            {availableHours(amenity)?.length > 0 && enableTimeSelection && (
              <div className="text-xs">
                <span className="text-xs text-gray-600">
                  * {amenity.amenityTimezone}
                </span>
                <div className="flex flex-wrap gap-2 py-2">
                  {availableHours(amenity)?.map((sch) => {
                    return (
                      <Button
                        type="button"
                        size="sm"
                        variant={
                          selectedHours.find(
                            (h) =>
                              h === `${amenity.amenityId}${sch.startDateTime}`,
                          )
                            ? 'ctaAccent'
                            : 'outlineAccent'
                        }
                        key={`${amenity.amenityId} - ${sch.startDateTime} - ${sch.endDateTime}`}
                        onClick={() =>
                          toggleHour(`${amenity.amenityId}${sch.startDateTime}`)
                        }
                        onKeyDown={() =>
                          toggleHour(`${amenity.amenityId}${sch.startDateTime}`)
                        }
                        className={`text-sm text-text-secondary !rounded-full transition duration-100`}
                      >
                        {formatTime(
                          sch.startDateTime ?? '',
                          amenity.amenityTimezone ?? undefined,
                        )}
                      </Button>
                    );
                  })}
                </div>
              </div>
            )}

            {amenity.pricing?.map((price) => {
              const key = priceKey(amenity.amenityId, price.amenityPriceTypeId);
              return (
                <div
                  className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 sm:gap-4 p-2 min-w-0"
                  key={key}
                >
                  <div className="min-w-0 break-words">
                    <p className="text-md font-bold capitalize">
                      {price.amenityPriceTypeName} $
                      {price.amenityPriceTypeBasePrice}
                    </p>
                    <p className="text-xs text-gray-400">
                      {price.amenityPriceTypeDescription}
                    </p>
                  </div>
                  <QuantitySelector
                    initial={quantities[key] ?? 0}
                    onChange={(quantity) => onQuantityChange(key, quantity)}
                  />
                </div>
              );
            })}
          </div>
        </Card>
      ))}
      <Button
        data-testid="modules-funnels-components-funneldetail--button--i1"
        onClick={onAddToCart}
        variant="ctaAccent"
        size="md"
        fullWidth
      >
        Add to cart
      </Button>
    </div>
  );
}
