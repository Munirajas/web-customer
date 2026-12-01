export interface Address {
  id: string | number;
  type?: string;
  address?: string;
  aptNumber?: string | number | null; // Apartment number
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string | number;
}
