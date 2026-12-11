import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.ts';

export type AppRoute =
  | '/'
  | '/services'
  | '/depannage'
  | '/zones'
  | '/contact'
  | '/mentions-legales'
  | '/confidentialite';

interface NavLinkItem {
  label: string;
  route: AppRoute;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Accueil', route: '/' },
  { label: 'Nos services', route: '/services' },
  { label: 'Dépannage', route: '/depannage' },
  { label: "Zones d'intervention", route: '/zones' },
  { label: 'Contact', route: '/contact' },
];

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, options?: { service?: string; scrollToQuote?: boolean }) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const handleQuoteClick = () => {
    setMobileOpen(false);
    onNavigate('/contact', { scrollToQuote: true });
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-2.5 sm:px-6 sm:pt-3.5">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#0B192C]/10 bg-white/82 px-4 py-2.5 shadow-[0_8px_32px_rgba(11,25,44,0.06)] backdrop-blur-xl sm:gap-8 sm:px-6">
          {/* Zone 1: Single-element Brand wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="font-display whitespace-nowrap shrink-0 text-base font-bold tracking-tight text-[#0B192C] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] sm:text-lg"
          >
            {COMPANY_CONFIG.brandWordmark}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav aria-label="Navigation principale" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'text-[#0B192C]'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#1D4ED8] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleQuoteClick}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center whitespace-nowrap shrink-0 rounded-xl bg-[#0B192C] px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:bg-[#13294B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              Demander un devis
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#0B192C]/10 bg-white/80 text-[#0B192C] transition-colors hover:bg-[#F6FAFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet glass drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="mt-2 rounded-2xl border border-[#0B192C]/10 bg-white/95 p-3 shadow-[0_20px_48px_rgba(11,25,44,0.12)] backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EBF3FC] text-[#0B192C]'
                        : 'text-slate-700 hover:bg-[#F6FAFF] hover:text-[#0B192C]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs font-medium text-[#1D4ED8]">Page active</span>
                    )}
                  </a>
                );
              })}
              <div className="mt-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={handleQuoteClick}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#0B192C] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#13294B]"
                >
                  Demander un devis
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
