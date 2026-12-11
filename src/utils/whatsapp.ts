export interface WhatsAppQuickReply {
  id: string;
  label: string;
  assistantReply: string;
  prefilledMessage: string;
  suggestedActionLabel: string;
  suggestedRoute: '/contact' | '/depannage' | '/services';
  suggestedService?: string;
}

export const WHATSAPP_OPENING_MESSAGE =
  'Bonjour 👋 Bienvenue chez ProPlomberie France !\n\nComment pouvons-nous vous aider aujourd’hui ?';

export const WHATSAPP_QUICK_REPLIES: WhatsAppQuickReply[] = [
  {
    id: 'urgence',
    label: "J'ai une urgence plomberie",
    assistantReply:
      'Nous sommes là pour vous orienter rapidement. Vous pouvez ouvrir directement notre messagerie WhatsApp avec votre problème pré-rempli ou détailler la situation via notre page Dépannage.',
    prefilledMessage:
      'Bonjour ProPlomberie France, j’ai besoin d’un dépannage en plomberie. Voici la situation : [décrivez la fuite ou la panne et votre ville].',
    suggestedActionLabel: 'Décrire la panne en ligne',
    suggestedRoute: '/depannage',
    suggestedService: 'Dépannage plomberie',
  },
  {
    id: 'devis',
    label: 'Je souhaite un devis',
    assistantReply:
      'Avec plaisir. Pour établir un devis clair et adapté à votre besoin, envoyez-nous les détails sur WhatsApp ou complétez notre formulaire dédié.',
    prefilledMessage:
      'Bonjour ProPlomberie France, je souhaite obtenir un devis pour [type de travaux] à [votre ville].',
    suggestedActionLabel: 'Accéder au formulaire de devis',
    suggestedRoute: '/contact',
  },
  {
    id: 'chauffagiste',
    label: 'Je cherche un chauffagiste',
    assistantReply:
      'Entretien, dépannage ou remplacement de chaudière et pompe à chaleur : précisez-nous votre équipement sur WhatsApp ou demandez une étude personnalisée.',
    prefilledMessage:
      'Bonjour ProPlomberie France, je recherche un chauffagiste pour [entretien / panne / installation] à [votre ville].',
    suggestedActionLabel: 'Demander un devis Chauffage',
    suggestedRoute: '/contact',
    suggestedService: 'Chauffage',
  },
  {
    id: 'equipement',
    label: 'Je souhaite installer un équipement',
    assistantReply:
      'Sanitaire, robinetterie, ballon d’eau chaude ou climatisation : nous vous accompagnons du conseil à la pose. Poursuivons sur WhatsApp ou explorez nos services.',
    prefilledMessage:
      'Bonjour ProPlomberie France, je souhaite installer un équipement ([sanitaire / climatisation / autre]) à [votre ville].',
    suggestedActionLabel: 'Découvrir nos installations',
    suggestedRoute: '/services',
    suggestedService: 'Installation sanitaire',
  },
  {
    id: 'autre',
    label: 'Autre demande',
    assistantReply:
      'Expliquez-nous librement votre demande ci-dessous ou démarrez directement une conversation WhatsApp avec notre équipe.',
    prefilledMessage:
      'Bonjour ProPlomberie France, je vous contacte au sujet de : [votre demande].',
    suggestedActionLabel: 'Ouvrir la page Contact',
    suggestedRoute: '/contact',
  },
];

export function sanitizeWhatsAppDigits(rawPhone: string): string {
  return rawPhone.replace(/\D/g, '');
}

export function buildWhatsAppLink(phoneDigits: string, message: string): string {
  const cleanDigits = sanitizeWhatsAppDigits(phoneDigits);
  const cleanMessage = message.trim();
  if (!cleanDigits) {
    return '#';
  }
  const encoded = encodeURIComponent(cleanMessage);
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}
