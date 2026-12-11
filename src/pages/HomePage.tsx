import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  FileText,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.ts';
import {
  ASSETS,
  DEMO_TESTIMONIALS,
  GALLERY_ITEMS,
  SERVICES_CATALOG,
  TRUST_BENEFITS,
  WHY_CHOOSE_US_ITEMS,
  type GalleryCategory,
} from '../data/catalog.ts';
import { MediaImage } from '../components/MediaImage.tsx';
import { QuoteForm } from '../components/QuoteForm.tsx';
import type { AppRoute } from '../components/Navbar.tsx';

interface HomePageProps {
  onNavigate: (
    route: AppRoute,
    options?: { service?: string; description?: string; scrollToQuote?: boolean },
  ) => void;
}

const TRUST_ICONS = {
  shield: ShieldCheck,
  file: FileText,
  user: UserCheck,
  sliders: SlidersHorizontal,
};

const WHY_ICONS = {
  award: Award,
  message: MessageSquare,
  check: CheckCircle2,
  compass: Compass,
};

const GALLERY_FILTERS: GalleryCategory[] = [
  'Tous',
  'Salle de bain',
  'Chauffage',
  'Climatisation',
  'Intervention',
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('Tous');

  const filteredGallery =
    galleryFilter === 'Tous'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_rgba(186,230,253,0.48),_transparent_56%),linear-gradient(180deg,_#F2F7FD_0%,_#EBF3FC_48%,_#FFFFFF_100%)] pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-[#1D4ED8]/8 blur-3xl"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col justify-center lg:col-span-6 lg:py-4">
              <p className="text-sm font-semibold tracking-tight text-[#1D4ED8]">
                {COMPANY_CONFIG.companyName} · Plomberie, Chauffage &amp; Climatisation
              </p>
              <h1 className="font-display mt-3.5 text-[clamp(2.4rem,4.7vw,4.15rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0B192C]">
                Votre confort,
                <br />
                notre priorité.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Des solutions professionnelles en plomberie, chauffage et climatisation pour votre
                maison et votre entreprise.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => scrollToSection('devis-accueil')}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#0B192C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(11,25,44,0.20)] transition-all duration-150 hover:bg-[#13294B] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <span>Demander un devis</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex min-h-[50px] items-center justify-center whitespace-nowrap rounded-2xl border border-[#0B192C]/12 bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#0B192C] shadow-[0_4px_16px_rgba(11,25,44,0.05)] backdrop-blur-xl transition-all duration-150 hover:bg-white hover:border-[#0B192C]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  Découvrir nos services
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#0B192C]/10 pt-5 text-xs font-medium text-slate-600 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  Devis détaillé avant travaux
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  Particuliers &amp; professionnels
                </span>
              </div>
            </div>

            {/* Hero Photography + Floating Frosted Glass Info Card */}
            <div className="relative lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-[2.25rem] bg-gradient-to-tr from-[#1D4ED8]/12 via-sky-200/30 to-white/60 blur-xl"
              />
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] border border-white/90 bg-[#EBF3FC] shadow-[0_28px_72px_rgba(11,25,44,0.16)] ring-1 ring-[#0B192C]/6 sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[500px]">
                <MediaImage
                  src={ASSETS.heroPlumber}
                  alt="Technicien plombier-chauffagiste intervenant sur un collecteur en cuivre dans un intérieur moderne"
                  eager
                  fallbackTitle="ProPlomberie France"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B192C]/55 via-[#0B192C]/10 to-transparent"
                />

                {/* Subtle Floating Glass Information Card */}
                <div className="absolute right-3 bottom-3 left-3 sm:right-auto sm:bottom-5 sm:left-5">
                  <div className="inline-flex flex-col rounded-2xl border border-white/65 bg-white/82 px-4 py-3 shadow-[0_12px_36px_rgba(11,25,44,0.16)] backdrop-blur-2xl sm:px-5 sm:py-3.5">
                    <span className="font-display text-sm font-bold tracking-tight text-[#0B192C]">
                      {COMPANY_CONFIG.heroBadgeText}
                    </span>
                    <span className="mt-0.5 text-xs font-medium text-slate-600">
                      Installations soignées &amp; accompagnement sur mesure
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <section aria-label="Nos engagements" className="border-y border-slate-200/70 bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {TRUST_BENEFITS.map((item) => {
              const Icon = TRUST_ICONS[item.iconKey];
              return (
                <div key={item.id} className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1D4ED8]/15 bg-[#F4F8FC] text-[#1D4ED8]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#0B192C]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="services-accueil" className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#1D4ED8]">Nos domaines d’intervention</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
                Des prestations maîtrisées pour chaque installation.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex min-h-[42px] items-center gap-1.5 self-start whitespace-nowrap text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#0B192C] sm:self-auto"
            >
              <span>Voir tout le détail</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_CATALOG.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/30 hover:shadow-[0_16px_40px_rgba(11,25,44,0.07)]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F4F8FC]">
                  <MediaImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B192C]">
                      <span className="mr-2 font-mono text-sm font-medium text-[#1D4ED8]">
                        {service.indexLabel}
                      </span>
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('/services', { service: service.title })}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0B192C] transition-colors group-hover:text-[#1D4ED8]"
                    >
                      <span>En savoir plus</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EMERGENCY SECTION */}
      <section className="px-4 py-4 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#0B192C] px-6 py-12 text-white shadow-[0_24px_60px_rgba(11,25,44,0.16)] sm:px-10 sm:py-14 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#1D4ED8]/30 blur-3xl"
          />
          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-sky-300">Assistance &amp; Dépannage</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Un problème de plomberie ? Trouvons la bonne solution.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Une fuite, une canalisation bouchée ou une panne de chauffage ? Contactez-nous pour
                présenter votre besoin.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/depannage')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#0B192C] transition-colors hover:bg-[#EBF3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Nous contacter</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={COMPANY_CONFIG.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/8 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/14"
              >
                <Phone className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>{COMPANY_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#1D4ED8]">Notre méthode de travail</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
                La rigueur technique au service de votre sérénité.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Nous privilégions la transparence, la précision des installations et l’écoute de vos
                contraintes pour garantir des chantiers propres et durables.
              </p>
              <div className="mt-7 overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F4F8FC]">
                <div className="aspect-[4/3]">
                  <MediaImage
                    src={ASSETS.emergencyRepair}
                    alt="Intervention soignée sur raccordement de plomberie"
                    fallbackTitle="Savoir-faire artisanal"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 lg:content-center">
              {WHY_CHOOSE_US_ITEMS.map((item) => {
                const Icon = WHY_ICONS[item.iconKey];
                return (
                  <div
                    key={item.id}
                    className="rounded-3xl border border-slate-200/80 bg-[#F9FBFE] p-6 transition-colors hover:border-[#1D4ED8]/25 hover:bg-white"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs border border-slate-200/70">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-4 text-lg font-bold text-[#0B192C]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROJECT GALLERY */}
      <section className="border-y border-slate-200/70 bg-[#F6FAFF] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#1D4ED8]">Galerie d’inspiration</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
                Installations modernes et finitions soignées.
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Photographies d’illustration présentant les types d’équipements sanitaires, thermiques
                et climatiques que nous installons.
              </p>
            </div>

            {/* Interactive Category Filter */}
            <div
              role="tablist"
              aria-label="Filtrer la galerie par domaine"
              className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white/90 p-1.5 backdrop-blur-md"
            >
              {GALLERY_FILTERS.map((category) => {
                const active = galleryFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGalleryFilter(category)}
                    className={`min-h-[38px] whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#0B192C] text-white shadow-xs'
                        : 'text-slate-600 hover:bg-[#F4F8FC] hover:text-[#0B192C]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EBF3FC]">
                  <MediaImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="text-xs font-medium text-[#1D4ED8]">{item.category}</p>
                  <h3 className="font-display mt-1 text-base font-bold text-[#0B192C]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SERVICE AREAS */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#1D4ED8]">Présence locale</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
                Votre artisan de proximité
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                ProPlomberie France intervient sur des secteurs géographiques définis localement
                pour accompagner particuliers, copropriétés et professionnels avec un suivi réactif
                et soigné.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/zones')}
              className="inline-flex min-h-[42px] items-center gap-1.5 self-start whitespace-nowrap text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#0B192C] sm:self-auto"
            >
              <span>Explorer les secteurs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {COMPANY_CONFIG.serviceAreas.map((area) => (
              <div
                key={area.id}
                className="rounded-3xl border border-slate-200/80 bg-[#F9FBFE] p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF3FC] text-[#1D4ED8]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B192C]">{area.label}</h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {area.departmentPlaceholder} · {area.postalRangePlaceholder}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.summary}</p>
                <p className="mt-3 text-xs text-slate-500">
                  {area.neighborhoodsPlaceholder.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS (ILLUSTRATIVE DEMONSTRATION) */}
      <section className="border-y border-slate-200/70 bg-[#F6FAFF] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">Retours clients</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0B192C] sm:text-3xl">
              La qualité d’exécution au cœur de chaque intervention.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Exemples illustratifs présentant le format d’affichage des retours d’expérience
              clients (aperçu de démonstration).
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DEMO_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6"
              >
                <div>
                  <p className="text-xs font-medium text-[#1D4ED8]">
                    {item.serviceTag} · Exemple de démonstration
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#0B192C]">{item.quote}</p>
                </div>
                <footer className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-sm font-semibold text-[#0B192C]">{item.authorPlaceholder}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.contextPlaceholder}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT & QUOTE REQUEST */}
      <section id="devis-accueil" className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#1D4ED8]">Demande de devis</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
                Parlons de votre projet.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Que vous prépariez une rénovation de salle de bain, l’installation d’un chauffage
                performant ou une intervention de plomberie, transmettez-nous vos coordonnées pour
                être recontacté avec une proposition claire.
              </p>

              <div className="mt-8 space-y-4 rounded-3xl border border-slate-200/80 bg-[#F6FAFF] p-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">Téléphone</p>
                  <a
                    href={COMPANY_CONFIG.phoneHref}
                    className="mt-1 inline-block font-display text-lg font-bold text-[#0B192C] hover:text-[#1D4ED8]"
                  >
                    {COMPANY_CONFIG.phoneDisplay}
                  </a>
                </div>
                <div className="border-t border-slate-200/70 pt-4">
                  <p className="text-xs font-medium text-slate-500">E-mail</p>
                  <a
                    href={`mailto:${COMPANY_CONFIG.email}`}
                    className="mt-1 inline-block break-all text-sm font-semibold text-[#0B192C] hover:text-[#1D4ED8]"
                  >
                    {COMPANY_CONFIG.email}
                  </a>
                </div>
                <div className="border-t border-slate-200/70 pt-4">
                  <p className="text-xs font-medium text-slate-500">Horaires</p>
                  <p className="mt-1 text-sm text-slate-700">{COMPANY_CONFIG.hoursSummary}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteForm
                sourcePage="/"
                heading="Demandez votre devis"
                subheading="Décrivez votre besoin en quelques instants pour recevoir une proposition claire et adaptée."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
