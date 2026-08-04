'use client';

import React, { useState } from 'react';
import { AdminMessage } from '@/data/mock-admin';
import { X, Mail, Phone, MapPin, Calendar, CheckCircle2, Trash2, Send, MessageSquare } from 'lucide-react';

interface MessageDetailDrawerProps {
  message: AdminMessage | null;
  onClose: () => void;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export const MessageDetailDrawer: React.FC<MessageDetailDrawerProps> = ({
  message,
  onClose,
  onMarkAsRead,
  onDelete,
}) => {
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState(false);

  if (!message) return null;

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    setReplySent(true);
    setTimeout(() => {
      setReplySent(false);
      setReplyText('');
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-white dark:bg-dark-850 h-full shadow-2xl border-l border-slate-200 dark:border-slate-700 flex flex-col justify-between overflow-y-auto animate-fade-in">
        
        {/* Top Bar */}
        <div>
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-dark-900/80">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold-500 block mb-1">
                Détail de la Demande Privée
              </span>
              <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                {message.senderName}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-dark-700 text-slate-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Details Content */}
          <div className="p-6 space-y-6 text-xs sm:text-sm">
            
            {/* Meta badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-gold-500/10 text-gold-500 border border-gold-500/20">
                {message.type}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-dark-700 text-slate-700 dark:text-slate-300">
                Secteur : {message.neighborhood}
              </span>
              <span className="text-slate-400 text-xs ml-auto flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {message.date}
              </span>
            </div>

            {/* Contact info card */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-dark-900 border border-slate-200/80 dark:border-slate-700/60 space-y-2">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                <Phone className="w-4 h-4 text-gold-500" />
                <a href={`tel:${message.senderPhone}`} className="hover:underline font-semibold">
                  {message.senderPhone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                <Mail className="w-4 h-4 text-gold-500" />
                <a href={`mailto:${message.senderEmail}`} className="hover:underline">
                  {message.senderEmail}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                <MapPin className="w-4 h-4 text-gold-500" />
                <span>Localisation d'intérêt : {message.neighborhood}, Oran</span>
              </div>
            </div>

            {/* Subject & Body */}
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-900 dark:text-white text-base">
                {message.subject}
              </h4>
              <div className="p-5 rounded-2xl bg-slate-100/70 dark:bg-dark-800 text-slate-800 dark:text-slate-200 leading-relaxed italic border border-slate-200/50 dark:border-slate-700/50">
                "{message.message}"
              </div>
            </div>

            {/* Simulated Reply Form */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <h4 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-gold-500" />
                <span>Répondre par Email / WhatsApp (Simulateur)</span>
              </h4>

              {replySent ? (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Réponse envoyée au client avec succès !</span>
                </div>
              ) : (
                <form onSubmit={handleSendReply} className="space-y-3">
                  <textarea
                    rows={3}
                    required
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Tapez votre réponse officielle de l'agence El Bahia Prestige..."
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-gold-500"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-bold text-xs shadow-gold flex items-center gap-2 transition-transform hover:scale-105"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Envoyer la Réponse</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-dark-900/50 flex items-center justify-between">
          {!message.isRead && (
            <button
              onClick={() => onMarkAsRead(message.id)}
              className="px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-xs flex items-center gap-1.5 hover:bg-emerald-500/20 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Marquer comme Lu</span>
            </button>
          )}

          <button
            onClick={() => onDelete(message.id)}
            className="px-4 py-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 font-semibold text-xs flex items-center gap-1.5 hover:bg-red-500/20 transition-colors ml-auto"
          >
            <Trash2 className="w-4 h-4" />
            <span>Supprimer le Message</span>
          </button>
        </div>

      </div>
    </div>
  );
};
