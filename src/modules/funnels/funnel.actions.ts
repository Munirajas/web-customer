'use server';

import { ClientError } from 'graphql-request';
import { serverClient } from '@/lib/graphql-client';
import { getActiveSessionKey } from '@/modules/auth/lib/session';
import type { CustomerScheduleDate } from '@/types/amenities';
import { CREATE_RENTAL_INQUIRY } from './graphql/funnels.mutations';
import { GET_AVAILABLE_AMENITY_DATES } from './graphql/funnels.queries';

export type CreateRentalInquiryInput = {
  amenityId: number;
  clientCustomerId?: number | null;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  state?: string | null;
  country?: string | null;
  zipCode?: string | null;
  timezone: string;
  rentalStartAt: string;
  rentalEndAt: string;
  isRentalDateFlexible: boolean;
  totalAttendees: number;
  eventTitle: string;
  eventDescription: string;
  eventSetUpDescription?: string | null;
  isAudioVisualServicesRequired: boolean;
  additionalInformation?: string | null;
  referredBy?: string | null;
};

export type CreateRentalInquiryResult =
  | { success: true; message?: string | null }
  | { success: false; error: string };

export type AvailableAmenityDatesResult =
  | { success: true; dates: CustomerScheduleDate[] }
  | { success: false; error: string };

function parseAvailableDatesPayload(data: unknown): CustomerScheduleDate[] {
  if (!data || typeof data !== 'object') return [];
  const payload = data as {
    dates?: unknown;
    allScheduleDates?: unknown;
  };
  const raw = payload.dates ?? payload.allScheduleDates;
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (row): row is CustomerScheduleDate =>
      Boolean(row) &&
      typeof row === 'object' &&
      typeof (row as CustomerScheduleDate).startDateTime === 'string',
  );
}

export async function getAvailableAmenityDatesAction(params: {
  amenityId: number;
  timezone: string;
}): Promise<AvailableAmenityDatesResult> {
  const sessionKey = await getActiveSessionKey();
  if (!sessionKey) {
    return {
      success: false,
      error: 'Missing session. Please refresh and try again.',
    };
  }

  try {
    const data = await serverClient().request<{
      getAvailableAmenityDates: {
        success?: boolean;
        message?: string | null;
        data?: unknown;
      };
    }>(GET_AVAILABLE_AMENITY_DATES, {
      sessionKey,
      amenityId: params.amenityId,
      timezone: params.timezone,
    });

    if (!data.getAvailableAmenityDates?.success) {
      return {
        success: false,
        error:
          data.getAvailableAmenityDates?.message ??
          'Could not load available dates',
      };
    }

    return {
      success: true,
      dates: parseAvailableDatesPayload(data.getAvailableAmenityDates.data),
    };
  } catch (err) {
    const message =
      err instanceof ClientError
        ? (err.response.errors?.[0]?.message ??
          'Get available amenity dates failed')
        : 'Internal error';
    return { success: false, error: message };
  }
}

export async function createRentalInquiryAction(
  input: CreateRentalInquiryInput,
): Promise<CreateRentalInquiryResult> {
  const sessionKey = await getActiveSessionKey();
  if (!sessionKey) {
    return {
      success: false,
      error: 'Missing session. Please refresh and try again.',
    };
  }

  try {
    const data = await serverClient().request<{
      createRentalInquiry: {
        success: boolean;
        message?: string | null;
        data?: unknown;
      };
    }>(CREATE_RENTAL_INQUIRY, {
      ...input,
      sessionKey,
    });

    console.log(data, input);

    if (!data.createRentalInquiry?.success) {
      return {
        success: false,
        error:
          data.createRentalInquiry?.message ??
          'Could not submit rental inquiry',
      };
    }

    return {
      success: true,
      message: data.createRentalInquiry.message ?? 'Inquiry submitted',
    };
  } catch (err) {
    const message =
      err instanceof ClientError
        ? (err.response.errors?.[0]?.message ?? 'Create rental inquiry failed')
        : 'Internal error';
    return { success: false, error: message };
  }
}
