import { COMPANY_CONFIG } from '../config/company.ts';
import type { AppRoute } from '../components/Navbar.tsx';

interface LegalPageProps {
  mode: 'mentions-legales' | 'confidentialite';
  onNavigate: (route: AppRoute) => void;
}

export function LegalPage({ mode, onNavigate }: LegalPageProps) {
  const isLegalNotice = mode === 'mentions-legales';

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-sm font-semibold text-[#1D4ED8]">
          Informations réglementaires · Modèle configurable
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
          {isLegalNotice ? 'Mentions légales' : 'Politique de confidentialité'}
        </h1>

        {isLegalNotice ? (
          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
            <section className="rounded-2xl border border-slate-200/80 bg-[#F9FBFE] p-6">
              <h2 className="font-display text-lg font-bold text-[#0B192C]">
                1. Éditeur du site
              </h2>
              <p className="mt-2">
                Raison sociale : <strong>{COMPANY_CONFIG.companyName}</strong>
                <br />
                Statut : {COMPANY_CONFIG.legal.legalFormPlaceholder}
                <br />
                Adresse : {COMPANY_CONFIG.addressLine1}, {COMPANY_CONFIG.addressLine2}
                <br />
                SIRET : {COMPANY_CONFIG.legal.siretPlaceholder}
                <br />
                TVA intracommunautaire : {COMPANY_CONFIG.legal.tvaPlaceholder}
                <br />
                RCS : {COMPANY_CONFIG.legal.rcsPlaceholder}
                <br />
                Directeur de publication : {COMPANY_CONFIG.legal.directorPlaceholder}
                <br />
                E-mail : {COMPANY_CONFIG.email} · Téléphone : {COMPANY_CONFIG.phoneDisplay}
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-[#F9FBFE] p-6">
              <h2 className="font-display text-lg font-bold text-[#0B192C]">
                2. Assurance professionnelle
              </h2>
              <p className="mt-2">{COMPANY_CONFIG.legal.insurancePlaceholder}</p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-[#F9FBFE] p-6">
              <h2 className="font-display text-lg font-bold text-[#0B192C]">
                3. Hébergement
              </h2>
              <p className="mt-2">{COMPANY_CONFIG.legal.hostPlaceholder}</p>
            </section>
          </div>
        ) : (
          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
            <section className="rounded-2xl border border-slate-200/80 bg-[#F9FBFE] p-6">
              <h2 className="font-display text-lg font-bold text-[#0B192C]">
                1. Finalité des données collectées
              </h2>
              <p className="mt-2">
                Les informations saisies dans le formulaire de demande de devis (nom et prénom,
                téléphone, adresse e-mail, ville, type de prestation et description du besoin) sont
                utilisées exclusivement par {COMPANY_CONFIG.companyName} pour répondre à votre
                demande et établir un devis.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-[#F9FBFE] p-6">
              <h2 className="font-display text-lg font-bold text-[#0B192C]">
                2. Conservation et droits (RGPD)
              </h2>
              <p className="mt-2">
                Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez
                d’un droit d’accès, de rectification, d’effacement et d’opposition concernant vos
                données personnelles. Vous pouvez exercer ce droit en écrivant à{' '}
                <a href={`mailto:${COMPANY_CONFIG.email}`} className="font-semibold text-[#1D4ED8]">
                  {COMPANY_CONFIG.email}
                </a>
                .
              </p>
            </section>
          </div>
        )}

        <div className="mt-8">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex min-h-[42px] items-center rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0B192C] hover:bg-[#F4F8FC]"
          >
            Retour à l’accueil
          </button>
        </div>
      </div>
    </div>
  );
}
