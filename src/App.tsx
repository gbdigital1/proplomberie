import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer.tsx';
import { Navbar, type AppRoute } from './components/Navbar.tsx';
import { WhatsAppAssistant } from './components/WhatsAppAssistant.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { EmergencyPage } from './pages/EmergencyPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { ZonesPage } from './pages/ZonesPage.tsx';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/services',
  '/depannage',
  '/zones',
  '/contact',
  '/mentions-legales',
  '/confidentialite',
];

function parsePathToRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(normalized as AppRoute)) {
    return normalized as AppRoute;
  }
  return '/';
}

const PAGE_TITLES: Record<AppRoute, string> = {
  '/': 'ProPlomberie France — Plomberie, Chauffage & Climatisation',
  '/services': 'Nos services — ProPlomberie France',
  '/depannage': 'Dépannage plomberie & chauffage — ProPlomberie France',
  '/zones': "Zones d'intervention — ProPlomberie France",
  '/contact': 'Contact & Demande de devis — ProPlomberie France',
  '/mentions-legales': 'Mentions légales — ProPlomberie France',
  '/confidentialite': 'Politique de confidentialité — ProPlomberie France',
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    parsePathToRoute(window.location.pathname),
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [prefilledDescription, setPrefilledDescription] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = PAGE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parsePathToRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback(
    (
      route: AppRoute,
      options?: { service?: string; description?: string; scrollToQuote?: boolean },
    ) => {
      if (options?.service !== undefined) {
        setPreselectedService(options.service);
      }
      if (options?.description !== undefined) {
        setPrefilledDescription(options.description);
      }

      if (window.location.pathname !== route) {
        window.history.pushState({}, '', route);
      }
      setCurrentRoute(route);

      if (options?.scrollToQuote && route === '/contact') {
        requestAnimationFrame(() => {
          const target = document.getElementById('devis-formulaire');
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [],
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B192C]">
      <Navbar currentRoute={currentRoute} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentRoute === '/' && <HomePage onNavigate={handleNavigate} />}
        {currentRoute === '/services' && (
          <ServicesPage
            initialServiceTitle={preselectedService}
            onNavigate={handleNavigate}
          />
        )}
        {currentRoute === '/depannage' && <EmergencyPage onNavigate={handleNavigate} />}
        {currentRoute === '/zones' && <ZonesPage onNavigate={handleNavigate} />}
        {currentRoute === '/contact' && (
          <ContactPage
            preselectedService={preselectedService}
            prefilledDescription={prefilledDescription}
          />
        )}
        {currentRoute === '/mentions-legales' && (
          <LegalPage mode="mentions-legales" onNavigate={handleNavigate} />
        )}
        {currentRoute === '/confidentialite' && (
          <LegalPage mode="confidentialite" onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppAssistant onNavigate={handleNavigate} />
    </div>
  );
}
