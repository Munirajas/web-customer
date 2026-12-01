'use server';

import z from 'zod';
import { verifySession } from '@/lib/dal';
import { authenticatedRequest } from '@/modules/auth/lib/authenticatedRequest';
import { UPDATE_USER_INFO } from '../graphql/mutations';

export type UpdateUserState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

const schema = z.object({
  //name: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  phone: z.string(),
  email: z.email(),
});

export async function updateUser(_prev: UpdateUserState, formData: FormData) {
  const session = await verifySession();

  if (!session) {
    throw new Error('Unauthorized');
  }

  const validatedFields = schema.safeParse({
    //name: formData.get('name'),
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    phone: formData.get('phone'),
    email: formData.get('email'),
  });

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Verify the information.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  //do the mutation
  try {
    await authenticatedRequest(UPDATE_USER_INFO, validatedFields.data);
    return {
      success: true,
      message: 'Profile updated',
    };
  } catch (e) {
    return {
      success: false,
      message: (e as Error).message,
    };
  }
}
