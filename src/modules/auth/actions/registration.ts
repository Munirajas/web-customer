'use server';

import { z } from 'zod';
import { verifySession } from '@/lib/dal';
import { UPDATE_USER_INFO } from '@/modules/users/graphql/mutations';
import type { ActionResult } from '@/types/auth.types';
import { authenticatedRequest } from '../lib/authenticatedRequest';

const registrationSchema = z.object({
  firstName: z.string().min(1, 'First name is required').trim(),
  lastName: z.string().trim().optional(),
  phone: z.string().trim().optional(),
});

export async function completeRegistrationAction(
  firstName: string,
  lastName?: string,
  phone?: string,
): Promise<ActionResult> {
  const authSession = await verifySession();
  if (!authSession) return { success: false, error: 'Unauthorized' };

  const validated = registrationSchema.safeParse({
    firstName,
    lastName,
    phone,
  });
  if (!validated.success) {
    return {
      success: false,
      error: validated.error.issues[0]?.message ?? 'Invalid input',
    };
  }

  try {
    await authenticatedRequest(UPDATE_USER_INFO, validated.data);
    return { success: true, data: undefined, session: '' };
  } catch (e) {
    return { success: false, error: (e as Error).message };
  }
}
