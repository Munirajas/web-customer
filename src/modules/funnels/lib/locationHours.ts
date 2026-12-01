import { serverClient } from '@/lib/graphql-client';
import { getActiveSessionKey } from '@/modules/auth/lib/session';
import { GET_LOCATION_OPERATION_HOURS } from '../graphql/funnels.queries';

export type LocationHourRow = {
  scheduleType?: string;
  startAt?: string;
  endAt?: string;
};

export type LocationHoursInfo = {
  timezone: string;
  hours: LocationHourRow[];
  addressLine1?: string | null;
  city?: string | null;
  state?: string | null;
};

type SessionPayload = {
  success?: boolean;
  data?: unknown;
};

type OperationHoursPayload = {
  timezone?: string | null;
  hours?: LocationHourRow[] | null;
  schedules?: LocationHourRow[] | null;
  addressLine1?: string | null;
  city?: string | null;
  state?: string | null;
};

function asHours(value: unknown): LocationHourRow[] {
  if (!Array.isArray(value)) return [];
  return value as LocationHourRow[];
}

function normalizeOperationHours(data: unknown): LocationHoursInfo | null {
  if (!data || typeof data !== 'object') return null;
  const payload = data as OperationHoursPayload;
  const hours = asHours(payload.hours ?? payload.schedules);
  return {
    timezone: payload.timezone?.trim() || 'America/New_York',
    hours,
    addressLine1: payload.addressLine1 ?? null,
    city: payload.city ?? null,
    state: payload.state ?? null,
  };
}

export async function getMainLocationTimezone(): Promise<string | null> {
  const info = await getMainLocationHours();
  return info?.timezone ?? null;
}

/** Public museum/store hours via customer GraphQL `getLocationOperationHours`. */
export async function getMainLocationHours(): Promise<LocationHoursInfo | null> {
  const sessionKey = await getActiveSessionKey();
  if (!sessionKey) {
    console.error(
      '[locationHours] getMainLocationHours skipped: missing sessionKey',
    );
    return null;
  }

  try {
    const result = await serverClient().request<{
      getLocationOperationHours: SessionPayload;
    }>(GET_LOCATION_OPERATION_HOURS, { sessionKey });

    if (!result.getLocationOperationHours?.success) {
      return null;
    }

    return normalizeOperationHours(result.getLocationOperationHours.data);
  } catch (error) {
    console.error('[locationHours] getMainLocationHours failed:', error);
    return null;
  }
}
