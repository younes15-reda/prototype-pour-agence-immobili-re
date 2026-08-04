import { Property, PROPERTIES_DATA } from './properties';

export interface AdminMessage {
  id: string;
  senderName: string;
  senderPhone: string;
  senderEmail: string;
  neighborhood: string;
  type: 'Achat' | 'Vente' | 'Estimation' | 'Autre';
  subject: string;
  message: string;
  date: string;
  isRead: boolean;
  status: 'Nouveau' | 'En cours' | 'Traité';
}

export interface AdminStat {
  activeProperties: number;
  soldThisMonth: number;
  unreadMessages: number;
  totalViews: number;
}

export const INITIAL_ADMIN_MESSAGES: AdminMessage[] = [
  {
    id: 'msg-101',
    senderName: 'Karim HADJ-SAID',
    senderPhone: '06 61 24 55 89',
    senderEmail: 'karim.hs@gmail.com',
    neighborhood: 'Canastel',
    type: 'Achat',
    subject: 'Demande d\'information Villa Canastel (prop-01)',
    message: 'Bonjour, je réside actuellement à l\'étranger et je souhaite me porter acquéreur de la villa d\'exception sur Canastel. Est-il possible d\'organiser une visite virtuelle ou un appel téléphonique avec M. Benalia ? Merci.',
    date: '2024-11-04 14:30',
    isRead: false,
    status: 'Nouveau',
  },
  {
    id: 'msg-102',
    senderName: 'Sara BOUKHATEM',
    senderPhone: '05 50 12 34 56',
    senderEmail: 'sara.boukhatem@outlook.fr',
    neighborhood: 'Akid Lotfi',
    type: 'Estimation',
    subject: 'Demande d\'estimation Penthouse Akid Lotfi (240 m²)',
    message: 'Bonjour l\'équipe El Bahia, j\'aimerais faire estimer mon appartement de type penthouse situé en duplex à Akid Lotfi. Il est entièrement rénové avec matériaux italiens. Merci de me recontacter.',
    date: '2024-11-04 11:15',
    isRead: false,
    status: 'Nouveau',
  },
  {
    id: 'msg-103',
    senderName: 'Dr. Yassine BELKACEM',
    senderPhone: '07 70 88 99 00',
    senderEmail: 'y.belkacem@clinic-oran.dz',
    neighborhood: 'Point du Jour',
    type: 'Vente',
    subject: 'Mise en vente Villa Contemporaine Point du Jour',
    message: 'Nous souhaitons confier l\'exclusivité de la vente de notre villa de 450 m² avec piscine située au Point du Jour à votre agence. Quels sont vos taux de commission et délais moyens ?',
    date: '2024-11-03 18:45',
    isRead: true,
    status: 'En cours',
  },
  {
    id: 'msg-104',
    senderName: 'Nadia MECHERI',
    senderPhone: '06 99 44 22 11',
    senderEmail: 'nadia.m@yahoo.fr',
    neighborhood: 'Les Dunes',
    type: 'Achat',
    subject: 'Recherche villa vue mer Les Dunes',
    message: 'Bonjour, nous recherchons une résidence secondaire pieds dans l\'eau ou vue mer sur la corniche d\'Oran. Notre budget se situe autour de 140 Millions DA.',
    date: '2024-11-02 09:20',
    isRead: true,
    status: 'Traité',
  },
  {
    id: 'msg-105',
    senderName: 'SARL ORAN LOGISTIQUE',
    senderPhone: '041 55 10 20',
    senderEmail: 'direction@oran-logistique.dz',
    neighborhood: 'Millénium',
    type: 'Autre',
    subject: 'Acquisition Immeuble de bureaux Millénium',
    message: 'Nous cherchons un immeuble complet de bureaux R+4 sur l\'axe boulevard Millénium pour notre siège social. Disponibilité souhaitée début 2025.',
    date: '2024-11-01 16:00',
    isRead: true,
    status: 'Traité',
  },
];

export const MOCK_TRAFFIC_DATA = [
  { day: '01 Nov', vues: 420, contacts: 12 },
  { day: '02 Nov', vues: 580, contacts: 18 },
  { day: '03 Nov', vues: 650, contacts: 24 },
  { day: '04 Nov', vues: 890, contacts: 31 },
  { day: '05 Nov', vues: 740, contacts: 22 },
  { day: '06 Nov', vues: 950, contacts: 29 },
  { day: '07 Nov', vues: 1120, contacts: 38 },
];

export const MOCK_DISTRIBUTION_BY_TYPE = [
  { name: 'Villas', count: 3, value: 50 },
  { name: 'Penthouses', count: 1, value: 17 },
  { name: 'Appartements', count: 1, value: 17 },
  { name: 'Commercial', count: 1, value: 16 },
];

export const MOCK_PRICE_BY_NEIGHBORHOOD = [
  { neighborhood: 'Canastel', priceM2: 285000 },
  { neighborhood: 'Akid Lotfi', priceM2: 240000 },
  { neighborhood: 'Point du Jour', priceM2: 260000 },
  { neighborhood: 'Les Dunes', priceM2: 220000 },
  { neighborhood: 'Millénium', priceM2: 210000 },
  { neighborhood: 'Courbet', priceM2: 195000 },
];

// Helper functions for localStorage persistence
const STORAGE_KEYS = {
  PROPERTIES: 'elbahia_admin_properties_v2',
  MESSAGES: 'elbahia_admin_messages_v2',
};

export const getStoredProperties = (): Property[] => {
  if (typeof window === 'undefined') return PROPERTIES_DATA;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
    return data ? JSON.parse(data) : PROPERTIES_DATA;
  } catch (e) {
    return PROPERTIES_DATA;
  }
};

export const setStoredProperties = (properties: Property[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(properties));
  } catch (e) {
    console.error('LocalStorage write error', e);
  }
};

export const getStoredMessages = (): AdminMessage[] => {
  if (typeof window === 'undefined') return INITIAL_ADMIN_MESSAGES;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    return data ? JSON.parse(data) : INITIAL_ADMIN_MESSAGES;
  } catch (e) {
    return INITIAL_ADMIN_MESSAGES;
  }
};

export const setStoredMessages = (messages: AdminMessage[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  } catch (e) {
    console.error('LocalStorage write error', e);
  }
};
