'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Building2, Lock, Mail, ArrowRight, ShieldCheck, Info } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@elbahia-prestige.dz');
  const [password, setPassword] = useState('oran2024');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('elbahia_admin_authenticated', 'true');
      }
      router.push('/admin');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col justify-between p-4 sm:p-6 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between z-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-white shadow-gold">
            <Building2 className="w-5 h-5" />
          </div>
          <span className="font-serif text-xl font-bold tracking-tight text-white">
            El Bahia <span className="text-gold-400 font-sans font-light text-lg uppercase tracking-widest">Prestige</span>
          </span>
        </Link>

        <Link
          href="/"
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
        >
          Retour au Site Public
        </Link>
      </div>

      {/* Login Card */}
      <div className="max-w-md w-full mx-auto my-auto z-10 space-y-6">
        
        {/* Prototype Banner */}
        <div className="p-4 rounded-2xl bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs leading-relaxed flex items-start gap-3">
          <Info className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block text-gold-400">Prototype Front-End</span>
            Interface d'administration de démonstration. Identifiants pré-remplis pour test direct.
          </div>
        </div>

        <div className="p-8 sm:p-10 rounded-3xl bg-slate-800/90 backdrop-blur-xl border border-slate-700/80 shadow-luxury space-y-6">
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gold-500/20 text-gold-400 flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-white">Connexion Espace Admin</h1>
            <p className="text-xs text-slate-400">
              Accès réservé aux conseillers et à la direction d'El Bahia Prestige
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-xs sm:text-sm">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Email Conseiller</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3.5 pl-10 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Mot de Passe</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3.5 pl-10 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white font-bold text-sm shadow-gold flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            >
              {isLoading ? (
                <span>Connexion en cours...</span>
              ) : (
                <>
                  <span>Accéder au Dashboard Admin</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

        </div>

      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-500 z-10 py-2">
        © {new Date().getFullYear()} El Bahia Prestige Immobilier Oran. Prototype Front-End.
      </div>

    </div>
  );
}
