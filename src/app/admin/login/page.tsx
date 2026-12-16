'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Building2, Lock, Mail, ArrowRight, Info } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@exemple.invalid');
  const [password, setPassword] = useState('demo-uniquement');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('elbahia_admin_authenticated', 'true');
      }
      router.push('/admin');
    }, 300);
  };

  return (
    <div className="min-h-screen bg-dark-950 text-cream-100 flex flex-col justify-between p-4 sm:p-6">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3 min-h-[44px]">
          <div className="w-10 h-10 rounded-xl bg-terracotta-500 flex items-center justify-center text-white">
            <Building2 className="w-5 h-5" />
          </div>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
            El Bahia{' '}
            <span className="text-terracotta-400 font-sans font-semibold text-xs uppercase tracking-[0.18em]">
              Architecture
            </span>
          </span>
        </Link>

        <Link
          href="/"
          className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-dark-800 hover:bg-dark-700 text-slate-200 text-xs font-semibold border border-cream-100/12 transition-colors"
        >
          Retour au Site Public
        </Link>
      </div>

      {/* Login Card */}
      <div className="max-w-md w-full mx-auto my-auto space-y-5 py-8">
        <div className="p-4 rounded-xl bg-terracotta-500/12 border border-terracotta-400/35 text-cream-100 text-xs leading-relaxed flex items-start gap-3">
          <Info className="w-5 h-5 text-terracotta-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block text-terracotta-400 mb-0.5">
              Démonstration Front-End Sans Authentification Serveur
            </span>
            Champs fictifs pré-remplis (<code>admin@exemple.invalid</code>) pour tester l&apos;interface de gestion locale.
          </div>
        </div>

        <div className="p-7 sm:p-9 rounded-2xl bg-dark-900 border border-cream-100/15 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-terracotta-500/15 text-terracotta-400 flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-display text-2xl font-bold text-white">Accès Gestion Démo</h1>
            <p className="text-xs text-slate-300">
              Aperçu du tableau de bord CRUD en stockage local (localStorage)
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-xs sm:text-sm">
            <div>
              <label htmlFor="admin-email" className="block text-slate-200 font-semibold mb-1.5">
                Identifiant Démo
              </label>
              <div className="relative">
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[44px] p-3 pl-10 rounded-xl bg-dark-800 border border-cream-100/15 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-slate-200 font-semibold mb-1.5">
                Clé Démo (Fictive)
              </label>
              <div className="relative">
                <input
                  id="admin-pass"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full min-h-[44px] p-3 pl-10 rounded-xl bg-dark-800 border border-cream-100/15 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[48px] py-3.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              {isLoading ? (
                <span>Ouverture de l&apos;interface...</span>
              ) : (
                <>
                  <span>Ouvrir l&apos;Espace de Gestion</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400 py-2">
        © {new Date().getFullYear()} El Bahia Architecture — Mode Démonstration Locale.
      </div>
    </div>
  );
}
