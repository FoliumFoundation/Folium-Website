import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { IS_PREVIEW_HOST, SITE_CONFIG, SITE_URL } from '@/lib/site-config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.name} — Global ID & Genuine Portfolio`,
    template: `%s · ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  alternates: {
    canonical: SITE_URL,
  },
  robots: IS_PREVIEW_HOST ? { index: false, follow: false } : { index: true, follow: true },
  icons: {
    icon: [{ url: '/brand/folium-logo.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — Global ID & Genuine Portfolio`,
    description: SITE_CONFIG.description,
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    type: 'website',
    locale: 'en_US',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#070E0E' },
    { media: '(prefers-color-scheme: light)', color: '#F8FAFA' },
  ],
};

const themeInitScript = `(function(){try{var p=new URLSearchParams(window.location.search).get('theme');if(p==='light'||p==='dark'){document.documentElement.dataset.theme=p;return;}var s=window.localStorage.getItem('folium-theme');if(s==='light'||s==='dark'){document.documentElement.dataset.theme=s;return;}var prefersLight=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches;document.documentElement.dataset.theme=prefersLight?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="spatial-backdrop" aria-hidden="true" />
        <div className="relative z-10 flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
