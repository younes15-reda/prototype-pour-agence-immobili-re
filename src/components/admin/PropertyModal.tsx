'use client';

import React, { useState, useEffect } from 'react';
import { Property } from '@/data/properties';
import { X, Upload, Check, Image as ImageIcon, Building2 } from 'lucide-react';

interface PropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (property: Property) => void;
  editingProperty?: Property | null;
}

const DEFAULT_LOCAL_IMAGE = '/prototype-pour-agence-immobili-re/images/hero-villa.webp';
const SECONDARY_LOCAL_IMAGE = '/prototype-pour-agence-immobili-re/images/interior-living.webp';

export const PropertyModal: React.FC<PropertyModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingProperty,
}) => {
  const [formData, setFormData] = useState<Partial<Property>>({
    title: '',
    subtitle: '',
    type: 'Villa',
    status: 'À vendre',
    price: 150000000,
    priceFormatted: '150 000 000 DA',
    location: {
      neighborhood: 'Canastel',
      city: 'Oran',
      wilaya: 'Oran (31)',
    },
    features: {
      surface: 450,
      rooms: 6,
      bedrooms: 4,
      bathrooms: 3,
      garage: true,
      pool: true,
      seaView: true,
      dpe: 'A',
    },
    mainImage: DEFAULT_LOCAL_IMAGE,
    gallery: [DEFAULT_LOCAL_IMAGE, SECONDARY_LOCAL_IMAGE],
    description: '',
    highlights: ['Double vitrage thermique', 'Vue panoramique', 'Finitions minérales'],
    yearBuilt: 2023,
  });

  const [imagePreview, setImagePreview] = useState<string>(DEFAULT_LOCAL_IMAGE);

  useEffect(() => {
    if (editingProperty) {
      setFormData(editingProperty);
      setImagePreview(editingProperty.mainImage);
    } else {
      setFormData({
        title: '',
        subtitle: '',
        type: 'Villa',
        status: 'Nouveau',
        price: 150000000,
        priceFormatted: '150 000 000 DA',
        location: {
          neighborhood: 'Canastel',
          city: 'Oran',
          wilaya: 'Oran (31)',
        },
        features: {
          surface: 450,
          rooms: 6,
          bedrooms: 4,
          bathrooms: 3,
          garage: true,
          pool: true,
          seaView: true,
          dpe: 'A',
        },
        mainImage: DEFAULT_LOCAL_IMAGE,
        gallery: [DEFAULT_LOCAL_IMAGE, SECONDARY_LOCAL_IMAGE],
        description: 'Fiche de démonstration créée localement dans le catalogue admin.',
        highlights: ['Terrasse exposée sud', 'Matériaux minéraux', 'Accès sécurisé'],
        yearBuilt: 2024,
      });
      setImagePreview(DEFAULT_LOCAL_IMAGE);
    }
  }, [editingProperty, isOpen]);

  if (!isOpen) return null;

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
      setFormData((prev) => ({ ...prev, mainImage: url }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedPrice = (formData.price || 0).toLocaleString('fr-FR') + ' DA';

    const finalProperty: Property = {
      id: editingProperty ? editingProperty.id : `prop-${Date.now().toString().slice(-4)}`,
      title: formData.title || 'Nouveau Bien Démo',
      subtitle: formData.subtitle || 'Fiche résidentielle à Oran',
      type: (formData.type as Property['type']) || 'Villa',
      status: (formData.status as Property['status']) || 'Nouveau',
      price: Number(formData.price) || 100000000,
      priceFormatted: formattedPrice,
      location: {
        neighborhood: formData.location?.neighborhood || 'Canastel',
        city: 'Oran',
        wilaya: 'Oran (31)',
      },
      features: {
        surface: Number(formData.features?.surface) || 300,
        rooms: Number(formData.features?.rooms) || 5,
        bedrooms: Number(formData.features?.bedrooms) || 3,
        bathrooms: Number(formData.features?.bathrooms) || 2,
        garage: formData.features?.garage ?? true,
        pool: formData.features?.pool ?? false,
        seaView: formData.features?.seaView ?? false,
        dpe: 'A',
      },
      mainImage: formData.mainImage || imagePreview || DEFAULT_LOCAL_IMAGE,
      gallery: formData.gallery || [imagePreview || DEFAULT_LOCAL_IMAGE],
      description: formData.description || 'Descriptif technique de démonstration...',
      highlights: formData.highlights || ['Finition minérale'],
      yearBuilt: Number(formData.yearBuilt) || 2024,
    };

    onSave(finalProperty);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/80 overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 bg-white dark:bg-dark-850 rounded-2xl border border-dark-900/15 dark:border-cream-100/15 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-dark-900/10 dark:border-cream-100/12 bg-cream-100 dark:bg-dark-900">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-terracotta-500/15 text-terracotta-500 dark:text-terracotta-400 flex items-center justify-center font-bold">
              <Building2 className="w-4 h-4" />
            </div>
            <h2 className="font-display text-xl font-bold text-dark-900 dark:text-white">
              {editingProperty ? 'Modifier la Fiche' : 'Ajouter un Bien (Démo)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="min-w-[44px] min-h-[44px] rounded-xl hover:bg-cream-200 dark:hover:bg-dark-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-dark-900 dark:text-slate-200 mb-1">
                Titre du Bien *
              </label>
              <input
                type="text"
                required
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="ex. Résidence Canastel"
                className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-dark-900 dark:text-slate-200 mb-1">
                Sous-titre descriptif *
              </label>
              <input
                type="text"
                required
                value={formData.subtitle || ''}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                placeholder="ex. Vue mer & terrasse"
                className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-dark-900 dark:text-slate-200 mb-1">
                Typologie *
              </label>
              <select
                value={formData.type || 'Villa'}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as Property['type'] })}
                className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500"
              >
                <option value="Villa">Villa</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Appartement">Appartement</option>
                <option value="Local Commercial">Local Commercial</option>
                <option value="Terrain">Terrain</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-dark-900 dark:text-slate-200 mb-1">
                Prix (DA) *
              </label>
              <input
                type="number"
                required
                value={formData.price || 0}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-dark-900 dark:text-slate-200 mb-1">
                Statut *
              </label>
              <select
                value={formData.status || 'À vendre'}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as Property['status'] })}
                className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500"
              >
                <option value="À vendre">À vendre</option>
                <option value="Exclusivité">Exclusivité</option>
                <option value="Nouveau">Nouveau</option>
                <option value="Vendu">Vendu</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-dark-900 dark:text-slate-200 mb-1">
                Quartier à Oran *
              </label>
              <select
                value={formData.location?.neighborhood || 'Canastel'}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    location: { ...formData.location!, neighborhood: e.target.value },
                  })
                }
                className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500"
              >
                <option value="Canastel">Canastel</option>
                <option value="Akid Lotfi">Akid Lotfi</option>
                <option value="Point du Jour">Point du Jour</option>
                <option value="Les Dunes">Les Dunes / Ain El Turk</option>
                <option value="Millénium">Millénium</option>
                <option value="Courbet">Courbet / Centre-Ville</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-dark-900 dark:text-slate-200 mb-1">
                Surface (m²) *
              </label>
              <input
                type="number"
                required
                value={formData.features?.surface || 300}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    features: { ...formData.features!, surface: Number(e.target.value) },
                  })
                }
                className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-dark-900 dark:text-slate-200 mb-1">
                Nombre de Pièces *
              </label>
              <input
                type="number"
                required
                value={formData.features?.rooms || 5}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    features: { ...formData.features!, rooms: Number(e.target.value) },
                  })
                }
                className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-dark-900 dark:text-slate-200 mb-1">
                Chambres *
              </label>
              <input
                type="number"
                required
                value={formData.features?.bedrooms || 3}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    features: { ...formData.features!, bedrooms: Number(e.target.value) },
                  })
                }
                className="w-full min-h-[44px] p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500"
              />
            </div>
          </div>

          {/* Image Selection */}
          <div className="space-y-2 pt-2 border-t border-dark-900/10 dark:border-cream-100/12">
            <label className="block font-semibold text-dark-900 dark:text-slate-200">
              Visuel Principal (Asset Local ou Import)
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative w-full sm:w-48 h-32 rounded-xl overflow-hidden bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 shrink-0">
                {imagePreview ? (
                  <img src={imagePreview} alt="Aperçu du bien" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400">
                    <ImageIcon className="w-8 h-8 mb-1" />
                    <span className="text-[10px]">Aucun visuel</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 w-full">
                <label className="cursor-pointer inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 hover:border-terracotta-500 text-dark-900 dark:text-white text-xs font-semibold transition-colors">
                  <Upload className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
                  <span>Charger une image locale (test navigateur)</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageFileChange} />
                </label>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Ou sélectionnez un chemin local de la bibliothèque du prototype :
                </p>
                <input
                  type="text"
                  value={formData.mainImage || ''}
                  onChange={(e) => {
                    setFormData({ ...formData, mainImage: e.target.value });
                    setImagePreview(e.target.value);
                  }}
                  placeholder={DEFAULT_LOCAL_IMAGE}
                  className="w-full min-h-[44px] p-2.5 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-xs text-dark-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-dark-900 dark:text-slate-200 mb-1">
              Descriptif
            </label>
            <textarea
              rows={3}
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Caractéristiques architecturales et prestations..."
              className="w-full p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-dark-900/10 dark:border-cream-100/12">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-cream-100 dark:bg-dark-800 text-dark-900 dark:text-slate-200 hover:bg-cream-200 dark:hover:bg-dark-700 font-medium text-xs transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-6 py-2 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors"
            >
              <Check className="w-4 h-4" />
              <span>{editingProperty ? 'Enregistrer' : 'Créer la Fiche'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
