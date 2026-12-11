import type { ServiceTypeOption } from '../utils/quoteValidation.ts';

export const ASSETS = {
  heroPlumber: '/src/assets/images/hero_french_plumber_1797006677093.jpg',
  bathroomSanitary: '/src/assets/images/service_bathroom_sanitary_1797006676609.jpg',
  heatingBoiler: '/src/assets/images/service_heating_boiler_1797006677480.jpg',
  climateHvac: '/src/assets/images/service_climate_hvac_1797006677544.jpg',
  emergencyRepair: '/src/assets/images/service_emergency_repair_1797006678064.jpg',
  renovationShower: '/src/assets/images/gallery_renovation_interior_1797006678188.jpg',
} as const;

export interface TrustBenefit {
  id: string;
  title: string;
  description: string;
  iconKey: 'shield' | 'file' | 'user' | 'sliders';
}

export const TRUST_BENEFITS: TrustBenefit[] = [
  {
    id: 'intervention',
    title: 'Intervention professionnelle',
    description: 'Des méthodes soignées, un matériel adapté et le respect de votre logement ou local.',
    iconKey: 'shield',
  },
  {
    id: 'devis',
    title: 'Devis transparent',
    description: 'Chaque prestation est présentée clairement avant le démarrage des travaux.',
    iconKey: 'file',
  },
  {
    id: 'accompagnement',
    title: 'Accompagnement personnalisé',
    description: 'Un interlocuteur à votre écoute pour orienter vos choix techniques et esthétiques.',
    iconKey: 'user',
  },
  {
    id: 'solutions',
    title: 'Solutions adaptées à vos besoins',
    description: 'Des installations pensées pour les particuliers, copropriétés et professionnels.',
    iconKey: 'sliders',
  },
];

export interface ServiceItem {
  id: string;
  indexLabel: string;
  title: ServiceTypeOption;
  shortDescription: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  iconKey: 'wrench' | 'droplet' | 'flame' | 'bath' | 'wind' | 'layers';
  deliverables: string[];
  idealFor: string;
}

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'plomberie-generale',
    indexLabel: '01.',
    title: 'Plomberie générale',
    shortDescription:
      'Création, modification et entretien complet de vos réseaux d’alimentation en eau et d’évacuation.',
    longDescription:
      'Nous assurons la pose, le remplacement et la mise en conformité de vos canalisations en cuivre, multicouche ou PER, ainsi que le raccordement des équipements du quotidien.',
    image: ASSETS.heroPlumber,
    imageAlt: 'Technicien intervenant sur un collecteur de plomberie en cuivre dans un logement moderne',
    iconKey: 'wrench',
    deliverables: [
      'Installation et réfection de réseaux cuivre, multicouche et PER',
      'Pose de réducteurs de pression, vannes d’arrêt et collecteurs',
      'Raccordement d’appareils électroménagers et cuisines',
      'Remplacement de robinetterie, siphons et groupes de sécurité',
    ],
    idealFor: 'Maisons individuelles, appartements, bureaux et commerces.',
  },
  {
    id: 'depannage-plomberie',
    indexLabel: '02.',
    title: 'Dépannage plomberie',
    shortDescription:
      'Recherche de fuite, débouchage de canalisation et remise en état rapide de vos installations.',
    longDescription:
      'Face à un dégât des eaux, un écoulement bloqué ou une chasse d’eau défectueuse, nous analysons la situation avec méthode pour sécuriser le réseau et rétablir l’usage.',
    image: ASSETS.emergencyRepair,
    imageAlt: 'Plombier resserrant un raccord en laiton sous un évier contemporain',
    iconKey: 'droplet',
    deliverables: [
      'Diagnostic et réparation de fuites apparentes ou encastrées',
      'Débouchage d’éviers, lavabos, douches et colonnes d’évacuation',
      'Remplacement de joints, flexibles, mécanismes WC et robinets',
      'Sécurisation de chauffe-eau présentant un défaut d’étanchéité',
    ],
    idealFor: 'Particuliers, gestionnaires locatifs et locaux professionnels.',
  },
  {
    id: 'chauffage',
    indexLabel: '03.',
    title: 'Chauffage',
    shortDescription:
      'Installation, entretien et optimisation de chaudières, radiateurs et systèmes de plancher chauffant.',
    longDescription:
      'Un système de chauffage bien dimensionné et entretenu améliore le confort thermique tout en maîtrisant la consommation énergétique au fil des saisons.',
    image: ASSETS.heatingBoiler,
    imageAlt: 'Chaudière murale moderne et nourrice de chauffage en cuivre parfaitement alignée',
    iconKey: 'flame',
    deliverables: [
      'Installation et remplacement de chaudières haute performance',
      'Pose, purge et équilibrage de radiateurs et sèche-serviettes',
      'Désembouage et entretien de circuits de chauffage hydrauliques',
      'Installation de thermostats et régulations pièce par pièce',
    ],
    idealFor: 'Rénovations thermiques, constructions neuves et maintenance.',
  },
  {
    id: 'installation-sanitaire',
    indexLabel: '04.',
    title: 'Installation sanitaire',
    shortDescription:
      'Pose d’équipements sanitaires durables : vasques, WC suspendus, douches, baignoires et ballons d’eau chaude.',
    longDescription:
      'Alliez fiabilité technique et finition soignée pour vos pièces d’eau grâce à des équipements sélectionnés pour leur robustesse et leur ergonomie.',
    image: ASSETS.bathroomSanitary,
    imageAlt: 'Salle de bain épurée équipée d’une vasque en céramique et d’une robinetterie murale',
    iconKey: 'bath',
    deliverables: [
      'Pose de WC suspendus avec bâti-support et cuvettes classiques',
      'Installation de receveurs extra-plats, parois et colonnes de douche',
      'Mise en place de meubles vasques et mitigeurs thermostatiques',
      'Installation et remplacement de chauffe-eau électriques ou thermodynamiques',
    ],
    idealFor: 'Création de points d’eau et modernisation de sanitaires.',
  },
  {
    id: 'climatisation',
    indexLabel: '05.',
    title: 'Climatisation',
    shortDescription:
      'Solutions de climatisation réversible et traitement d’air adaptées au confort d’été comme d’hiver.',
    longDescription:
      'Nous étudions la configuration de vos pièces pour installer des unités discrètes, silencieuses et performantes, intégrées avec soin à votre intérieur.',
    image: ASSETS.climateHvac,
    imageAlt: 'Salon parisien lumineux équipé d’une unité murale de climatisation discrète',
    iconKey: 'wind',
    deliverables: [
      'Installation de climatiseurs mono-split et multi-split réversibles',
      'Étude d’implantation discrète des unités intérieures et extérieures',
      'Mise en service, contrôle d’étanchéité et entretien périodique',
      'Nettoyage des filtres et vérification des performances thermiques',
    ],
    idealFor: 'Appartements, maisons, cabinets et espaces de travail.',
  },
  {
    id: 'renovation-installation',
    indexLabel: '06.',
    title: 'Rénovation et installation',
    shortDescription:
      'Conception technique et réfection globale de salles de bain, cuisines et réseaux complets.',
    longDescription:
      'De la dépose des anciens équipements aux dernières finitions de robinetterie, nous coordonnons la partie plomberie et thermique de votre projet de rénovation.',
    image: ASSETS.renovationShower,
    imageAlt: 'Douche à l’italienne contemporaine en pierre claire avec robinetterie encastrée',
    iconKey: 'layers',
    deliverables: [
      'Transformation complète de salle de bain et douche à l’italienne',
      'Adaptation de salle d’eau pour un meilleur confort d’accès',
      'Reprise intégrale des arrivées et évacuations lors de rénovations',
      'Accompagnement technique sur le choix des matériaux et appareillages',
    ],
    idealFor: 'Projets de rénovation complète et réaménagement intérieur.',
  },
];

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'award' | 'message' | 'check' | 'compass';
}

