export const SERVICE_TYPE_OPTIONS = [
  'Plomberie générale',
  'Dépannage plomberie',
  'Chauffage',
  'Installation sanitaire',
  'Climatisation',
  'Rénovation et installation',
] as const;

export type ServiceTypeOption = (typeof SERVICE_TYPE_OPTIONS)[number];

export interface QuoteFormInput {
  fullName: string;
  phone: string;
  email: string;
  serviceType: string;
  city: string;
  description: string;
}

export type QuoteFieldName = keyof QuoteFormInput;

export type QuoteFieldErrors = Partial<Record<QuoteFieldName, string>>;

export interface QuoteValidationResult {
  valid: boolean;
  sanitized: QuoteFormInput;
  errors: QuoteFieldErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim();
}

export function normalizeMultilineText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim();
}

export function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s.\-()]/g, '');
  if (!/^\+?\d+$/.test(cleaned)) return false;
  const digits = cleaned.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function validateQuoteInput(raw: Partial<QuoteFormInput> | Record<string, unknown>): QuoteValidationResult {
  const sanitized: QuoteFormInput = {
    fullName: normalizeText(raw.fullName),
    phone: normalizeText(raw.phone),
    email: normalizeText(raw.email).toLowerCase(),
    serviceType: normalizeText(raw.serviceType),
    city: normalizeText(raw.city),
    description: normalizeMultilineText(raw.description),
  };

  const errors: QuoteFieldErrors = {};

  if (sanitized.fullName.length < 2) {
    errors.fullName = 'Veuillez saisir votre nom et prénom (au moins 2 caractères).';
  } else if (sanitized.fullName.length > 120) {
    errors.fullName = 'Le nom et prénom ne doivent pas dépasser 120 caractères.';
  }

  if (!sanitized.phone) {
    errors.phone = 'Veuillez indiquer un numéro de téléphone.';
  } else if (!isValidPhone(sanitized.phone)) {
    errors.phone = 'Format de téléphone invalide (ex. 06 12 34 56 78 ou +33 6 12 34 56 78).';
  }

  if (!sanitized.email) {
    errors.email = 'Veuillez saisir votre adresse e-mail.';
  } else if (!EMAIL_PATTERN.test(sanitized.email) || sanitized.email.length > 160) {
    errors.email = 'Veuillez saisir une adresse e-mail valide.';
  }

  if (!sanitized.serviceType) {
    errors.serviceType = 'Veuillez sélectionner un type de prestation.';
  } else if (!SERVICE_TYPE_OPTIONS.includes(sanitized.serviceType as ServiceTypeOption)) {
    errors.serviceType = 'Type de prestation non reconnu.';
  }

  if (sanitized.city.length < 2) {
    errors.city = 'Veuillez indiquer votre ville ou commune.';
  } else if (sanitized.city.length > 100) {
    errors.city = 'Le nom de ville ne doit pas dépasser 100 caractères.';
  }

  if (sanitized.description.length < 10) {
    errors.description = 'Décrivez votre besoin en quelques mots (au moins 10 caractères).';
  } else if (sanitized.description.length > 2000) {
    errors.description = 'La description ne doit pas dépasser 2000 caractères.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    sanitized,
    errors,
  };
}
