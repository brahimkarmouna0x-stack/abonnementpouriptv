import type { SixteenSectionContent } from "./types";

const LINK = {
  home: { label: "Abonnement Pour IPTV", href: "/", description: "Le meilleur service IPTV des Pays-Bas avec 31.000+ chaînes et la 4K." },
  kopen: { label: "Acheter IPTV", href: "/iptv-kopen", description: "Achetez un abonnement IPTV immédiatement avec un paiement sécurisé." },
  aanbieder: { label: "Fournisseur IPTV", href: "/iptv-aanbieder", description: "Comparez les fournisseurs IPTV et découvrez le meilleur choix." },
  nederland: { label: "IPTV Pays-Bas", href: "/iptv-nederland", description: "Tout sur l’IPTV aux Pays-Bas : chaînes, sport et installation." },
  smarters: { label: "IPTV Smarters Pro", href: "/iptv-smarters-pro", description: "Guide d’installation IPTV Smarters Pro pour tous vos appareils." },
};

const abonnement: SixteenSectionContent = {
  slug: "iptv-abonnement",
  path: "/iptv-abonnement",
  meta: {
    title: "Abonnement IPTV ☑ Le Meilleur Choix aux Pays-Bas",
    description: "Le meilleur abonnement IPTV aux Pays-Bas : 31.000+ chaînes, tout le sport & les films, qualité 4K et support 24/7. Durées flexibles sans contrat annuel. Essai gratuit.",
    h1: "Abonnement IPTV – comparez et choisissez le meilleur",
  },

  // ── Section 1: Hero ─────────────────────────────────────────────────────
  hero: {
    pill: "Abonnement IPTV · Comparer est payant",
    title: "Abonnement IPTV : le meilleur abonnement IPTV pour votre situation",
    subtitle: "À la recherche d’un abonnement IPTV ? Faites le bon choix grâce à notre comparatif clair des services, prix et possibilités. Tous les forfaits testés sur la qualité.",
    bg: "/images/hero-bg.webp",
    ctaPrimary: "Comparer les abonnements",
    ctaPrimaryHref: "#pakketten",
    ctaSecondary: "Démarrer l’essai gratuit",
    ctaSecondaryHref: "#pakketten",
  },

  // ── Section 2: Trust bar ────────────────────────────────────────────────
  trustBar: {
    items: [
      { label: "formules d’abonnement", value: "3" },
      { label: "serveurs proches des Pays-Bas", value: "99,9%" },
      { label: "note Google", value: "4,9/5" },
      { label: "abonnés satisfaits", value: "10.000+" },
    ],
  },

  // ── Section 3: Problem ──────────────────────────────────────────────────
  problem: {
    eyebrow: "Des frustrations bien connues",
    title: "Abonnement IPTV : pourquoi votre abonnement TV actuel ne suffit plus",
    subtitle: "La façon de regarder la télévision a changé. Pourtant, les fournisseurs traditionnels proposent toujours le même modèle limité.",
    pains: [
      { title: "Abonnement IPTV : des charges fixes qui ne cessent d’augmenter", desc: "Chaque année, votre fournisseur TV augmente ses prix alors que l’offre reste identique. Vous payez désormais 70 € et plus pour des chaînes que vous regardez à peine." },
      { title: "Abonnement IPTV : aucune flexibilité de durée", desc: "Un abonnement chez un fournisseur traditionnel vous impose de longs contrats. En cas de déménagement ou de changement de besoins, vous payez une pénalité élevée." },
      { title: "Abonnement IPTV : limité à un seul appareil", desc: "Vous voulez regarder sur plusieurs TV ou en déplacement sur votre téléphone ? Chez la plupart des fournisseurs, vous payez chaque raccordement supplémentaire à part. Cher et compliqué." },
      { title: "Abonnement IPTV : sport et films manquants", desc: "Votre abonnement ne couvre pas les chaînes sport essentielles ni les nouveaux films. Pour chaque ajout, vous payez un bouquet thématique coûteux." },
    ],
  },

  // ── Section 4: Solution ─────────────────────────────────────────────────
  solution: {
    eyebrow: "",
    title: "Abonnement IPTV : un abonnement IPTV moderne résout ces problèmes",
    subtitle: "Un bon fournisseur IPTV propose tout dans un seul forfait, sans exception.",
    points: [
      { title: "Abonnement IPTV : tout inclus, aucun bouquet thématique", desc: "Sport, films, 4K, chaînes françaises et néerlandaises et chaînes internationales — tout est inclus dans le prix standard. Aucun supplément coûteux comme chez les câblo-opérateurs." },
      { title: "Abonnement IPTV : résiliable à tout moment sans pénalité", desc: "Aucun contrat annuel. Vous décidez de payer au mois, au trimestre ou à l’année. La résiliation est simple et gratuite." },
      { title: "Abonnement IPTV : visionnage simultané sur plusieurs appareils", desc: "Un abonnement IPTV avec 2, 3 ou 4 connexions. Toute la maison regarde où et quand elle veut — sans frais de raccordement supplémentaires." },
      { title: "Abonnement IPTV : des milliers de chaînes sans frais cachés", desc: "Aucun supplément pour les chaînes sport, internationales ou la 4K. Votre montant mensuel est fixe et couvre l’offre complète." },
    ],
  },

  // ── Section 5: Features ─────────────────────────────────────────────────
  features: {
    eyebrow: "Inclus dans chaque abonnement",
    title: "Ces fonctionnalités sont incluses de série dans chaque abonnement IPTV",
    subtitle: "Quel que soit le forfait choisi, ces avantages sont toujours inclus.",
    features: [
      { title: "Abonnement IPTV : 31.000+ chaînes TV en direct", desc: "De l’offre française et néerlandaise aux chaînes internationales de plus de 190 pays. Toujours quelque chose à regarder, dans chaque langue et pour chaque public." },
      { title: "Abonnement IPTV : 140.000+ films & séries (VOD)", desc: "Une vaste bibliothèque à la demande enrichie quotidiennement. Dernières sorties, classiques et séries complètes — sans frais supplémentaires." },
      { title: "Abonnement IPTV : flux 4K & Ultra HD", desc: "La plus haute qualité d’image pour le sport, les films et les documentaires. Prise en charge HDR pour des couleurs et contrastes réalistes." },
      { title: "Abonnement IPTV : guide électronique des programmes (EPG)", desc: "Un guide clair avec les informations de programmation de toutes les chaînes. Recherchez, filtrez et découvrez ce qui passe maintenant, plus tard et demain." },
      { title: "Abonnement IPTV : anti-freeze & zéro coupure", desc: "Un logiciel dédié minimise les coupures et stabilise le flux. Même aux heures de pointe et pendant le sport en direct, vous regardez sans interruption." },
      { title: "Abonnement IPTV : service client francophone 24/7", desc: "Notre équipe est toujours disponible via WhatsApp, e-mail ou téléphone. Réponse en moins de 5 minutes, 7 jours sur 7." },
    ],
  },

  // ── Section 6: Why Us ───────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Notre promesse",
    title: "Trois raisons de prendre un abonnement IPTV chez Abonnement Pour IPTV",
    subtitle: "Pourquoi de plus en plus de foyers choisissent-ils notre modèle d’abonnement ?",
    reasons: [
      { title: "Abonnement IPTV : le prix le plus bas par chaîne", desc: "Faites le calcul : pour 10 à 15 € par mois en moyenne, vous recevez plus de 31.000 chaînes. Soit 0,0003 € par chaîne. Chez la concurrence, vous payez jusqu’à 1 € par chaîne et par mois." },
      { title: "Abonnement IPTV : aucune différence entre les forfaits", desc: "Certains fournisseurs réservent le sport ou la 4K aux forfaits plus chers. Chez nous, vous avez tout dans chaque abonnement. La seule différence : la durée et le nombre de connexions." },
      { title: "Abonnement IPTV : toujours à jour", desc: "Votre abonnement IPTV est mis à jour chaque jour avec de nouvelles chaînes, des ajouts VOD et des améliorations. Plus jamais d’attente ni d’installation manuelle." },
    ],
  },

  // ── Section 7: How It Works ─────────────────────────────────────────────
  how: {
    eyebrow: "Processus d’inscription",
    title: "Abonnement IPTV : démarrez votre abonnement IPTV en 3 étapes",
    subtitle: "De l’inscription au streaming en moins de 10 minutes. Aucune installation compliquée.",
    steps: [
      { step: "01", title: "Abonnement IPTV : choisissez votre durée", desc: "Consultez les abonnements au mois, 3 mois, 6 mois ou 12 mois. Plus la durée est longue, plus le prix mensuel est bas. Vous pouvez toujours prolonger ou résilier." },
      { step: "02", title: "Abonnement IPTV : sélectionnez le nombre de connexions", desc: "Choisissez entre 1, 2, 3 ou 4 flux simultanés. Pour un foyer moyen, 2 connexions sont idéales : une pour le salon et une pour la chambre." },
      { step: "03", title: "Abonnement IPTV : payez et streamez aussitôt", desc: "Après le paiement par iDEAL, carte bancaire ou PayPal, vous recevez vos identifiants. Saisissez le lien M3U ou les Xtream Codes dans votre application IPTV préférée et commencez à regarder." },
    ],
  },

  // ── Section 8: Device Compatibility ──────────────────────────────────────
  devices: {
    eyebrow: "Presque tous les appareils",
    title: "Abonnement IPTV : votre abonnement IPTV fonctionne sur tous ces appareils",
    subtitle: "Abonnement IPTV : chez vous ou en déplacement, sur l’appareil de votre choix.",
    deviceGroups: [
      { name: "Smart TV", items: ["Samsung Tizen TV", "LG ThinQ webOS", "Sony Android TV", "Philips Smart TV", "Panasonic My Home Screen", "TCL Roku TV"] },
      { name: "Appareils de streaming", items: ["Fire TV Stick Max", "Apple TV HD/4K", "Nvidia Shield Pro", "Chromecast Gen 4", "Formuler Z11", "MAG 524w2"] },
      { name: "Mobile & tablette", items: ["iPhone 15/16 Pro", "iPad Air", "Samsung Galaxy S25", "Xiaomi 14T", "Huawei MatePad", "OnePlus 13"] },
      { name: "Logiciels & applications", items: ["IPTV Smarters Pro", "TiviMate Premium", "VLC Media Player", "Perfect Player", "Kodi Matrix", "IPTV Extreme"] },
    ],
    ctaText: "Liste de compatibilité complète",
  },

  // ── Section 9: Channels ─────────────────────────────────────────────────
  channels: {
    eyebrow: "Offre de chaînes",
    title: "Abonnement IPTV : quelles chaînes recevez-vous avec votre abonnement IPTV ?",
    subtitle: "Un aperçu de la vaste offre incluse dans chaque forfait.",
    channelGroups: [
      { name: "Chaînes françaises", items: ["Généralistes HD", "Cinéma & culture HD", "Chaînes sport", "Chaînes football", "Chaînes francophones", "Cinéma premium"] },
      { name: "Chaînes sport", items: ["Sport en direct", "Football", "Sport international", "Sport automobile", "Sports de combat", "Sport à la demande"] },
      { name: "Films & séries", items: ["Chaînes cinéma", "Séries premium", "Chaînes divertissement", "Cinéma à la demande", "Films récents", "Cinéma d’auteur"] },
      { name: "Chaînes internationales", items: ["Info britannique", "Info internationale", "Actualités arabes", "Chaînes allemandes", "Info française", "Chaînes publiques NL"] },
    ],
  },

  // ── Section 10: Pricing ─────────────────────────────────────────────────
  pricing: {
    pillText: "Nos tarifs",
    title: "Abonnement IPTV : choisissez votre abonnement IPTV",
    subtitle: "Tous les forfaits sont entièrement inclus. Aucun supplément pour le sport, la 4K ou les chaînes françaises et néerlandaises.",
  },

  // ── Section 11: Comparison ────────────────────────────────────────────────
  comparison: {
    eyebrow: "Coûts & comparatif",
    title: "Abonnement IPTV : Abonnement Pour IPTV face aux autres abonnements IPTV",
    subtitle: "Une comparaison objective entre notre service et les autres fournisseurs.",
    rows: [
      { feature: "Prix mensuel (durée la plus courte)", us: "à partir de 12,99 €", them: "14,99 € - 29,99 €" },
      { feature: "Prix mensuel (durée la plus longue)", us: "à partir de 7,99 €", them: "9,99 € - 19,99 €" },
      { feature: "Période d’essai gratuite", us: "Oui, 1 heure", them: "Non / payant uniquement" },
      { feature: "Emplacement des serveurs", us: "Serveurs propres NL & BE", them: "Partagés UE / hors UE" },
      { feature: "Fréquence de mise à jour des chaînes", us: "Quotidienne", them: "Hebdomadaire" },
      { feature: "Service client francophone", us: "24/7 WhatsApp, téléphone", them: "Limité ou en anglais" },
      { feature: "Garantie satisfait ou remboursé", us: "Oui, inconditionnelle", them: "Non" },
    ],
  },

  // ── Section 12: Testimonials ─────────────────────────────────────────────
  testimonials: {
    eyebrow: "Témoignages",
    title: "Abonnement IPTV : ce que les abonnés disent de leur abonnement IPTV",
    subtitle: "Abonnement IPTV : des milliers de personnes vous ont précédé.",
  },

  // ── Section 13: Security & Reliability ────────────────────────────────────
  security: {
    eyebrow: "Un abonnement en toute sécurité",
    title: "Abonnement IPTV : votre abonnement IPTV en toute sécurité",
    subtitle: "Nous appliquons les normes les plus strictes en matière de sécurité et de fiabilité.",
    items: [
      { title: "Abonnement IPTV : 99,9 % de disponibilité serveur", desc: "Nos serveurs fonctionnent sur un réseau redondant avec bascule automatique. Si un serveur tombe en panne, vous êtes redirigé en quelques millisecondes vers un serveur de secours." },
      { title: "Abonnement IPTV : paiements sécurisés", desc: "Nous travaillons avec Mollie et Stripe, deux des processeurs de paiement les plus sûrs d’Europe. Vos données financières ne quittent jamais leur environnement sécurisé." },
      { title: "Abonnement IPTV : aucun tracking ni profilage", desc: "Nous n’enregistrons pas votre historique de visionnage et ne partageons aucune donnée avec des annonceurs. Votre vie privée est pleinement respectée." },
      { title: "Abonnement IPTV : conformité au RGPD", desc: "Nous respectons le Règlement général sur la protection des données. Vous avez toujours accès à vos données et le contrôle sur celles-ci." },
    ],
  },

  // ── Section 14: FAQ (exactly 8) ─────────────────────────────────────────
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes sur un abonnement IPTV",
    subtitle: "Abonnement IPTV : les réponses aux questions les plus posées.",
    faqs: [
      {
        question: "Quel est le meilleur abonnement IPTV aux Pays-Bas ?",
        answer: "Le meilleur abonnement dépend de vos habitudes de visionnage. Pour une seule TV, un abonnement 1 connexion suffit. Pour les familles, nous conseillons 2 à 4 connexions afin que chacun regarde sur son propre appareil sans interruption. Tous les abonnements offrent la même offre de chaînes."
      },
      {
        question: "Puis-je souscrire un abonnement IPTV sans contrat annuel ?",
        answer: "Oui, chez Abonnement Pour IPTV, vous avez le choix entre des durées flexibles : résiliable au mois, 3 mois, 6 mois ou 12 mois. Plus la durée est longue, plus le prix mensuel est bas. La résiliation est toujours possible sans pénalité."
      },
      {
        question: "Combien coûte un abonnement IPTV par mois en 2026 ?",
        answer: "Un abonnement IPTV coûte entre 7,99 € et 12,99 € par mois selon la durée choisie. Cela inclut toutes les chaînes, les chaînes sport et la bibliothèque VOD. Aucun frais caché pour la 4K ou les appareils supplémentaires."
      },
      {
        question: "Sport inclus : quelles chaînes sport contient l’abonnement IPTV ?",
        answer: "Oui, un large choix de chaînes de sport est inclus : football, sport automobile, sports moto, basket, sports de combat et bien d’autres disciplines, ainsi que des chaînes de sport internationales. L’offre disponible peut varier selon la région."
      },
      {
        question: "Comment résilier mon abonnement IPTV ?",
        answer: "La résiliation est simple. Envoyez un message via WhatsApp ou un e-mail à notre équipe support. Votre abonnement est résilié immédiatement et vous ne payez plus rien. Aucun préavis ni pénalité. Vous regardez jusqu’à la fin de la période payée."
      },
      {
        question: "Puis-je utiliser plusieurs abonnements IPTV sur un même appareil ?",
        answer: "Oui, la plupart des applications IPTV prennent en charge plusieurs playlists. Vous basculez facilement entre différents liens M3U ou Xtream Codes. Pratique si vous avez par exemple un abonnement distinct pour une location de vacances."
      },
      {
        question: "Quelle est la différence entre 1, 2, 3 ou 4 connexions ?",
        answer: "Le nombre de connexions détermine combien d’appareils peuvent streamer en même temps. Avec 1 connexion, vous regardez sur un écran. Avec 4 connexions, quatre appareils différents peuvent regarder des chaînes différentes indépendamment."
      },
      {
        question: "Est-ce que je reçois une preuve d’achat pour mon abonnement IPTV ?",
        answer: "Oui, vous recevez une confirmation de paiement par e-mail avec le détail de votre achat, la durée choisie et la date de début. Elle sert également de preuve de garantie."
      },
    ],
  },

  // ── Section 15: Internal Linking Hub ──────────────────────────────────────
  internalLinks: {
    eyebrow: "À découvrir aussi",
    title: "Abonnement IPTV : tout sur l’IPTV et les abonnements",
    subtitle: "Approfondissez avec nos autres pages pour une vue complète de notre service.",
    links: [LINK.home, LINK.kopen, LINK.aanbieder, LINK.nederland, LINK.smarters],
  },

  // ── Section 16: Final CTA ────────────────────────────────────────────────
  finalCta: {
    title: "Abonnement IPTV : choisissez maintenant l’abonnement IPTV qui vous convient",
    description: "Démarrez dès aujourd’hui avec le meilleur abonnement IPTV des Pays-Bas. Accès immédiat à toutes les chaînes, au sport et aux films — sans contrat annuel.",
  },
};

export default abonnement;
