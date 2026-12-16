import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Catalogue des Biens à Oran',
  description:
    'Parcourez les villas contemporaines, penthouses vue mer et résidences sélectionnées à Canastel, Akid Lotfi, Point du Jour et Les Dunes.',
};

export default function BiensLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
