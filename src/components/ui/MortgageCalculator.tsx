'use client';

import React, { useState, useMemo } from 'react';
import CountUp from 'react-countup';
import { Calculator, DollarSign, Calendar, Percent, CheckCircle2 } from 'lucide-react';

interface MortgageCalculatorProps {
  initialPrice?: number;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({
  initialPrice = 80000000,
}) => {
  const [loanAmount, setLoanAmount] = useState<number>(initialPrice * 0.7);
  const [durationYears, setDurationYears] = useState<number>(15);
  const [interestRate, setInterestRate] = useState<number>(5.5);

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
    <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-dark-900/10 dark:border-cream-100/12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-terracotta-500/12 dark:bg-terracotta-400/15 text-terracotta-500 dark:text-terracotta-400 flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-dark-900 dark:text-cream-100">
              Simulateur d&apos;Échéancier Indicatif
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Calcul mathématique purement indicatif (hors frais et assurances)
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2 text-xs">
              <label htmlFor="loan-amount" className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" /> Capital emprunté (DA)
              </label>
              <span className="font-display font-bold text-dark-900 dark:text-cream-100 text-base tabular-nums">
                {loanAmount.toLocaleString('fr-FR')} DA
              </span>
            </div>
            <input
              id="loan-amount"
              type="range"
              min={10000000}
              max={300000000}
              step={5000000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-3 bg-cream-200 dark:bg-dark-900 rounded-lg appearance-none cursor-pointer accent-terracotta-500"
            />
            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              <span>10 Millions DA</span>
              <span>300 Millions DA</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2 text-xs">
              <label htmlFor="loan-duration" className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" /> Durée
              </label>
              <span className="font-display font-bold text-dark-900 dark:text-cream-100 text-base tabular-nums">
                {durationYears} ans ({durationYears * 12} mois)
              </span>
            </div>
            <input
              id="loan-duration"
              type="range"
              min={5}
              max={25}
              step={1}
              value={durationYears}
              onChange={(e) => setDurationYears(Number(e.target.value))}
              className="w-full h-3 bg-cream-200 dark:bg-dark-900 rounded-lg appearance-none cursor-pointer accent-terracotta-500"
            />
            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              <span>5 ans</span>
              <span>25 ans</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2 text-xs">
              <label htmlFor="loan-rate" className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Percent className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" /> Taux nominal simulé
              </label>
              <span className="font-display font-bold text-dark-900 dark:text-cream-100 text-base tabular-nums">
                {interestRate} %
              </span>
            </div>
            <input
              id="loan-rate"
              type="range"
              min={3.0}
              max={9.0}
              step={0.25}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-3 bg-cream-200 dark:bg-dark-900 rounded-lg appearance-none cursor-pointer accent-terracotta-500"
            />
          </div>
        </div>

        <div className="lg:col-span-5 p-6 rounded-xl bg-dark-900 text-cream-100 border border-cream-100/12 flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase font-bold tracking-widest text-terracotta-400 block mb-1">
              Mensualité Calculée
            </span>
            <div className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight flex items-baseline gap-1.5 my-2 tabular-nums">
              <CountUp start={0} end={monthlyPayment} duration={0.7} separator=" " />
              <span className="text-terracotta-400 font-sans text-sm font-semibold">DA / mois</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-6">
              Résultat mathématique indicatif hors droits d&apos;enregistrement et frais bancaires.
            </p>
          </div>

          <div className="space-y-2.5 border-t border-dark-700 pt-4 text-xs">
            <div className="flex items-center gap-2 text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-terracotta-400 shrink-0" />
              <span>Calcul amortissable standard à taux fixe</span>
            </div>
            <div className="flex items-center gap-2 text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-terracotta-400 shrink-0" />
              <span>Outil client local sans collecte de données</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
