import '@fontsource-variable/archivo/wdth.css';
import '@root/site.css';

import type { Metadata, Viewport } from 'next';

import { SITE } from '@root/site/ui';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: [
    { rel: 'icon', type: 'image/x-icon', url: '/favicon.ico' },
    { rel: 'icon', type: 'image/png', url: '/favicon.png' },
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
