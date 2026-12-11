import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.ts';
import { ASSETS, EMERGENCY_SCENARIOS } from '../data/catalog.ts';
import { buildWhatsAppLink } from '../utils/whatsapp.ts';
import { MediaImage } from '../components/MediaImage.tsx';
import type { AppRoute } from '../components/Navbar.tsx';

interface EmergencyPageProps {
  onNavigate: (
    route: AppRoute,
    options?: { service?: string; description?: string; scrollToQuote?: boolean },
  ) => void;
}

export function EmergencyPage({ onNavigate }: EmergencyPageProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(EMERGENCY_SCENARIOS[0].id);

  const selectedScenario =
    EMERGENCY_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? EMERGENCY_SCENARIOS[0];

  const whatsappHref = buildWhatsAppLink(
    COMPANY_CONFIG.whatsappDigits,
    `Bonjour ProPlomberie France, ${selectedScenario.prefillText}`,
  );

  return (
    <div className="bg-white">
      {/* Dark Architectural Hero Banner */}
      <section className="relative overflow-hidden bg-[#0B192C] pt-10 pb-14 text-white sm:pt-14 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#1D4ED8]/25 blur-3xl"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-sky-300">Dépannage plomberie &amp; chauffage</p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Un problème de plomberie ? Trouvons la bonne solution.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Une fuite, une canalisation bouchée ou une panne de chauffage ? Sélectionnez votre
                situation ci-dessous pour préparer votre prise de contact et nous présenter votre
                besoin.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={COMPANY_CONFIG.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#0B192C] transition-colors hover:bg-[#EBF3FC]"
                >
                  <Phone className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Appeler le {COMPANY_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>Signaler sur WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-white/5">
                <MediaImage
                  src={ASSETS.emergencyRepair}
                  alt="Technicien intervenant sur un raccordement de plomberie sous évier"
                  fallbackTitle="Assistance dépannage"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Situation Selector */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">Pré-diagnostic guidé</p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#0B192C] sm:text-3xl">
              Quelle situation rencontrez-vous ?
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Selector Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {EMERGENCY_SCENARIOS.map((scenario) => {
                const isSelected = scenario.id === selectedScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => setSelectedScenarioId(scenario.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                      isSelected
                        ? 'border-[#1D4ED8] bg-[#F4F8FC] shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-[#F9FBFE]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-display text-base font-bold text-[#0B192C]">
                        {scenario.title}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {scenario.symptoms}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Action & First Reflex Panel */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F6FAFF] p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B192C]">
                    <AlertTriangle className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                    <span>Premier réflexe conseillé</span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold text-[#0B192C]">
                    {selectedScenario.title}
                  </h3>
                  <p className="mt-3 rounded-2xl border border-[#1D4ED8]/15 bg-white p-4 text-sm leading-relaxed text-slate-700">
                    {selectedScenario.immediateTip}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact', {
                        service: 'Dépannage plomberie',
                        description: selectedScenario.prefillText,
                        scrollToQuote: true,
                      })
                    }
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B192C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#13294B]"
                  >
                    <span>Demander une intervention en ligne</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#072915] transition-colors hover:bg-[#20BD5A]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Envoyer ce besoin sur WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent 3-step Process */}
      <section className="border-t border-slate-200/70 bg-[#F6FAFF] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-[#0B192C] sm:text-3xl">
            Comment se déroule votre prise en charge
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: '01.',
                title: 'Présentation de votre besoin',
                desc: 'Vous nous expliquez le problème rencontré par téléphone, WhatsApp ou via le formulaire.',
              },
              {
                step: '02.',
                title: 'Évaluation & devis clair',
                desc: 'Nous analysons la nature de l’incident et présentons les modalités d’intervention en toute transparence.',
              },
              {
                step: '03.',
                title: 'Remise en état soignée',
                desc: 'Intervention méthodique, vérification de l’étanchéité et conseils pour prévenir la récidive.',
              },
            ].map((item) => (
              <div key={item.step} className="rounded-3xl border border-slate-200/80 bg-white p-6">
                <p className="font-mono text-sm font-semibold text-[#1D4ED8]">{item.step}</p>
                <h3 className="font-display mt-2 text-lg font-bold text-[#0B192C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
