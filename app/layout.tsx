import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from './components/Providers';
import { siteConfig, socialLinks } from '@/lib/data';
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

const siteUrl = 'https://acbportfolio.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${siteConfig.name} — ${siteConfig.title.en}`,
  description: siteConfig.tagline.en,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.title.en}`,
    description: siteConfig.tagline.en,
    url: siteUrl,
    siteName: siteConfig.name,
    images: [{ url: '/portfolio_favicon.png', alt: siteConfig.name }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.title.en}`,
    description: siteConfig.tagline.en,
    images: ['/portfolio_favicon.png'],
  },
  icons: {
    icon: '/portfolio_favicon.png',
    apple: '/portfolio_favicon.png',
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  jobTitle: siteConfig.title.en,
  description: siteConfig.tagline.en,
  email: siteConfig.email,
  url: siteUrl,
  address: {
    '@type': 'PostalAddress',
    addressLocality: siteConfig.location,
  },
  sameAs: socialLinks.map((link) => link.href),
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>{children}</Providers>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
