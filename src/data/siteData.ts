export const SITE_INFO = {
  brandName: 'Franck Laurot Élagage',
  shortBrand: 'Franck Laurot',
  legalName: 'LAUROT FRANCK',
  legalForm: 'Entrepreneur individuel',
  siren: '498 685 874',
  siret: '498 685 874 00048',
  apeCode: '81.30Z',
  apeLabel: 'Élagage, abattage et entretien d’espaces verts',
  rneStartDate: '27/06/2022',
  firstCreationDate: '19/03/2007',
  slogan:
    'Artisan élagueur grimpeur en Seine-et-Marne (77) : élagage raisonné, abattage par démontage, taille de haies, dessouchage, débroussaillage et évacuation de déchets verts.',
  phoneDisplay: '07 86 28 65 38',
  phoneHref: 'tel:+33786286538',
  email: 'contact@laurot-elagage.fr',
  emailHref: 'mailto:contact@laurot-elagage.fr',
  websiteUrl: 'https://artisan-laurot-elagage.fr',
  streetAddress: '31 bis rue Sermonoise',
  postalCode: '77380',
  city: 'Combs-la-Ville',
  department: 'Seine-et-Marne (77)',
  region: 'Seine-et-Marne (77) · Combs-la-Ville, Savigny-le-Temple & Melun',
  formerAddress:
    '11 rue de l’Orée du Bois, 77176 Savigny-le-Temple (ancien établissement fermé le 31/12/2020 selon l’INPI)',
  hoursShort: 'Lun–Ven 8h–18h · Sam 9h–12h',
  hoursDetail: 'Lundi – Vendredi : 08h00 – 18h00 · Samedi : 09h00 – 12h00',
  emergencyNote: 'Urgences arbre dangereux ou chuté 7j/7 sur appel téléphonique',
  addressNote:
    'Siège légal : 31 bis rue Sermonoise, 77380 Combs-la-Ville · Déplacements sur rendez-vous en Seine-et-Marne (77).',
};

export const IMAGES = {
  heroElagage: '/src/assets/images/hero_elagage_arboriste_1798045332155.jpg',
  abattage: '/src/assets/images/abattage_demontage_arbre_1798045332251.jpg',
  tailleHaies: '/src/assets/images/taille_haies_jardin_1798045332278.jpg',
  dessouchage: '/src/assets/images/dessouchage_rognage_souche_1798045333278.jpg',
  debroussaillage: '/src/assets/images/debroussaillage_terrain_parc_1798045333542.jpg',
  broyage: '/src/assets/images/broyage_branches_evacuation_1798045333265.jpg',
};

export interface ServiceItem {
  id: string;
  index: string;
  category: 'elagage' | 'entretien';
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  idealFor: string;
  estimatedDelay: string;
}

