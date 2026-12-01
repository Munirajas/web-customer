import { gql } from 'graphql-request';

export const UPDATE_USER_INFO = gql`
  mutation UpsertUser(
    $phone: String!
    $firstName: String!
    $lastName: String!
  ) {
    upsertUser(
      request: {
        type: "CUSTOMER"
        phone: $phone
        firstName: $firstName
        lastName: $lastName
      }
    ) {
      message
      data
    }
  }
`;
