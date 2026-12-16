export type ViewMode3D = 'facade' | 'exploded' | 'plan';
export type SimulatorDisplayMode = '3d' | 'photo';

const IMAGES_BASE = '/prototype-pour-agence-immobili-re/images';

export interface RoomTourStep {
  id: 'overview' | 'living' | 'kitchen' | 'suite' | 'bathroom' | 'terrace';
  label: string;
  shortLabel: string;
  areaM2: number;
  levelLabel: string;
  headline: string;
  description: string;
  materials: string[];
  photoDesktop: string;
  photoMobile: string;
  photoAlt: string;
  photoSource: string;
  cameraPosDesktop: [number, number, number];
  cameraPosMobile: [number, number, number];
  target: [number, number, number];
  recommendedMode: ViewMode3D;
}

export interface PointOfInterest3D {
  id: string;
  roomId: RoomTourStep['id'];
  number: string;
  title: string;
  specLabel: string;
  metric: string;
  summary: string;
  position: [number, number, number];
  cameraPosDesktop: [number, number, number];
  cameraPosMobile: [number, number, number];
  target: [number, number, number];
  recommendedMode: ViewMode3D;
}

export const ROOM_TOUR_STEPS: RoomTourStep[] = [
  {
    id: 'overview',
    label: 'Façade',
    shortLabel: 'Façade',
    areaM2: 340,
    levelLabel: 'Penthouse Canastel • Niveau R+6',
    headline: 'Pavillon Calcaire en Porte-à-Faux sur la Baie',
    description:
      'Volume horizontal en pierre calcaire taillée, menuiseries en acier thermolaqué noir mat et garde-corps vitrés prolongés par une terrasse panoramique.',
    materials: ['Pierre calcaire', 'Acier thermolaqué', 'Lames aluminium'],
    photoDesktop: `${IMAGES_BASE}/room-facade.webp`,
    photoMobile: `${IMAGES_BASE}/room-facade-mobile.webp`,
    photoAlt: 'Façade extérieure contemporaine en pierre calcaire claire et baies vitrées donnant sur la mer à Oran',
    photoSource: 'Visuel architectural généré (Nano Banana)',
    cameraPosDesktop: [9.8, 5.8, 11.2],
    cameraPosMobile: [12.4, 7.2, 14.2],
    target: [-0.5, 1.2, 0.2],
    recommendedMode: 'facade',
  },
  {
    id: 'living',
    label: 'Salon & Séjour',
    shortLabel: 'Salon',
    areaM2: 68,
    levelLabel: 'Réception • Plein Sud / Est',
    headline: 'Séjour Double Exposition & Coin Repas',
    description:
      'Pièce de réception ouverte sur la mer avec canapé en lin structuré, cheminée linéaire intégrée au parement terre cuite et table en noyer six couverts.',
    materials: ['Lin texturé', 'Marbre vert', 'Noyer huilé'],
    photoDesktop: `${IMAGES_BASE}/interior-living.webp`,
    photoMobile: `${IMAGES_BASE}/interior-living-mobile.webp`,
    photoAlt: 'Séjour lumineux en pierre claire et noyer ouvrant par de larges baies vitrées sur le littoral',
    photoSource: 'Visuel architectural généré (Nano Banana)',
    cameraPosDesktop: [6.5, 4.5, 5.6],
    cameraPosMobile: [8.0, 5.9, 7.2],
    target: [2.2, 0.85, -1.2],
    recommendedMode: 'exploded',
  },
  {
    id: 'kitchen',
    label: 'Cuisine & Îlot',
    shortLabel: 'Cuisine',
    areaM2: 34,
    levelLabel: 'Plan Ouvert sur Séjour',
    headline: 'Îlot Minéral Monolithique & Comptoir Bar',
    description:
      'Cuisine ouverte dans le prolongement du salon avec façades mates pierre, îlot central à coin repas trois assises et électroménager encastré noir mat.',
    materials: ['Quartz calcaire', 'Laque minérale mate', 'Chêne brossé'],
    photoDesktop: `${IMAGES_BASE}/room-kitchen.webp`,
    photoMobile: `${IMAGES_BASE}/room-kitchen-mobile.webp`,
    photoAlt: 'Cuisine ouverte contemporaine avec îlot central en pierre claire, trois assises et armoires mates',
    photoSource: 'Photo libre de droits — Unsplash (photo-1792541706809-e1e3046e7784)',
    cameraPosDesktop: [-1.4, 5.4, 4.2],
    cameraPosMobile: [-1.6, 6.8, 5.6],
    target: [-1.5, 0.85, -2.35],
    recommendedMode: 'exploded',
  },
  {
    id: 'suite',
    label: 'Suite Parentale',
    shortLabel: 'Suite',
    areaM2: 46,
    levelLabel: 'Aile Sud-Ouest • Accès Terrasse',
    headline: 'Chambre Principale & Dressing Fumé',
    description:
      'Espace nuit isolé par une cloison à tasseaux de noyer, parquet chêne large lame, tête de lit acoustique toute largeur et baie directe vers la pergola.',
    materials: ['Parquet chêne', 'Noyer cannelé', 'Verre fumé'],
    photoDesktop: `${IMAGES_BASE}/room-bedroom.webp`,
    photoMobile: `${IMAGES_BASE}/room-bedroom-mobile.webp`,
    photoAlt: 'Suite parentale minimaliste avec boiseries en noyer, lit bas en lin et ouverture sur terrasse',
    photoSource: 'Visuel architectural généré (Nano Banana)',
    cameraPosDesktop: [-1.2, 4.4, 5.8],
    cameraPosMobile: [-1.5, 5.8, 7.2],
    target: [-1.5, 0.8, 0.0],
    recommendedMode: 'exploded',
  },
  {
    id: 'bathroom',
    label: 'Salle de Bain',
    shortLabel: 'SDB',
    areaM2: 22,
    levelLabel: 'Aile Ouest • Finition Ardoise',
    headline: 'Baignoire Îlot, Douche à l’Italienne & Vasques Suspendues',
    description:
      'Pièce d’eau en grès cérame anthracite grand format avec baignoire îlot en résine minérale, paroi dépolie à douche de tête et meuble vasque sous miroir rétroéclairé.',
    materials: ['Grès ardoise mat', 'Verre dépoli', 'Robinetterie noire'],
    photoDesktop: `${IMAGES_BASE}/room-bathroom.webp`,
    photoMobile: `${IMAGES_BASE}/room-bathroom-mobile.webp`,
    photoAlt: 'Salle de bain minérale anthracite avec baignoire îlot blanche, douche vitrée dépolie et meuble vasque suspendu',
    photoSource: 'Photo libre de droits — Unsplash (photo-1600566752355-35792bedcfea)',
    cameraPosDesktop: [-4.45, 5.3, 4.5],
    cameraPosMobile: [-4.45, 6.1, 5.6],
    target: [-4.55, 0.75, -1.15],
    recommendedMode: 'exploded',
  },
  {
    id: 'terrace',
    label: 'Terrasse & Piscine',
    shortLabel: 'Terrasse',
    areaM2: 95,
    levelLabel: 'Extérieur • Plein Sud-Ouest',
    headline: 'Bassin à Débordement & Lounge sous Pergola',
    description:
      'Terrasse continue mêlant platelage teck sous pergola à lames orientables et plage minérale entourant un couloir de nage de huit mètres.',
    materials: ['Teck marin', 'Pierre antidérapante', 'Verre feuilleté'],
    photoDesktop: `${IMAGES_BASE}/room-terrace.webp`,
    photoMobile: `${IMAGES_BASE}/room-terrace-mobile.webp`,
    photoAlt: 'Terrasse en bois teck et pierre claire avec piscine à débordement face à la baie méditerranéenne',
    photoSource: 'Visuel architectural généré (Nano Banana)',
    cameraPosDesktop: [5.4, 4.0, 9.2],
    cameraPosMobile: [6.8, 5.6, 11.8],
    target: [-0.4, 0.45, 2.7],
    recommendedMode: 'facade',
  },
];

