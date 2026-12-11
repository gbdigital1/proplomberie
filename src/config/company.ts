export interface ServiceAreaPlaceholder {
  id: string;
  label: string;
  departmentPlaceholder: string;
  postalRangePlaceholder: string;
  summary: string;
  neighborhoodsPlaceholder: string[];
}

export interface CompanyConfig {
  brandWordmark: string;
  companyName: string;
  tagline: string;
  heroBadgeText: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  whatsappDisplay: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  hoursSummary: string;
  legal: {
    legalFormPlaceholder: string;
    siretPlaceholder: string;
    tvaPlaceholder: string;
    rcsPlaceholder: string;
    directorPlaceholder: string;
    hostPlaceholder: string;
    insurancePlaceholder: string;
  };
  serviceAreas: ServiceAreaPlaceholder[];
}

/**
 * Configuration centralisée de l'entreprise.
 * Toutes les coordonnées, zones d'intervention et mentions légales ci-dessous
 * sont des paramètres configurables prêts à être adaptés pour votre entreprise.
 */
export const COMPANY_CONFIG: CompanyConfig = {
  brandWordmark: 'PRO PLOMBERIE',
  companyName: 'ProPlomberie France',
  tagline: 'Plomberie, chauffage et climatisation pour particuliers et professionnels.',
  heroBadgeText: 'Plomberie · Chauffage · Dépannage',
  phoneDisplay: '01 80 00 00 00',
  phoneHref: 'tel:+33180000000',
  whatsappDigits: '33600000000',
  whatsappDisplay: '+33 6 00 00 00 00',
  email: 'contact@proplomberie-france.fr',
  addressLine1: '18 Rue des Artisans',
  addressLine2: 'France métropolitaine · Sur rendez-vous',
  hoursSummary: 'Du lundi au vendredi · 08h00 – 19h00',
  legal: {
    legalFormPlaceholder: '[Forme juridique — ex. SAS / SARL au capital de … €]',
    siretPlaceholder: '[Numéro SIRET à configurer]',
    tvaPlaceholder: '[Numéro de TVA intracommunautaire à configurer]',
    rcsPlaceholder: '[Ville d’immatriculation au RCS à configurer]',
    directorPlaceholder: '[Nom du responsable de publication à configurer]',
    hostPlaceholder: '[Nom et adresse de l’hébergeur à configurer]',
    insurancePlaceholder: '[Assurance responsabilité civile et décennale — Références à configurer]',
  },
  serviceAreas: [
    {
      id: 'secteur-centre',
      label: 'Cœur d’agglomération & centres-villes',
      departmentPlaceholder: 'Habitat collectif',
      postalRangePlaceholder: 'Immeubles anciens et résidences récentes',
      summary:
        'Interventions planifiées et dépannage sanitaire, chauffage et réseaux d’eau en milieu urbain dense.',
      neighborhoodsPlaceholder: [
        'Appartements',
        'Copropriétés',
        'Commerces de proximité',
        'Rénovation intérieure',
      ],
    },
    {
      id: 'secteur-nord',
      label: 'Première couronne & quartiers résidentiels',
      departmentPlaceholder: 'Maisons individuelles',
      postalRangePlaceholder: 'Lotissements et ensembles pavillonnaires',
      summary:
        'Entretien de chaudières, pose de climatisation réversible, création et rénovation complète de salles d’eau.',
      neighborhoodsPlaceholder: [
        'Pavillons',
        'Résidences principales',
        'Plancher chauffant',
        'Équipements sanitaires',
      ],
    },
    {
      id: 'secteur-sud',
      label: 'Communes limitrophes & secteur périurbain',
      departmentPlaceholder: 'Rayon d’intervention local',
      postalRangePlaceholder: 'Déplacements organisés sur rendez-vous',
      summary:
        'Étude technique à domicile, remplacement d’équipements thermiques et mise en conformité des réseaux.',
      neighborhoodsPlaceholder: [
        'Maisons de bourg',
        'Habitat individuel',
        'Chauffage & chauffe-eau',
        'Sur rendez-vous',
      ],
    },
    {
      id: 'secteur-est-ouest',
      label: 'Zones artisanales & locaux professionnels',
      departmentPlaceholder: 'Bureaux et commerces',
      postalRangePlaceholder: 'Cabinets, ateliers et boutiques',
      summary:
        'Adaptation des arrivées et évacuations, sanitaires professionnels et solutions de confort thermique.',
      neighborhoodsPlaceholder: [
        'Locaux tertiaires',
        'Points de vente',
        'Maintenance préventive',
        'Étude sur devis',
      ],
    },
  ],
};
