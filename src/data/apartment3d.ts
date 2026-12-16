export type ViewMode3D = 'facade' | 'exploded' | 'plan';

export interface RoomTourStep {
  id: 'overview' | 'living' | 'kitchen' | 'suite' | 'terrace';
  label: string;
  shortLabel: string;
  areaM2: number;
  levelLabel: string;
  headline: string;
  description: string;
  materials: string[];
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
  badge: string;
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
    label: 'Vue Globale',
    shortLabel: 'Façade',
    areaM2: 340,
    levelLabel: 'Penthouse Signature • Canastel',
    headline: 'Architecture Méditerranéenne en Porte-à-Faux',
    description:
      'Volume pur en pierre calcaire claire, baies vitrées toute hauteur en acier noir et terrasse panoramique dominant la baie d’Oran.',
    materials: ['Pierre calcaire', 'Acier thermolaqué', 'Terre cuite d’Oran'],
    cameraPosDesktop: [9.8, 5.8, 10.6],
    cameraPosMobile: [12.4, 7.2, 13.8],
    target: [0, 1.2, 0.2],
    recommendedMode: 'facade',
  },
  {
    id: 'living',
    label: 'Salon Panoramique',
    shortLabel: 'Salon',
    areaM2: 68,
    levelLabel: 'Réception • Double Orientation',
    headline: 'Séjour Cathédrale Ouvert sur l’Horizon',
    description:
      'Un espace de réception baigné de lumière naturelle avec cheminée en pierre ocre rétroéclairée, lustre anneau et vue directe sur le littoral.',
    materials: ['Lin naturel', 'Marbre forêt', 'Acier noir mat'],
    cameraPosDesktop: [6.4, 4.6, 5.2],
    cameraPosMobile: [7.8, 5.8, 6.8],
    target: [2.2, 0.9, -1.0],
    recommendedMode: 'exploded',
  },
  {
    id: 'kitchen',
    label: 'Cuisine & Îlot',
    shortLabel: 'Cuisine',
    areaM2: 34,
    levelLabel: 'Espace Culinaire • Sur-Mesure',
    headline: 'Îlot Monolithique en Travertin & Cave Vitrée',
    description:
      'Cuisine architecturale équipée d’un îlot sculptural en pierre claire, cave à boissons rétroéclairée et suspension linéaire chaude.',
    materials: ['Pierre calcaire', 'Noyer cannelé', 'Marbre forêt'],
    cameraPosDesktop: [-5.8, 4.8, 2.4],
    cameraPosMobile: [-6.8, 6.2, 4.2],
    target: [-2.3, 1.0, -2.2],
    recommendedMode: 'exploded',
  },
  {
    id: 'suite',
    label: 'Suite Parentale',
    shortLabel: 'Suite',
    areaM2: 46,
    levelLabel: 'Aile Privée • Confort Circadien',
    headline: 'Suite Nocturne avec Dressing Verrière',
    description:
      'Sanctuaire privé séparé par une claustra en noyer massif, dressing vitré fumé rétroéclairé et accès direct au lounge extérieur.',
    materials: ['Parquet noyer', 'Verre fumé', 'Lin naturel'],
    cameraPosDesktop: [-5.6, 4.3, 4.8],
    cameraPosMobile: [-6.8, 5.6, 6.4],
    target: [-2.4, 0.85, 0.1],
    recommendedMode: 'exploded',
  },
  {
    id: 'terrace',
    label: 'Terrasse & Piscine',
    shortLabel: 'Terrasse',
    areaM2: 95,
    levelLabel: 'Extérieur • Plein Sud-Ouest',
    headline: 'Piscine Miroir & Brasero sous Pergola',
    description:
      'Bassin à débordement chauffé avec éclairage LED subaquatique, pergola bioclimatique motorisée et salon brasero face au coucher du soleil.',
    materials: ['Teck marin', 'Pierre antidérapante', 'Lames terracotta'],
    cameraPosDesktop: [5.4, 3.8, 8.6],
    cameraPosMobile: [6.8, 5.4, 11.2],
    target: [0.4, 0.45, 2.7],
    recommendedMode: 'facade',
  },
];

export const POINTS_OF_INTEREST_3D: PointOfInterest3D[] = [
  {
    id: 'poi-glazing',
    roomId: 'living',
    number: '01',
    title: 'Baies Vitrées Triple Vitrage',
    badge: 'Vue Mer 180°',
    metric: '3.10 m de hauteur',
    summary:
      'Châssis minimalistes en acier noir thermolaqué avec contrôle solaire et isolation phonique renforcée.',
    position: [2.6, 1.65, 1.05],
    cameraPosDesktop: [6.2, 3.6, 5.8],
    cameraPosMobile: [7.6, 4.8, 7.6],
    target: [2.3, 1.2, 0.6],
    recommendedMode: 'facade',
  },
  {
    id: 'poi-island',
    roomId: 'kitchen',
    number: '02',
    title: 'Îlot Monolithique Calcaire',
    badge: 'Sur-Mesure',
    metric: '34 m² culinaires',
    summary:
      'Bloc de pierre claire taillé d’un tenant avec prise en main dissimulée, éclairage d’ambiance et tabourets en terre cuite.',
    position: [-2.35, 1.15, -2.1],
    cameraPosDesktop: [-5.6, 4.7, 2.1],
    cameraPosMobile: [-6.6, 6.0, 3.8],
    target: [-2.35, 0.9, -2.1],
    recommendedMode: 'exploded',
  },
  {
    id: 'poi-suite',
    roomId: 'suite',
    number: '03',
    title: 'Suite & Dressing Fumé',
    badge: 'Espace Privatif',
    metric: '46 m² dédiés',
    summary:
      'Tête de lit architecturale en noyer cannelé, luminaires suspendus réglables et dressing vitré rétroéclairé.',
    position: [-2.85, 1.05, 0.15],
    cameraPosDesktop: [-5.4, 4.2, 4.6],
    cameraPosMobile: [-6.6, 5.5, 6.1],
    target: [-2.6, 0.8, 0.15],
    recommendedMode: 'exploded',
  },
  {
    id: 'poi-pool',
    roomId: 'terrace',
    number: '04',
    title: 'Piscine Miroir Chauffée',
    badge: 'Domotique KNX',
    metric: 'Lame d’eau 8 × 3 m',
    summary:
      'Débordement périphérique silencieux, pompe à chaleur intégrée et scénario lumineux subaquatique pour la nuit.',
    position: [2.5, 0.35, 2.75],
    cameraPosDesktop: [6.0, 3.5, 7.8],
    cameraPosMobile: [7.4, 5.0, 10.2],
    target: [2.2, 0.3, 2.6],
    recommendedMode: 'facade',
  },
  {
    id: 'poi-pergola',
    roomId: 'terrace',
    number: '05',
    title: 'Pergola Bioclimatique',
    badge: 'Lames Orientables',
    metric: 'Contrôle solaire',
    summary:
      'Structure porte-à-faux en lames aluminium terracotta motorisées avec ruban LED chaud intégré pour les soirées d’Oran.',
    position: [-2.4, 3.35, 2.4],
    cameraPosDesktop: [-5.2, 4.8, 8.2],
    cameraPosMobile: [-6.2, 6.0, 10.8],
    target: [-1.8, 2.1, 2.2],
    recommendedMode: 'facade',
  },
];
