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

export const INITIAL_ADMIN_MESSAGES: AdminMessage[] = [
  {
    id: 'msg-demo-01',
    senderName: 'Profil Démo 01',
    senderPhone: '06 00 00 00 01',
    senderEmail: 'demo-01@exemple.invalid',
    neighborhood: 'Canastel',
    type: 'Achat',
    subject: 'Demande de fiche technique — Villa Canastel (prop-01)',
    message:
      'Message de démonstration : souhait d’obtenir les cotes du terrain et le descriptif des menuiseries pour le dossier référence prop-01.',
    date: 'Démo 01',
    isRead: false,
    status: 'Nouveau',
  },
  {
    id: 'msg-demo-02',
    senderName: 'Profil Démo 02',
    senderPhone: '06 00 00 00 02',
    senderEmail: 'demo-02@exemple.invalid',
    neighborhood: 'Akid Lotfi',
    type: 'Estimation',
    subject: 'Simulation d’estimation — Appartement Akid Lotfi',
    message:
      'Message de démonstration : test de réception d’une demande d’évaluation indicative pour un bien de 240 m² sur le secteur Akid Lotfi.',
    date: 'Démo 02',
    isRead: false,
    status: 'Nouveau',
  },
  {
    id: 'msg-demo-03',
    senderName: 'Profil Démo 03',
    senderPhone: '06 00 00 00 03',
    senderEmail: 'demo-03@exemple.invalid',
    neighborhood: 'Point du Jour',
    type: 'Vente',
    subject: 'Mise en catalogue démo — Secteur Point du Jour',
    message:
      'Message de démonstration : exemple de dossier vendeur incluant plans architecturaux et livret de présentation.',
    date: 'Démo 03',
    isRead: true,
    status: 'En cours',
  },
  {
    id: 'msg-demo-04',
    senderName: 'Profil Démo 04',
    senderPhone: '06 00 00 00 04',
    senderEmail: 'demo-04@exemple.invalid',
    neighborhood: 'Les Dunes',
    type: 'Achat',
    subject: 'Recherche littorale — Secteur Les Dunes',
    message:
      'Message de démonstration : critère de sélection sur le littoral ouest avec accès terrasse.',
    date: 'Démo 04',
    isRead: true,
    status: 'Traité',
  },
  {
    id: 'msg-demo-05',
    senderName: 'Organisation Démo 05',
    senderPhone: '06 00 00 00 05',
    senderEmail: 'demo-05@exemple.invalid',
    neighborhood: 'Millénium',
    type: 'Autre',
    subject: 'Renseignement surface tertiaire — Millénium',
    message:
      'Message de démonstration : demande d’information sur les locaux vitrés en pied d’immeuble sur l’axe Millénium.',
    date: 'Démo 05',
    isRead: true,
    status: 'Traité',
  },
];

export const MOCK_TRAFFIC_DATA = [
  { day: 'J-6', vues: 42, contacts: 4 },
  { day: 'J-5', vues: 58, contacts: 6 },
  { day: 'J-4', vues: 65, contacts: 8 },
  { day: 'J-3', vues: 89, contacts: 10 },
  { day: 'J-2', vues: 74, contacts: 7 },
  { day: 'J-1', vues: 95, contacts: 9 },
  { day: 'Jour J', vues: 112, contacts: 12 },
];

export const MOCK_DISTRIBUTION_BY_TYPE = [
  { name: 'Villas', count: 2, value: 33 },
  { name: 'Penthouses', count: 1, value: 17 },
  { name: 'Appartements', count: 2, value: 33 },
  { name: 'Commercial', count: 1, value: 17 },
];

export const MOCK_PRICE_BY_NEIGHBORHOOD = [
  { neighborhood: 'Canastel', priceM2: 285000 },
  { neighborhood: 'Akid Lotfi', priceM2: 240000 },
  { neighborhood: 'Point du Jour', priceM2: 260000 },
  { neighborhood: 'Les Dunes', priceM2: 220000 },
  { neighborhood: 'Millénium', priceM2: 210000 },
  { neighborhood: 'Courbet', priceM2: 195000 },
];

const STORAGE_KEYS = {
  PROPERTIES: 'elbahia_admin_properties_v3',
  MESSAGES: 'elbahia_admin_messages_v3',
};

export const getStoredProperties = (): Property[] => {
  if (typeof window === 'undefined') return PROPERTIES_DATA;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
    return data ? JSON.parse(data) : PROPERTIES_DATA;
  } catch {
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
  } catch {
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
