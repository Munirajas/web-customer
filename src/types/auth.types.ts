export interface SessionPayload {
  accessToken: string; //GraphQL Session
  refreshToken?: string; //GraphQl session
  idToken?: string; //GraphQl session
  sessionKey?: string;
  session?: string;
  email?: string;
  name?: string;
  tokenType?: string;
  cognitoUserId?: string;
  isNewUser?: boolean;
  isProfileComplete?: boolean;
  expiresIn?: number;
  status?: string;
  message?: string;
}

export interface AuthToken {
  accessToken: string; // accessToken JWT
  idToken: string; // contains user claims
  refreshToken: string;
  userId: string; // BE returns this directly
}

// Decoded idToken payload — Cognito standard claims
export interface DecodedIdToken {
  sub: string;
  email: string;
  name?: string;
  'cognito:username'?: string;
  given_name?: string;
  family_name?: string;
  exp: number;
  iat: number;
  [key: string]: unknown;
}

export interface SessionUser {
  userId: string;
  email: string;
  name: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  initials: string;
}

export interface LoginMutationResponse {
  login: AuthToken;
}
export interface RefreshAuthResult {
  token: string;
  idToken?: string;
  refreshToken?: string;
  userId?: string;
}

export interface RefreshAuthMutationResponse {
  refreshAuth: RefreshAuthResult;
}
export interface EndSessionMutationResponse {
  endSession: { success: boolean };
}

export type ActionResult<T = void> =
  | { success: true; data: T; session: string }
  | { success: false; error: string };

export interface GuestSessionResponse {
  success?: boolean;
  message?: string;
  data: string;
}