export const WHY_CHOOSE_US_ITEMS: WhyChooseUsItem[] = [
  {
    id: 'approach',
    title: 'Approche professionnelle',
    description:
      'Chaque intervention suit une méthodologie rigoureuse, de la protection des espaces jusqu’aux essais d’étanchéité et à la remise en service.',
    iconKey: 'award',
  },
  {
    id: 'communication',
    title: 'Communication claire',
    description:
      'Des explications accessibles, sans jargon superflu, pour vous permettre de comprendre les solutions proposées et le contenu exact du devis.',
    iconKey: 'message',
  },
  {
    id: 'quality',
    title: 'Travail orienté qualité',
    description:
      'Une attention particulière portée à la propreté des soudures, à l’alignement des réseaux, aux finitions visibles et à la durabilité des raccords.',
    iconKey: 'check',
  },
  {
    id: 'personalized',
    title: 'Solutions personnalisées',
    description:
      'Aucun logement ne se ressemble : nous adaptons chaque recommandation aux contraintes de votre bâti, de votre budget et de vos usages.',
    iconKey: 'compass',
  },
];

export type GalleryCategory = 'Tous' | 'Salle de bain' | 'Chauffage' | 'Climatisation' | 'Intervention';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Tous'>;
  caption: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Douche à l’italienne & robinetterie encastrée',
    category: 'Salle de bain',
    caption: 'Visuel illustratif — Aménagement contemporain avec receveur affleurant et mitigeur encastré.',
    image: ASSETS.renovationShower,
    alt: 'Douche à l’italienne moderne avec paroi en verre et carrelage pierre claire',
  },
  {
    id: 'gal-2',
    title: 'Chaufferie domestique & collecteur cuivre',
    category: 'Chauffage',
    caption: 'Visuel illustratif — Intégration soignée d’une chaudière murale et de ses circuits hydrauliques.',
    image: ASSETS.heatingBoiler,
    alt: 'Chaudière à condensation blanche avec tuyauterie en cuivre structurée',
  },
  {
    id: 'gal-3',
    title: 'Climatisation murale en séjour',
    category: 'Climatisation',
    caption: 'Visuel illustratif — Pose discrète d’une unité réversible intégrée dans un salon lumineux.',
    image: ASSETS.climateHvac,
    alt: 'Unité murale de climatisation blanche installée dans un appartement français',
  },
  {
    id: 'gal-4',
    title: 'Espace vasque & mitigeur mural',
    category: 'Salle de bain',
    caption: 'Visuel illustratif — Plan en pierre naturelle associé à une robinetterie murale brossée.',
    image: ASSETS.bathroomSanitary,
    alt: 'Vasque design en céramique blanche sur plan en travertin',
  },
  {
    id: 'gal-5',
    title: 'Contrôle réseau & nourrice de distribution',
    category: 'Intervention',
    caption: 'Visuel illustratif — Vérification de pression et réglage d’un collecteur multi-zones.',
    image: ASSETS.heroPlumber,
    alt: 'Technicien plombier contrôlant un collecteur en laiton et cuivre',
  },
  {
    id: 'gal-6',
    title: 'Intervention sous évier & raccordement laiton',
    category: 'Intervention',
    caption: 'Visuel illustratif — Remplacement et serrage de raccordement sous meuble de cuisine.',
    image: ASSETS.emergencyRepair,
    alt: 'Intervention de plomberie sur un raccordement en laiton sous évier',
  },
];

