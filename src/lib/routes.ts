// Public routes
export const PUBLIC_PREFIXES = [
  '/home',
  '/sales',
  '/rentals',
  '/login',
] as const;

function matchesPrefix(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function isPublicPath(pathname: string) {
  return PUBLIC_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix));
}

export function isProtectedPath(pathname: string) {
  return !isPublicPath(pathname);
}