export const ELAGAGE_SERVICES: ServiceItem[] = [
  {
    id: 'elagage-raisonne-taille',
    index: '01',
    category: 'elagage',
    title: 'Élagage raisonné et taille de formation',
    shortTitle: 'Élagage raisonné',
    tagline: 'Taille douce, éclaircie du houppier et mise en sécurité dans le respect de la physiologie de l’arbre.',
    description:
      'L’élagage raisonné permet de conserver un arbre sain, esthétique et bien équilibré sans l’affaiblir. Nous intervenons sur corde en grimpant (sans griffes sur les arbres à préserver) pour retirer le bois mort, alléger la ramure et dégager les façades, toitures ou câbles.',
    image: IMAGES.heroElagage,
    imageAlt: 'Artisan élagueur grimpeur en sécurité lors d’une taille douce dans un chêne en Seine-et-Marne',
    deliverables: [
      'Diagnostic visuel de l’état sanitaire et de l’encombrement',
      'Suppression du bois mort et des branches frottantes ou malades',
      'Taille d’éclaircie ou de réduction douce du volume',
      'Dégagement des toitures, gouttières et limites de propriété',
    ],
    idealFor: 'Chênes, érables, marronniers, tilleuls et grands arbres proches des habitations.',
    estimatedDelay: 'Demi-journée à 1 journée',
  },
  {
    id: 'abattage-demontage-delicat',
    index: '02',
    category: 'elagage',
    title: 'Abattage et démontage d’arbres délicats',
    shortTitle: 'Abattage & démontage',
    tagline: 'Abattage sécurisé par rétention pour les arbres malades, menaçants ou situés en espace contraint.',
    description:
      'Lorsqu’un arbre est mort, fragilisé par le vent ou trop proche d’une maison, d’une clôture ou d’une véranda, nous procédons à son démontage progressif du sommet vers la base à l’aide de cordes de rétention afin de protéger chaque structure au sol.',
    image: IMAGES.abattage,
    imageAlt: 'Démontage par rétention d’un grand pin proche d’une maison en pierre en Seine-et-Marne',
    deliverables: [
      'Sécurisation complète du périmètre et protection des abords',
      'Démontage sectionné avec système de freinage et rétention',
      'Débitage du fût et des branches sur place (bûches possibles)',
      'Évacuation des rémanents et remise au propre du terrain',
    ],
    idealFor: 'Arbres morts, foudroyés, penchés ou situés dans des jardins sans accès nacelle.',
    estimatedDelay: 'Sur devis selon hauteur et accès',
  },
  {
    id: 'securisation-urgences-tempete',
    index: '03',
    category: 'elagage',
    title: 'Mise en sécurité et urgences tempête',
    shortTitle: 'Urgences tempête',
    tagline: 'Intervention rapide sur branche cassée, arbre couché ou risque de chute après coup de vent.',
    description:
      'Après un épisode venteux ou de fortes pluies, une branche fendue ou un arbre fragilisé présente un danger immédiat. Nous intervenons rapidement sur appel téléphonique pour sécuriser la zone, dégager les accès et stabiliser ou démonter le sujet.',
    image: IMAGES.abattage,
    imageAlt: 'Intervention de mise en sécurité sur arbre fragile par Franck Laurot Élagage',
    deliverables: [
      'Évaluation rapide des risques sur toiture, voie ou clôture',
      'Débitage et évacuation de branches tombées ou suspendues',
      'Démontage d’urgence d’arbres fragilisés ou déracinés',
      'Nettoyage complet des voies d’accès et allées',
    ],
    idealFor: 'Dégâts après tempête, branches menaçant une toiture ou une entrée de garage.',
    estimatedDelay: 'Intervention rapide 7j/7 sur appel',
  },
  {
    id: 'dessouchage-rognage-souches',
    index: '04',
    category: 'elagage',
    title: 'Dessouchage et rognage de souches',
    shortTitle: 'Dessouchage & rognage',
    tagline: 'Élimination propre des souches gênantes grâce à une rogneuse compacte passant par les portillons.',
    description:
      'Une souche laissée en place entrave la tonte, attire les champignons lignivores et peut rejeter. Nous réduisons la souche en copeaux sous le niveau du sol avec une rogneuse compacte qui préserve la pelouse et les allées environnantes.',
    image: IMAGES.dessouchage,
    imageAlt: 'Rognage de souche d’arbre en copeaux sur une pelouse en Seine-et-Marne',
    deliverables: [
      'Repérage visuel du secteur autour de la souche',
      'Rognage mécanique jusqu’à 20 à 30 cm de profondeur',
      'Mélange de copeaux utilisable en paillage ou évacuation',
      'Rebouchage et mise à niveau prêts pour réengazonnement',
    ],
    idealFor: 'Libérer un espace pour une nouvelle plantation, une terrasse ou une pelouse.',
    estimatedDelay: '1 à 3 heures selon diamètre',
  },
];

