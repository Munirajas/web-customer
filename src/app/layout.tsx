import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import ColorSystemSetter from '@/components/ColorSystemSetter';
import Footer from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { queryKeys } from '@/hooks/queryKeys';
import { getQueryClient } from '@/lib/queryClient';
import { themeInitScript } from '@/lib/theme';
import GuestSessionInit from '@/modules/auth/components/guestSessionInit';
import { getActiveSessionUser } from '@/modules/auth/lib/refresh';
import { getAccessToken, getGuestSession } from '@/modules/auth/lib/session';
import { getMainLocationHours } from '@/modules/funnels/lib/locationHours';
import { QueryProvider } from '@/providers/QueryProvider';
import ToastProvider from '@/providers/ToastProvider';
import { mulish } from './fonts';
import '@hlt/react-component-library/style';
import './globals.css';

const APP_THEME = 'default-light' as const;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: 'HL Customer web app',
  description: 'Created by Hobby Lobby Team',
  robots: { follow: true, index: true },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const queryClient = getQueryClient();
  const [token, guest, locationHours] = await Promise.all([
    getAccessToken(),
    getGuestSession(),
    getMainLocationHours(),
  ]);

  const needsGuestSession = !token && !guest;

  await queryClient.query({
    queryKey: queryKeys.session,
    queryFn: getActiveSessionUser,
  });

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${mulish.className} antialiased`}>
        <Script id="color-system-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <ColorSystemSetter variant={APP_THEME} />
        <GuestSessionInit enabled={needsGuestSession} />
        <QueryProvider>
          <HydrationBoundary state={dehydrate(queryClient)}>
            <ToastProvider>
              <div className="min-h-screen bg-surface-primary text-text-primary">
                <Header hours={locationHours} />
                {children}
                <Footer hours={locationHours} />
              </div>
            </ToastProvider>
          </HydrationBoundary>
        </QueryProvider>
      </body>
    </html>
  );
}
