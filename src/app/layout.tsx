import type { Metadata, Viewport } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { LuxuryCursor } from '@/components/ui/LuxuryCursor';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0F1F1C' },
    { media: '(prefers-color-scheme: light)', color: '#F7F6F2' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hennaneihab-svg.github.io'),
  title: {
    default: 'El Bahia Prestige | Immobilier Architectural & Visite 3D à Oran',
    template: '%s | El Bahia Prestige Oran',
  },
  description:
    'Agence immobilière d’architecture et biens singuliers à Oran (prototype de démonstration). Explorez en 3D nos villas et penthouses à Canastel, Akid Lotfi et Les Dunes.',
  keywords: [
    'Immobilier Oran',
    'Villa architecturale Canastel',
    'Penthouse Akid Lotfi',
    'Visite 3D appartement Oran',
    'El Bahia Prestige',
  ],
  icons: {
    icon: [
      { url: '/prototype-pour-agence-immobili-re/favicon.svg', type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'fr_DZ',
    siteName: 'El Bahia Prestige Immobilier',
    title: 'El Bahia Prestige | Immobilier Architectural & Visite 3D à Oran',
    description:
      'Villas côtières à Canastel, penthouses à Akid Lotfi et maquette 3D interactive pièce par pièce.',
    images: [
      {
        url: '/prototype-pour-agence-immobili-re/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'El Bahia Prestige — Architecture côtière et visite 3D à Oran',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'El Bahia Prestige | Immobilier Architectural & Visite 3D à Oran',
    description:
      'Villas côtières à Canastel, penthouses à Akid Lotfi et visite 3D interactive à Oran.',
    images: ['/prototype-pour-agence-immobili-re/og-image.jpg'],
  },
};

const realEstateAgentJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'El Bahia Prestige Immobilier',
  description:
    'Prototype vitrine front-end d’agence immobilière à Oran : villas, penthouses et locaux commerciaux avec visite 3D interactive.',
  email: 'contact@elbahia-prestige.dz',
  telephone: '+213 41 55 90 90',
  image: '/prototype-pour-agence-immobili-re/og-image.jpg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Boulevard Millénium, Résidence El Bahia',
    addressLocality: 'Oran',
    postalCode: '31000',
    addressCountry: 'DZ',
  },
  areaServed: [
    'Canastel, Oran',
    'Akid Lotfi, Oran',
    'Point du Jour, Oran',
    'Les Dunes, Ain El Turk',
    'Millénium, Oran',
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Saturday',
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
      ],
      opens: '09:00',
      closes: '18:30',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`dark scroll-smooth ${fraunces.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-cream-100 dark:bg-dark-900 text-dark-900 dark:text-cream-100 antialiased selection:bg-gold-500 selection:text-white flex flex-col min-h-[100svh]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateAgentJsonLd) }}
        />
        <SmoothScrollProvider>
          <LuxuryCursor />
          <Header />
          <main className="flex-grow pt-20 pb-safe">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
