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
    <div className="fixed inset-0 z-50 flex justify-end bg-dark-950/75">
      <div className="w-full max-w-xl bg-white dark:bg-dark-850 h-full border-l border-dark-900/15 dark:border-cream-100/15 flex flex-col justify-between overflow-y-auto">
        <div>
          <div className="p-6 border-b border-dark-900/10 dark:border-cream-100/12 flex items-center justify-between bg-cream-100 dark:bg-dark-900">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 block mb-1">
                Fiche Message (Démo)
              </span>
              <h3 className="font-display text-xl font-bold text-dark-900 dark:text-white">
                {message.senderName}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le message"
              className="min-w-[44px] min-h-[44px] rounded-xl hover:bg-cream-200 dark:hover:bg-dark-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-md text-xs font-bold bg-terracotta-500/12 text-terracotta-500 dark:text-terracotta-400 border border-terracotta-500/25">
                {message.type}
              </span>
              <span className="px-3 py-1 rounded-md text-xs font-medium bg-cream-100 dark:bg-dark-800 text-dark-900 dark:text-slate-200">
                Secteur : {message.neighborhood}
              </span>
              <span className="text-slate-500 dark:text-slate-400 text-xs ml-auto flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {message.date}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 space-y-2">
              <div className="flex items-center gap-2 text-dark-900 dark:text-slate-200">
                <Phone className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
                <span className="font-semibold">{message.senderPhone}</span>
              </div>
              <div className="flex items-center gap-2 text-dark-900 dark:text-slate-200">
                <Mail className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
                <span>{message.senderEmail}</span>
              </div>
              <div className="flex items-center gap-2 text-dark-900 dark:text-slate-200">
                <MapPin className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
                <span>Localisation ciblée : {message.neighborhood}, Oran</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-dark-900 dark:text-white text-base">
                {message.subject}
              </h4>
              <div className="p-5 rounded-xl bg-cream-100 dark:bg-dark-800 text-dark-900 dark:text-slate-200 leading-relaxed border border-dark-900/10 dark:border-cream-100/12">
                {message.message}
              </div>
            </div>

            <div className="pt-4 border-t border-dark-900/10 dark:border-cream-100/12 space-y-3">
              <h4 className="font-semibold text-dark-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
                <span>Réponse Simulée (Sans Envoi)</span>
              </h4>

              {replySent ? (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Simulation locale confirmée : réponse non envoyée sur un réseau externe.</span>
                </div>
              ) : (
                <form onSubmit={handleSendReply} className="space-y-3">
                  <textarea
                    rows={3}
                    required
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Saisissez un texte d'essai..."
                    className="w-full p-3 rounded-xl bg-cream-100 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-white text-xs focus:ring-2 focus:ring-terracotta-500"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Simuler l&apos;Envoi</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-dark-900/10 dark:border-cream-100/12 bg-cream-100 dark:bg-dark-900 flex items-center justify-between">
          {!message.isRead && (
            <button
              type="button"
              onClick={() => onMarkAsRead(message.id)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-semibold text-xs flex items-center gap-1.5 hover:bg-emerald-500/20 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Marquer comme Lu</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onDelete(message.id)}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-red-500/12 text-red-600 dark:text-red-400 font-semibold text-xs flex items-center gap-1.5 hover:bg-red-500/20 transition-colors ml-auto"
          >
            <Trash2 className="w-4 h-4" />
            <span>Supprimer</span>
          </button>
        </div>
      </div>
    </div>
  );
};
