export const GET_CUSTOMER_SALES_FUNNELS = `
  query GetCustomerSalesFunnel($sessionKey: String!) {
    getCustomerSalesFunnel(request: { sessionKey: $sessionKey }) {
      salesFunnelId
      salesFunnelName
      urlSlug
      isInquiryFunnel
    }
  }
`;

export const GET_CUSTOMER_SALES_FUNNEL_BY_ID = `
  query GetCustomerSalesFunnelById($salesFunnelId: Int!, $sessionKey: String!) {
    getCustomerSalesFunnelById(
      request: { salesFunnelId: $salesFunnelId, sessionKey: $sessionKey }
    ) {
      salesFunnelId
      salesFunnelName
      urlSlug
      isInquiryFunnel
      details {
        salesFunnelId
        urlSlug
        isDateRequired
        salesCutoffLocalTime
      }
      amenities {
        funnelOrder
        amenityId
        amenityName
        amenityDescription
        amenityTypeId
        amenityTypeName
        amenityTimezone
        allScheduleDates {
          startDateTime
          endDateTime
        }
        configuration {
          __typename
          ... on RentalConfiguration {
            squareFootage
            maxCapacityStanding
            maxCapacitySitting
            maxCapacityRoundTable
            isGeneralAdmissionIncluded
          }
          ... on ParkingConfiguration {
            isOnsite
            parkingUrl
          }
        }
        pricing {
          amenityPriceTypeId
          amenityPriceTypeName
          amenityPriceTypeBasePrice
          amenityPriceTypeDescription
        }
      }
    }
  }
`;

export const GET_AVAILABLE_AMENITY_DATES = `
  query GetAvailableAmenityDates(
    $sessionKey: String!
    $amenityId: Int!
    $timezone: String!
  ) {
    getAvailableAmenityDates(
      request: {
        sessionKey: $sessionKey
        amenityId: $amenityId
        timezone: $timezone
      }
    ) {
      success
      message
      data
    }
  }
`;

export const GET_LOCATION_OPERATION_HOURS = `
  query GetLocationOperationHours($sessionKey: String!) {
    getLocationOperationHours(request: { sessionKey: $sessionKey }) {
      success
      message
      data
    }
  }
`;
