import type { Metadata, Viewport } from 'next';
import { Manrope, Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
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
  metadataBase: new URL('https://younes15-reda.github.io'),
  title: {
    default: 'El Bahia Architecture | Sélection Résidentielle & Visite 3D à Oran',
    template: '%s | El Bahia Architecture Oran',
  },
  description:
    'Prototype vitrine front-end dédié à l’architecture résidentielle à Oran : visite interactive 3D, fiches techniques et estimation indicative.',
  keywords: [
    'Architecture Oran',
    'Appartement Canastel',
    'Penthouse Akid Lotfi',
    'Visite 3D appartement',
    'Prototype immobilier Oran',
  ],
  icons: {
    icon: [
      { url: '/prototype-pour-agence-immobili-re/favicon.svg', type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'fr_DZ',
    siteName: 'El Bahia Architecture (Démo)',
    title: 'El Bahia Architecture | Sélection Résidentielle & Visite 3D à Oran',
    description:
      'Villas côtières à Canastel, appartements à Akid Lotfi et maquette 3D interactive pièce par pièce.',
    images: [
      {
        url: '/prototype-pour-agence-immobili-re/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'El Bahia Architecture — Maquette 3D et résidences côtières à Oran',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'El Bahia Architecture | Sélection Résidentielle & Visite 3D à Oran',
    description:
      'Villas côtières à Canastel, appartements à Akid Lotfi et visite 3D interactive.',
    images: ['/prototype-pour-agence-immobili-re/og-image.jpg'],
  },
};

const realEstateAgentJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'El Bahia Architecture (Prototype Démo)',
  description:
    'Prototype front-end de présentation résidentielle à Oran avec simulateur architectural 3D interactif.',
  email: 'contact@exemple.invalid',
  telephone: '+213 00 00 00 00',
  image: '/prototype-pour-agence-immobili-re/og-image.jpg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Boulevard Millénium (adresse de démonstration)',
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`dark scroll-smooth ${manrope.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-cream-100 dark:bg-dark-900 text-dark-900 dark:text-cream-100 antialiased selection:bg-terracotta-500 selection:text-white flex flex-col min-h-[100svh]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateAgentJsonLd) }}
        />
        <SmoothScrollProvider>
          <Header />
          <main className="flex-grow pt-20 pb-safe">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
