export interface Property {
  id: string;
  title: string;
  subtitle: string;
  type: 'Villa' | 'Appartement' | 'Penthouse' | 'Local Commercial' | 'Terrain';
  status: 'À vendre' | 'Nouveau' | 'Exclusivité' | 'Vendu';
  price: number; // in DA
  priceFormatted: string;
  location: {
    neighborhood: string;
    city: string;
    wilaya: string;
    coordinates?: { lat: number; lng: number };
  };
  features: {
    surface: number; // m²
    rooms: number;
    bedrooms: number;
    bathrooms: number;
    garage?: boolean;
    pool?: boolean;
    seaView?: boolean;
    garden?: boolean;
    floor?: number;
    dpe?: 'A+' | 'A' | 'B' | 'C';
  };
  mainImage: string;
  mobileImage?: string;
  gallery: string[];
  description: string;
  highlights: string[];
  yearBuilt: number;
}

const BASE = '/prototype-pour-agence-immobili-re/images';

export const PROPERTIES_DATA: Property[] = [
  {
    id: 'prop-01',
    title: 'Villa Contemporaine à Canastel',
    subtitle: 'Vue mer dégagée, piscine à débordement & jardin paysager',
    type: 'Villa',
    status: 'Exclusivité',
    price: 185000000,
    priceFormatted: '185 000 000 DA',
    location: {
      neighborhood: 'Canastel',
      city: 'Oran',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.736, lng: -0.584 },
    },
    features: {
      surface: 650,
      rooms: 9,
      bedrooms: 5,
      bathrooms: 4,
      garage: true,
      pool: true,
      seaView: true,
      garden: true,
      dpe: 'A',
    },
    mainImage: `${BASE}/hero-villa.webp`,
    mobileImage: `${BASE}/hero-villa-mobile.webp`,
    gallery: [
      `${BASE}/hero-villa.webp`,
      `${BASE}/interior-living.webp`,
      `${BASE}/room-terrace.webp`,
      `${BASE}/room-kitchen.webp`,
    ],
    description:
      'Située sur les hauteurs de Canastel face à la Méditerranée, cette villa contemporaine associe pierre calcaire claire, larges baies aluminium à coupure thermique et double niveau de réception ouvrant sur un bassin miroir chauffé.',
    highlights: [
      'Piscine à débordement chauffée avec plage en pierre antidérapante',
      'Menuiseries double vitrage à contrôle solaire',
      'Garage couvert pour trois véhicules',
      'Cuisine ouverte équipée et suite parentale de plain-pied',
    ],
    yearBuilt: 2023,
  },
  {
    id: 'prop-02',
    title: 'Penthouse Panoramique Akid Lotfi',
    subtitle: 'Terrasse 140 m² & vue baie d’Oran',
    type: 'Penthouse',
    status: 'Nouveau',
    price: 120000000,
    priceFormatted: '120 000 000 DA',
    location: {
      neighborhood: 'Akid Lotfi',
      city: 'Oran',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.716, lng: -0.606 },
    },
    features: {
      surface: 340,
      rooms: 6,
      bedrooms: 4,
      bathrooms: 3,
      garage: true,
      pool: false,
      seaView: true,
      garden: false,
      floor: 9,
      dpe: 'A',
    },
    mainImage: `${BASE}/penthouse-akid.webp`,
    mobileImage: `${BASE}/penthouse-akid-mobile.webp`,
    gallery: [
      `${BASE}/penthouse-akid.webp`,
      `${BASE}/interior-living.webp`,
      `${BASE}/room-kitchen.webp`,
      `${BASE}/room-bedroom.webp`,
      `${BASE}/room-bathroom.webp`,
      `${BASE}/room-terrace.webp`,
    ],
    description:
      'Occupant le dernier niveau d’une résidence récente avec ascenseur à accès privatif, ce penthouse réunit un séjour double orientation de 68 m², une cuisine avec îlot pierre, une suite parentale avec salle d’eau ardoise et 140 m² de terrasse.',
    highlights: [
      'Ascenseur à contrôle par badge jusqu’au palier privatif',
      'Distribution complète consultable dans la visite photo interactive',
      'Chauffage au sol et climatisation gainable multi-zones',
      'Deux emplacements de stationnement en sous-sol sécurisé',
    ],
    yearBuilt: 2024,
  },
  {
    id: 'prop-03',
    title: 'Appartement F5 Point du Jour',
    subtitle: 'Prestations minérales & exposition plein sud',
    type: 'Appartement',
    status: 'À vendre',
    price: 68000000,
    priceFormatted: '68 000 000 DA',
    location: {
      neighborhood: 'Point du Jour',
      city: 'Oran',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.702, lng: -0.618 },
    },
    features: {
      surface: 220,
      rooms: 5,
      bedrooms: 3,
      bathrooms: 2,
      garage: true,
      seaView: false,
      dpe: 'B',
    },
    mainImage: `${BASE}/interior-living.webp`,
    mobileImage: `${BASE}/interior-living-mobile.webp`,
    gallery: [
      `${BASE}/interior-living.webp`,
      `${BASE}/room-kitchen.webp`,
      `${BASE}/room-bathroom.webp`,
    ],
    description:
      'Grand F5 traversant dans un immeuble résidentiel calme à Point du Jour. Parquet chêne dans l’espace nuit, cuisine aménagée, triple vitrage acoustique sur l’ensemble des façades.',
    highlights: [
      'Parquet massif chêne clair et dalles grès grand format',
      'Box fermé en sous-sol avec point de recharge électrique',
      'Proximité immédiate des commerces et accès rocade',
      'Livret foncier individuel (donnée indicative démo)',
    ],
    yearBuilt: 2022,
  },
  {
    id: 'prop-04',
    title: 'Villa Front de Mer — Les Dunes',
    subtitle: 'Accès littoral privé & volumes ouverts',
    type: 'Villa',
    status: 'À vendre',
    price: 230000000,
    priceFormatted: '230 000 000 DA',
    location: {
      neighborhood: 'Les Dunes',
      city: 'Ain El Turk',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.741, lng: -0.751 },
    },
    features: {
      surface: 820,
      rooms: 11,
      bedrooms: 6,
      bathrooms: 5,
      garage: true,
      pool: true,
      seaView: true,
      garden: true,
      dpe: 'A+',
    },
    mainImage: `${BASE}/villa-dunes.webp`,
    mobileImage: `${BASE}/villa-dunes-mobile.webp`,
    gallery: [
      `${BASE}/villa-dunes.webp`,
      `${BASE}/room-facade.webp`,
      `${BASE}/room-terrace.webp`,
      `${BASE}/room-bedroom.webp`,
    ],
    description:
      'Propriété balnéaire implantée sur un terrain arboré face à la plage des Dunes. Double séjour cathédrale, six suites indépendantes et dépendance de service en retrait.',
    highlights: [
      'Exposition ouest face au coucher du soleil',
      'Système solaire thermique et groupe électrogène de secours',
      'Terrasse teck marine traitée climat salin',
    ],
    yearBuilt: 2024,
  },
  {
    id: 'prop-05',
    title: 'Espace Tertiaire Boulevard Millénium',
    subtitle: 'Surface commerciale vitrée haute visibilité',
    type: 'Local Commercial',
    status: 'À vendre',
    price: 95000000,
    priceFormatted: '95 000 000 DA',
    location: {
      neighborhood: 'Millénium',
      city: 'Oran',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.706, lng: -0.594 },
    },
    features: {
      surface: 400,
      rooms: 4,
      bedrooms: 0,
      bathrooms: 2,
      garage: true,
      dpe: 'A',
    },
    mainImage: `${BASE}/commercial-millenium.webp`,
    mobileImage: `${BASE}/commercial-millenium-mobile.webp`,
    gallery: [
      `${BASE}/commercial-millenium.webp`,
      `${BASE}/room-facade.webp`,
    ],
    description:
      'Plateau d’angle en rez-de-chaussée sur l’axe boulevard Millénium, adapté pour showroom, cabinet ou siège de représentation. Hauteur sous dalle de 4,50 m avec mezzanine brute.',
    highlights: [
      'Linéaire de vitrine de 18 mètres sur axe passant',
      'Stationnement réservé en façade pour visiteurs',
      'Pré-équipement fibre optique et réseau centralisé',
    ],
    yearBuilt: 2023,
  },
  {
    id: 'prop-06',
    title: 'Appartement Haussmannien — Centre',
    subtitle: 'Volumes anciens réhabilités & balcons filants',
    type: 'Appartement',
    status: 'Exclusivité',
    price: 54000000,
    priceFormatted: '54 000 000 DA',
    location: {
      neighborhood: 'Courbet / Centre-Ville',
      city: 'Oran',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.704, lng: -0.649 },
    },
    features: {
      surface: 195,
      rooms: 5,
      bedrooms: 3,
      bathrooms: 2,
      garage: false,
      seaView: true,
      floor: 2,
      dpe: 'C',
    },
    mainImage: `${BASE}/haussmann-courbet.webp`,
    mobileImage: `${BASE}/haussmann-courbet-mobile.webp`,
    gallery: [
      `${BASE}/haussmann-courbet.webp`,
      `${BASE}/interior-living.webp`,
      `${BASE}/room-bedroom.webp`,
    ],
    description:
      'Appartement d’époque situé en étage noble au centre-ville d’Oran : hauteur sous plafond de 3,60 m, parquet chêne en point de Hongrie restauré et dégagement sur la rade.',
    highlights: [
      'Moulures d’origine conservées et double vitrage neuf',
      'Réhabilitation électrique et thermique réalisée en 2023',
      'Accès immédiat au front de mer et au centre historique',
    ],
    yearBuilt: 1955,
  },
];