export interface DemoTestimonial {
  id: string;
  quote: string;
  authorPlaceholder: string;
  contextPlaceholder: string;
  serviceTag: string;
}

export const DEMO_TESTIMONIALS: DemoTestimonial[] = [
  {
    id: 'demo-1',
    quote:
      '« Devis clair dès le premier échange et chantier laissé parfaitement propre après la pose de notre nouvelle douche à l’italienne. »',
    authorPlaceholder: 'Camille L.',
    contextPlaceholder: 'Particulier · Rénovation salle de bain',
    serviceTag: 'Installation sanitaire',
  },
  {
    id: 'demo-2',
    quote:
      '« Explications précises sur le réglage de notre chaudière et intervention méthodique sur le circuit de chauffage. »',
    authorPlaceholder: 'Thomas R.',
    contextPlaceholder: 'Copropriété · Entretien chauffage',
    serviceTag: 'Chauffage',
  },
  {
    id: 'demo-3',
    quote:
      '« Pose discrète et silencieuse de la climatisation dans notre espace d’accueil, avec des finitions très soignées. »',
    authorPlaceholder: 'Nadia B.',
    contextPlaceholder: 'Commerce local · Climatisation réversible',
    serviceTag: 'Climatisation',
  },
];

export interface EmergencyScenario {
  id: string;
  title: string;
  symptoms: string;
  immediateTip: string;
  prefillText: string;
}

export const EMERGENCY_SCENARIOS: EmergencyScenario[] = [
  {
    id: 'fuite',
    title: "Fuite d'eau active ou suintement",
    symptoms: 'Écoulement sous évier, raccord endommagé, trace d’humidité au mur ou au plafond.',
    immediateTip: 'Si accessible sans danger, fermez le robinet d’arrêt du point d’eau ou la vanne générale.',
    prefillText: "Besoin d'un dépannage pour une fuite d'eau (localisation et intensité : ...).",
  },
  {
    id: 'bouchon',
    title: 'Canalisation ou évacuation bouchée',
    symptoms: 'Eau stagnante dans l’évier, la douche ou les WC, remontées ou odeurs inhabituelles.',
    immediateTip: 'Évitez l’usage de produits chimiques corrosifs qui peuvent fragiliser les joints et tuyaux.',
    prefillText: "Besoin d'un débouchage de canalisation (équipement concerné : ...).",
  },
  {
    id: 'eau-chaude',
    title: "Panne d'eau chaude sanitaire",
    symptoms: 'Ballon d’eau chaude froid, groupe de sécurité qui coule en continu ou défaut électrique.',
    immediateTip: 'Notez si possible la marque et la capacité de l’appareil pour préparer l’intervention.',
    prefillText: "Panne d'eau chaude sur ballon / chauffe-eau (symptômes constatés : ...).",
  },
  {
    id: 'chauffage-panne',
    title: 'Défaut de chauffage ou chaudière',
    symptoms: 'Radiateurs froids, perte de pression au manomètre ou code défaut affiché sur la chaudière.',
    immediateTip: 'Relevez le code affiché à l’écran de la chaudière afin de faciliter le pré-diagnostic.',
    prefillText: 'Problème de chauffage / chaudière (code ou symptôme relevé : ...).',
  },
];
