import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.ts';
import { buildWhatsAppLink } from '../utils/whatsapp.ts';
import { QuoteForm } from '../components/QuoteForm.tsx';

interface ContactPageProps {
  preselectedService?: string;
  prefilledDescription?: string;
}

export function ContactPage({
  preselectedService,
  prefilledDescription,
}: ContactPageProps) {
  const whatsappUrl = buildWhatsAppLink(
    COMPANY_CONFIG.whatsappDigits,
    'Bonjour ProPlomberie France, je souhaite discuter d’un projet ou demander un devis.',
  );

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-b from-[#F4F8FC] to-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold text-[#1D4ED8]">Contact &amp; Devis</p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B192C] sm:text-5xl">
            Parlons de votre projet.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Complétez le formulaire ci-dessous ou contactez-nous directement par téléphone ou
            WhatsApp. Chaque demande fait l’objet d’une étude personnalisée.
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Direct Contact Panel */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200/80 bg-[#F6FAFF] p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#0B192C]">
                  Coordonnées directes
                </h2>
                <p className="mt-1.5 text-xs text-slate-500">
                  Échangez directement avec notre équipe
                </p>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs border border-slate-200/70">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Téléphone</p>
                      <a
                        href={COMPANY_CONFIG.phoneHref}
                        className="mt-0.5 inline-block font-display text-base font-bold text-[#0B192C] hover:text-[#1D4ED8]"
                      >
                        {COMPANY_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs border border-slate-200/70">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">E-mail</p>
                      <a
                        href={`mailto:${COMPANY_CONFIG.email}`}
                        className="mt-0.5 inline-block break-all font-medium text-[#0B192C] hover:text-[#1D4ED8]"
                      >
                        {COMPANY_CONFIG.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs border border-slate-200/70">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Adresse</p>
                      <p className="mt-0.5 text-slate-700">
                        {COMPANY_CONFIG.addressLine1}
                        <br />
                        {COMPANY_CONFIG.addressLine2}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs border border-slate-200/70">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Horaires</p>
                      <p className="mt-0.5 text-slate-700">{COMPANY_CONFIG.hoursSummary}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 border-t border-slate-200/80 pt-6">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#072915] shadow-xs transition-colors hover:bg-[#20BD5A]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Contacter via WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Full Quote Form */}
            <div id="devis-formulaire" className="lg:col-span-7">
              <QuoteForm
                preselectedService={preselectedService}
                prefilledDescription={prefilledDescription}
                sourcePage="/contact"
                heading="Formulaire de demande de devis"
                subheading="Renseignez vos informations afin que nous puissions préparer une réponse adaptée."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
