import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { COOKIE_KEYS, COOKIE_OPTIONS, GUEST_SESSION } from '@/lib/constants';
import { isProtectedPath } from '@/lib/routes';
import { createGuestSessionId } from '@/modules/auth/lib/createGuestSession';

function safeInternalPath(path: string | null) {
  if (!path?.startsWith('/') || path.startsWith('//') || path.includes('\\')) {
    return null;
  }
  return path;
}

function withGuestCookie(request: NextRequest, guestId: string) {
  const requestHeaders = new Headers(request.headers);
  const cookies = (request.headers.get('cookie') ?? '')
    .split(';')
    .map((part) => part.trim())
    .filter((part) => part && !part.startsWith(`${GUEST_SESSION}=`));
  cookies.push(`${GUEST_SESSION}=${guestId}`);
  requestHeaders.set('cookie', cookies.join('; '));

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.cookies.set(GUEST_SESSION, guestId, COOKIE_OPTIONS);
  return response;
}

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isAuth = request.cookies.has(COOKIE_KEYS.ACCESS_TOKEN);

  if (path === '/') {
    return NextResponse.redirect(
      new URL(isAuth ? '/profile' : '/home', request.nextUrl),
    );
  }

  if (!isAuth && isProtectedPath(path)) {
    const login = new URL('/login', request.nextUrl);
    login.searchParams.set('from', path);
    return NextResponse.redirect(login);
  }

  if (isAuth && path === '/login') {
    const from = safeInternalPath(request.nextUrl.searchParams.get('from'));
    const destination = from && isProtectedPath(from) ? from : '/profile';
    return NextResponse.redirect(new URL(destination, request.nextUrl));
  }

  if (!isAuth && !request.cookies.has(GUEST_SESSION)) {
    const guestId = await createGuestSessionId();
    if (guestId) {
      return withGuestCookie(request, guestId);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
