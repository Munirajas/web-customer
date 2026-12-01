import type { SessionUser } from '@/types/auth.types';

/** Texto para UI: prioriza nombre del backend GraphQL, luego userName legacy, luego email */
export function userDisplayName(user: SessionUser | null | undefined): string {
  if (!user) return '';
  const name = user.name?.trim();
  if (name) return name;
  const email = user.email?.trim();
  if (email) return email;
  return '';
}
