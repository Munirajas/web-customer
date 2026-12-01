import { serverClient } from '@/lib/graphql-client';
import { getActiveSessionKey } from '@/modules/auth/lib/session';
import type {
  CustomerSalesFunnel,
  CustomerSalesFunnelSummary,
} from '@/types/funnels';
import {
  GET_CUSTOMER_SALES_FUNNEL_BY_ID,
  GET_CUSTOMER_SALES_FUNNELS,
} from '../graphql/funnels.queries';

interface GetCustomerSalesFunnelsResponse {
  getCustomerSalesFunnel: CustomerSalesFunnelSummary[] | null;
}

interface GetCustomerSalesFunnelByIdResponse {
  getCustomerSalesFunnelById: CustomerSalesFunnel | null;
}

export async function getCustomerFunnels(): Promise<
  CustomerSalesFunnelSummary[]
> {
  const sessionKey = await getActiveSessionKey();
  if (!sessionKey) {
    console.error('[funnels] getCustomerFunnels skipped: missing sessionKey');
    return [];
  }

  try {
    const data = await serverClient().request<GetCustomerSalesFunnelsResponse>(
      GET_CUSTOMER_SALES_FUNNELS,
      { sessionKey },
    );

    return data.getCustomerSalesFunnel ?? [];
  } catch (error) {
    console.error('[funnels] getCustomerFunnels failed:', error);
    return [];
  }
}

export async function getCustomerSalesFunnels(): Promise<
  CustomerSalesFunnelSummary[]
> {
  const funnels = await getCustomerFunnels();
  return funnels.filter((funnel) => !funnel.isInquiryFunnel);
}

export async function getCustomerInquiryFunnels(): Promise<
  CustomerSalesFunnelSummary[]
> {
  const funnels = await getCustomerFunnels();
  return funnels.filter((funnel) => Boolean(funnel.isInquiryFunnel));
}

export async function getCustomerFunnelById(
  salesFunnelId: number,
): Promise<CustomerSalesFunnel | null> {
  const sessionKey = await getActiveSessionKey();
  if (!sessionKey) {
    console.error(
      '[funnels] getCustomerFunnelById skipped: missing sessionKey',
    );
    return null;
  }

  try {
    const data =
      await serverClient().request<GetCustomerSalesFunnelByIdResponse>(
        GET_CUSTOMER_SALES_FUNNEL_BY_ID,
        { salesFunnelId, sessionKey },
      );
    return data.getCustomerSalesFunnelById ?? null;
  } catch (error) {
    console.error('[funnels] getCustomerFunnelById failed:', error);
    return null;
  }
}

export async function getCustomerFunnelBySlug(
  slug: string,
  options?: { isInquiryFunnel?: boolean },
): Promise<CustomerSalesFunnel | null> {
  const normalized = slug.trim().toLowerCase();
  if (!normalized) return null;

  const funnels = await getCustomerFunnels();
  const match = funnels.find((funnel) => {
    if (funnel.urlSlug?.trim().toLowerCase() !== normalized) return false;
    if (options?.isInquiryFunnel === undefined) return true;
    return Boolean(funnel.isInquiryFunnel) === options.isInquiryFunnel;
  });
  if (!match) return null;

  return getCustomerFunnelById(match.salesFunnelId);
}
