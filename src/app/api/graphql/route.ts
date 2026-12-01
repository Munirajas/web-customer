import { type NextRequest, NextResponse } from 'next/server';
import {
  getValidAccessToken,
  isGraphQLAuthError,
  refreshAccessToken,
} from '@/modules/auth/lib/refresh';

const GRAPHQL_URL = process.env.GRAPHQL_URL ?? 'http://localhost:4000';
const TENANT_ID = process.env.TENANT_ID ?? 'client1';
const TIMEOUT_MS = 10_000;

async function forwardToGraphQL(
  body: unknown,
  token: string | undefined,
): Promise<{ data: unknown; status: number }> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'x-tenant-id': TENANT_ID,
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const upstream = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  const data = await upstream.json();
  return { data, status: upstream.status };
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json();
    let token = (await getValidAccessToken()) ?? undefined;

    let { data, status } = await forwardToGraphQL(body, token);

    const shouldRetry =
      token &&
      (status === 401 || isGraphQLAuthError(data)) &&
      !(body as { query?: string }).query?.includes('refreshAuth');

    if (shouldRetry) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        token = newToken;
        ({ data, status } = await forwardToGraphQL(body, token));
      }
    }

    return NextResponse.json(data, { status });
  } catch (err) {
    console.error('graphql proxy error', err);
    return NextResponse.json(
      { errors: [{ message: 'Internal error' }] },
      { status: 500 },
    );
  }
}
