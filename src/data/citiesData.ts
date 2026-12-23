import { IMAGES } from './siteData';

export interface CitySeoPage {
  slug: string;
  route: string;
  name: string;
  postalCode: string;
  department: string;
  distanceFromBase: string;
  driveTime: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  targetKeywords: string[];
  heroIntro: string;
  localContextTitle: string;
  localContextBody: string;
  housingTypes: string;
  neighborhoods: string[];
  priorityServices: {
    title: string;
    detail: string;
    targetRoute: string;
  }[];
  localProject: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  nearbySlugs: string[];
  mapPos: { x: number; y: number };
}

export const CITIES: CitySeoPage[] = [
  {
    slug: 'combs-la-ville',
    route: '/elagueur-combs-la-ville',
    name: 'Combs-la-Ville',
    postalCode: '77380',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: 'Siège légal',
    driveTime: 'Sur place',
    seoTitle: 'Élagueur à Combs-la-Ville (77380) | Franck Laurot Élagage',
    metaDescription:
      'Artisan élagueur à Combs-la-Ville (77380), siège légal de Franck Laurot Élagage. Élagage raisonné, abattage délicat, taille de haies et dessouchage. 07 86 28 65 38.',
    h1: 'Artisan élagueur à Combs-la-Ville (77380)',
    targetKeywords: ['Élagueur Combs-la-Ville', 'abattage arbre Combs-la-Ville', 'taille haie 77380', 'dessouchage Combs-la-Ville'],
    heroIntro:
      'Basé au 31 bis rue Sermonoise à Combs-la-Ville, Franck Laurot Élagage intervient sur toute la commune pour l’élagage raisonné, l’abattage par démontage, la taille de haies et le dessouchage.',
    localContextTitle: 'Un élagueur basé à Combs-la-Ville pour entretenir vos grands arbres',
    localContextBody:
      'En bordure de la forêt de Sénart et de la vallée de l’Yerres, les jardins de Combs-la-Ville comptent de nombreux chênes, bouleaux, marronniers et haies hautes. Nous sécurisons les ramures proches des toitures et assurons un entretien respectueux de vos végétaux.',
    housingTypes: 'Pavillons avec jardins arborés, maisons mitoyennes, propriétés anciennes du centre et petits collectifs.',
    neighborhoods: ['Centre-ville', 'Beauchamp', 'Pablo Picasso', 'Les Brandons', 'Le Bois l’Évêque', 'Gare de Combs-la-Ville'],
    priorityServices: [
      {
        title: 'Élagage raisonné et mise en sécurité',
        detail: 'Taille douce sur corde, suppression du bois mort et dégagement des toitures et clôtures.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Abattage et démontage délicat',
        detail: 'Démontage sectionné avec rétention pour les arbres malades ou situés près d’une maison.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Taille de haies et arbustes',
        detail: 'Entretien annuel ou rabattage de haies de lauriers, thuyas et cyprès avec évacuation.',
        targetRoute: '/entretien-espaces-verts',
      },
      {
        title: 'Dessouchage et broyage',
        detail: 'Rognage mécanique des souches et valorisation des branches en paillage naturel.',
        targetRoute: '/elagage-abattage',
      },
    ],
    localProject: {
      title: 'Élagage raisonné d’un chêne à Combs-la-Ville',
      description:
        'Intervention sur corde pour éclaircir le houppier, supprimer le bois mort et dégager les branches au-dessus d’une toiture pavillonnaire.',
      image: IMAGES.heroElagage,
      imageAlt: 'Élagage raisonné d’un chêne à Combs-la-Ville par Franck Laurot Élagage',
    },
    faqs: [
      {
        question: 'Où est situé le siège de Franck Laurot Élagage ?',
        answer:
          'Le siège légal est enregistré au 31 bis rue Sermonoise, 77380 Combs-la-Ville (SIREN 498 685 874).',
      },
      {
        question: 'Comment prendre rendez-vous pour un devis à Combs-la-Ville ?',
        answer:
          'Appelez le 07 86 28 65 38 du lundi au vendredi de 8h à 18h et le samedi de 9h à 12h, ou remplissez le formulaire en ligne.',
      },
      {
        question: 'Intervenez-vous en urgence après un coup de vent ?',
        answer:
          'Oui, nous intervenons 7j/7 sur appel téléphonique pour sécuriser une branche cassée ou un arbre menaçant une habitation.',
      },
    ],
    nearbySlugs: ['savigny-le-temple', 'melun', 'pontault-combault', 'torcy'],
    mapPos: { x: 175, y: 215 },
  },
  {
    slug: 'savigny-le-temple',
    route: '/elagueur-savigny-le-temple',
    name: 'Savigny-le-Temple',
    postalCode: '77176',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '8 km de Combs-la-Ville',
    driveTime: '12 min',
    seoTitle: 'Élagueur à Savigny-le-Temple (77176) | Franck Laurot',
    metaDescription:
      'Élagueur à Savigny-le-Temple (77176) : élagage raisonné, abattage sécurisé, dessouchage, taille de haies et débroussaillage. Devis gratuit : 07 86 28 65 38.',
    h1: 'Élagueur à Savigny-le-Temple (77176)',
    targetKeywords: ['Élagueur Savigny-le-Temple', 'dessouchage Savigny-le-Temple', 'abattage 77176'],
    heroIntro:
      'À quelques minutes de Combs-la-Ville, Franck Laurot Élagage intervient à Savigny-le-Temple pour l’entretien de vos arbres, la taille de haies, l’abattage délicat et le rognage de souches.',
    localContextTitle: 'Des interventions adaptées aux jardins de Savigny-le-Temple',
    localContextBody:
      'Entre le Bourg historique, Plessis-la-Forêt, Plessis-le-Roi et Miroir d’Eau, les terrains pavillonnaires accueillent de nombreux résineux, haies de séparation et arbres d’ornement nécessitant un suivi régulier pour préserver la lumière et la sécurité.',
    housingTypes: 'Pavillons de lotissement, maisons anciennes du Bourg, jardins clos et accès par portillon.',
    neighborhoods: ['Le Bourg', 'Plessis-la-Forêt', 'Plessis-le-Roi', 'La Grange-du-Bois', 'Miroir d’Eau', 'Centre-ville'],
    priorityServices: [
      {
        title: 'Dessouchage et rognage de souches',
        detail: 'Passage par portillon standard avec rogneuse compacte sans abîmer votre pelouse.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Élagage et retrait de bois mort',
        detail: 'Allègement de ramures denses et dégagement des limites de propriété.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Taille de haies et rabattage',
        detail: 'Remise au gabarit des haies de clôture avec évacuation intégrale des coupes.',
        targetRoute: '/entretien-espaces-verts',
      },
      {
        title: 'Broyage et évacuation déchets verts',
        detail: 'Paillage naturel laissé sur place ou transport vers plateforme de valorisation.',
        targetRoute: '/entretien-espaces-verts',
      },
    ],
    localProject: {
      title: 'Rognage de souche sur pelouse à Savigny-le-Temple',
      description:
        'Réduction d’une large souche en copeaux sous le niveau du terrain avec préparation propre pour réengazonnement.',
      image: IMAGES.dessouchage,
      imageAlt: 'Rognage de souche d’arbre à Savigny-le-Temple (77)',
    },
    faqs: [
      {
        question: 'Votre rogneuse passe-t-elle par un portillon de jardin classique ?',
        answer:
          'Oui, notre matériel compact est conçu pour accéder aux jardins clos sans détériorer les allées ni les pelouses.',
      },
      {
        question: 'Faites-vous aussi l’évacuation des branches après taille ?',
        answer:
          'Oui, nous proposons le broyage sur place ou l’évacuation complète vers une filière de recyclage végétal.',
      },
      {
        question: 'Comment vous contacter rapidement ?',
        answer:
          'Appelez le 07 86 28 65 38 ou écrivez à contact@laurot-elagage.fr pour convenir d’un passage gratuit.',
      },
    ],
    nearbySlugs: ['combs-la-ville', 'melun', 'fontainebleau', 'pontault-combault'],
    mapPos: { x: 165, y: 265 },
  },
  {
    slug: 'melun',
    route: '/elagueur-melun',
    name: 'Melun',
    postalCode: '77000',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '16 km de Combs-la-Ville',
    driveTime: '22 min',
    seoTitle: 'Élagueur à Melun (77000) – Élagage & Abattage | Laurot',
    metaDescription:
      'Artisan élagueur à Melun (77000) : élagage raisonné, abattage par démontage, taille de haies, dessouchage et broyage. Contact : 07 86 28 65 38.',
    h1: 'Élagueur et abattage à Melun (77000)',
    targetKeywords: ['Élagueur Melun', 'abattage arbre Melun', 'démontage pin Melun', 'taille haie 77000'],
    heroIntro:
      'Franck Laurot Élagage intervient à Melun pour vos travaux d’élagage en hauteur, d’abattage délicat par rétention en milieu urbain, de taille de haies et d’évacuation de déchets verts.',
    localContextTitle: 'Un savoir-faire technique pour les jardins urbains de Melun',
    localContextBody:
      'Les jardins de ville du centre de Melun, de l’Île Saint-Étienne et des quartiers Saint-Ambroise ou Trois Moulins offrent peu de place pour l’abattage direct. Le démontage sur cordes avec freinage de rétention permet de travailler en toute sécurité près des murs et vérandas.',
    housingTypes: 'Maisons de ville en pierre, jardins clos, pavillons résidentiels et bords de Seine.',
    neighborhoods: ['Centre-ville', 'Île Saint-Étienne', 'Saint-Ambroise', 'Trois Moulins', 'Quartier de la Gare'],
    priorityServices: [
      {
        title: 'Abattage et démontage par rétention',
        detail: 'Descente maîtrisée des branches et billes de bois en espace restreint.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Élagage de mise en sécurité',
        detail: 'Suppression des branches mortes ou empiétant sur la voirie et les toitures.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Taille de haies et arbustes',
        detail: 'Entretien régulier des clôtures végétales avec ramassage soigné.',
        targetRoute: '/entretien-espaces-verts',
      },
      {
        title: 'Broyage et évacuation complète',
        detail: 'Intervention propre en voirie urbaine avec chargement des déchets verts.',
        targetRoute: '/entretien-espaces-verts',
      },
    ],
    localProject: {
      title: 'Démontage par rétention d’un pin à Melun (77)',
      description:
        'Abattage sectionné sur corde d’un grand pin proche d’une maison en pierre, avec descente contrôlée de chaque tronçon.',
      image: IMAGES.abattage,
      imageAlt: 'Abattage par démontage d’un pin à Melun (77)',
    },
    faqs: [
      {
        question: 'Pouvez-vous abattre un arbre proche d’une véranda ou d’un mur mitoyen à Melun ?',
        answer:
          'Oui, grâce au démontage par rétention, chaque section est retenue et guidée par cordes jusqu’au sol sans choc.',
      },
      {
        question: 'Assurez-vous le nettoyage de la rue et des allées après broyage ?',
        answer:
          'Oui, un soufflage et un balayage complets sont systématiquement réalisés en fin de chantier.',
      },
      {
        question: 'Quel est le numéro pour un devis à Melun ?',
        answer:
          'Vous pouvez joindre Franck Laurot Élagage directement au 07 86 28 65 38.',
      },
    ],
    nearbySlugs: ['savigny-le-temple', 'combs-la-ville', 'fontainebleau', 'avon'],
    mapPos: { x: 255, y: 275 },
  },
  {
    slug: 'pontault-combault',
    route: '/elagueur-pontault-combault',
    name: 'Pontault-Combault',
    postalCode: '77340',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '18 km de Combs-la-Ville',
    driveTime: '22 min',
    seoTitle: 'Élagueur à Pontault-Combault (77340) | Franck Laurot',
    metaDescription:
      'Élagueur à Pontault-Combault (77340) : élagage, abattage sécurisé, taille de haies, dessouchage et broyage. Devis gratuit : 07 86 28 65 38.',
    h1: 'Élagueur à Pontault-Combault (77340)',
    targetKeywords: ['Élagueur Pontault-Combault', 'taille haie Pontault-Combault', 'abattage 77340'],
    heroIntro:
      'Au nord de Combs-la-Ville, Franck Laurot Élagage intervient à Pontault-Combault pour l’élagage des arbres d’ornement, l’abattage délicat, la taille de haies et l’évacuation des déchets verts.',
    localContextTitle: 'Entretien arboricole pour les pavillons de Pontault-Combault',
    localContextBody:
      'Les lotissements pavillonnaires de Pontault-Combault comptent de nombreuses haies de thuyas, lauriers et arbres dépassant les limites de propriété. Nous intervenons pour rétablir la luminosité, sécuriser les ramures et garder des clôtures impeccables.',
    housingTypes: 'Pavillons individuels, lotissements résidentiels, maisons mitoyennes et grands jardins.',
    neighborhoods: ['Centre-ville', 'Le Pavé', 'Berchères', 'Les Plantes', 'Gare d’Émerainville / Pontault'],
    priorityServices: [
      {
        title: 'Taille de haies et rabattage',
        detail: 'Entretien soigné des haies mitoyennes, cyprès et lauriers avec évacuation.',
        targetRoute: '/entretien-espaces-verts',
      },
      {
        title: 'Élagage raisonné et éclaircie',
        detail: 'Allègement des houppiers trop denses pour laisser passer la lumière et réduire la prise au vent.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Dessouchage et rognage',
        detail: 'Suppression mécanique des souches d’anciens conifères ou arbres abattus.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Broyage et évacuation',
        detail: 'Transformation sur place en copeaux de paillage ou chargement intégral.',
        targetRoute: '/entretien-espaces-verts',
      },
    ],
    localProject: {
      title: 'Taille de haies de laurier en Seine-et-Marne',
      description:
        'Remise au propre d’une grande haie bordant une allée en gravier avec ramassage et soufflage soignés.',
      image: IMAGES.tailleHaies,
      imageAlt: 'Taille de haie de laurier à proximité de Pontault-Combault (77)',
    },
    faqs: [
      {
        question: 'Comment confirmer un déplacement à Pontault-Combault ?',
        answer:
          'Appelez directement le 07 86 28 65 38 afin de convenir d’un créneau de visite gratuit.',
      },
      {
        question: 'Intervenez-vous pour le rabattage d’une haie trop haute ?',
        answer:
          'Oui, nous réalisons la réduction de hauteur des haies envahissantes ainsi que l’évacuation de tous les branchages.',
      },
      {
        question: 'Proposez-vous des devis détaillés avant intervention ?',
        answer:
          'Oui, un devis écrit précisant la nature des coupes et le traitement des déchets verts vous est remis avant travaux.',
      },
    ],
    nearbySlugs: ['combs-la-ville', 'torcy', 'chelles', 'lagny-sur-marne'],
    mapPos: { x: 145, y: 145 },
  },
  {
    slug: 'fontainebleau',
    route: '/elagueur-fontainebleau',
    name: 'Fontainebleau',
    postalCode: '77300',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '34 km de Combs-la-Ville',
    driveTime: '35 min',
    seoTitle: 'Élagueur à Fontainebleau (77300) – Élagage & Débroussaillage',
    metaDescription:
      'Artisan élagueur à Fontainebleau (77300) : élagage grands arbres, débroussaillage de parcs arborés, abattage délicat et broyage. 07 86 28 65 38.',
    h1: 'Élagueur et débroussaillage à Fontainebleau (77300)',
    targetKeywords: ['Élagueur Fontainebleau', 'débroussaillage Fontainebleau', 'abattage arbre 77300'],
    heroIntro:
      'Franck Laurot Élagage intervient dans le secteur de Fontainebleau pour l’élagage de grands arbres de parc, le débroussaillage de terrains boisés, l’abattage délicat et le broyage des rémanents.',
    localContextTitle: 'Soins aux grands arbres et parcs en lisière de forêt',
    localContextBody:
      'À proximité immédiate du massif de Fontainebleau, les propriétés arborent souvent des chênes, hêtres et pins de grande hauteur ainsi que des sous-bois rapidement envahis par les ronces. Nous assurons leur entretien durable et leur mise en sécurité.',
    housingTypes: 'Propriétés boisées, demeures en pierre, jardins arborés et grandes parcelles.',
    neighborhoods: ['Centre-ville', 'Saint-Merry', 'Les Fougères', 'Les Sablons', 'Proche forêt'],
    priorityServices: [
      {
        title: 'Débroussaillage et remise en état',
        detail: 'Suppression des ronces, rejets et broussailles pour retrouver des sous-bois dégagés.',
        targetRoute: '/entretien-espaces-verts',
      },
      {
        title: 'Élagage de grands sujets',
        detail: 'Remontée de couronnes, retrait du bois mort et réduction de prise au vent.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Abattage et démontage sécurisé',
        detail: 'Intervention sur corde sur arbres dépérissants ou menaçants en bordure de voie.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Broyage BRF et valorisation',
        detail: 'Broyage sur place pour pailler vos massifs ou évacuation en plateforme.',
        targetRoute: '/entretien-espaces-verts',
      },
    ],
    localProject: {
      title: 'Remise en état de terrain boisé à Fontainebleau (77)',
      description:
        'Débroussaillage complet d’une parcelle arborée avec dégagement des allées, remontée des couronnes et valorisation des coupes.',
      image: IMAGES.debroussaillage,
      imageAlt: 'Terrain boisé proprement débroussaillé à Fontainebleau (77)',
    },
    faqs: [
      {
        question: 'Laissez-vous le broyat de branches pour le paillage du jardin ?',
        answer:
          'Oui, sur demande, le bois broyé peut être déposé dans vos massifs ou stocké sur un point précis de votre terrain.',
      },
      {
        question: 'Intervenez-vous sur des terrains forestiers ou très envahis ?',
        answer:
          'Oui, nous prenons en charge le débroussaillage de grandes parcelles, ronces et jeunes repousses sur devis.',
      },
      {
        question: 'Comment planifier une visite à Fontainebleau ?',
        answer:
          'Appelez directement le 07 86 28 65 38 pour confirmer les disponibilités et convenir d’un rendez-vous.',
      },
    ],
    nearbySlugs: ['avon', 'melun', 'savigny-le-temple', 'combs-la-ville'],
    mapPos: { x: 255, y: 340 },
  },
  {
    slug: 'avon',
    route: '/elagueur-avon',
    name: 'Avon',
    postalCode: '77210',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '35 km de Combs-la-Ville',
    driveTime: '36 min',
    seoTitle: 'Élagueur à Avon (77210) – Élagage & Entretien | Laurot',
    metaDescription:
      'Artisan élagueur à Avon (77210) : élagage sur corde, abattage délicat, taille de haies, débroussaillage et dessouchage. 07 86 28 65 38.',
    h1: 'Artisan élagueur à Avon (77210)',
    targetKeywords: ['Élagueur Avon', 'abattage arbre Avon', 'débroussaillage Avon 77210'],
    heroIntro:
      'Voisine immédiate de Fontainebleau, la commune d’Avon fait partie du secteur d’intervention de Franck Laurot Élagage pour la taille raisonnée, l’abattage sécurisé, le débroussaillage et le broyage.',
    localContextTitle: 'Entretenir les arbres résidentiels en cadre boisé',
    localContextBody:
      'Les jardins d’Avon entourés par le massif forestier exigent une vigilance régulière sur le bois mort, les branches empiétant sur les toitures et l’entretien des haies et sous-bois.',
    housingTypes: 'Pavillons sur terrain arboré, maisons anciennes, résidences du secteur gare et centre.',
    neighborhoods: ['Vieil Avon', 'Les Basses Loges', 'Les Fougères', 'Secteur Gare', 'Butte Montceau'],
    priorityServices: [
      {
        title: 'Élagage raisonné et dégagement',
        detail: 'Entretien sur corde des arbres proches de la maison, gouttières et câbles.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Abattage et démontage',
        detail: 'Démontage progressif d’arbres secs ou dangereux avec rétention.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Débroussaillage et taille de haies',
        detail: 'Remise au propre des clôtures, talus et terrains en friche.',
        targetRoute: '/entretien-espaces-verts',
      },
      {
        title: 'Dessouchage et évacuation',
        detail: 'Rognage des souches et évacuation propre des déchets verts.',
        targetRoute: '/elagage-abattage',
      },
    ],
    localProject: {
      title: 'Broyage et évacuation des branches en Seine-et-Marne',
      description:
        'Passage au broyeur professionnel et évacuation complète des végétaux taillés en fin d’intervention.',
      image: IMAGES.broyage,
      imageAlt: 'Broyage de branches et évacuation des déchets verts en Seine-et-Marne',
    },
    faqs: [
      {
        question: 'Intervenez-vous à Avon pour des arbres de grande hauteur ?',
        answer:
          'Oui, appelez le 07 86 28 65 38 pour planifier un diagnostic gratuit et évaluer les accès.',
      },
      {
        question: 'Faites-vous la taille de haies et l’évacuation ?',
        answer:
          'Oui, chaque intervention de taille inclut le ramassage et l’évacuation ou le broyage des coupes.',
      },
      {
        question: 'Quels sont vos horaires de contact ?',
        answer:
          'Lundi au vendredi de 8h à 18h, samedi de 9h à 12h, avec urgences tempête 7j/7 sur appel.',
      },
    ],
    nearbySlugs: ['fontainebleau', 'melun', 'savigny-le-temple', 'combs-la-ville'],
    mapPos: { x: 350, y: 335 },
  },
  {
    slug: 'torcy',
    route: '/elagueur-torcy',
    name: 'Torcy',
    postalCode: '77200',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '27 km de Combs-la-Ville',
    driveTime: '28 min',
    seoTitle: 'Élagueur à Torcy (77200) – Élagage & Haies | Laurot',
    metaDescription:
      'Élagueur à Torcy (77200) : élagage raisonné, abattage sécurisé, taille de haies, dessouchage et broyage. Devis : 07 86 28 65 38.',
    h1: 'Élagueur à Torcy (77200)',
    targetKeywords: ['Élagueur Torcy', 'taille haie Torcy', 'abattage arbre 77200'],
    heroIntro:
      'Franck Laurot Élagage couvre le secteur de Torcy en Seine-et-Marne pour l’élagage des arbres d’ornement, le démontage délicat, la taille de haies, le dessouchage et l’évacuation des déchets verts.',
    localContextTitle: 'Un entretien soigné pour les jardins de Torcy et Marne-la-Vallée',
    localContextBody:
      'Entre le centre ancien et les quartiers résidentiels des bords de Marne, les terrains demandent des interventions précises, discrètes et propres pour préserver l’équilibre des arbres et la clarté des extérieurs.',
    housingTypes: 'Pavillons résidentiels, maisons mitoyennes, copropriétés arborées et jardins de ville.',
    neighborhoods: ['Centre ancien', 'Le Mail', 'Beauregard', 'L’Arche Guédon', 'Bords de Marne'],
    priorityServices: [
      {
        title: 'Élagage doux et mise en lumière',
        detail: 'Taille d’éclaircie et retrait des branches mortes pour redonner clarté au jardin.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Abattage en espace restreint',
        detail: 'Démontage par rétention sécurisé près des clôtures et terrasses.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Taille de haies et massifs',
        detail: 'Coupe régulière des haies de séparation avec nettoyage des allées.',
        targetRoute: '/entretien-espaces-verts',
      },
      {
        title: 'Dessouchage et évacuation',
        detail: 'Rognage mécanique des souches et recyclage des branches coupées.',
        targetRoute: '/elagage-abattage',
      },
    ],
    localProject: {
      title: 'Élagage d’arbre proche d’habitation en Seine-et-Marne',
      description:
        'Dégagement des branches latérales et retrait du bois mort avec descente contrôlée et nettoyage final.',
      image: IMAGES.heroElagage,
      imageAlt: 'Intervention d’élagage proche d’une maison près de Torcy (77)',
    },
    faqs: [
      {
        question: 'Intervenez-vous pour les petites copropriétés à Torcy ?',
        answer:
          'Oui, nous travaillons aussi bien pour les particuliers que pour les syndics et professionnels.',
      },
      {
        question: 'Peut-on demander un devis par e-mail ?',
        answer:
          'Oui, écrivez à contact@laurot-elagage.fr ou utilisez le formulaire en ligne.',
      },
      {
        question: 'Comment confirmer la disponibilité sur mon secteur ?',
        answer:
          'Appelez directement le 07 86 28 65 38 pour échanger avec l’artisan.',
      },
    ],
    nearbySlugs: ['lagny-sur-marne', 'chelles', 'pontault-combault', 'meaux'],
    mapPos: { x: 215, y: 115 },
  },
  {
    slug: 'lagny-sur-marne',
    route: '/elagueur-lagny-sur-marne',
    name: 'Lagny-sur-Marne',
    postalCode: '77400',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '33 km de Combs-la-Ville',
    driveTime: '34 min',
    seoTitle: 'Élagueur à Lagny-sur-Marne (77400) | Franck Laurot',
    metaDescription:
      'Élagueur à Lagny-sur-Marne (77400) : élagage raisonné, abattage délicat, taille de haies, débroussaillage et broyage. 07 86 28 65 38.',
    h1: 'Élagueur à Lagny-sur-Marne (77400)',
    targetKeywords: ['Élagueur Lagny-sur-Marne', 'abattage Lagny-sur-Marne', 'taille haie 77400'],
    heroIntro:
      'Dans le nord de la Seine-et-Marne, Franck Laurot Élagage intervient à Lagny-sur-Marne pour l’élagage de grands arbres, l’abattage délicat, la taille de haies et l’évacuation des végétaux.',
    localContextTitle: 'Soins des arbres et haies dans la vallée de la Marne',
    localContextBody:
      'Les sols riches et l’humidité des bords de Marne favorisent une pousse rapide des haies et des arbres feuillus. Un élagage régulier évite les prises au vent excessives et les branches trop proches des toitures et réseaux.',
    housingTypes: 'Maisons anciennes du centre historique, pavillons des coteaux et habitations des bords de Marne.',
    neighborhoods: ['Centre historique', 'Orgemont', 'Les Hauts de Lagny', 'Bords de Marne', 'Saint-Denis-du-Port'],
    priorityServices: [
      {
        title: 'Élagage de feuillus et conifères',
        detail: 'Taille douce et réduction raisonnée des houppiers vigoureux.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Abattage et démontage sécurisé',
        detail: 'Suppression progressive des arbres malades ou dangereux sur cordes.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Taille de haies et arbustes',
        detail: 'Entretien régulier des haies libres ou structurées.',
        targetRoute: '/entretien-espaces-verts',
      },
      {
        title: 'Broyage et débroussaillage',
        detail: 'Valorisation des rémanents sur place ou évacuation complète.',
        targetRoute: '/entretien-espaces-verts',
      },
    ],
    localProject: {
      title: 'Taille structurée de haies en Seine-et-Marne',
      description:
        'Entretien régulier des haies de clôture le long des allées avec finitions nettes et ramassage complet.',
      image: IMAGES.tailleHaies,
      imageAlt: 'Taille de haies en Seine-et-Marne par Franck Laurot Élagage',
    },
    faqs: [
      {
        question: 'Intervenez-vous pour les jardins en pente ou difficiles d’accès ?',
        answer:
          'Oui, le travail sur cordes permet d’intervenir proprement sur les coteaux et jardins enclavés.',
      },
      {
        question: 'Proposez-vous un devis gratuit avant travaux ?',
        answer:
          'Oui, chaque intervention fait l’objet d’une visite et d’un devis écrit sans engagement.',
      },
      {
        question: 'Quel numéro appeler pour Lagny-sur-Marne ?',
        answer:
          'Appelez Franck Laurot Élagage au 07 86 28 65 38.',
      },
    ],
    nearbySlugs: ['torcy', 'chelles', 'meaux', 'pontault-combault'],
    mapPos: { x: 325, y: 120 },
  },
  {
    slug: 'chelles',
    route: '/elagueur-chelles',
    name: 'Chelles',
    postalCode: '77500',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '30 km de Combs-la-Ville',
    driveTime: '32 min',
    seoTitle: 'Élagueur & Abattage à Chelles (77500) | Franck Laurot',
    metaDescription:
      'Élagueur à Chelles (77500) : élagage raisonné, abattage délicat, broyage de branches, dessouchage et taille de haies. Devis gratuit : 07 86 28 65 38.',
    h1: 'Élagueur et abattage à Chelles (77500)',
    targetKeywords: ['Élagueur Chelles', 'abattage arbre Chelles', 'broyage branches 77500'],
    heroIntro:
      'Franck Laurot Élagage intervient à Chelles pour l’élagage raisonné, l’abattage par démontage, le broyage et l’évacuation des branches ainsi que le rognage de souches.',
    localContextTitle: 'Un interlocuteur polyvalent pour vos arbres à Chelles',
    localContextBody:
      'Les jardins de Chelles (Les Coudreaux, La Madeleine, Chantereine, centre-ville) associent arbres anciens et haies de clôture. Nous assurons un entretien précis avec évacuation ou broyage sur place des végétaux.',
    housingTypes: 'Pavillons familiaux, maisons de ville en meulière, résidences et parcelles arborées.',
    neighborhoods: ['Centre-ville', 'Les Coudreaux', 'La Madeleine', 'Chantereine', 'Mont Chalats'],
    priorityServices: [
      {
        title: 'Broyage et évacuation déchets verts',
        detail: 'Réduction immédiate du volume des branches en copeaux et nettoyage de la voirie.',
        targetRoute: '/entretien-espaces-verts',
      },
      {
        title: 'Élagage raisonné et sécurité',
        detail: 'Suppression du bois mort et mise à distance des façades et toitures.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Abattage par démontage',
        detail: 'Intervention sécurisée sur arbres fragiles ou enclavés.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Dessouchage et taille de haies',
        detail: 'Rognage mécanique des souches et taille régulière des clôtures végétales.',
        targetRoute: '/entretien-espaces-verts',
      },
    ],
    localProject: {
      title: 'Broyage de branches et évacuation en Seine-et-Marne',
      description:
        'Broyage sur place après taille importante et évacuation propre vers une plateforme de valorisation végétale.',
      image: IMAGES.broyage,
      imageAlt: 'Broyage de branches avec camion benne à Chelles (77)',
    },
    faqs: [
      {
        question: 'Le broyat produit peut-il être laissé dans mon jardin ?',
        answer:
          'Oui, c’est un excellent paillage naturel pour protéger vos massifs et limiter l’arrosage.',
      },
      {
        question: 'Intervenez-vous en cas de branche menaçant un toit après orage ?',
        answer:
          'Oui, appelez directement le 07 86 28 65 38 pour une mise en sécurité rapide.',
      },
      {
        question: 'Comment prendre rendez-vous à Chelles ?',
        answer:
          'Contactez-nous au 07 86 28 65 38 ou via le formulaire de devis en ligne.',
      },
    ],
    nearbySlugs: ['torcy', 'lagny-sur-marne', 'pontault-combault', 'meaux'],
    mapPos: { x: 135, y: 78 },
  },
  {
    slug: 'meaux',
    route: '/elagueur-meaux',
    name: 'Meaux',
    postalCode: '77100',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '46 km de Combs-la-Ville',
    driveTime: '45 min',
    seoTitle: 'Élagueur à Meaux (77100) – Élagage & Abattage | Laurot',
    metaDescription:
      'Élagueur à Meaux (77100) : élagage de grands arbres, abattage par démontage, dessouchage, taille de haies et débroussaillage. 07 86 28 65 38.',
    h1: 'Élagueur et entretien d’arbres à Meaux (77100)',
    targetKeywords: ['Élagueur Meaux', 'abattage arbre Meaux', 'dessouchage 77100'],
    heroIntro:
      'Pour un élagage de grande hauteur, un abattage délicat ou un débroussaillage à Meaux, Franck Laurot Élagage se déplace sur rendez-vous pour établir un diagnostic et un devis clair.',
    localContextTitle: 'Intervention soignée sur les arbres et jardins du secteur de Meaux',
    localContextBody:
      'Les maisons individuelles et propriétés anciennes de Meaux demandent une prise en charge rigoureuse lors de l’abattage de sujets volumineux, de la taille d’éclaircie et du débroussaillage des parcelles.',
    housingTypes: 'Maisons individuelles, propriétés briardes, grands jardins et espaces arborés.',
    neighborhoods: ['Centre-ville', 'Beauval', 'Saint-Nicolas', 'Dunant', 'Bords de Marne'],
    priorityServices: [
      {
        title: 'Abattage et démontage délicat',
        detail: 'Coupe sectionnée maîtrisée avec évacuation complète ou débitage en bois de chauffage.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Élagage raisonné et sécurité',
        detail: 'Taille douce, suppression du bois mort et dégagement des toitures.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Dessouchage et rognage',
        detail: 'Élimination propre des souches gênantes sur pelouse ou massif.',
        targetRoute: '/elagage-abattage',
      },
      {
        title: 'Débroussaillage et taille de haies',
        detail: 'Remise en état de parcelles envahies et taille des haies de clôture.',
        targetRoute: '/entretien-espaces-verts',
      },
    ],
    localProject: {
      title: 'Démontage délicat d’un grand résineux en Seine-et-Marne',
      description:
        'Abattage sécurisé sur cordes d’un sujet volumineux avec descente par rétention et débitage sur place.',
      image: IMAGES.abattage,
      imageAlt: 'Abattage par démontage d’un résineux à proximité de Meaux (77)',
    },
    faqs: [
      {
        question: 'Confirmez-vous les déplacements à Meaux ?',
        answer:
          'Oui, Meaux fait partie des communes desservies en Seine-et-Marne. Appelez le 07 86 28 65 38 pour fixer un créneau.',
      },
      {
        question: 'Pouvez-vous laisser le tronc débité en bûches ?',
        answer:
          'Oui, selon vos besoins, le bois sain peut être tronçonné en bûches sur place ou intégralement évacué.',
      },
      {
        question: 'Comment obtenir un devis pour Meaux ?',
        answer:
          'Remplissez le formulaire de devis ci-dessous ou appelez directement le 07 86 28 65 38.',
      },
    ],
    nearbySlugs: ['lagny-sur-marne', 'torcy', 'chelles', 'pontault-combault'],
    mapPos: { x: 425, y: 78 },
  },
];

export function getCityByRoute(route: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.route === route);
}

export function getCityBySlug(slug: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.slug === slug);
}
