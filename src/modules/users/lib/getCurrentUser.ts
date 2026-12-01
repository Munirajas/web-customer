import { cookies } from 'next/headers';
import { COOKIE_KEYS } from '@/lib/constants';
import { serverClient } from '@/lib/graphql-client';
import { getValidAccessToken } from '@/modules/auth/lib/refresh';
import type { SessionUser } from '@/types/auth.types';
import { CURRENT_USER_QUERY } from '../graphql/queries';

interface CustomerProfileResponse {
  message: string;
  data: {
    customerProfileDTO: {
      dateOfBirth?: string;
      emailAddress: string;
      firstName?: string;
      lastName?: string;
      phoneNumber?: string;
    };
    resultCode?: string;
  };
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const token = await getValidAccessToken();
  if (!token) return null;

  try {
    const data = await serverClient(token).request<{
      getCustomerProfile: CustomerProfileResponse;
    }>(CURRENT_USER_QUERY);

    if (data.getCustomerProfile?.data) {
      const me = data.getCustomerProfile.data.customerProfileDTO;
      const userId = (await cookies()).get(COOKIE_KEYS.USER_ID)?.value ?? '';
      const user: SessionUser = {
        userId,
        email: me.emailAddress,
        firstName: me.firstName,
        lastName: me.lastName,
        phone: me.phoneNumber,
        name: `${me.firstName ?? ''} ${me.lastName ?? ''}`.trim(),
        initials: `${me.firstName?.charAt(0) ?? ''}${me.lastName?.charAt(0) ?? ''}`,
      };
      return user;
    }

    return null;
  } catch (e) {
    console.log(e);
    return null;
  }
}
