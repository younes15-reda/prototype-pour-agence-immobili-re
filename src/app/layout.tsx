import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'El Bahia Prestige | Immobilier de Luxe à Oran',
  description: 'Agence immobilière d\'exception à Oran. Découvrez nos villas de luxe, penthouses et appartements de haut standing sur Canastel, Akid Lotfi, Point du Jour et les Dunes.',
  keywords: ['Immobilier Oran', 'Villa Oran', 'Penthouse Akid Lotfi', 'Canastel luxe', 'Agence immobilière Algérie'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="bg-cream-100 dark:bg-dark-900 text-slate-900 dark:text-slate-100 antialiased selection:bg-gold-500 selection:text-white flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
