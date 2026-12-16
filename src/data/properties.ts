export interface Property {
  id: string;
  title: string;
  subtitle: string;
  type: 'Villa' | 'Appartement' | 'Penthouse' | 'Local Commercial' | 'Terrain';
  status: 'A vendre' | 'Nouveau' | 'Exclusivité' | 'Vendu';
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
    title: 'Villa Méditerranéenne d\'Exception',
    subtitle: 'Vue panoramique sur la mer & piscine à débordement',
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
      dpe: 'A+',
    },
    mainImage: `${BASE}/hero-villa.webp`,
    mobileImage: `${BASE}/hero-villa-mobile.webp`,
    gallery: [
      `${BASE}/hero-villa.webp`,
      `${BASE}/interior-living.webp`,
      `${BASE}/penthouse-akid.webp`,
      `${BASE}/og-architecture.webp`,
    ],
    description:
      'Située sur les hauteurs très prisées de Canastel, cette demeure contemporaine d\'exception offre des prestations de très haut standing. Architecture épurée aux lignes méditerranéennes, vastes pièces de vie baignées de lumière avec baies vitrées toute hauteur donnant sur la baie d\'Oran. Cuisine ultra-moderne, suite parentale de 80m² avec dressing et spa privé, jardin paysagé avec piscine à débordement chauffée.',
    highlights: [
      'Vue imprenable sur la baie d\'Oran',
      'Domotique intégrée & sécurité 24/7',
      'Piscine à débordement chauffée',
      'Sous-sol aménagé avec salle de cinéma & garage 4 véhicules',
    ],
    yearBuilt: 2023,
  },
  {
    id: 'prop-02',
    title: 'Penthouse Royal Akid Lotfi',
    subtitle: 'Terrasse suspendue 180m² avec vue dégagée',
    type: 'Penthouse',
    status: 'Nouveau',
    price: 95000000,
    priceFormatted: '95 000 000 DA',
    location: {
      neighborhood: 'Akid Lotfi',
      city: 'Oran',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.712, lng: -0.601 },
    },
    features: {
      surface: 340,
      rooms: 6,
      bedrooms: 4,
      bathrooms: 3,
      garage: true,
      seaView: true,
      floor: 12,
      dpe: 'A',
    },
    mainImage: `${BASE}/penthouse-akid.webp`,
    mobileImage: `${BASE}/penthouse-akid-mobile.webp`,
    gallery: [
      `${BASE}/penthouse-akid.webp`,
      `${BASE}/interior-living.webp`,
      `${BASE}/og-architecture.webp`,
      `${BASE}/hero-villa.webp`,
    ],
    description:
      'Au dernier étage d\'une résidence sécurisée de haut prestige à Akid Lotfi, ce penthouse déploie des prestations rares sur le marché oranais. Séjour cathédrale de 90m², finitions en pierre naturelle et boiseries nobles. Immense terrasse aménagée orientée coucher de soleil.',
    highlights: [
      'Accès ascenseur privé sécurisé par badge',
      'Terrasse à 360° sur toute la ville',
      'Solarium & salon d’extérieur minéral',
      'Deux places de parking en sous-sol',
    ],
    yearBuilt: 2022,
  },
  {
    id: 'prop-03',
    title: 'Résidence Contemporaine Point du Jour',
    subtitle: 'Appartement Haut Standing F5 avec finitions architecturales',
    type: 'Appartement',
    status: 'A vendre',
    price: 48000000,
    priceFormatted: '48 000 000 DA',
    location: {
      neighborhood: 'Point du Jour',
      city: 'Oran',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.705, lng: -0.622 },
    },
    features: {
      surface: 195,
      rooms: 5,
      bedrooms: 3,
      bathrooms: 2,
      garage: true,
      floor: 5,
      dpe: 'B',
    },
    mainImage: `${BASE}/interior-living.webp`,
    mobileImage: `${BASE}/interior-living-mobile.webp`,
    gallery: [
      `${BASE}/interior-living.webp`,
      `${BASE}/penthouse-akid.webp`,
      `${BASE}/haussmann-courbet.webp`,
    ],
    description:
      'Superbe appartement F5 spacieux et lumineux situé au cœur du quartier résidentiel du Point du Jour. Climatisation centralisée, isolation phonique et thermique haut de gamme, cuisine équipée et suite parentale avec balcon privé.',
    highlights: [
      'Proximité immédiate des axes majeurs & écoles',
      'Gardiennage 24/7 & vidéosurveillance',
      'Résidence calme avec espaces verts',
    ],
    yearBuilt: 2021,
  },
  {
    id: 'prop-04',
    title: 'Villa Architecturale Les Dunes',
    subtitle: 'Moucharabieh terracotta, bassin privé & architecture côtière',
    type: 'Villa',
    status: 'Exclusivité',
    price: 210000000,
    priceFormatted: '210 000 000 DA',
    location: {
      neighborhood: 'Les Dunes',
      city: 'Ain El Turk',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.748, lng: -0.76 },
    },
    features: {
      surface: 820,
      rooms: 11,
      bedrooms: 6,
      bathrooms: 6,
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
      `${BASE}/hero-villa.webp`,
      `${BASE}/interior-living.webp`,
    ],
    description:
      'Une œuvre architecturale nichée aux Dunes, bordant le littoral. Conçue autour de volumes de béton minéral et d’un brise-soleil en terre cuite perforée, elle offre une fraîcheur naturelle, un bassin miroir et un accès privé vers la plage.',
    highlights: [
      'Accès plage direct à pied',
      'Brise-soleil bioclimatique en terre cuite',
      'Système solaire photovoltaïque haute efficacité',
      'Deux studios de service indépendants',
    ],
    yearBuilt: 2024,
  },
  {
    id: 'prop-05',
    title: 'Espace Commercial Prime Millénium',
    subtitle: 'Galerie showroom double hauteur sur grande avenue',
    type: 'Local Commercial',
    status: 'A vendre',
    price: 135000000,
    priceFormatted: '135 000 000 DA',
    location: {
      neighborhood: 'Millénium',
      city: 'Oran',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.698, lng: -0.59 },
    },
    features: {
      surface: 450,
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
      `${BASE}/og-architecture.webp`,
    ],
    description:
      'Emplacement stratégique sur le boulevard principal du quartier Millénium. Façade vitrée double hauteur avec colonnade en pierre calcaire cannelée, idéale pour siège de banque, galerie d’architecture ou showroom.',
    highlights: [
      'Linéaire de vitrine exceptionnel',
      'Parking visiteurs réservé',
      'Accès PMR complet & monte-charge',
    ],
    yearBuilt: 2022,
  },
  {
    id: 'prop-06',
    title: 'Appartement de Maître Courbet',
    subtitle: 'Hauteur sous plafond, moulures & parquet en chêne',
    type: 'Appartement',
    status: 'A vendre',
    price: 36000000,
    priceFormatted: '36 000 000 DA',
    location: {
      neighborhood: 'Courbet / Centre-Ville',
      city: 'Oran',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.699, lng: -0.635 },
    },
    features: {
      surface: 160,
      rooms: 4,
      bedrooms: 3,
      bathrooms: 2,
      floor: 2,
      dpe: 'C',
    },
    mainImage: `${BASE}/haussmann-courbet.webp`,
    mobileImage: `${BASE}/haussmann-courbet-mobile.webp`,
    gallery: [
      `${BASE}/haussmann-courbet.webp`,
      `${BASE}/interior-living.webp`,
    ],
    description:
      'Le charme haussmannien revisité en plein cœur d\'Oran. Cet appartement conserve tout son caractère d\'origine : belle hauteur sous plafond (3m60), parquet en point de Hongrie restauré, cheminée en marbre sombre et balcons sur la rade.',
    highlights: [
      'Cachet patrimonial restauré',
      'Rénovation intégrale par architecte d\'intérieur en 2023',
      'À deux pas du Front de mer',
    ],
    yearBuilt: 1955,
  },
];

