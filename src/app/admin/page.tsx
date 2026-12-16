'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Property } from '@/data/properties';
import {
  AdminMessage,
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
  Plus,
  Search,
  Database,
  Edit,
  Trash2,
  CheckCircle2,
  Bell,
  Sun,
  Moon,
  Info,
  MapPin,
  X,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'biens' | 'messages' | 'statistiques' | 'parametres'
  >('dashboard');
  const [darkMode, setDarkMode] = useState(true);
  const [properties, setProperties] = useState<Property[]>([]);
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [propertySearch, setPropertySearch] = useState('');
  const [propertyTypeFilter, setPropertyTypeFilter] = useState('Tous');
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<AdminMessage | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setDarkMode(document.documentElement.classList.contains('dark'));
    setProperties(getStoredProperties());
    setMessages(getStoredMessages());
  }, []);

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
    }, 3200);
  };

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  };

  const activeCount = useMemo(
    () => properties.filter((p) => p.status !== 'Vendu').length,
    [properties]
  );
  const soldCount = useMemo(
    () => properties.filter((p) => p.status === 'Vendu').length,
    [properties]
  );
  const unreadCount = useMemo(
    () => messages.filter((m) => !m.isRead).length,
    [messages]
  );

  const handleSaveProperty = (savedProp: Property) => {
    const exists = properties.some((p) => p.id === savedProp.id);
    const updated = exists
      ? properties.map((p) => (p.id === savedProp.id ? savedProp : p))
      : [savedProp, ...properties];
    showToast(
      exists
        ? `Fiche "${savedProp.title}" mise à jour localement.`
        : `Fiche "${savedProp.title}" ajoutée au catalogue démo.`
    );
    updatePropertiesList(updated);
  };

  const handleDeleteProperty = (id: string, title: string) => {
    if (confirm(`Supprimer la fiche "${title}" du stockage local ?`)) {
      updatePropertiesList(properties.filter((p) => p.id !== id));
      showToast(`Fiche "${title}" supprimée.`);
    }
  };

  const handleTogglePropertyStatus = (id: string) => {
    const updated = properties.map((p) => {
      if (p.id === id) {
        const nextStatus: Property['status'] =
          p.status === 'À vendre'
            ? 'Exclusivité'
            : p.status === 'Exclusivité'
            ? 'Vendu'
            : 'À vendre';
        showToast(`Statut de "${p.title}" basculé sur : ${nextStatus}`);
        return { ...p, status: nextStatus };
      }
      return p;
    });
    updatePropertiesList(updated);
  };

  const handleMarkMessageAsRead = (id: string) => {
    updateMessagesList(messages.map((m) => (m.id === id ? { ...m, isRead: true } : m)));
    if (selectedMessage?.id === id) {
      setSelectedMessage((prev) => (prev ? { ...prev, isRead: true } : null));
    }
    showToast('Message marqué comme lu (local).');
  };

  const handleDeleteMessage = (id: string) => {
    updateMessagesList(messages.filter((m) => m.id !== id));
    if (selectedMessage?.id === id) setSelectedMessage(null);
    showToast('Message supprimé (local).');
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(propertySearch.toLowerCase()) ||
        p.location.neighborhood.toLowerCase().includes(propertySearch.toLowerCase());
      const matchesType = propertyTypeFilter === 'Tous' || p.type === propertyTypeFilter;
      return matchesSearch && matchesType;
    });
  }, [properties, propertySearch, propertyTypeFilter]);

  const COLORS = ['#E86F52', '#172C28', '#1A5448', '#B8432B'];

  const navTabs = [
    { id: 'dashboard', label: 'Tableau', icon: LayoutDashboard },
    { id: 'biens', label: 'Biens', icon: Home, count: properties.length },
    { id: 'messages', label: 'Messages', icon: Mail, count: unreadCount },
    { id: 'statistiques', label: 'Graphiques', icon: BarChart3 },
    { id: 'parametres', label: 'Paramètres', icon: Settings },
  ] as const;

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-dark-900 text-dark-900 dark:text-cream-100 flex flex-col font-sans">
      {/* Top Prototype Notice */}
      <div className="bg-dark-950 text-terracotta-400 px-4 py-2.5 text-xs font-semibold text-center border-b border-cream-100/12 flex items-center justify-center gap-2 shrink-0 z-40">
        <Info className="w-4 h-4 shrink-0" />
        <span>
          Espace de Démonstration Locale — toutes les actions CRUD modifient uniquement le stockage du navigateur (localStorage).
        </span>
      </div>

      <div className="flex flex-1 overflow-x-clip">
        {/* Desktop Sidebar */}
        <aside className="w-64 bg-dark-950 text-slate-300 flex flex-col justify-between p-4 border-r border-cream-100/12 shrink-0 hidden md:flex">
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3 px-2 pt-2">
              <div className="w-9 h-9 rounded-xl bg-terracotta-500 flex items-center justify-center text-white">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-white tracking-tight block">
                  El Bahia{' '}
                  <span className="text-terracotta-400 font-sans text-xs uppercase tracking-widest font-semibold">
                    Démo
                  </span>
                </span>
                <span className="text-[11px] text-slate-400 block -mt-0.5">Gestion Locale</span>
              </div>
            </Link>

            <nav className="space-y-1 text-xs sm:text-sm font-medium">
              {navTabs.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const count = 'count' in item ? item.count : undefined;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-terracotta-500 text-white font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-dark-800'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </span>
                    {count !== undefined && count > 0 && (
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                          isActive ? 'bg-dark-950/35 text-white' : 'bg-dark-800 text-slate-200'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-4 pt-4 border-t border-dark-800">
            <Link
              href="/"
              className="w-full min-h-[44px] py-2.5 px-3 rounded-xl bg-dark-800 hover:bg-dark-700 text-cream-100 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-terracotta-400" />
              <span>Site Public</span>
            </Link>

            <div className="flex items-center gap-3 px-2 pt-1">
              <div className="w-9 h-9 rounded-xl bg-dark-800 border border-terracotta-400/50 text-terracotta-400 font-display font-bold text-xs flex items-center justify-center shrink-0">
                DM
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-white truncate">Session Démo</p>
                <p className="text-[11px] text-slate-400 truncate">Opérateur Front-End</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Panel */}
        <div className="flex-1 flex flex-col min-w-0">
          <header className="p-4 sm:p-6 bg-white dark:bg-dark-850 border-b border-dark-900/10 dark:border-cream-100/12 flex items-center justify-between gap-3">
            <h1 className="font-display text-lg sm:text-2xl font-bold text-dark-900 dark:text-white truncate">
              {activeTab === 'dashboard'
                ? 'Tableau de Bord Démo'
                : activeTab === 'biens'
                ? 'Gestion Locale des Biens'
                : activeTab === 'messages'
                ? 'Boîte de Réception Démo'
                : activeTab === 'statistiques'
                ? 'Graphiques Indicatifs'
                : 'Paramètres Prototype'}
            </h1>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingProperty(null);
                  setIsPropertyModalOpen(true);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Ajouter un Bien</span>
              </button>

              <button
                type="button"
                onClick={toggleDarkMode}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-slate-200 flex items-center justify-center transition-colors"
                aria-label="Basculer le thème"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-terracotta-400" />
                ) : (
                  <Moon className="w-4 h-4 text-dark-900" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('messages')}
                aria-label="Afficher les messages non lus"
                className="relative min-w-[44px] min-h-[44px] rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-slate-200 flex items-center justify-center transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-terracotta-500" />
                )}
              </button>
            </div>
          </header>

          {/* Mobile Horizontal Tab Navigation (< 768px) */}
          <div className="md:hidden bg-white dark:bg-dark-850 border-b border-dark-900/10 dark:border-cream-100/12 px-4 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none">
            {navTabs.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-terracotta-500 text-white'
                      : 'bg-cream-100 dark:bg-dark-800 text-dark-900 dark:text-cream-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="p-4 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-2.5">
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider">
                    <span>Fiches Actives</span>
                    <Home className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
                  </div>
                  <div className="font-display text-3xl font-bold text-dark-900 dark:text-white">
                    <CountUp start={0} end={activeCount} duration={1} />
                    <span className="text-xs text-terracotta-500 dark:text-terracotta-400 font-sans font-normal ml-2">
                      Disponibles
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Total catalogue local : {properties.length}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-2.5">
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider">
                    <span>Statut Vendu</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="font-display text-3xl font-bold text-dark-900 dark:text-white">
                    <CountUp start={0} end={soldCount} duration={1} />
                    <span className="text-xs text-emerald-500 font-sans font-normal ml-2">Clôturés</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Modifiable d&apos;un clic dans l&apos;onglet Biens
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-2.5">
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider">
                    <span>Messages Non Lus</span>
                    <Mail className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
                  </div>
                  <div className="font-display text-3xl font-bold text-dark-900 dark:text-white">
                    <CountUp start={0} end={unreadCount} duration={1} />
                    <span className="text-xs text-terracotta-500 dark:text-terracotta-400 font-sans font-normal ml-2">
                      Démo
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sur {messages.length} entrées factices chargées
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-2.5">
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider">
                    <span>Stockage Navigateur</span>
                    <Database className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
                  </div>
                  <div className="font-display text-2xl font-bold text-dark-900 dark:text-white">
                    localStorage
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Persistance locale sans serveur distant
                  </p>
                </div>
              </div>

              {/* Chart */}
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-xl font-bold text-dark-900 dark:text-white">
                      Courbe d&apos;Activité Simulée
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Jeu d&apos;exemple sur 7 intervalles (données fictives)
                    </p>
                  </div>
                </div>

                <div className="h-72 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOCK_TRAFFIC_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#E86F52" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#B8432B" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150, 150, 150, 0.18)" />
                      <XAxis dataKey="day" stroke="#98ABA5" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#98ABA5" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0F1F1C',
                          borderRadius: '10px',
                          borderColor: 'rgba(232, 111, 82, 0.4)',
                          color: '#fff',
                          fontSize: '13px',
                        }}
                      />
                      <Area type="monotone" dataKey="vues" stroke="#E86F52" strokeWidth={2.5} fillOpacity={1} fill="url(#colorViews)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent Demo Messages Table */}
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-4">
                <div className="flex items-center justify-between border-b border-dark-900/10 dark:border-cream-100/12 pb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-dark-900 dark:text-white">
                      Messages de Démonstration
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Profils factices stockés dans localStorage
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('messages')}
                    className="min-h-[44px] text-xs font-bold text-terracotta-500 dark:text-terracotta-400 hover:underline flex items-center gap-1"
                  >
                    <span>Voir tout ({messages.length})</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-dark-900/10 dark:border-cream-100/12 text-slate-500 dark:text-slate-400 text-[11px] uppercase tracking-wider">
                        <th className="pb-3 font-semibold">Profil</th>
                        <th className="pb-3 font-semibold">Objet / Quartier</th>
                        <th className="pb-3 font-semibold">Statut</th>
                        <th className="pb-3 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-900/10 dark:divide-cream-100/10">
                      {messages.slice(0, 5).map((msg) => (
                        <tr key={msg.id} className="hover:bg-cream-100 dark:hover:bg-dark-700/40 transition-colors">
                          <td className="py-3 font-semibold text-dark-900 dark:text-white">
                            <div>{msg.senderName}</div>
                            <span className="text-[11px] font-normal text-slate-500">{msg.senderPhone}</span>
                          </td>
                          <td className="py-3 text-slate-700 dark:text-slate-300 max-w-xs truncate">
                            <div className="font-medium truncate">{msg.subject}</div>
                            <span className="text-[11px] text-terracotta-500 dark:text-terracotta-400 font-semibold uppercase">
                              {msg.neighborhood}
                            </span>
                          </td>
                          <td className="py-3">
                            <span
                              className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                                !msg.isRead
                                  ? 'bg-terracotta-500/15 text-terracotta-600 dark:text-terracotta-400 border border-terracotta-500/30'
                                  : 'bg-cream-100 dark:bg-dark-700 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              {!msg.isRead ? 'Non lu' : 'Lu'}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <button
                              type="button"
                              onClick={() => setSelectedMessage(msg)}
                              className="min-h-[44px] px-3.5 py-1.5 rounded-lg bg-cream-100 dark:bg-dark-700 hover:bg-terracotta-500 hover:text-white font-medium text-xs transition-colors"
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
            <div className="p-4 sm:p-8 space-y-6">
              <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-80">
                  <input
                    type="text"
                    value={propertySearch}
                    onChange={(e) => setPropertySearch(e.target.value)}
                    placeholder="Rechercher par titre ou quartier..."
                    className="w-full min-h-[44px] p-3 pl-10 rounded-xl bg-cream-100 dark:bg-dark-900 text-xs sm:text-sm text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500 border border-dark-900/10 dark:border-cream-100/12"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 scrollbar-none">
                  {['Tous', 'Villa', 'Penthouse', 'Appartement', 'Local Commercial'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPropertyTypeFilter(type)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                        propertyTypeFilter === type
                          ? 'bg-terracotta-500 text-white'
                          : 'bg-cream-100 dark:bg-dark-900 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-dark-900/10 dark:border-cream-100/12 text-slate-500 dark:text-slate-400 text-[11px] uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Visuel</th>
                      <th className="pb-3 font-semibold">Bien &amp; Détails</th>
                      <th className="pb-3 font-semibold">Quartier</th>
                      <th className="pb-3 font-semibold">Prix</th>
                      <th className="pb-3 font-semibold">Statut</th>
                      <th className="pb-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-900/10 dark:divide-cream-100/10">
                    {filteredProperties.map((property) => (
                      <tr key={property.id} className="hover:bg-cream-100 dark:hover:bg-dark-700/40 transition-colors">
                        <td className="py-3">
                          <img
                            src={property.mainImage}
                            alt={property.title}
                            className="w-14 h-10 rounded-lg object-cover border border-dark-900/12 dark:border-cream-100/15"
                          />
                        </td>
                        <td className="py-3 font-semibold text-dark-900 dark:text-white max-w-xs">
                          <div className="line-clamp-1">{property.title}</div>
                          <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                            {property.type} • {property.features.surface} m² • {property.features.rooms} pièces
                          </span>
                        </td>
                        <td className="py-3 text-slate-700 dark:text-slate-300">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" />
                            {property.location.neighborhood}
                          </span>
                        </td>
                        <td className="py-3 font-display font-bold text-dark-900 dark:text-white whitespace-nowrap">
                          {property.priceFormatted}
                        </td>
                        <td className="py-3">
                          <button
                            type="button"
                            onClick={() => handleTogglePropertyStatus(property.id)}
                            className={`min-h-[36px] px-3 py-1 rounded-md text-[11px] font-bold uppercase transition-colors ${
                              property.status === 'Vendu'
                                ? 'bg-red-500/12 text-red-600 dark:text-red-400 border border-red-500/25'
                                : property.status === 'Exclusivité'
                                ? 'bg-terracotta-500/12 text-terracotta-600 dark:text-terracotta-400 border border-terracotta-500/25'
                                : 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25'
                            }`}
                          >
                            {property.status}
                          </button>
                        </td>
                        <td className="py-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProperty(property);
                                setIsPropertyModalOpen(true);
                              }}
                              aria-label={`Éditer ${property.title}`}
                              className="min-w-[44px] min-h-[44px] rounded-lg bg-cream-100 dark:bg-dark-700 hover:bg-terracotta-500 hover:text-white text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProperty(property.id, property.title)}
                              aria-label={`Supprimer ${property.title}`}
                              className="min-w-[44px] min-h-[44px] rounded-lg bg-red-500/10 hover:bg-red-500 hover:text-white text-red-500 flex items-center justify-center transition-colors"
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
            <div className="p-4 sm:p-8 space-y-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-4">
                <div className="flex items-center justify-between border-b border-dark-900/10 dark:border-cream-100/12 pb-4">
                  <h2 className="font-display text-xl font-bold text-dark-900 dark:text-white">
                    Messages Fictifs ({messages.length})
                  </h2>
                </div>

                <div className="divide-y divide-dark-900/10 dark:divide-cream-100/10">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      onClick={() => setSelectedMessage(msg)}
                      className={`p-4 rounded-xl cursor-pointer transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                        !msg.isRead
                          ? 'bg-terracotta-500/6 border-l-4 border-terracotta-500'
                          : 'hover:bg-cream-100 dark:hover:bg-dark-700/40'
                      }`}
                    >
                      <div className="space-y-1 max-w-xl">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-dark-900 dark:text-white text-sm sm:text-base">
                            {msg.senderName}
                          </span>
                          <span className="text-xs text-terracotta-500 dark:text-terracotta-400 font-semibold px-2 py-0.5 rounded-md bg-terracotta-500/12">
                            {msg.type}
                          </span>
                          <span className="text-[11px] text-slate-500">{msg.date}</span>
                        </div>
                        <h3 className="font-semibold text-dark-900 dark:text-slate-200 text-xs sm:text-sm">
                          {msg.subject}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                          {msg.message}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        {!msg.isRead && (
                          <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-terracotta-500 text-white">
                            Nouveau
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMessage(msg);
                          }}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-dark-900 dark:bg-dark-700 hover:bg-terracotta-500 text-white font-medium text-xs transition-colors"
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
            <div className="p-4 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-4">
                  <h2 className="font-display text-xl font-bold text-dark-900 dark:text-white">
                    Répartition du Catalogue Démo
                  </h2>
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
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                        />
                        {item.name} ({item.count})
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-4">
                  <h2 className="font-display text-xl font-bold text-dark-900 dark:text-white">
                    Prix Indicatif au m² par Secteur (Démo)
                  </h2>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={MOCK_PRICE_BY_NEIGHBORHOOD} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150, 150, 150, 0.15)" />
                        <XAxis dataKey="neighborhood" stroke="#98ABA5" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="#98ABA5" fontSize={11} tickLine={false} axisLine={false} />
                        <Tooltip
                          formatter={(val: number | string) => [
                            `${Number(val).toLocaleString('fr-FR')} DA/m²`,
                            'Valeur indicative',
                          ]}
                        />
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
            <div className="p-4 sm:p-8 space-y-6 max-w-3xl">
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-6">
                <h2 className="font-display text-xl font-bold text-dark-900 dark:text-white">
                  Configuration de Démonstration
                </h2>
                <div className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <label className="block font-semibold mb-1">Nom de l&apos;Enseigne Démo</label>
                    <input
                      type="text"
                      defaultValue="El Bahia Architecture (Prototype)"
                      className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 text-dark-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Adresse Fictive</label>
                    <input
                      type="text"
                      defaultValue="Boulevard Millénium (adresse de démonstration), Oran 31000"
                      className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 text-dark-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Téléphone Fictif</label>
                    <input
                      type="text"
                      defaultValue="+213 (0) 00 00 00 00"
                      className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 text-dark-900 dark:text-white"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast('Paramètres enregistrés en session locale.')}
                    className="min-h-[44px] px-6 py-2.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-xs"
                  >
                    Valider (Démo Locale)
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals & Drawers */}
      <PropertyModal
        isOpen={isPropertyModalOpen}
        onClose={() => setIsPropertyModalOpen(false)}
        onSave={handleSaveProperty}
        editingProperty={editingProperty}
      />

      <MessageDetailDrawer
        message={selectedMessage}
        onClose={() => setSelectedMessage(null)}
        onMarkAsRead={handleMarkMessageAsRead}
        onDelete={handleDeleteMessage}
      />

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-xl bg-dark-950 text-white border border-terracotta-400/50 flex items-center gap-3 text-xs font-semibold">
          <Info className="w-4 h-4 text-terracotta-400" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Fermer la notification"
            className="ml-2 text-slate-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
