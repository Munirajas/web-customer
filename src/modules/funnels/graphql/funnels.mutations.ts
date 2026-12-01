/** Submit the rental inquiry */
export const CREATE_RENTAL_INQUIRY = `mutation CreateRentalInquiry(
  $sessionKey: String!
  $amenityId: Int!
  $clientCustomerId: Int
  $firstName: String!
  $lastName: String!
  $email: String!
  $phone: String!
  $companyName: String
  $addressLine1: String
  $addressLine2: String
  $city: String
  $state: String
  $country: String
  $zipCode: String
  $timezone: String!
  $rentalStartAt: String!
  $rentalEndAt: String!
  $isRentalDateFlexible: Boolean!
  $totalAttendees: Int!
  $eventTitle: String!
  $eventDescription: String!
  $eventSetUpDescription: String
  $isAudioVisualServicesRequired: Boolean!
  $additionalInformation: String
  $referredBy: String
) {
  createRentalInquiry(
    request: {
      sessionKey: $sessionKey
      amenityId: $amenityId
      clientCustomerId: $clientCustomerId
      firstName: $firstName
      lastName: $lastName
      email: $email
      phone: $phone
      companyName: $companyName
      addressLine1: $addressLine1
      addressLine2: $addressLine2
      city: $city
      state: $state
      country: $country
      zipCode: $zipCode
      timezone: $timezone
      rentalStartAt: $rentalStartAt
      rentalEndAt: $rentalEndAt
      isRentalDateFlexible: $isRentalDateFlexible
      totalAttendees: $totalAttendees
      eventTitle: $eventTitle
      eventDescription: $eventDescription
      eventSetUpDescription: $eventSetUpDescription
      isAudioVisualServicesRequired: $isAudioVisualServicesRequired
      additionalInformation: $additionalInformation
      referredBy: $referredBy
    }
  ) {
    success
    message
    data
  }
}`;
