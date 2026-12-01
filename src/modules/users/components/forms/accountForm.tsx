'use client';
import { CTA, EmailIcon, Input } from '@hlt/react-component-library';
import { PhoneIcon } from 'lucide-react';
import { useActionState, useEffect } from 'react';
import { toast } from 'react-toastify';
import type { SessionUser } from '@/types/auth.types';
import { type UpdateUserState, updateUser } from '../../lib/updateUser';

interface IUser {
  user: SessionUser | null;
}

const initialState: UpdateUserState = {
  message: '',
  success: false,
};

export default function AccountForm(props: IUser) {
  const { user } = props;
  const [state, action, pending] = useActionState(updateUser, initialState);

  useEffect(() => {
    if (!state.message) return;

    toast.success(state.message);
  }, [state]);

  return (
    <form action={action} data-testid="users-account-form">
      <div className="max-w-sm flex flex-col gap-4">
        <Input
          className="w-full"
          type="text"
          placeholder="First Name"
          label="First Name"
          defaultValue={user?.firstName}
          name="firstName"
          error={state.errors?.firstName ? state.errors?.firstName[0] : ''}
          data-testid="users-account-form-first_name"
        />

        <Input
          className="w-full"
          type="text"
          placeholder="Last Name"
          defaultValue={user?.lastName}
          label="Last Name"
          name="lastName"
          error={state.errors?.lastName ? state.errors?.lastName[0] : ''}
          data-testid="users-account-form-last_name"
        />

        <Input
          className="w-full"
          type="text"
          placeholder="Name"
          label="Email"
          name="email"
          defaultValue={user?.email}
          error={state.errors?.email ? state.errors?.email[0] : ''}
          rightIcon={
            <EmailIcon data-testid="modules-users-components-forms-accountform--emailicon--i1" />
          }
          data-testid="users-account-form-email"
        />

        <Input
          className="w-full"
          type="tel"
          placeholder="(000)-000-0000"
          label="Phone Number"
          name="phone"
          defaultValue={user?.phone}
          error={state.errors?.phone ? state.errors?.phone[0] : ''}
          rightIcon={<PhoneIcon />}
          data-testid="users-account-form-phone_number"
        />

        <CTA type="submit" size="xs" data-testid="users-account-form-submit">
          {pending ? 'Saving' : 'Save'}
        </CTA>
      </div>
    </form>
  );
}
