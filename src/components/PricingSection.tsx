import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  ChevronRight, 
  Zap, 
  ShieldCheck, 
  HelpCircle 
} from 'lucide-react';
import { Currency, PricingPlan } from '../types';
import { PRICING_PLANS } from '../data/mockData';

interface PricingSectionProps {
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  currency,
  onCurrencyChange,
  onOpenAuth,
}) => {
  const [isAnnual, setIsAnnual] = useState(true);

  const formatPrice = (plan: PricingPlan) => {
    const p = isAnnual ? plan.priceAnnual[currency] : plan.priceMonthly[currency];
    const sym = currency === 'INR' ? '₹' : currency === 'EUR' ? '€' : '$';
    return `${sym}${p.toLocaleString()}`;
  };

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Transparent Practice Investment
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            Simple Plans for Every Medical Practice.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            No hidden setup fees, no lock-in contracts. Switch or cancel anytime with our 14-day risk-free trial.
          </p>
        </div>

        {/* Pricing Toggles Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Monthly / Annual Toggle */}
          <div className="bg-slate-200/80 p-1.5 rounded-2xl flex items-center gap-1">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                !isAnnual ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                isAnnual ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full uppercase">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.popular;

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 transition-all duration-200 flex flex-col justify-between relative ${
                  isPopular
                    ? 'bg-slate-900 text-white shadow-2xl shadow-slate-900/20 border-2 border-sky-500 scale-[1.03] z-10'
                    : 'bg-white text-slate-900 border border-slate-200 shadow-xs hover:border-slate-300'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-sky-500 to-teal-400 text-slate-950 font-black text-[11px] uppercase tracking-wider px-4 py-1 rounded-full shadow-md flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 fill-slate-950" /> Most Popular for Clinics
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-extrabold font-['Plus_Jakarta_Sans']">{plan.name}</h3>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      isPopular ? 'bg-slate-800 text-sky-300 border border-slate-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {plan.userLimit}
                    </span>
                  </div>

                  <p className={`text-xs mt-2 font-medium ${isPopular ? 'text-slate-300' : 'text-slate-500'}`}>
                    {plan.tagline}
                  </p>

                  <div className="mt-6 mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold font-['Plus_Jakarta_Sans']">
                        {formatPrice(plan)}
                      </span>
                      <span className={`text-xs font-semibold ${isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
                        / doctor / month
                      </span>
                    </div>
                    {isAnnual && (
                      <span className="text-[11px] font-bold text-emerald-500 block mt-1">
                        ₹{plan.id === 'starter' ? '7,990' : plan.id === 'professional' ? '14,990' : '24,990'}/year (Save 17%)
                      </span>
                    )}
                  </div>

                  <div className={`p-3 rounded-xl text-xs font-bold mb-6 ${
                    isPopular ? 'bg-slate-800/90 text-sky-300 border border-slate-700' : 'bg-slate-50 text-slate-700 border border-slate-200/80'
                  }`}>
                    {plan.patientLimit}
                  </div>

                  <ul className="space-y-3 text-xs mb-8">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isPopular ? 'text-teal-400' : 'text-emerald-600'
                        }`} />
                        <span className={isPopular ? 'text-slate-200' : 'text-slate-700'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onOpenAuth('signup')}
                  className={`w-full py-3.5 rounded-xl font-extrabold text-sm transition-all flex items-center justify-center gap-2 ${
                    isPopular
                      ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/25'
                      : 'bg-slate-900 hover:bg-slate-800 text-white shadow-xs'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Reassurance Note */}
        <p className="mt-8 text-center text-xs text-slate-500 font-medium">
          All plans include secure cloud access, regular data backups, and product updates.
        </p>

      </div>
    </section>
  );
};
