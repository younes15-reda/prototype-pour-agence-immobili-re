import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Notre Expertise & Parcours à Oran',
  description:
    'Découvrez l’histoire, la méthodologie d’estimation et l’équipe de conseillers immobiliers d’El Bahia Prestige à Oran.',
};

export default function AProposLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
