import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.ts';
import { SERVICES_CATALOG } from '../data/catalog.ts';
import { buildWhatsAppLink } from '../utils/whatsapp.ts';
import type { AppRoute } from './Navbar.tsx';

interface FooterProps {
  onNavigate: (route: AppRoute, options?: { service?: string; scrollToQuote?: boolean }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappUrl = buildWhatsAppLink(
    COMPANY_CONFIG.whatsappDigits,
    'Bonjour ProPlomberie France, je souhaite obtenir des informations sur vos prestations.',
  );

  return (
    <footer className="border-t border-[#0B192C]/10 bg-[#0B192C] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand & description */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-display inline-block text-lg font-bold tracking-tight text-white"
            >
              {COMPANY_CONFIG.brandWordmark}
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-300">
              {COMPANY_CONFIG.companyName} — {COMPANY_CONFIG.tagline}
            </p>
            <div className="mt-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>Échanger sur WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {[
                { label: 'Accueil', route: '/' as AppRoute },
                { label: 'Nos services', route: '/services' as AppRoute },
                { label: 'Dépannage', route: '/depannage' as AppRoute },
                { label: "Zones d'intervention", route: '/zones' as AppRoute },
                { label: 'Contact', route: '/contact' as AppRoute },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="inline-block py-0.5 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">Nos prestations</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {SERVICES_CATALOG.map((service) => (
                <li key={service.id}>
                  <a
                    href="/services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/services', { service: service.title });
                    }}
                    className="inline-block py-0.5 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details placeholders */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">Coordonnées</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <a href={COMPANY_CONFIG.phoneHref} className="transition-colors hover:text-white">
                  {COMPANY_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <a href={`mailto:${COMPANY_CONFIG.email}`} className="break-all transition-colors hover:text-white">
                  {COMPANY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>
                  {COMPANY_CONFIG.addressLine1}
                  <br />
                  {COMPANY_CONFIG.addressLine2}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY_CONFIG.companyName}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/mentions-legales"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/mentions-legales');
              }}
              className="transition-colors hover:text-white"
            >
              Mentions légales
            </a>
            <a
              href="/confidentialite"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/confidentialite');
              }}
              className="transition-colors hover:text-white"
            >
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
