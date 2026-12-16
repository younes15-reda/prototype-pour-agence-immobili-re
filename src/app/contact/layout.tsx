import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact & Estimation Confidentielle',
  description:
    'Planifiez une visite privée ou sollicitez une estimation immobilière sur mesure pour votre propriété à Oran.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