export const ENTRETIEN_SERVICES: ServiceItem[] = [
  {
    id: 'taille-haies-arbustes',
    index: '01',
    category: 'entretien',
    title: 'Taille de haies, arbustes et fruitiers',
    shortTitle: 'Taille de haies',
    tagline: 'Taille au cordeau des haies de clôture, thuyas, lauriers, cyprès et massifs d’ornement.',
    description:
      'Une taille régulière maintient vos haies denses, régulières et conformes aux distances de voisinage. Nous réalisons la taille d’entretien annuelle comme les rabattages de haies devenues trop hautes ou trop larges.',
    image: IMAGES.tailleHaies,
    imageAlt: 'Taille propre d’une haie de laurier le long d’une allée en gravier',
    deliverables: [
      'Taille régulière des haies libres ou structurées',
      'Rabat de hauteur et remise en forme de vieilles haies',
      'Taille d’entretien des arbustes et arbres fruitiers',
      'Ramassage, soufflage des allées et évacuation des coupes',
    ],
    idealFor: 'Haies de clôture, jardins familiaux, copropriétés et entretien saisonnier.',
    estimatedDelay: 'Demi-journée à 1 journée',
  },
  {
    id: 'debroussaillage-remise-en-etat',
    index: '02',
    category: 'entretien',
    title: 'Débroussaillage et remise en état de terrain',
    shortTitle: 'Débroussaillage',
    tagline: 'Nettoyage complet de parcelles en friche, sous-bois, ronces et jardins envahis.',
    description:
      'Que ce soit avant une vente immobilière, un projet de construction ou pour retrouver l’usage d’un jardin arboré, nous éliminons les ronces, herbes hautes, rejets et broussailles afin de dégager proprement votre terrain.',
    image: IMAGES.debroussaillage,
    imageAlt: 'Terrain arboré proprement débroussaillé et entretenu près de la forêt de Fontainebleau',
    deliverables: [
      'Fauchage des herbes hautes et suppression des ronces',
      'Dégagement des pieds d’arbres, murets et clôtures',
      'Éclaircissement de sous-bois et jeunes pousses envahissantes',
      'Regroupement, broyage ou évacuation complète des végétaux',
    ],
    idealFor: 'Grands jardins arborés, parcelles abandonnées et bordures de forêt.',
    estimatedDelay: '1 à 2 jours selon surface',
  },
  {
    id: 'broyage-evacuation-dechets-verts',
    index: '03',
    category: 'entretien',
    title: 'Broyage de branches et évacuation déchets verts',
    shortTitle: 'Broyage & évacuation',
    tagline: 'Valorisation des branches en paillage BRF sur place ou évacuation vers plateforme de recyclage.',
    description:
      'Chaque chantier génère des branches et feuillages encombrants. Notre broyeur professionnel transforme rapidement les végétaux en broyat de qualité pour vos massifs, ou nous assurons leur chargement et leur évacuation complète en déchetterie professionnelle.',
    image: IMAGES.broyage,
    imageAlt: 'Broyeur de branches et camion benne lors de l’évacuation des déchets verts',
    deliverables: [
      'Broyage sur place des branches jusqu’à fort diamètre',
      'Mise à disposition du broyat pour le paillage naturel du jardin',
      'Évacuation intégrale vers filière de valorisation végétale',
      'Bilan et nettoyage final des sols, terrasses et voiries',
    ],
    idealFor: 'Après élagage, tempête, coupe de haies ou grand nettoyage de printemps.',
    estimatedDelay: 'Inclus ou intervention ponctuelle',
  },
];

export const ALL_SERVICES: ServiceItem[] = [...ELAGAGE_SERVICES, ...ENTRETIEN_SERVICES];

