import React from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { FAQSection } from './FAQSection';

interface FAQPageProps {
  onBackHome: () => void;
  onOpenDemo: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export const FAQPage: React.FC<FAQPageProps> = ({
  onBackHome,
  onOpenDemo,
  onOpenAuth,
}) => {
  return (
    <main className="min-h-[75vh] bg-slate-50">
      {/* Page Breadcrumb / Back Navigation */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-rose-600 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-xs transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </button>

        <span className="text-xs font-medium text-slate-500">
          Help Center / <span className="text-rose-600 font-semibold">FAQ</span>
        </span>
      </div>

      {/* Dedicated FAQ Content */}
      <FAQSection />

      {/* Quick Help CTA Strip */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">Still have questions about your clinic setup?</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Explore the interactive product tour or start a free trial in under 2 minutes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold hover:bg-rose-100 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Live Demo
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition-colors"
            >
              Get Started →
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
