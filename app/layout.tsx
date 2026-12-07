import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { Providers } from './components/Providers';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { site } from '@/lib/data';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

const fullTitle = `${site.name}, ${site.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: fullTitle, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  verification: { google: 'pT_8Kp2I44n3WEBQC93nuYLMse13b4VxbbddU1JsxFg' },
  openGraph: {
    title: fullTitle,
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [{ url: '/portfolio_favicon.png', alt: site.name }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: fullTitle,
    description: site.description,
    images: ['/portfolio_favicon.png'],
  },
  icons: { icon: '/portfolio_favicon.png', apple: '/portfolio_favicon.png' },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.title,
  description: site.description,
  email: site.email,
  url: site.url,
  address: { '@type': 'PostalAddress', addressLocality: site.location },
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-bg font-sans text-base leading-normal text-fg antialiased transition-colors duration-300">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <Providers>
          <CustomCursor />
          <Header />
          <main className="flex-1 pt-6 lg:pt-22">{children}</main>
          <Footer />
          <div aria-hidden className="h-[calc(88px+env(safe-area-inset-bottom))] bg-bg lg:hidden" />
        </Providers>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
