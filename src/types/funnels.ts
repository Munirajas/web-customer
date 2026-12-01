import type { CustomerFunnelAmenity } from './amenities';

export interface CustomerSalesFunnelDetails {
  salesFunnelId?: number | null;
  urlSlug?: string | null;
  isDateRequired?: boolean | null;
  salesCutoffLocalTime?: string | null;
}

export interface CustomerSalesFunnel {
  salesFunnelId: number;
  salesFunnelName?: string | null;
  urlSlug?: string | null;
  isInquiryFunnel?: boolean | null;
  details?: CustomerSalesFunnelDetails | null;
  amenities?: CustomerFunnelAmenity[] | null;
}

/** Summary for listings (home /sales) */
export type CustomerSalesFunnelSummary = Pick<
  CustomerSalesFunnel,
  'salesFunnelId' | 'salesFunnelName' | 'urlSlug' | 'isInquiryFunnel'
>;
