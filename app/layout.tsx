import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from './components/Providers';
import { siteConfig } from '@/lib/data';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.title.en}`,
  description: siteConfig.tagline.en,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.title.en}`,
    description: siteConfig.tagline.en,
    url: 'https://acbportfolio.vercel.app',
    siteName: siteConfig.name,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: siteConfig.name }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.title.en}`,
    description: siteConfig.tagline.en,
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/portfolio_favicon.png',
    apple: '/portfolio_favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <meta name="google-site-verification" content="pT_8Kp2I44n3WEBQC93nuYLMse13b4VxbbddU1JsxFg" />
      <body className="bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 antialiased transition-colors duration-300">
        <Providers>{children}</Providers>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
