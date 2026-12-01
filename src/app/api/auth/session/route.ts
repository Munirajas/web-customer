import { NextResponse } from 'next/server';
import { getActiveSessionUser } from '@/modules/auth/lib/refresh';

// GET /api/auth/session
// Decodes idToken cookie and returns user info.
// Used by useSession() hook — zero extra BE calls needed.
export async function GET() {
  const user = await getActiveSessionUser();
  if (!user) return NextResponse.json(null, { status: 401 });
  return NextResponse.json(user);
}
