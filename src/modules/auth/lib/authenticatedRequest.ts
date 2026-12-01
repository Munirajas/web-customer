import 'server-only';

import { ClientError } from 'graphql-request';
import { serverClient } from '@/lib/graphql-client';
import {
  getValidAccessToken,
  isClientAuthError,
  refreshAccessToken,
} from './refresh';

export async function authenticatedRequest<T>(
  document: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  const token = await getValidAccessToken();

  try {
    return await serverClient(token ?? undefined).request<T>(
      document,
      variables,
    );
  } catch (error) {
    if (
      !(error instanceof ClientError) ||
      !isClientAuthError(error) ||
      !token
    ) {
      throw error;
    }

    const newToken = await refreshAccessToken();
    if (!newToken) throw error;

    return serverClient(newToken).request<T>(document, variables);
  }
}