export const POINTS_OF_INTEREST_3D: PointOfInterest3D[] = [
  {
    id: 'poi-glazing',
    roomId: 'living',
    number: '01',
    title: 'Baies Coulissantes Double Vitrage',
    specLabel: 'Enveloppe Thermique',
    metric: 'Hauteur 3,10 m',
    summary:
      'Châssis minimalistes à rupture de pont thermique en acier noir et vitrage à contrôle solaire ouvrant intégralement le séjour sur la terrasse.',
    position: [2.55, 1.55, 1.12],
    cameraPosDesktop: [6.2, 3.8, 6.2],
    cameraPosMobile: [7.6, 5.0, 7.8],
    target: [2.2, 1.15, 0.4],
    recommendedMode: 'facade',
  },
  {
    id: 'poi-island',
    roomId: 'kitchen',
    number: '02',
    title: 'Îlot Pierre & Équipement Encastré',
    specLabel: 'Cuisine Ouverte',
    metric: '34 m² habitables',
    summary:
      'Îlot central en pierre claire veinée avec plaque à induction affleurante, trois assises bar et rangements pleine hauteur intégrés.',
    position: [-1.55, 1.15, -2.1],
    cameraPosDesktop: [-1.3, 5.1, 3.8],
    cameraPosMobile: [-1.5, 6.5, 5.2],
    target: [-1.55, 0.9, -2.15],
    recommendedMode: 'exploded',
  },
  {
    id: 'poi-suite',
    roomId: 'suite',
    number: '03',
    title: 'Claustra Noyer & Suite Nocturne',
    specLabel: 'Isolation Acoustique',
    metric: '46 m² privatifs',
    summary:
      'Séparation ajourée en noyer massif filtrant la lumière entre cuisine et espace nuit, avec parquet chêne posé à l’anglaise.',
    position: [-1.5, 1.1, 0.0],
    cameraPosDesktop: [-1.1, 4.2, 5.4],
    cameraPosMobile: [-1.4, 5.6, 6.8],
    target: [-1.5, 0.85, -0.05],
    recommendedMode: 'exploded',
  },
  {
    id: 'poi-bath',
    roomId: 'bathroom',
    number: '04',
    title: 'Baignoire Îlot & Douche Dépolie',
    specLabel: 'Aile d’Eau Ardoise',
    metric: '22 m² minéraux',
    summary:
      'Implantation symétrique regroupant baignoire îlot côté ouest, meuble double vasque suspendu et douche à l’italienne sous châssis haut.',
    position: [-4.55, 1.05, -0.8],
    cameraPosDesktop: [-4.45, 5.1, 4.3],
    cameraPosMobile: [-4.45, 5.9, 5.4],
    target: [-4.55, 0.75, -1.15],
    recommendedMode: 'exploded',
  },
  {
    id: 'poi-pool',
    roomId: 'terrace',
    number: '05',
    title: 'Couloir de Nage 8 × 3 m',
    specLabel: 'Plage & Débordement',
    metric: 'Chauffage pompe à chaleur',
    summary:
      'Bassin en émaux minéraux avec débordement silencieux sur la façade sud et éclairage subaquatique commandé depuis le séjour.',
    position: [2.2, 0.4, 2.75],
    cameraPosDesktop: [5.8, 3.6, 8.2],
    cameraPosMobile: [7.2, 5.1, 10.6],
    target: [2.1, 0.3, 2.6],
    recommendedMode: 'facade',
  },
  {
    id: 'poi-pergola',
    roomId: 'terrace',
    number: '06',
    title: 'Pergola à Lames Orientables',
    specLabel: 'Protection Solaire',
    metric: 'Lames motorisées',
    summary:
      'Structure extérieure en aluminium thermolaqué protégeant le salon d’été sans obstruer la vue mer depuis la suite.',
    position: [-3.1, 3.3, 2.4],
    cameraPosDesktop: [-5.8, 4.8, 8.8],
    cameraPosMobile: [-6.8, 6.1, 11.4],
    target: [-2.4, 2.0, 2.2],
    recommendedMode: 'facade',
  },
];
