import { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES_CATALOG } from '../data/catalog.ts';
import { MediaImage } from '../components/MediaImage.tsx';
import type { AppRoute } from '../components/Navbar.tsx';

interface ServicesPageProps {
  initialServiceTitle?: string;
  onNavigate: (
    route: AppRoute,
    options?: { service?: string; description?: string; scrollToQuote?: boolean },
  ) => void;
}

export function ServicesPage({ initialServiceTitle, onNavigate }: ServicesPageProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>(() => {
    const found = SERVICES_CATALOG.find((item) => item.title === initialServiceTitle);
    return found ? found.id : SERVICES_CATALOG[0].id;
  });

  useEffect(() => {
    if (initialServiceTitle) {
      const found = SERVICES_CATALOG.find((item) => item.title === initialServiceTitle);
      if (found) {
        setActiveServiceId(found.id);
      }
    }
  }, [initialServiceTitle]);

  const activeService =
    SERVICES_CATALOG.find((item) => item.id === activeServiceId) ?? SERVICES_CATALOG[0];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#F4F8FC] to-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold text-[#1D4ED8]">Catalogue des prestations</p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B192C] sm:text-5xl">
            Nos services en plomberie, chauffage et climatisation.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Découvrez l’ensemble de nos prestations pour l’installation, la rénovation et le
            dépannage de vos équipements, avec un devis détaillé avant chaque intervention.
          </p>

          {/* Service Selector Tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICES_CATALOG.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveServiceId(service.id)}
                  className={`min-h-[42px] whitespace-nowrap rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'border-[#0B192C] bg-[#0B192C] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]/40 hover:text-[#0B192C]'
                  }`}
                >
                  {service.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Selected Service Detail */}
      <section className="pb-14 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F9FBFE] shadow-[0_12px_40px_rgba(11,25,44,0.05)]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="aspect-[4/3] lg:col-span-5 lg:aspect-auto">
                <MediaImage
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  fallbackTitle={activeService.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <p className="font-mono text-xs font-medium text-[#1D4ED8]">
                    Prestation {activeService.indexLabel.replace('.', '')} · {activeService.idealFor}
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-bold text-[#0B192C] sm:text-3xl">
                    {activeService.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {activeService.longDescription}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {activeService.deliverables.map((line) => (
                      <li key={line} className="flex items-start gap-3 text-sm text-[#0B192C]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF3FC] text-[#1D4ED8]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact', {
                        service: activeService.title,
                        scrollToQuote: true,
                      })
                    }
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0B192C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#13294B]"
                  >
                    <span>Demander un devis pour ce service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/zones')}
                    className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#0B192C] transition-colors hover:bg-[#F4F8FC]"
                  >
                    Vérifier votre secteur
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 6-Service Breakdown */}
      <section className="border-t border-slate-200/70 bg-[#F6FAFF] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-[#0B192C] sm:text-3xl">
            Vue d’ensemble des six spécialités
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_CATALOG.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#1D4ED8]">
                    {service.indexLabel}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-[#0B192C]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.longDescription}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveServiceId(service.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-sm font-semibold text-[#1D4ED8] hover:text-[#0B192C]"
                  >
                    Détails
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact', {
                        service: service.title,
                        scrollToQuote: true,
                      })
                    }
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-[#F4F8FC] px-3.5 py-1.5 text-xs font-semibold text-[#0B192C] transition-colors hover:bg-[#EBF3FC]"
                  >
                    <span>Devis</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
