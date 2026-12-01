import { Suspense } from 'react';
import LoginContent from './LoginContent';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 border rounded-sm bg-white shadow-sm text-black">
        <Suspense>
          <LoginContent />
        </Suspense>
      </div>
    </div>
  );
}
