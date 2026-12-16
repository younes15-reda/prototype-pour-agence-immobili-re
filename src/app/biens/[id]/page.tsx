import React from 'react';
import type { Metadata } from 'next';
import { PROPERTIES_DATA } from '@/data/properties';
import { PropertyDetailClient } from '@/components/ui/PropertyDetailClient';
import Link from 'next/link';

export async function generateStaticParams() {
  return PROPERTIES_DATA.map((property) => ({
    id: property.id,
  }));
}

interface PageProps {
  params: {
    id: string;
  };
}

export function generateMetadata({ params }: PageProps): Metadata {
  const property = PROPERTIES_DATA.find((item) => item.id === params.id);
  if (!property) {
    return {
      title: 'Bien introuvable',
      description: 'Le bien demandé n’est pas disponible dans le catalogue.',
    };
  }
  return {
    title: `${property.title} — ${property.location.neighborhood}`,
    description: `${property.subtitle}. ${property.features.surface} m², ${property.features.bedrooms} chambres à ${property.location.neighborhood}, ${property.location.city}.`,
    openGraph: {
      title: `${property.title} | El Bahia Architecture`,
      description: property.subtitle,
      images: [{ url: property.mainImage }],
    },
  };
}

export default function PropertyDetailPage({ params }: PageProps) {
  const property = PROPERTIES_DATA.find((item) => item.id === params.id);

  if (!property) {
    return (
      <div className="max-w-4xl mx-auto py-24 px-4 text-center space-y-6">
        <h1 className="font-display text-3xl font-bold">Bien introuvable</h1>
        <p className="text-slate-500">Le bien recherché n&apos;existe pas ou n&apos;est plus disponible au catalogue.</p>
        <Link href="/biens" className="inline-block px-6 py-3 rounded-xl bg-terracotta-500 text-white font-medium">
          Retour au Catalogue
        </Link>
      </div>
    );
  }

  return <PropertyDetailClient property={property} />;
}
