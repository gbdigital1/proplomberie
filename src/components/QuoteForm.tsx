import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import {
  SERVICE_TYPE_OPTIONS,
  validateQuoteInput,
  type QuoteFieldErrors,
  type QuoteFormInput,
} from '../utils/quoteValidation.ts';

interface QuoteSubmissionSuccess {
  referenceId: string;
  submittedAt: string;
  summary: {
    fullName: string;
    serviceType: string;
    city: string;
  };
}

interface QuoteFormProps {
  preselectedService?: string;
  prefilledDescription?: string;
  sourcePage?: string;
  heading?: string;
  subheading?: string;
}

const INITIAL_VALUES: QuoteFormInput = {
  fullName: '',
  phone: '',
  email: '',
  serviceType: SERVICE_TYPE_OPTIONS[0],
  city: '',
  description: '',
};

export function QuoteForm({
  preselectedService,
  prefilledDescription,
  sourcePage = '/',
  heading = 'Parlons de votre projet.',
  subheading = 'Décrivez votre besoin en quelques instants pour recevoir un devis clair et adapté à votre situation.',
}: QuoteFormProps) {
  const [formData, setFormData] = useState<QuoteFormInput>({
    ...INITIAL_VALUES,
    serviceType:
      preselectedService &&
      SERVICE_TYPE_OPTIONS.includes(preselectedService as (typeof SERVICE_TYPE_OPTIONS)[number])
        ? preselectedService
        : SERVICE_TYPE_OPTIONS[0],
    description: prefilledDescription ?? '',
  });
  const [errors, setErrors] = useState<QuoteFieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<QuoteSubmissionSuccess | null>(null);

  useEffect(() => {
    if (
      preselectedService &&
      SERVICE_TYPE_OPTIONS.includes(preselectedService as (typeof SERVICE_TYPE_OPTIONS)[number])
    ) {
      setFormData((prev) => ({ ...prev, serviceType: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledDescription) {
      setFormData((prev) => ({ ...prev, description: prefilledDescription }));
    }
  }, [prefilledDescription]);

  const handleFieldChange = (field: keyof QuoteFormInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const validation = validateQuoteInput(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...validation.sanitized,
          sourcePage,
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.ok) {
        if (payload?.errors && typeof payload.errors === 'object') {
          setErrors(payload.errors as QuoteFieldErrors);
        }
        setServerError(
          payload?.message ||
            "L'envoi de votre demande n'a pas abouti. Merci de vérifier les champs et de réessayer.",
        );
        return;
      }

      setSuccessData({
        referenceId: payload.referenceId,
        submittedAt: payload.submittedAt,
        summary: payload.summary,
      });
      setFormData({
        ...INITIAL_VALUES,
        serviceType: SERVICE_TYPE_OPTIONS[0],
      });
    } catch {
      setServerError(
        'Connexion impossible avec le serveur pour le moment. Merci de réessayer ou de nous joindre via WhatsApp.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div
        className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-[0_12px_40px_rgba(11,25,44,0.06)] sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide text-emerald-700">
              Demande enregistrée
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-[#0B192C]">
              Merci {successData.summary.fullName}, votre demande a bien été transmise.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Nous avons enregistré votre demande pour{' '}
              <span className="font-semibold text-[#0B192C]">{successData.summary.serviceType}</span>{' '}
              à <span className="font-semibold text-[#0B192C]">{successData.summary.city}</span>.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F6FAFF] px-3.5 py-2 text-xs text-slate-600">
              <span>Référence dossier :</span>
              <span className="font-mono font-semibold tabular-nums text-[#0B192C]">
                {successData.referenceId}
              </span>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setSuccessData(null)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#0B192C]/15 bg-white px-5 py-2.5 text-sm font-medium text-[#0B192C] transition-colors hover:bg-[#F6FAFF]"
              >
                Envoyer une autre demande
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#0B192C]/10 bg-white p-6 shadow-[0_12px_40px_rgba(11,25,44,0.06)] sm:p-8 lg:p-10">
      <div className="mb-7">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B192C] sm:text-3xl">
          {heading}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{subheading}</p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-fullName" className="block text-sm font-medium text-[#0B192C]">
              Nom et prénom <span className="text-[#1D4ED8]">*</span>
            </label>
            <input
              id="quote-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              placeholder="Ex. Camille Laurent"
              value={formData.fullName}
              onChange={(e) => handleFieldChange('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-fullName' : undefined}
              className={`mt-1.5 block min-h-[46px] w-full rounded-xl border bg-[#F9FBFE] px-4 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.fullName
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15'
              }`}
            />
            {errors.fullName && (
              <p id="error-fullName" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-phone" className="block text-sm font-medium text-[#0B192C]">
              Téléphone <span className="text-[#1D4ED8]">*</span>
            </label>
            <input
              id="quote-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              placeholder="Ex. 06 12 34 56 78"
              value={formData.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'error-phone' : undefined}
              className={`mt-1.5 block min-h-[46px] w-full rounded-xl border bg-[#F9FBFE] px-4 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.phone
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15'
              }`}
            />
            {errors.phone && (
              <p id="error-phone" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-email" className="block text-sm font-medium text-[#0B192C]">
              Adresse e-mail <span className="text-[#1D4ED8]">*</span>
            </label>
            <input
              id="quote-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Ex. nom@exemple.fr"
              value={formData.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              className={`mt-1.5 block min-h-[46px] w-full rounded-xl border bg-[#F9FBFE] px-4 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.email
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15'
              }`}
            />
            {errors.email && (
              <p id="error-email" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-city" className="block text-sm font-medium text-[#0B192C]">
              Ville <span className="text-[#1D4ED8]">*</span>
            </label>
            <input
              id="quote-city"
              name="city"
              type="text"
              autoComplete="address-level2"
              required
              placeholder="Ex. Votre commune"
              value={formData.city}
              onChange={(e) => handleFieldChange('city', e.target.value)}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? 'error-city' : undefined}
              className={`mt-1.5 block min-h-[46px] w-full rounded-xl border bg-[#F9FBFE] px-4 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.city
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15'
              }`}
            />
            {errors.city && (
              <p id="error-city" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.city}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="quote-serviceType" className="block text-sm font-medium text-[#0B192C]">
            Type de prestation <span className="text-[#1D4ED8]">*</span>
          </label>
          <select
            id="quote-serviceType"
            name="serviceType"
            required
            value={formData.serviceType}
            onChange={(e) => handleFieldChange('serviceType', e.target.value)}
            aria-invalid={Boolean(errors.serviceType)}
            aria-describedby={errors.serviceType ? 'error-serviceType' : undefined}
            className={`mt-1.5 block min-h-[46px] w-full rounded-xl border bg-[#F9FBFE] px-4 py-2.5 text-sm text-[#0B192C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
              errors.serviceType
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15'
            }`}
          >
            {SERVICE_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.serviceType && (
            <p id="error-serviceType" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.serviceType}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quote-description" className="block text-sm font-medium text-[#0B192C]">
            Description du besoin <span className="text-[#1D4ED8]">*</span>
          </label>
          <textarea
            id="quote-description"
            name="description"
            rows={4}
            required
            placeholder="Précisez votre demande (type d’équipement, logement ou local, contraintes d’accès, disponibilités souhaitées...)"
            value={formData.description}
            onChange={(e) => handleFieldChange('description', e.target.value)}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'error-description' : undefined}
            className={`mt-1.5 block w-full rounded-xl border bg-[#F9FBFE] px-4 py-3 text-sm text-[#0B192C] placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
              errors.description
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15'
            }`}
          />
          {errors.description && (
            <p id="error-description" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.description}
            </p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B192C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#13294B] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Envoi en cours...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Envoyer ma demande</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
