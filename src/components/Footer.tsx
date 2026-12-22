import React from 'react';
import { Stethoscope, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenDemo: () => void;
  onNavigateSection: (sectionHash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDemo,
  onNavigateSection,
}) => {
  return (
    <footer className="relative bg-slate-950 text-slate-400 text-xs border-t border-slate-800/80 overflow-hidden">
      {/* Subtle top ambient glow */}
      <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[36rem] h-32 rounded-full bg-gradient-to-r from-rose-600/20 via-orange-500/15 to-rose-600/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('#');
            }}
            className="inline-flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-600 to-orange-500 flex items-center justify-center text-white shadow-sm group-hover:brightness-110 transition-all">
              <Stethoscope className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-base text-white tracking-tight font-['Plus_Jakarta_Sans']">
              MyClinic<span className="text-rose-500"> One</span>
            </span>
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-5 font-medium text-slate-300">
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#features');
              }}
              className="hover:text-rose-400 transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#how-it-works');
              }}
              className="hover:text-rose-400 transition-colors"
            >
              How It Works
            </a>
            <button
              type="button"
              onClick={onOpenDemo}
              className="hover:text-rose-400 transition-colors cursor-pointer"
            >
              Clinic Login
            </button>
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-600 hover:brightness-110 text-white font-bold transition-all cursor-pointer"
            >
              <span>Book a Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500 px-1">
          <p>© {new Date().getFullYear()} MyClinic One</p>
          <p className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Browser-isolated session</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
