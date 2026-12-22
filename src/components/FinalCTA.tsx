import React from 'react';
import { ChevronRight, Play, ShieldCheck, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onOpenDemo: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenDemo }) => {
  return (
    <section className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2.25rem] bg-slate-950 text-white px-6 py-14 sm:px-12 sm:py-20 overflow-hidden border border-slate-800 shadow-2xl">
          {/* 2027 Ambient Glow & Grid */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#fb718512_1px,transparent_1px),linear-gradient(to_bottom,#fb718512_1px,transparent_1px)] bg-[size:28px_28px]" />
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[38rem] h-64 rounded-full bg-gradient-to-r from-rose-600/30 via-orange-500/20 to-rose-600/30 blur-3xl" />

          <div className="max-w-3xl mx-auto text-center relative z-10 space-y-7">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-rose-200 text-xs font-bold px-4 py-1.5 rounded-full border border-white/15">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              <span>Browser-Isolated Clinical Workspace</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-['Plus_Jakarta_Sans'] leading-tight">
              Ready to Try the Clinical Dashboard?
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Open the live workspace to manage OPD appointments, patient records, and printable e-prescriptions directly in your browser.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={onOpenDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-rose-600 to-orange-600 hover:brightness-110 px-8 py-4 rounded-2xl shadow-xl shadow-rose-600/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Book a Demo</span>
              </button>

              <button
                onClick={onOpenDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-white bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 px-8 py-4 rounded-2xl transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Clinic Login</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> No registration required
              </span>
              <span>•</span>
              <span>Direct dashboard access</span>
              <span>•</span>
              <span>Session clears when tab closes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
