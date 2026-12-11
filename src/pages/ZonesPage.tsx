import { useMemo, useState } from 'react';
import { ArrowRight, Building2, Home, MapPin, Search } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.ts';
import type { AppRoute } from '../components/Navbar.tsx';

interface ZonesPageProps {
  onNavigate: (
    route: AppRoute,
    options?: { service?: string; description?: string; scrollToQuote?: boolean },
  ) => void;
}

export function ZonesPage({ onNavigate }: ZonesPageProps) {
  const [query, setQuery] = useState('');

  const filteredAreas = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return COMPANY_CONFIG.serviceAreas;
    return COMPANY_CONFIG.serviceAreas.filter((area) => {
      const haystack = [
        area.label,
        area.departmentPlaceholder,
        area.postalRangePlaceholder,
        area.summary,
        ...area.neighborhoodsPlaceholder,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [query]);

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-b from-[#F4F8FC] to-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold text-[#1D4ED8]">Présence locale</p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B192C] sm:text-5xl">
            Votre artisan de proximité
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Nous intervenons sur l’ensemble de notre bassin d’activité local afin d’assurer un suivi
            réactif et personnalisé pour vos installations, rénovations et dépannages.
          </p>

          {/* Search Filter */}
          <div className="mt-8 max-w-md">
            <label htmlFor="zone-search-input" className="sr-only">
              Rechercher un secteur ou type d’intervention
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="zone-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filtrer par secteur ou type de bâtiment..."
                className="min-h-[46px] w-full rounded-xl border border-slate-200 bg-white pr-4 pl-11 text-sm text-[#0B192C] placeholder:text-slate-400 shadow-xs focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {filteredAreas.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-[#F9FBFE] p-8 text-center">
              <p className="font-display text-lg font-bold text-[#0B192C]">
                Aucun secteur configuré ne correspond à « {query} ».
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Contactez-nous pour vérifier la disponibilité d’une intervention dans votre commune.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/contact', { scrollToQuote: true })}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B192C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#13294B]"
              >
                <span>Vérifier par formulaire</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredAreas.map((area) => (
                <article
                  key={area.id}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F9FBFE] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs border border-slate-200/70">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="font-display text-xl font-bold text-[#0B192C]">
                          {area.label}
                        </h2>
                        <p className="mt-1 text-xs font-medium text-slate-500">
                          {area.departmentPlaceholder} · {area.postalRangePlaceholder}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">{area.summary}</p>

                    <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-200/70 pt-4 text-sm text-[#0B192C] sm:grid-cols-2">
                      {area.neighborhoodsPlaceholder.map((place) => (
                        <li key={place} className="truncate">
                          {place}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('/contact', {
                          description: `Demande d'intervention sur le secteur : ${area.label}.`,
                          scrollToQuote: true,
                        })
                      }
                      className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#0B192C]"
                    >
                      <span>Demander un devis sur ce secteur</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Residential & Business Intervention Modes */}
      <section className="border-t border-slate-200/70 bg-[#F6FAFF] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8">
              <Home className="h-6 w-6 text-[#1D4ED8]" aria-hidden="true" />
              <h2 className="font-display mt-4 text-xl font-bold text-[#0B192C]">
                Particuliers &amp; Habitat résidentiel
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Maisons individuelles et appartements : dépannage, entretien chauffage, pose
                sanitaire, climatisation réversible et rénovation de salle d’eau.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8">
              <Building2 className="h-6 w-6 text-[#1D4ED8]" aria-hidden="true" />
              <h2 className="font-display mt-4 text-xl font-bold text-[#0B192C]">
                Professionnels, Commerces &amp; Copropriétés
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Bureaux, locaux commerciaux et parties communes : adaptation de réseaux, maintenance
                préventive et interventions planifiées selon vos contraintes d’exploitation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