export interface ProjectItem {
  id: string;
  title: string;
  city: string;
  citySlug: string;
  category: 'elagage' | 'abattage' | 'haies' | 'dessouchage' | 'debroussaillage';
  categoryLabel: string;
  summary: string;
  beforeAfterNote: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'elagage-chene-combs-la-ville',
    title: 'Élagage raisonné d’un chêne',
    city: 'Combs-la-Ville (77)',
    citySlug: 'combs-la-ville',
    category: 'elagage',
    categoryLabel: 'Élagage',
    summary:
      'Taille d’éclaircie et retrait du bois mort sur un chêne mature surplombant une toiture pavillonnaire, avec intervention sur cordes.',
    beforeAfterNote: 'Houppier éclairci et toiture dégagée',
    details: ['Grimpe sur corde sans griffes', 'Suppression bois mort', 'Évacuation des branches'],
    image: IMAGES.heroElagage,
    imageAlt: 'Élagage raisonné d’un chêne mature à Combs-la-Ville (77)',
  },
  {
    id: 'demontage-pin-melun',
    title: 'Démontage par rétention d’un pin',
    city: 'Melun (77)',
    citySlug: 'melun',
    category: 'abattage',
    categoryLabel: 'Abattage délicat',
    summary:
      'Abattage sécurisé d’un grand pin fragilisé à proximité immédiate d’une maison en pierre. Descente maîtrisée des billes par poulie et cordes.',
    beforeAfterNote: 'Arbre démonté sans dégât au bâti',
    details: ['Système de rétention', 'Débitage du tronc', 'Chantier nettoyé'],
    image: IMAGES.abattage,
    imageAlt: 'Démontage sécurisé d’un pin par rétention à Melun (77)',
  },
  {
    id: 'rognage-souche-savigny',
    title: 'Rognage de souche sur pelouse',
    city: 'Savigny-le-Temple (77)',
    citySlug: 'savigny-le-temple',
    category: 'dessouchage',
    categoryLabel: 'Dessouchage',
    summary:
      'Élimination complète d’une souche d’arbre abattu sur une pelouse familiale à l’aide d’une rogneuse compacte sur chenilles.',
    beforeAfterNote: 'Terrain aplani et prêt à semer',
    details: ['Rognage sous le niveau du sol', 'Copeaux valorisés', 'Pelouse préservée'],
    image: IMAGES.dessouchage,
    imageAlt: 'Rognage de souche d’arbre sur une pelouse à Savigny-le-Temple (77)',
  },
  {
    id: 'debroussaillage-fontainebleau',
    title: 'Remise en état de terrain boisé',
    city: 'Fontainebleau (77)',
    citySlug: 'fontainebleau',
    category: 'debroussaillage',
    categoryLabel: 'Débroussaillage',
    summary:
      'Débroussaillage d’un jardin forestier envahi par les ronces et rejets, avec rehausse des couronnes et dégagement des allées.',
    beforeAfterNote: 'Sous-bois clair et accessible',
    details: ['Suppression des ronces', 'Remontée des couronnes', 'Broyage des végétaux'],
    image: IMAGES.debroussaillage,
    imageAlt: 'Remise en état d’un terrain boisé à Fontainebleau (77)',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  category: 'elagage' | 'abattage' | 'entretien' | 'materiel';
  categoryLabel: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-elagage-chene',
    src: IMAGES.heroElagage,
    alt: 'Artisan élagueur grimpeur dans un chêne en Seine-et-Marne',
    label: 'Élagage sur corde',
    category: 'elagage',
    categoryLabel: 'Élagage raisonné',
  },
  {
    id: 'gal-demontage-pin',
    src: IMAGES.abattage,
    alt: 'Démontage par rétention d’un pin proche d’une habitation',
    label: 'Abattage par démontage',
    category: 'abattage',
    categoryLabel: 'Abattage délicat',
  },
  {
    id: 'gal-taille-haies',
    src: IMAGES.tailleHaies,
    alt: 'Taille d’une haie de laurier le long d’une allée',
    label: 'Taille de haies',
    category: 'entretien',
    categoryLabel: 'Haies & arbustes',
  },
  {
    id: 'gal-dessouchage',
    src: IMAGES.dessouchage,
    alt: 'Rognage mécanique d’une souche sur pelouse',
    label: 'Rognage de souche',
    category: 'abattage',
    categoryLabel: 'Dessouchage',
  },
  {
    id: 'gal-debroussaillage',
    src: IMAGES.debroussaillage,
    alt: 'Terrain boisé dégagé et entretenu près de Fontainebleau',
    label: 'Parc débroussaillé',
    category: 'entretien',
    categoryLabel: 'Débroussaillage',
  },
  {
    id: 'gal-broyage',
    src: IMAGES.broyage,
    alt: 'Broyeur de branches et camion benne sur chantier d’élagage',
    label: 'Broyage & évacuation',
    category: 'materiel',
    categoryLabel: 'Valorisation déchets verts',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Prise de contact directe',
    description:
      'Appelez le 07 86 28 65 38 ou décrivez vos arbres et votre accès via le formulaire. Vous échangez directement avec l’élagueur.',
  },
  {
    number: '02',
    title: 'Visite et diagnostic en Seine-et-Marne',
    description:
      'Déplacement depuis Combs-la-Ville pour évaluer l’essence, la hauteur, les contraintes d’accès et la technique la plus adaptée.',
  },
  {
    number: '03',
    title: 'Devis écrit clair et détaillé',
    description:
      'La prestation retenue (élagage, démontage, taille, rognage, broyage ou évacuation) est chiffrée par écrit avant intervention.',
  },
  {
    number: '04',
    title: 'Chantier sécurisé et terrain propre',
    description:
      'Travaux effectués avec équipement certifié, broyage ou évacuation des branches et soufflage final des allées et pelouses.',
  },
];

