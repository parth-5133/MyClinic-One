import React, { useEffect, useState } from 'react';
import { Stethoscope, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenDemo: () => void;
  onNavigateSection: (sectionHash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenDemo,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNav = (href: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(href);
  };

  return (
    <div
      className={`sticky z-50 px-3 sm:px-4 transition-all duration-300 ${
        scrolled ? 'top-2' : 'top-3'
      }`}
    >
      <header
        className={`mx-auto rounded-2xl bg-white/85 backdrop-blur-xl border border-slate-200/90 shadow-[0_8px_30px_rgb(15,23,42,0.06)] transition-all duration-300 ${
          scrolled ? 'max-w-5xl px-3.5 sm:px-5 h-14' : 'max-w-7xl px-4 sm:px-6 h-16'
        } flex items-center justify-between gap-3`}
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('#');
          }}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-600 to-orange-600 flex items-center justify-center text-white shadow-sm shadow-rose-500/30 group-hover:brightness-110 transition-all">
            <Stethoscope className="w-4 h-4 stroke-[2.2]" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
              MyClinic<span className="text-rose-600"> One</span>
            </span>
            <span className="hidden sm:inline-block text-[10px] font-bold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded-md border border-rose-200/70 uppercase tracking-wider">
              Clinic Workspace
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1 text-sm font-semibold text-slate-600">
          <a
            href="#features"
            onClick={(e) => {
              e.preventDefault();
              handleNav('#features');
            }}
            className="px-3 py-1.5 rounded-xl hover:bg-slate-100/80 hover:text-slate-900 transition-colors whitespace-nowrap"
          >
            Dashboard Features
          </a>

          <a
            href="#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              handleNav('#how-it-works');
            }}
            className="px-3 py-1.5 rounded-xl hover:bg-slate-100/80 hover:text-slate-900 transition-colors whitespace-nowrap"
          >
            How It Works
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenDemo}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
          >
            Clinic Login
          </button>

          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition-all whitespace-nowrap cursor-pointer"
          >
            <span>Book a Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex md:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-xl bg-slate-900 text-white hover:bg-rose-600 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="md:hidden mt-2.5 bg-white/95 backdrop-blur-xl rounded-2xl border border-slate-200 shadow-xl p-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                handleNav('#features');
              }}
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-rose-50 text-slate-800"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                handleNav('#how-it-works');
              }}
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-rose-50 text-slate-800"
            >
              How It Works
            </a>
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenDemo();
            }}
            className="w-full py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <span>Book a Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
