import type React from 'react';
import './globals.css';
import type { Metadata } from 'next';
import { Raleway } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { Toaster } from 'sonner';
import { ConsoleGreeting } from './components/ConsoleGreeting';

// Raleway is a variable font: leaving out `weight` loads one file that covers
// every weight (100-900) instead of a separate file per weight.
const raleway = Raleway({
  subsets: ['latin'],
  variable: '--font-raleway',
  display: 'swap',
});

const SITE_URL = 'https://www.elizabethtreimanisevents.com';

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#business`,
  name: 'Elizabeth Treimanis Events',
  description:
    'Wedding planning and coordination: full-service planning, partial planning, month-of and day-of coordination.',
  url: SITE_URL,
  email: 'hello@elizabethtreimanisevents.com',
  image: `${SITE_URL}/websiteContent/og-image.jpg`,
  founder: {
    '@type': 'Person',
    name: 'Elizabeth Treimanis',
  },
  sameAs: [
    'https://www.instagram.com/elizabethtreimanisevents',
    'https://www.tiktok.com/@elizabethtreimanisevents',
    'https://bsky.app/profile/elizabethtreimanisevents.com',
    'https://www.zola.com/wedding-vendors/wedding-planners/elizabeth-treimanis-events',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Wedding planning services',
    itemListElement: [
      'Full Service Planning',
      'Partial Planning',
      'Month-of Coordination',
      'Day-of Coordination',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  title: 'Elizabeth Treimanis Events - Wedding Coordination and Planning',
  description:
    'Calm, personal wedding planning and coordination, from full-service planning to day-of management, so you can enjoy every moment of your wedding.',
  publisher: 'Elizabeth Treimanis Events',
  creator: 'Joshua Grossman',
  keywords: [
    'wedding planning',
    'event coordination',
    'wedding coordinator',
    'wedding planner',
    'wedding services',
    'event planning',
    'wedding',
    'wedding events',
    'wedding coordination',
  ],

  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Elizabeth Treimanis Events',
    title: 'Elizabeth Treimanis Events - Wedding Coordination and Planning',
    description:
      'Calm, personal wedding planning and coordination, from full-service planning to day-of management, so you can enjoy every moment of your wedding.',
    locale: 'en_US',
    images: [
      {
        url: '/websiteContent/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Bride and groom making their grand exit through guests waving ribbon wands',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elizabeth Treimanis Events - Wedding Coordination and Planning',
    description:
      'Calm, personal wedding planning and coordination, from full-service planning to day-of management, so you can enjoy every moment of your wedding.',
    images: ['/websiteContent/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body className={`${raleway.className} font-raleway`}>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        {children}
        <Toaster position='top-center' richColors />
        <ConsoleGreeting />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
