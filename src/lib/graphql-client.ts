import { GraphQLClient } from 'graphql-request';

const GRAPHQL_URL =
  process.env.NEXT_PUBLIC_GRAPHQL_URL ?? 'http://localhost:4000';
const SERVER_TIMEOUT_MS = 10_000;
const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID ?? 'client1';

/**
 * Server-side: direct connection to the GraphQL server.
 * Creates a new instance per call so the token is bound to this request only.
 */
export function serverClient(token?: string): GraphQLClient {
  return new GraphQLClient(GRAPHQL_URL, {
    headers: token
      ? { Authorization: `${token}`, 'x-tenant-id': TENANT_ID }
      : { 'x-tenant-id': TENANT_ID },
    fetch: (url, init) =>
      fetch(url as string, {
        ...(init as RequestInit),
        signal: AbortSignal.timeout(SERVER_TIMEOUT_MS),
      }),
  });
}

/**
 * Client-side: routes through the /api/graphql proxy.
 * The HttpOnly session cookie is sent automatically by the browser.
 */
export const browserClient = new GraphQLClient('/api/graphql');
