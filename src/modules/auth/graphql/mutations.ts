import { gql } from 'graphql-request';

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(userName: $email, password: $password) {
      token
    }
  }
`;

//Now get also the session
export const SEND_OTP_MUTATION = gql`
  mutation SendOtp($email: String!) {
  sendOtp(request: { email: $email }) {
    status
    message
    session
  }
}
`;

export const REFRESH_AUTH_MUTATION = `
  mutation RefreshAuth($userId: String!, $token: String!) {
    refreshAuth(userId: $userId, token: $token) {
      token
    }
  }
`;

export const VERIFY_OTP_MUTATION = gql`
  mutation VerifyOTP(
    $email: String!
    $otp: String!
    $session: String!
    $guestSessionKey: String
  ) {
    verifyOtp(
      request: {
        email: $email
        otp: $otp
        session: $session
        guestSessionKey: $guestSessionKey
      }
    ) {
      status
      message
      accessToken
      refreshToken
      idToken
      expiresIn
      username
      cognitoUserId
      isNewUser
      isProfileComplete
      tokenType
      sessionKey
    }
  }
`;

export const END_SESSION_MUTATION = `
  mutation EndSession {
    endSession {
      success
    }
  }
`;

export const START_GUEST_SESSION_MUTATION = gql`
  mutation StartSession($type: String!, $queryString: String!) {
  startSession(request: { type: $type, queryString: $queryString }) {
    success
    message
    data
  }
}
`;
