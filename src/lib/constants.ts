export const SESSION_COOKIE = 'hlt_customer';
export const SESSION_MAX_AGE = 30 * 60; // 30 min
export const secretKey = process.env.SESSION_SECRET;

export const GQL_ENDPOINT =
  process.env.NEXT_PUBLIC_GRAPHQL_URL ?? 'http://localhost:4000';

export const COOKIE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  ID_TOKEN: 'id_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_ID: 'user_id',
  SESSION_KEY: 'session_key',
} as const;

export const GUEST_SESSION = '__guest' as const;

export const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: SESSION_MAX_AGE,
};

export const REFRESH_COOKIE_OPTIONS = {
  ...COOKIE_OPTIONS,
  maxAge: 60 * 60 * 24 * 30, // 30d — match Cognito refresh token TTL
};
