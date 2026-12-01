import type { Address } from './address';

export interface User {
  id: string | number;
  email?: string;
  name?: string;
  lastName?: string;
  userName?: string;
  password?: string;
  phoneNumber?: string;
  dob?: string; //Date of Birth
  address?: Address;
}