// Indicateurs vérifiés issus directement du catalogue de démonstration ci-dessus
export const CATALOGUE_BENCHMARKS = [
  { label: 'Biens au catalogue démo', value: PROPERTIES_DATA.length, suffix: '', icon: 'Building2' },
  { label: 'Quartiers oranais couverts', value: 6, suffix: '', icon: 'MapPin' },
  { label: 'Surface habitable visitable', value: 192, suffix: ' m²', icon: 'Maximize2' },
  { label: 'Pièces en visite photo', value: 7, suffix: '', icon: 'Layers' },
];

export const MARKET_EVOLUTION_DATA = [
  { month: 'Jan', ventes: 32, prixMoyen: 24.5 },
  { month: 'Fév', ventes: 38, prixMoyen: 25.1 },
  { month: 'Mar', ventes: 45, prixMoyen: 25.8 },
  { month: 'Avr', ventes: 42, prixMoyen: 26.2 },
  { month: 'Mai', ventes: 55, prixMoyen: 27.0 },
  { month: 'Juin', ventes: 68, prixMoyen: 28.4 },
  { month: 'Juil', ventes: 84, prixMoyen: 29.5 },
  { month: 'Août', ventes: 76, prixMoyen: 29.8 },
  { month: 'Sept', ventes: 62, prixMoyen: 29.2 },
  { month: 'Oct', ventes: 58, prixMoyen: 29.6 },
  { month: 'Nov', ventes: 64, prixMoyen: 30.1 },
  { month: 'Déc', ventes: 79, prixMoyen: 31.0 },
];

export const TECHNICAL_PILLARS = [
  {
    id: 'pillar-thermal',
    code: '01',
    title: 'Enveloppe & Vitrages Contrôle Solaire',
    summary:
      'Menuiseries aluminium à rupture de pont thermique et double ou triple vitrage adaptées à l’ensoleillement côtier oranais.',
    metric: 'Isolation DPE A / B',
  },
  {
    id: 'pillar-materials',
    code: '02',
    title: 'Matériaux Minéraux & Bois Massif',
    summary:
      'Façades en pierre calcaire claire, sols en grès cérame ardoise antidérapant et boiseries intérieures en noyer ou chêne brossé.',
    metric: 'Finitions durables',
  },
  {
    id: 'pillar-plan',
    code: '03',
    title: 'Parcours Photo Cohérent Pièce par Pièce',
    summary:
      'Chaque zone de l’appartement (entrée, séjour, cuisine ouverte, chambre, salle de bain, terrasse et façade) est documentée en vue panoramique reliée par points de passage.',
    metric: '7 pièces reliées',
  },
];
