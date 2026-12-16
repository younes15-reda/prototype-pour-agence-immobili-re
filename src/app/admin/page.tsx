'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Property,
  PROPERTIES_DATA,
} from '@/data/properties';
import {
  AdminMessage,
  INITIAL_ADMIN_MESSAGES,
  MOCK_TRAFFIC_DATA,
  MOCK_DISTRIBUTION_BY_TYPE,
  MOCK_PRICE_BY_NEIGHBORHOOD,
  getStoredProperties,
  setStoredProperties,
  getStoredMessages,
  setStoredMessages,
} from '@/data/mock-admin';
import { PropertyModal } from '@/components/admin/PropertyModal';
import { MessageDetailDrawer } from '@/components/admin/MessageDetailDrawer';
import CountUp from 'react-countup';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  Building2,
  LayoutDashboard,
  Home,
  Mail,
  BarChart3,
  Settings,
  LogOut,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  CheckCircle2,
  Bell,
  Sun,
  Moon,
  Info,
  Sparkles,
  TrendingUp,
  MapPin,
  Check,
  X,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();

  // Active Tab: 'dashboard' | 'biens' | 'messages' | 'statistiques' | 'parametres'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'biens' | 'messages' | 'statistiques' | 'parametres'>('dashboard');

  // Dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // Data states
  const [properties, setProperties] = useState<Property[]>([]);
  const [messages, setMessages] = useState<AdminMessage[]>([]);

  // Search & Filter states
  const [propertySearch, setPropertySearch] = useState('');
  const [propertyTypeFilter, setPropertyTypeFilter] = useState('Tous');

  // Modal / Drawer states
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<AdminMessage | null>(null);

  // Toast Feedback State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    setProperties(getStoredProperties());
    setMessages(getStoredMessages());
  }, []);

  // Save changes helper
  const updatePropertiesList = (newProperties: Property[]) => {
    setProperties(newProperties);
    setStoredProperties(newProperties);
  };

  const updateMessagesList = (newMessages: AdminMessage[]) => {
    setMessages(newMessages);
    setStoredMessages(newMessages);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // KPIs
  const activeCount = useMemo(() => properties.filter((p) => p.status !== 'Vendu').length, [properties]);
  const soldCount = useMemo(() => properties.filter((p) => p.status === 'Vendu').length, [properties]);
  const unreadCount = useMemo(() => messages.filter((m) => !m.isRead).length, [messages]);

  // Property CRUD actions
  const handleSaveProperty = (savedProp: Property) => {
    const exists = properties.some((p) => p.id === savedProp.id);
    let updated: Property[];
    if (exists) {
      updated = properties.map((p) => (p.id === savedProp.id ? savedProp : p));
      showToast(`Propriété "${savedProp.title}" mise à jour avec succès !`);
    } else {
      updated = [savedProp, ...properties];
      showToast(`Propriété "${savedProp.title}" ajoutée au catalogue !`);
    }
    updatePropertiesList(updated);
  };

  const handleDeleteProperty = (id: string, title: string) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${title}" ?`)) {
      const updated = properties.filter((p) => p.id !== id);
      updatePropertiesList(updated);
      showToast(`Propriété "${title}" supprimée.`);
    }
  };

  const handleTogglePropertyStatus = (id: string) => {
    const updated = properties.map((p) => {
      if (p.id === id) {
        const nextStatus: Property['status'] =
          p.status === 'A vendre'
            ? 'Exclusivité'
            : p.status === 'Exclusivité'
            ? 'Vendu'
            : 'A vendre';
        showToast(`Statut de "${p.title}" changé en : ${nextStatus}`);
        return { ...p, status: nextStatus };
      }
      return p;
    });
    updatePropertiesList(updated);
  };

  // Message Actions
  const handleMarkMessageAsRead = (id: string) => {
    const updated = messages.map((m) => (m.id === id ? { ...m, isRead: true } : m));
    updateMessagesList(updated);
    if (selectedMessage?.id === id) {
      setSelectedMessage((prev) => (prev ? { ...prev, isRead: true } : null));
    }
    showToast('Message marqué comme lu.');
  };

  const handleDeleteMessage = (id: string) => {
    const updated = messages.filter((m) => m.id !== id);
    updateMessagesList(updated);
    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }
    showToast('Message supprimé.');
  };

  // Filtered Properties List
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(propertySearch.toLowerCase()) ||
        p.location.neighborhood.toLowerCase().includes(propertySearch.toLowerCase());
      const matchesType = propertyTypeFilter === 'Tous' || p.type === propertyTypeFilter;
      return matchesSearch && matchesType;
    });
  }, [properties, propertySearch, propertyTypeFilter]);

  const COLORS = ['#E86F52', '#0F1F1C', '#10B981', '#3B82F6', '#B8432B'];

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-dark-900 text-slate-900 dark:text-slate-100 flex flex-col font-sans">
      
      {/* 1. TOP PROTOTYPE BANNER */}
      <div className="bg-slate-900 text-gold-400 px-4 py-2 text-xs font-semibold text-center border-b border-gold-500/30 flex items-center justify-center gap-2 shrink-0 z-50">
        <Info className="w-4 h-4 text-gold-400 shrink-0" />
        <span>
          Interface de démonstration — Les modifications (biens, messages, statuts) sont enregistrées localement en mémoire (localStorage).
        </span>
      </div>

      {/* 2. MAIN LAYOUT */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* SIDEBAR FIXED LEFT */}
        <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between p-4 border-r border-slate-800 shrink-0 hidden md:flex">
          <div className="space-y-8">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 px-2 pt-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-white shadow-gold">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-white tracking-tight block">
                  El Bahia <span className="text-gold-400 font-sans text-xs uppercase tracking-widest font-light">Admin</span>
                </span>
                <span className="text-[10px] text-slate-400 block -mt-1 font-medium">Oran Prestige Realty</span>
              </div>
            </Link>

            {/* Nav List */}
            <nav className="space-y-1 text-xs sm:text-sm font-medium">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'biens', label: 'Gestion des Biens', icon: Home, count: properties.length },
                { id: 'messages', label: 'Messagerie', icon: Mail, count: unreadCount, badgeColor: 'bg-gold-500 text-white' },
                { id: 'statistiques', label: 'Statistiques & KPIs', icon: BarChart3 },
                { id: 'parametres', label: 'Paramètres Agence', icon: Settings },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-gold-500 text-white font-bold shadow-gold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                    {item.count !== undefined && item.count > 0 && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isActive ? 'bg-white/20 text-white' : item.badgeColor || 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User Profile & Back to Site */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <Link
              href="/"
              className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-gold-400" />
              <span>Voir le Site Public</span>
            </Link>

            <div className="flex items-center gap-3 px-2 pt-1">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80"
                alt="Sofiane BENALIA"
                className="w-9 h-9 rounded-full object-cover border-2 border-gold-500"
              />
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-white truncate">M. Sofiane BENALIA</p>
                <p className="text-[10px] text-gold-400 truncate">Directeur Général</p>
              </div>
            </div>
          </div>
        </aside>

        {/* CONTENT AREA */}
        <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          
          {/* HEADER ADMIN */}
          <header className="p-4 sm:p-6 bg-white dark:bg-dark-850 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between sticky top-0 z-30 shadow-xs">
            <div className="flex items-center gap-3">
              <h1 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white capitalize">
                {activeTab === 'dashboard' ? 'Tableau de Bord Administrateur' : activeTab === 'biens' ? 'Gestion des Biens Immobiliers' : activeTab === 'messages' ? 'Centre de Messagerie Privée' : activeTab === 'statistiques' ? 'Analytique & Marché Oran' : 'Paramètres'}
              </h1>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              {/* Add Property Quick Button */}
              <button
                onClick={() => {
                  setEditingProperty(null);
                  setIsPropertyModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-bold text-xs shadow-gold flex items-center gap-1.5 transition-transform hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Ajouter un Bien</span>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2.5 rounded-full bg-slate-100 dark:bg-dark-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-dark-700 transition-colors"
                aria-label="Toggle Theme"
              >
                {darkMode ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
              </button>

              {/* Notification Center */}
              <button
                onClick={() => setActiveTab('messages')}
                className="relative p-2.5 rounded-full bg-slate-100 dark:bg-dark-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-dark-700 transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-gold-500 animate-ping" />
                )}
              </button>
            </div>
          </header>

          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="p-4 sm:p-8 space-y-8 animate-fade-in">
              
              {/* 4 KPIs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury space-y-3">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    <span>Biens Actifs</span>
                    <Home className="w-4 h-4 text-gold-500" />
                  </div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                    <CountUp start={0} end={activeCount} duration={1.5} />
                    <span className="text-xs text-gold-500 font-sans font-normal ml-2">En catalogue</span>
                  </div>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                    +2 nouveaux ce mois-ci sur Canastel
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury space-y-3">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    <span>Biens Vendus</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                    <CountUp start={0} end={soldCount + 14} duration={1.5} />
                    <span className="text-xs text-emerald-500 font-sans font-normal ml-2">Finalisés</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Volume moyen : 180M DA / vente
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury space-y-3">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    <span>Messages Non Lus</span>
                    <Mail className="w-4 h-4 text-gold-500" />
                  </div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                    <CountUp start={0} end={unreadCount} duration={1.5} />
                    <span className="text-xs text-gold-500 font-sans font-normal ml-2">À traiter</span>
                  </div>
                  <p className="text-[11px] text-gold-500 font-medium">
                    Temps de réponse moyen : 45 min
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury space-y-3">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    <span>Vues Totales</span>
                    <Eye className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                    <CountUp start={0} end={14250} duration={2} separator=" " />
                    <span className="text-xs text-blue-500 font-sans font-normal ml-2">Visites</span>
                  </div>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                    +18.4% ce mois-ci sur le catalogue
                  </p>
                </div>
              </div>

              {/* Main Recharts Area Chart */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                      Évolution du Trafic &amp; Demandes de Contact
                    </h3>
                    <p className="text-xs text-slate-500">Activités enregistrées sur les 7 derniers jours</p>
                  </div>
                  <span className="text-xs font-bold text-gold-500 bg-gold-50 dark:bg-gold-950/40 px-3 py-1 rounded-full border border-gold-500/20">
                    7 derniers jours
                  </span>
                </div>

                <div className="h-72 w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOCK_TRAFFIC_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#E86F52" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#B8432B" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150, 150, 150, 0.15)" />
                      <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(15, 31, 28, 0.94)',
                          borderRadius: '12px',
                          borderColor: 'rgba(232, 111, 82, 0.35)',
                          color: '#fff',
                          fontSize: '13px',
                        }}
                      />
                      <Area type="monotone" dataKey="vues" stroke="#E86F52" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 5 Last Messages Table */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                      Derniers Messages Reçus
                    </h3>
                    <p className="text-xs text-slate-500">Demandes d'estimations et de visites de la clientèle</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('messages')}
                    className="text-xs font-bold text-gold-500 hover:underline flex items-center gap-1"
                  >
                    <span>Voir tout ({messages.length})</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-400 text-[11px] uppercase tracking-wider">
                        <th className="pb-3 font-semibold">Expéditeur</th>
                        <th className="pb-3 font-semibold">Objet / Quartier</th>
                        <th className="pb-3 font-semibold">Date</th>
                        <th className="pb-3 font-semibold">Statut</th>
                        <th className="pb-3 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {messages.slice(0, 5).map((msg) => (
                        <tr key={msg.id} className="hover:bg-slate-50 dark:hover:bg-dark-700/50 transition-colors">
                          <td className="py-3 font-semibold text-slate-900 dark:text-white">
                            <div>{msg.senderName}</div>
                            <span className="text-[11px] font-normal text-slate-400">{msg.senderPhone}</span>
                          </td>
                          <td className="py-3 text-slate-700 dark:text-slate-300 max-w-xs truncate">
                            <div className="font-medium truncate">{msg.subject}</div>
                            <span className="text-[10px] text-gold-500 font-semibold uppercase">{msg.neighborhood}</span>
                          </td>
                          <td className="py-3 text-slate-400 text-xs whitespace-nowrap">{msg.date}</td>
                          <td className="py-3">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                !msg.isRead
                                  ? 'bg-gold-500/20 text-gold-600 dark:text-gold-400 border border-gold-500/30'
                                  : 'bg-slate-100 dark:bg-dark-700 text-slate-500'
                              }`}
                            >
                              {!msg.isRead ? 'Nouveau' : 'Lu'}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <button
                              onClick={() => setSelectedMessage(msg)}
                              className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-dark-700 hover:bg-gold-500 hover:text-white font-medium text-xs transition-colors"
                            >
                              Lire
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: GESTION DES BIENS */}
          {activeTab === 'biens' && (
            <div className="p-4 sm:p-8 space-y-6 animate-fade-in">
              
              {/* Filter Bar */}
              <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Search */}
                <div className="relative w-full sm:w-80">
                  <input
                    type="text"
                    value={propertySearch}
                    onChange={(e) => setPropertySearch(e.target.value)}
                    placeholder="Rechercher par titre ou quartier..."
                    className="w-full p-3 pl-10 rounded-xl bg-slate-100 dark:bg-dark-700 text-xs sm:text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500 border-0"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>

                {/* Filter Type */}
                <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1">
                  {['Tous', 'Villa', 'Penthouse', 'Appartement', 'Local Commercial'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setPropertyTypeFilter(type)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                        propertyTypeFilter === type
                          ? 'bg-gold-500 text-white shadow-gold'
                          : 'bg-slate-100 dark:bg-dark-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Table of Properties */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-400 text-[11px] uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Visuel</th>
                      <th className="pb-3 font-semibold">Biens &amp; Détails</th>
                      <th className="pb-3 font-semibold">Quartier</th>
                      <th className="pb-3 font-semibold">Prix</th>
                      <th className="pb-3 font-semibold">Statut</th>
                      <th className="pb-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredProperties.map((property) => (
                      <tr key={property.id} className="hover:bg-slate-50 dark:hover:bg-dark-700/50 transition-colors">
                        <td className="py-3">
                          <img
                            src={property.mainImage}
                            alt={property.title}
                            className="w-14 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
                          />
                        </td>
                        <td className="py-3 font-semibold text-slate-900 dark:text-white max-w-xs">
                          <div className="line-clamp-1">{property.title}</div>
                          <span className="text-[11px] font-normal text-slate-400">
                            {property.type} • {property.features.surface} m² • {property.features.rooms} PI
                          </span>
                        </td>
                        <td className="py-3 text-slate-700 dark:text-slate-300">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-gold-500" />
                            {property.location.neighborhood}
                          </span>
                        </td>
                        <td className="py-3 font-serif font-bold text-slate-900 dark:text-white whitespace-nowrap">
                          {property.priceFormatted}
                        </td>
                        <td className="py-3">
                          <button
                            onClick={() => handleTogglePropertyStatus(property.id)}
                            className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase transition-transform active:scale-95 ${
                              property.status === 'Vendu'
                                ? 'bg-red-500/10 text-red-500 border border-red-500/20'
                                : property.status === 'Exclusivité'
                                ? 'bg-gold-500/10 text-gold-500 border border-gold-500/20'
                                : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                            }`}
                          >
                            {property.status}
                          </button>
                        </td>
                        <td className="py-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => {
                                setEditingProperty(property);
                                setIsPropertyModalOpen(true);
                              }}
                              className="p-2 rounded-xl bg-slate-100 dark:bg-dark-700 hover:bg-gold-500 hover:text-white text-slate-600 dark:text-slate-300 transition-colors"
                              title="Éditer"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProperty(property.id, property.title)}
                              className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500 hover:text-white text-red-500 transition-colors"
                              title="Supprimer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* TAB 3: MESSAGES */}
          {activeTab === 'messages' && (
            <div className="p-4 sm:p-8 space-y-6 animate-fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
                  <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                    Toutes les Demandes de Contact ({messages.length})
                  </h3>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      onClick={() => setSelectedMessage(msg)}
                      className={`p-4 rounded-2xl cursor-pointer transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                        !msg.isRead
                          ? 'bg-gold-500/5 dark:bg-gold-950/20 border-l-4 border-gold-500'
                          : 'hover:bg-slate-50 dark:hover:bg-dark-700/50'
                      }`}
                    >
                      <div className="space-y-1 max-w-xl">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                            {msg.senderName}
                          </span>
                          <span className="text-xs text-gold-500 font-semibold px-2 py-0.5 rounded-full bg-gold-100 dark:bg-gold-950/40">
                            {msg.type}
                          </span>
                          <span className="text-[10px] text-slate-400">{msg.date}</span>
                        </div>
                        <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
                          {msg.subject}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 italic">
                          "{msg.message}"
                        </p>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        {!msg.isRead && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-gold-500 text-white">
                            Nouveau
                          </span>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMessage(msg);
                          }}
                          className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-dark-700 hover:bg-gold-500 text-white font-medium text-xs transition-colors"
                        >
                          Consulter
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: STATISTIQUES */}
          {activeTab === 'statistiques' && (
            <div className="p-4 sm:p-8 space-y-8 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Pie Chart: Distribution by Type */}
                <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury space-y-4">
                  <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                    Répartition du Portfolio par Catégorie
                  </h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={MOCK_DISTRIBUTION_BY_TYPE}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {MOCK_DISTRIBUTION_BY_TYPE.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-4 text-xs pt-2">
                    {MOCK_DISTRIBUTION_BY_TYPE.map((item, idx) => (
                      <span key={item.name} className="flex items-center gap-1.5 font-medium">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                        {item.name} ({item.count})
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bar Chart: Price per M2 by Neighborhood */}
                <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury space-y-4">
                  <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                    Prix Moyen au m² par Quartier (Oran)
                  </h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={MOCK_PRICE_BY_NEIGHBORHOOD} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150, 150, 150, 0.15)" />
                        <XAxis dataKey="neighborhood" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                        <Tooltip formatter={(val: any) => [`${val.toLocaleString('fr-FR')} DA/m²`, 'Prix Moyen']} />
                        <Bar dataKey="priceM2" fill="#E86F52" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: PARAMÈTRES */}
          {activeTab === 'parametres' && (
            <div className="p-4 sm:p-8 space-y-6 animate-fade-in max-w-3xl">
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 shadow-luxury space-y-6">
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  Paramètres du Cabinet &amp; Agence
                </h3>
                <div className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <label className="block font-semibold mb-1">Nom Commercial de l'Agence</label>
                    <input
                      type="text"
                      defaultValue="El Bahia Prestige Immobilier Oran"
                      className="w-full p-3 rounded-xl bg-slate-100 dark:bg-dark-700 border-0 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Adresse du Siège</label>
                    <input
                      type="text"
                      defaultValue="Boulevard Millénium, Résidence El Bahia, Oran 31000"
                      className="w-full p-3 rounded-xl bg-slate-100 dark:bg-dark-700 border-0 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Téléphone Principal</label>
                    <input
                      type="text"
                      defaultValue="+213 (0) 41 55 90 90"
                      className="w-full p-3 rounded-xl bg-slate-100 dark:bg-dark-700 border-0 text-slate-900 dark:text-white"
                    />
                  </div>
                  <button
                    onClick={() => showToast('Paramètres mis à jour avec succès.')}
                    className="px-6 py-2.5 rounded-xl bg-gold-500 text-white font-bold text-xs shadow-gold"
                  >
                    Sauvegarder les Modifications
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* PROPERTY MODAL */}
      <PropertyModal
        isOpen={isPropertyModalOpen}
        onClose={() => setIsPropertyModalOpen(false)}
        onSave={handleSaveProperty}
        editingProperty={editingProperty}
      />

      {/* MESSAGE DETAIL DRAWER */}
      <MessageDetailDrawer
        message={selectedMessage}
        onClose={() => setSelectedMessage(null)}
        onMarkAsRead={handleMarkMessageAsRead}
        onDelete={handleDeleteMessage}
      />

      {/* TOAST NOTIFICATION FLOATING */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in-up p-4 rounded-2xl bg-slate-900 text-white border border-gold-500/40 shadow-gold flex items-center gap-3 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-gold-400" />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="ml-2 text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}
