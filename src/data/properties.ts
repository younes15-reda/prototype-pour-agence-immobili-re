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
  gallery: string[];
  description: string;
  highlights: string[];
  yearBuilt: number;
}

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
    mainImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Située sur les hauteurs très prisées de Canastel, cette demeure contemporaine d\'exception offre des prestations de très haut standing. Architecture épurée aux lignes méditerranéennes, vastes pièces de vie baignées de lumière avec baies vitrées toute hauteur donnant sur la baie d\'Oran. Cuisine ultra-moderne, suite parentale de 80m² avec dressing et spa privé, jardin paysagé avec piscine à débordement chauffée.',
    highlights: [
      'Vue imprenable sur la baie d\'Oran',
      'Domotique intégrée & sécurité 24/7',
      'Piscine à débordement chauffée',
      'Sous-sol aménagé avec salle de cinéma & garage 4 véhicules'
    ],
    yearBuilt: 2023
  },
  {
    id: 'prop-02',
    title: 'Penthouse Royal Akid Lotfi',
    subtitle: 'Terrasse suspended 180m² avec vue dégagée',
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
    mainImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Au dernier étage d\'une résidence sécurisée de haut prestige à Akid Lotfi, ce penthouse déploie des prestations rares sur le marché oranais. Séjour cathédrale de 90m², finitions en marbre d\'Italie et boiseries nobles. Immense terrasse aménagée avec jacuzzi privatifs et coin barbecue orienté coucher de soleil.',
    highlights: [
      'Accès ascenseur privé sécurisé par badge',
      'Terrasse à 360° sur toute la ville',
      'Jacuzzi extérieur & espace solarium',
      'Deux places de parking en sous-sol'
    ],
    yearBuilt: 2022
  },
  {
    id: 'prop-03',
    title: 'Résidence Contemporaine Point du Jour',
    subtitle: 'Appartement Haut Standing F5 avec finitions italiennes',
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
    mainImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-37f13fb0977c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Superbe appartement F5 spacieux et lumineux situé au cœur du quartier résidentiel du Point du Jour. Climatisation centralisée, isolation phonique et thermique haut de gamme, cuisine équipée allemande et suite parentale avec balcon privé.',
    highlights: [
      'Proximité immédiate des axes majeurs & écoles',
      'Gardiennage 24/7 & vidéosurveillance',
      'Résidence calme avec espaces verts'
    ],
    yearBuilt: 2021
  },
  {
    id: 'prop-04',
    title: 'Villa Architecturale Les Dunes',
    subtitle: 'Jardin tropical, piscine privée & finitions bronze',
    type: 'Villa',
    status: 'Exclusivité',
    price: 210000000,
    priceFormatted: '210 000 000 DA',
    location: {
      neighborhood: 'Les Dunes',
      city: 'Ain El Turk',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.748, lng: -0.760 },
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
    mainImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Une véritable œuvre d\'art architecturale nichée aux Dunes, bordant le littoral. Conçue par un cabinet renommé, elle marie la chaleur du bois noble avec la structure en béton lissé et verre feuilleté. Espace bien-être, hammam traditionnel marocain réinventé et accès privé direct à la plage.',
    highlights: [
      'Accès plage direct à pied',
      'Hammam traditionnel & sauna',
      'Système solaire photovoltaïque haute efficacité',
      'Deux studios de service indépendants'
    ],
    yearBuilt: 2024
  },
  {
    id: 'prop-05',
    title: 'Espace Commercial Prime Millénium',
    subtitle: 'Showroom prestige sur grande avenue très passante',
    type: 'Local Commercial',
    status: 'A vendre',
    price: 135000000,
    priceFormatted: '135 000 000 DA',
    location: {
      neighborhood: 'Millénium',
      city: 'Oran',
      wilaya: 'Oran (31)',
      coordinates: { lat: 35.698, lng: -0.590 },
    },
    features: {
      surface: 450,
      rooms: 4,
      bedrooms: 0,
      bathrooms: 2,
      garage: true,
      dpe: 'A',
    },
    mainImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Emplacement N°1 ultra commercial sur le boulevard principal du quartier Millénium. Façade vitrée de 18 mètres linéaires, idéale pour siège de banque, agence de luxe ou showroom automobile/mode.',
    highlights: [
      'Linéaire de vitrine exceptionnel',
      'Parking visiteurs réservé',
      'Accès PMR complet & monte-charge'
    ],
    yearBuilt: 2022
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
    mainImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Le charme haussmannien revisité en plein cœur d\'Oran. Cet appartement d\'exception conserve tout le caractère d\'origine : belle hauteur sous plafond (3m60), parquet massif d\'époque entièrement restauré, cheminées en marbre et balcon filant.',
    highlights: [
      'Cachet de l\'ancien d\'exception',
      'Rénovation intégrale par architecte d\'intérieur en 2023',
      'À deux pas du Front de mer'
    ],
    yearBuilt: 1955
  }
];

export const AGENCY_STATS = [
  { label: "Années d'Excellence", value: 20, suffix: "+", icon: "Award" },
  { label: "Biens Vendus & Loués", value: 1250, suffix: "+", icon: "Building2" },
  { label: "Taux de Satisfaction Clients", value: 98, suffix: "%", icon: "TrendingUp" },
  { label: "Wilayas d'Intervention", value: 15, suffix: "", icon: "MapPin" }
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
  { month: 'Déc', ventes: 79, prixMoyen: 31.0 }
];

export const CLIENT_REVIEWS = [
  {
    id: 1,
    name: "Dr. Karim BENALI",
    role: "Propriétaire d'une Villa à Canastel",
    comment: "El Bahia Prestige a su valoriser ma propriété avec une discrétion et un grand professionnalisme. Vente conclue en moins de 45 jours au prix estimé.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 2,
    name: "Sarah & Yassine KHALDI",
    role: "Acquéreurs d'un Penthouse à Akid Lotfi",
    comment: "Une expérience fluide du premier rendez-vous jusqu'à la signature chez le notaire. L'accompagnement personnalisé et les conseils d'expert font toute la différence.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 3,
    name: "M. Reda TOUMI",
    role: "Investisseur Immobilier",
    comment: "Les données du marché fournies par leur équipe m'ont permis de réaliser deux investissements locatifs très rentables sur Oran. Une réactivité exemplaire.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  }
];
