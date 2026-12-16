export type RoomId =
  | 'entrance'
  | 'living'
  | 'kitchen'
  | 'bedroom'
  | 'bathroom'
  | 'terrace'
  | 'exterior';

export interface RoomHotspot {
  id: string;
  targetRoomId: RoomId;
  label: string;
  shortTag: string;
  /** Pourcentage horizontal (0–100) dans l'image panoramique élargie */
  xPercent: number;
  /** Pourcentage vertical (0–100) dans l'image panoramique */
  yPercent: number;
}

export interface RoomPhotoStep {
  id: RoomId;
  stepNumber: string;
  label: string;
  shortLabel: string;
  areaM2: number;
  orientation: string;
  headline: string;
  description: string;
  materials: string[];
  photoDesktop: string;
  photoMobile: string;
  photoAlt: string;
  sourceCredit: string;
  isFirstPriority?: boolean;
  hotspots: RoomHotspot[];
}

const BASE = '/prototype-pour-agence-immobili-re/images';

export const APARTMENT_TOUR_ROOMS: RoomPhotoStep[] = [
  {
    id: 'entrance',
    stepNumber: '01',
    label: 'Entrée & Galerie',
    shortLabel: 'Entrée',
    areaM2: 14,
    orientation: 'Nord-Ouest • Palier Privatif',
    headline: 'Hall d’Accueil en Chêne Clair & Acier Noir',
    description:
      'Distribution fluide dès l’entrée : porte palière vitrée à cadre noir mat, parquet chêne large lame et couloir ouvrant directement sur les espaces jour et nuit.',
    materials: ['Parquet chêne', 'Acier noir mat', 'Plâtre minéral'],
    photoDesktop: `${BASE}/room-entrance.webp`,
    photoMobile: `${BASE}/room-entrance-mobile.webp`,
    photoAlt:
      'Entrée contemporaine d’appartement avec parquet chêne clair, porte vitrée à châssis noir mat, console minimaliste et couloir de distribution',
    sourceCredit: 'Photo libre de droits — Unsplash (photo-1628744876657-abd5086695dc)',
    isFirstPriority: true,
    hotspots: [
      {
        id: 'hs-entry-bedroom',
        targetRoomId: 'bedroom',
        label: 'Couloir vers Suite & Salle de Bain',
        shortTag: 'Aile Nuit',
        xPercent: 24,
        yPercent: 48,
      },
      {
        id: 'hs-entry-living',
        targetRoomId: 'living',
        label: 'Rejoindre le Salon Panoramique',
        shortTag: 'Salon',
        xPercent: 52,
        yPercent: 62,
      },
      {
        id: 'hs-entry-exterior',
        targetRoomId: 'exterior',
        label: 'Voir la Façade Extérieure',
        shortTag: 'Extérieur',
        xPercent: 72,
        yPercent: 54,
      },
    ],
  },
  {
    id: 'living',
    stepNumber: '02',
    label: 'Salon Panoramique',
    shortLabel: 'Salon',
    areaM2: 52,
    orientation: 'Plein Sud • Vue Baie d’Oran',
    headline: 'Séjour Baigné de Lumière sur la Méditerranée',
    description:
      'Double hauteur sous plafond à corniches sobres, cheminée en travertin terre cuite et grandes portes-fenêtres métalliques ouvrant plein sud vers l’horizon.',
    materials: ['Travertin rose d’Oran', 'Marbre vert', 'Lin structuré'],
    photoDesktop: `${BASE}/interior-living.webp`,
    photoMobile: `${BASE}/interior-living-mobile.webp`,
    photoAlt:
      'Salon lumineux d’appartement contemporain à Oran doté d’une cheminée en pierre terre cuite et de grandes portes vitrées sur la mer',
    sourceCredit: 'Rendu architectural généré (Nano Banana)',
    hotspots: [
      {
        id: 'hs-living-terrace',
        targetRoomId: 'terrace',
        label: 'Sortir sur le Balcon & Terrasse',
        shortTag: 'Terrasse',
        xPercent: 50,
        yPercent: 48,
      },
      {
        id: 'hs-living-kitchen',
        targetRoomId: 'kitchen',
        label: 'Passer vers la Cuisine & Îlot',
        shortTag: 'Cuisine',
        xPercent: 76,
        yPercent: 54,
      },
      {
        id: 'hs-living-entrance',
        targetRoomId: 'entrance',
        label: 'Retour vers l’Entrée',
        shortTag: 'Entrée',
        xPercent: 24,
        yPercent: 58,
      },
    ],
  },
  {
    id: 'kitchen',
    stepNumber: '03',
    label: 'Cuisine & Îlot',
    shortLabel: 'Cuisine',
    areaM2: 28,
    orientation: 'Est • Ouverte sur le Séjour',
    headline: 'Cuisine Épurée à Îlot Central Monolithique',
    description:
      'Plan ouvert sur le salon avec îlot en pierre claire trois places, façades mates sans poignées, cave intégrée et électroménager encastré noir mat.',
    materials: ['Quartz veiné', 'Laque pierre mate', 'Tasseaux chêne'],
    photoDesktop: `${BASE}/room-kitchen.webp`,
    photoMobile: `${BASE}/room-kitchen-mobile.webp`,
    photoAlt:
      'Cuisine ouverte contemporaine avec îlot central en pierre claire, trois chaises hautes et armoires mates intégrées',
    sourceCredit:
      'Photo libre de droits — Unsplash (photo-1792541706809-e1e3046e7784)',
    hotspots: [
      {
        id: 'hs-kitchen-bedroom',
        targetRoomId: 'bedroom',
        label: 'Accéder à la Chambre Principale',
        shortTag: 'Chambre',
        xPercent: 76,
        yPercent: 46,
      },
      {
        id: 'hs-kitchen-living',
        targetRoomId: 'living',
        label: 'Revenir au Salon Panoramique',
        shortTag: 'Salon',
        xPercent: 28,
        yPercent: 72,
      },
    ],
  },
  {
    id: 'bedroom',
    stepNumber: '04',
    label: 'Chambre Principale',
    shortLabel: 'Chambre',
    areaM2: 34,
    orientation: 'Sud-Ouest • Accès Terrasse',
    headline: 'Suite Nocturne avec Dressing Verrière & Noyer',
    description:
      'Tête de lit toute hauteur en lames de noyer massif, penderie vitrée fumée sur la gauche et baies pliantes en acier noir prolongées sur le balcon marin.',
    materials: ['Noyer cannelé', 'Verre fumé', 'Travertin mat'],
    photoDesktop: `${BASE}/room-bedroom.webp`,
    photoMobile: `${BASE}/room-bedroom-mobile.webp`,
    photoAlt:
      'Chambre principale épurée avec tête de lit en bois cannelé de noyer, dressing vitré rétroéclairé et accès terrasse vue mer',
    sourceCredit: 'Rendu architectural généré (Nano Banana)',
    hotspots: [
      {
        id: 'hs-bedroom-bathroom',
        targetRoomId: 'bathroom',
        label: 'Entrer dans la Salle de Bain Ardoise',
        shortTag: 'Salle de Bain',
        xPercent: 24,
        yPercent: 52,
      },
      {
        id: 'hs-bedroom-terrace',
        targetRoomId: 'terrace',
        label: 'Ouvrir sur le Balcon & Terrasse',
        shortTag: 'Terrasse',
        xPercent: 75,
        yPercent: 55,
      },
    ],
  },
  {
    id: 'bathroom',
    stepNumber: '05',
    label: 'Salle de Bain',
    shortLabel: 'SDB',
    areaM2: 16,
    orientation: 'Ouest • Imposte Haute Vitrée',
    headline: 'Salle d’Eau Minérale en Ardoise & Baignoire Îlot',
    description:
      'Grès cérame anthracite grand format, baignoire îlot en résine blanche, douche de tête derrière paroi dépolie et double meuble vasque suspendu.',
    materials: ['Grès ardoise mat', 'Verre dépoli', 'Robinetterie noire'],
    photoDesktop: `${BASE}/room-bathroom.webp`,
    photoMobile: `${BASE}/room-bathroom-mobile.webp`,
    photoAlt:
      'Salle de bain moderne sombre en grès ardoise avec baignoire îlot blanche, douche vitrée dépolie et meuble vasque suspendu',
    sourceCredit: 'Photo libre de droits — Unsplash (photo-1600566752355-35792bedcfea)',
    hotspots: [
      {
        id: 'hs-bath-bedroom',
        targetRoomId: 'bedroom',
        label: 'Retour vers la Chambre Principale',
        shortTag: 'Chambre',
        xPercent: 54,
        yPercent: 52,
      },
      {
        id: 'hs-bath-entrance',
        targetRoomId: 'entrance',
        label: 'Revenir à la Galerie d’Entrée',
        shortTag: 'Entrée',
        xPercent: 22,
        yPercent: 48,
      },
    ],
  },
  {
    id: 'terrace',
    stepNumber: '06',
    label: 'Balcon & Terrasse',
    shortLabel: 'Terrasse',
    areaM2: 48,
    orientation: 'Plein Sud • Horizon Baie',
    headline: 'Terrasse Panoramique & Garde-Corps Vitré',
    description:
      'Dallage en pierre calcaire claire, bacs architecturaux en terre cuite, pergola d’ombrage et salon extérieur dominant la rade et le littoral oranais.',
    materials: ['Pierre calcaire', 'Jardinières terre cuite', 'Verre feuilleté'],
    photoDesktop: `${BASE}/penthouse-akid.webp`,
    photoMobile: `${BASE}/penthouse-akid-mobile.webp`,
    photoAlt:
      'Grande terrasse d’appartement penthouse carrelée en pierre claire avec salon extérieur, jardinières en terre cuite et vue sur la baie',
    sourceCredit: 'Rendu architectural généré (Nano Banana)',
    hotspots: [
      {
        id: 'hs-terrace-living',
        targetRoomId: 'living',
        label: 'Rentrer dans le Salon Panoramique',
        shortTag: 'Salon',
        xPercent: 75,
        yPercent: 52,
      },
      {
        id: 'hs-terrace-exterior',
        targetRoomId: 'exterior',
        label: 'Observer la Façade Extérieure',
        shortTag: 'Façade',
        xPercent: 28,
        yPercent: 46,
      },
    ],
  },
  {
    id: 'exterior',
    stepNumber: '07',
    label: 'Vue Extérieure',
    shortLabel: 'Extérieur',
    areaM2: 192,
    orientation: 'Façade Sud • Côte d’Oran',
    headline: 'Architecture Côtière en Pierre Taille & Vitrage',
    description:
      'Ensemble résidentiel de trois niveaux en parement calcaire chaud, balcons continus vitrés sur profilés noirs et aménagements paysagers méditerranéens.',
    materials: ['Pierre naturelle', 'Béton architectural blanc', 'Cyprès & oliviers'],
    photoDesktop: `${BASE}/room-facade.webp`,
    photoMobile: `${BASE}/room-facade-mobile.webp`,
    photoAlt:
      'Façade extérieure de résidence méditerranéenne contemporaine en pierre naturelle et béton blanc face à la mer',
    sourceCredit: 'Rendu architectural généré (Nano Banana)',
    hotspots: [
      {
        id: 'hs-ext-entrance',
        targetRoomId: 'entrance',
        label: 'Accéder à l’Entrée Principale',
        shortTag: 'Entrée',
        xPercent: 37,
        yPercent: 72,
      },
      {
        id: 'hs-ext-terrace',
        targetRoomId: 'terrace',
        label: 'Monter au Balcon & Terrasse',
        shortTag: 'Terrasse',
        xPercent: 66,
        yPercent: 26,
      },
    ],
  },
];
