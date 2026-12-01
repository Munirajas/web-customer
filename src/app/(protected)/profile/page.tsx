//import { getActiveSessionUser } from '@/modules/auth/lib/refresh';
import AccountForm from '@/modules/users/components/forms/accountForm';
import { getCurrentUser } from '@/modules/users/lib/getCurrentUser';
import { userDisplayName } from '@/modules/users/lib/userDisplayName';

export default async function ProfilePage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-full gap-8 mb-8">
      <div className="uppercase p-4 h-12 bg-surface-secondary text-text-secondary">
        Account Information
      </div>
      <div className="justify-start uppercase p-4">Primary Account Holder</div>
      <div className="flex items-center gap-4 mb-6 p-4">
        <div>
          <h1
            data-testid="app-protected-profile-page--h1--i1"
            className="text-xl font-semibold"
          >
            {userDisplayName(user)}
          </h1>
          {user?.email && (
            <p className="text-sm text-gray-500">{user?.email}</p>
          )}
        </div>
      </div>
      <div className="p-4">
        <AccountForm user={user} />
      </div>
    </div>
  );
}
