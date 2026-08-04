'use client';

import React, { useState, useMemo } from 'react';
import CountUp from 'react-countup';
import { Calculator, DollarSign, Calendar, Percent, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface MortgageCalculatorProps {
  initialPrice?: number;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({
  initialPrice = 80000000,
}) => {
  const [loanAmount, setLoanAmount] = useState<number>(initialPrice * 0.7); // 70% financing default
  const [durationYears, setDurationYears] = useState<number>(15);
  const [interestRate, setInterestRate] = useState<number>(5.5); // 5.5% typical banking rate in DA

  const monthlyPayment = useMemo(() => {
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = durationYears * 12;
    
    if (monthlyRate === 0) return loanAmount / numberOfPayments;
    
    const payment =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    return Math.round(payment);
  }, [loanAmount, durationYears, interestRate]);

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-dark-800/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700/60 shadow-luxury dark:shadow-luxury-dark">
      
      {/* Title */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-700/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/10 text-gold-500 flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              Simulateur de Financement
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Estimez vos mensualités pour ce bien d'exception
            </p>
          </div>
        </div>
        <span className="hidden sm:flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" /> Simulation Directe
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Sliders Form */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Slider 1: Loan Amount */}
          <div>
            <div className="flex justify-between items-center mb-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-gold-500" /> Montant du Prêt (DA)
              </span>
              <span className="font-serif font-bold text-slate-900 dark:text-white text-base">
                {loanAmount.toLocaleString('fr-FR')} DA
              </span>
            </div>
            <input
              type="range"
              min={10000000}
              max={300000000}
              step={5000000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-dark-900 rounded-lg appearance-none cursor-pointer accent-gold-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>10 Million DA</span>
              <span>300 Million DA</span>
            </div>
          </div>

          {/* Slider 2: Duration */}
          <div>
            <div className="flex justify-between items-center mb-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-gold-500" /> Durée du Prêt
              </span>
              <span className="font-serif font-bold text-slate-900 dark:text-white text-base">
                {durationYears} ans ({durationYears * 12} mois)
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={25}
              step={1}
              value={durationYears}
              onChange={(e) => setDurationYears(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-dark-900 rounded-lg appearance-none cursor-pointer accent-gold-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>5 ans</span>
              <span>25 ans</span>
            </div>
          </div>

          {/* Slider 3: Interest Rate */}
          <div>
            <div className="flex justify-between items-center mb-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Percent className="w-3.5 h-3.5 text-gold-500" /> Taux d'Intérêt Bancaire
              </span>
              <span className="font-serif font-bold text-slate-900 dark:text-white text-base">
                {interestRate} %
              </span>
            </div>
            <input
              type="range"
              min={3.0}
              max={9.0}
              step={0.25}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-dark-900 rounded-lg appearance-none cursor-pointer accent-gold-500"
            />
          </div>
        </div>

        {/* Result Card */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-dark-900 to-slate-950 text-white shadow-luxury relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400 block mb-1">
              Mensualité Estimée
            </span>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight flex items-baseline gap-1 my-2">
              <CountUp start={0} end={monthlyPayment} duration={0.8} separator=" " />
              <span className="text-gold-400 font-sans text-sm font-medium">DA / mois</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Estimation indicative hors assurances bancaires complémentaires.
            </p>
          </div>

          <div className="space-y-2 border-t border-slate-800 pt-4 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-gold-400" />
              <span>Accompagnement bancaire sur-mesure</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-gold-400" />
              <span>Étude de solvabilité confidentielle</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
