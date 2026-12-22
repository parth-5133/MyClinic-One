import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlatformOverview } from './components/PlatformOverview';
import { HowItWorks } from './components/HowItWorks';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ClinicAppRouter } from './clinic-app/ClinicAppRouter';
import { navigateTo, usePathname } from './clinic-app/nextShim';
import { getActiveClinicAccount } from './clinic-app/opdData';

export default function App() {
  const pathname = usePathname();

  if (pathname === '/login' || pathname.startsWith('/dashboard')) {
    return <ClinicAppRouter />;
  }

  const navigateToSection = (sectionHash?: string) => {
    if (window.location.pathname !== '/') {
      navigateTo('/');
    }
    if (sectionHash && sectionHash !== '#') {
      setTimeout(() => {
        const target = document.querySelector(sectionHash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenDemo = () => {
    const active = getActiveClinicAccount();
    navigateTo(active ? '/dashboard' : '/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-rose-500 selection:text-white">
      <Navbar
        onOpenDemo={handleOpenDemo}
        onNavigateSection={navigateToSection}
      />

      <main>
        <Hero onOpenDemo={handleOpenDemo} />
        <PlatformOverview />
        <HowItWorks />
        <FinalCTA onOpenDemo={handleOpenDemo} />
      </main>

      <Footer
        onOpenDemo={handleOpenDemo}
        onNavigateSection={navigateToSection}
      />
    </div>
  );
}