export const AGENCY_STATS = [
  { label: "Années d'Excellence", value: 20, suffix: "+", icon: "Award" },
  { label: "Biens Vendus & Loués", value: 1250, suffix: "+", icon: "Building2" },
  { label: "Taux de Satisfaction Clients", value: 98, suffix: "%", icon: "TrendingUp" },
  { label: "Wilayas d'Intervention", value: 15, suffix: "", icon: "MapPin" },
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

export const CLIENT_REVIEWS = [
  {
    id: 1,
    name: "Dr. Karim BENALI",
    initials: "KB",
    role: "Propriétaire d'une Villa à Canastel",
    comment:
      "El Bahia Prestige a su valoriser ma propriété avec discrétion et méthode. Dossier complet et vente conclue au prix estimé en 45 jours.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah & Yassine KHALDI",
    initials: "SK",
    role: "Acquéreurs d'un Penthouse à Akid Lotfi",
    comment:
      "Un accompagnement rigoureux du premier repérage jusqu'à la signature chez le notaire. La modélisation des espaces nous a permis de décider à distance.",
    rating: 5,
  },
  {
    id: 3,
    name: "M. Reda TOUMI",
    initials: "RT",
    role: "Investisseur Immobilier",
    comment:
      "Les repères chiffrés du marché oranais fournis par leur équipe m'ont permis d'arbitrer deux investissements locatifs pertinents sur Akid et Millénium.",
    rating: 5,
  },
];
