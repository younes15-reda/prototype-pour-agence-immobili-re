'use client';

import React, { useState, useEffect } from 'react';
import { Property } from '@/data/properties';
import { X, Upload, Plus, Check, Image as ImageIcon, Sparkles } from 'lucide-react';

interface PropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (property: Property) => void;
  editingProperty?: Property | null;
}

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
    status: 'A vendre',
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
    mainImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    ],
    description: '',
    highlights: ['Actuel livret foncier disponible', 'Position dominante vue mer', 'Finitions de luxe'],
    yearBuilt: 2023,
  });

  const [imagePreview, setImagePreview] = useState<string>('');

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
        mainImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        ],
        description: 'Superbe propriété contemporaine idéalement située dans les hauteurs d\'Oran avec vue panoramique.',
        highlights: ['Acte notarié & Livret foncier', 'Piscine & Jardin paysager', 'Securité 24/7'],
        yearBuilt: 2024,
      });
      setImagePreview('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80');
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
      title: formData.title || 'Nouvelle Propriété Prestige',
      subtitle: formData.subtitle || 'Dossier d\'exception sur Oran',
      type: formData.type as any || 'Villa',
      status: formData.status as any || 'Nouveau',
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
      mainImage: formData.mainImage || imagePreview || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      gallery: formData.gallery || [imagePreview],
      description: formData.description || 'Description complète du bien d\'exception...',
      highlights: formData.highlights || ['Livret foncier individuel'],
      yearBuilt: Number(formData.yearBuilt) || 2024,
    };

    onSave(finalProperty);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 bg-white dark:bg-dark-850 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-dark-900/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gold-500/20 text-gold-500 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              {editingProperty ? 'Modifier le Bien' : 'Ajouter une nouvelle Propriété'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-dark-700 text-slate-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm">
          
          {/* Main Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Titre du Bien *
              </label>
              <input
                type="text"
                required
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="ex. Villa Méditerranéenne d'Exception"
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Sous-titre / Slogan *
              </label>
              <input
                type="text"
                required
                value={formData.subtitle || ''}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                placeholder="ex. Vue mer panoramique & piscine"
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Type de Bien *
              </label>
              <select
                value={formData.type || 'Villa'}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500"
              >
                <option value="Villa">Villa</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Appartement">Appartement Haut Standing</option>
                <option value="Local Commercial">Local Commercial</option>
                <option value="Terrain">Terrain</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Prix (en Dinars Algériens) *
              </label>
              <input
                type="number"
                required
                value={formData.price || 0}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Statut *
              </label>
              <select
                value={formData.status || 'A vendre'}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500"
              >
                <option value="A vendre">À Vendre</option>
                <option value="Exclusivité">Exclusivité</option>
                <option value="Nouveau">Nouveau</option>
                <option value="Vendu">Vendu</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Quartier à Oran *
              </label>
              <select
                value={formData.location?.neighborhood || 'Canastel'}
                onChange={(e) => setFormData({ ...formData, location: { ...formData.location!, neighborhood: e.target.value } })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500"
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
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Surface (m²) *
              </label>
              <input
                type="number"
                required
                value={formData.features?.surface || 300}
                onChange={(e) => setFormData({ ...formData, features: { ...formData.features!, surface: Number(e.target.value) } })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Nombre de Pièces *
              </label>
              <input
                type="number"
                required
                value={formData.features?.rooms || 5}
                onChange={(e) => setFormData({ ...formData, features: { ...formData.features!, rooms: Number(e.target.value) } })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Chambres *
              </label>
              <input
                type="number"
                required
                value={formData.features?.bedrooms || 3}
                onChange={(e) => setFormData({ ...formData, features: { ...formData.features!, bedrooms: Number(e.target.value) } })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500"
              />
            </div>
          </div>

          {/* Upload / Image Preview */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
            <label className="block font-semibold text-slate-700 dark:text-slate-300">
              Photo Principale du Bien
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative w-full sm:w-48 h-32 rounded-2xl overflow-hidden bg-slate-100 dark:bg-dark-900 border border-slate-300 dark:border-slate-700 shrink-0">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400">
                    <ImageIcon className="w-8 h-8 mb-1" />
                    <span className="text-[10px]">Aucune image</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 w-full">
                <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-dark-700 hover:bg-slate-200 dark:hover:bg-dark-600 text-slate-800 dark:text-white text-xs font-semibold transition-colors">
                  <Upload className="w-4 h-4 text-gold-500" />
                  <span>Choisir un fichier image (Upload simulé)</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageFileChange} />
                </label>
                <p className="text-[11px] text-slate-400">
                  Ou collez l'URL d'une photo Unsplash ci-dessous :
                </p>
                <input
                  type="text"
                  value={formData.mainImage || ''}
                  onChange={(e) => {
                    setFormData({ ...formData, mainImage: e.target.value });
                    setImagePreview(e.target.value);
                  }}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Description de Présentation
            </label>
            <textarea
              rows={3}
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Description complète des atouts, matériaux et commodités..."
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-gold-500"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-dark-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 font-medium text-xs transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white font-bold text-xs shadow-gold flex items-center gap-2 transition-transform hover:scale-105"
            >
              <Check className="w-4 h-4" />
              <span>{editingProperty ? 'Enregistrer les Modifications' : 'Créer et Publier le Bien'}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