export const VERIFIED_COMMITMENTS = [
  {
    title: 'Entreprise enregistrée au RNE / INPI',
    detail:
      'LAUROT FRANCK — Entrepreneur individuel. SIREN 498 685 874 · SIRET du siège 498 685 874 00048 · Élagage, abattage et entretien d’espaces verts.',
  },
  {
    title: 'Siège légal clairement identifié',
    detail:
      '31 bis rue Sermonoise, 77380 Combs-la-Ville (Seine-et-Marne). Première création historique en 2007, activité actuelle RNE depuis juin 2022.',
  },
  {
    title: 'Interventions soignées & urgences tempête',
    detail:
      'Joignable du lundi au vendredi de 08h00 à 18h00 et le samedi de 09h00 à 12h00 au 07 86 28 65 38. Urgences arbres dangereux 7j/7 sur appel.',
  },
  {
    title: 'Devis gratuit avant tout engagement',
    detail:
      'Présentation transparente des travaux (élagage raisonné, démontage, dessouchage, taille de haies, débroussaillage et évacuation des végétaux).',
  },
];

export const HOME_FAQS = [
  {
    question: 'Quelles prestations propose Franck Laurot Élagage ?',
    answer:
      'Nous réalisons tous les travaux d’élagage et d’entretien arboricole en Seine-et-Marne (77) : élagage raisonné et taille douce, abattage et démontage par rétention d’arbres délicats, interventions d’urgence après tempête, dessouchage et rognage de souches, taille de haies et arbustes, débroussaillage de terrains, ainsi que broyage et évacuation des déchets verts.',
  },
  {
    question: 'Quelle est la meilleure période pour faire élaguer ses arbres ?',
    answer:
      'La taille douce d’entretien et le retrait du bois mort peuvent s’effectuer presque toute l’année hors fortes gelées et périodes de nidification sensibles. Les tailles plus marquées sur feuillus se réalisent de préférence hors montée de sève (automne-hiver), tandis que les conifères et haies se taillent au printemps et en fin d’été.',
  },
  {
    question: 'Intervenez-vous dans les jardins sans accès camion ou nacelle ?',
    answer:
      'Oui. Nos interventions d’élagage et d’abattage se font principalement sur cordes en grimpant (techniques arboricoles par rétention), et notre rogneuse de souches compacte passe par les portillons standards.',
  },
  {
    question: 'Les branches et déchets verts sont-ils évacués après le chantier ?',
    answer:
      'Oui. Selon votre souhait, nous pouvons broyer les branches sur place pour vous laisser du paillage naturel (BRF) pour vos massifs, ou assurer l’évacuation complète des branches, feuillages et bois vers une plateforme de recyclage végétal.',
  },
  {
    question: 'Où intervenez-vous et comment demander un devis gratuit ?',
    answer:
      'Notre siège est situé à Combs-la-Ville (77380) et nous intervenons à Savigny-le-Temple, Melun, Pontault-Combault, Fontainebleau, Avon, Torcy, Lagny-sur-Marne, Chelles et Meaux. Appelez le 07 86 28 65 38 ou utilisez le formulaire en ligne pour convenir d’une visite gratuite.',
  },
];
