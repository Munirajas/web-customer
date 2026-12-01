export interface CustomerScheduleDate {
  startDateTime?: string | null;
  endDateTime?: string | null;
}

export interface CustomerAmenityPriceType {
  amenityPriceTypeId?: number | null;
  amenityPriceTypeName?: string | null;
  amenityPriceTypeBasePrice?: number | null;
  amenityPriceTypeDescription?: string | null;
}

export interface RentalConfiguration {
  __typename?: 'RentalConfiguration';
  squareFootage?: number | null;
  maxCapacityStanding?: number | null;
  maxCapacitySitting?: number | null;
  maxCapacityRoundTable?: number | null;
  isGeneralAdmissionIncluded?: boolean | null;
}

export interface ParkingConfiguration {
  __typename?: 'ParkingConfiguration';
  isOnsite?: boolean | null;
  parkingUrl?: string | null;
}

export type AmenityConfiguration =
  | RentalConfiguration
  | ParkingConfiguration
  | null;

export interface CustomerFunnelAmenity {
  funnelOrder?: number | null;
  amenityId: number;
  amenityName?: string | null;
  amenityDescription?: string | null;
  amenityTypeId?: number | null;
  amenityTypeName?: string | null;
  amenityTimezone?: string | null;
  configuration?: AmenityConfiguration;
  allScheduleDates?: CustomerScheduleDate[] | null;
  /** @deprecated Prefer allScheduleDates (hlt-gql field name). */
  allAmenityScheduleDates?: CustomerScheduleDate[] | null;
  pricing?: CustomerAmenityPriceType[] | null;
}

export function getAmenityScheduleDates(
  amenity: CustomerFunnelAmenity,
): CustomerScheduleDate[] {
  return (
    amenity.allScheduleDates ??
    amenity.allAmenityScheduleDates ??
    []
  ).filter((d): d is CustomerScheduleDate => Boolean(d?.startDateTime));
}

export function isRentalConfiguration(
  value: AmenityConfiguration,
): value is RentalConfiguration {
  return Boolean(
    value &&
      (value.__typename === 'RentalConfiguration' ||
        'maxCapacityStanding' in value ||
        'squareFootage' in value),
  );
}
