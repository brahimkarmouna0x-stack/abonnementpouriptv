import type { SixteenSectionContent } from "./types";

const LINK = {
  kopen: { label: "Acheter IPTV", href: "/iptv-kopen", description: "Achetez une IPTV immédiatement avec un paiement sécurisé et une activation en 5 minutes." },
  abonnement: { label: "Abonnement IPTV", href: "/iptv-abonnement", description: "Comparez tous les abonnements IPTV avec des durées flexibles et la qualité 4K." },
  aanbieder: { label: "Fournisseur IPTV", href: "/iptv-aanbieder", description: "Découvrez pourquoi Abonnement Pour IPTV est le meilleur fournisseur IPTV des Pays-Bas." },
  nederland: { label: "IPTV Pays-Bas", href: "/iptv-nederland", description: "Toutes les chaînes françaises et néerlandaises, le football et le sport en direct en 4K." },
  smarters: { label: "IPTV Smarters Pro", href: "/iptv-smarters-pro", description: "Configurez IPTV Smarters Pro avec M3U ou Xtream Codes — pas à pas." },
};

const home: SixteenSectionContent = {
  slug: "",
  path: "/",
  meta: {
    title: "Abonnement Pour IPTV – Le Meilleur Abonnement IPTV des Pays-Bas",
    description: "Choisissez le meilleur fournisseur IPTV. Abonnement Pour IPTV propose 31.000+ chaînes et de la VOD en 4K. Un service IPTV fiable sans coupure. Commencez maintenant !",
    h1: "Abonnement Pour IPTV Pays-Bas – L’abonnement IPTV premium",
  },

  // ── Section 1: Hero ─────────────────────────────────────────────────────
  hero: {
    pill: "Abonnement Pour IPTV · Streaming premium",
    title: "Le service IPTV premium pour les Pays-Bas et la Belgique",
    subtitle: "Vous voulez acheter une IPTV fiable ? Des milliers de téléspectateurs choisissent chaque jour notre service IPTV stable. Profitez de toutes les chaînes et de la qualité 4K sur chaque appareil.",
    bg: "/images/hero-bg.webp",
    ctaPrimary: "Démarrer l’essai gratuit",
    ctaPrimaryHref: "#pakketten",
    ctaSecondary: "Voir les forfaits",
    ctaSecondaryHref: "#pakketten",
  },

  // ── Section 2: Trust bar ────────────────────────────────────────────────
  trustBar: {
    items: [
      { label: "téléspectateurs satisfaits", value: "10.000+" },
      { label: "chaînes en direct", value: "31.000+" },
      { label: "films & séries", value: "140.000+" },
      { label: "qualité de streaming", value: "99,9%" },
      { label: "note Google", value: "4,9/5" },
    ],
  },

  // ── Section 3: Problem ──────────────────────────────────────────────────
  problem: {
    eyebrow: "Cela vous parle ?",
    title: "Assez des frustrations avec votre fournisseur TV actuel",
    subtitle: "Vous n’êtes pas seul à être bloqué par la télévision traditionnelle. Voici les points de douleur les plus courants.",
    pains: [
      { title: "Des mensualités trop élevées", desc: "Vous payez 50 à 80 euros par mois pour un forfait TV standard, mais ne regardez qu’une fraction des chaînes. Et les prix augmentent chaque année." },
      { title: "Des contrats annuels fixes", desc: "Vous êtes lié par de longs contrats avec des pénalités de résiliation coûteuses. En cas de déménagement ou de changement de besoins, cela vous revient cher." },
      { title: "Une offre de chaînes limitée", desc: "Il vous manque les chaînes que vous aimeriez voir. Le sport, les chaînes internationales ou les films sont souvent indisponibles ou en supplément." },
      { title: "Coupures et saccades", desc: "Pendant un match palpitant ou votre série préférée, l’image se coupe ou reste en chargement. L’agacement est grand." },
    ],
  },

  // ── Section 4: Solution ─────────────────────────────────────────────────
  solution: {
    eyebrow: "La solution",
    title: "IPTV Pays-Bas : plus de chaînes, moins cher",
    subtitle: "Nous résolvons toutes vos frustrations TV avec notre service IPTV premium. Aucun contrat, aucune coupure, mais l’expérience du meilleur fournisseur IPTV.",
    points: [
      { title: "Payez moins de la moitié", desc: "Pour une fraction du prix de la télé par câble, vous obtenez des milliers de chaînes, films et séries en 4K. À partir de quelques euros par mois seulement." },
      { title: "Sans contrat, liberté totale", desc: "Pas de contrat annuel ni de pénalité de résiliation. Votre abonnement s’arrête quand vous voulez. Vous êtes entièrement libre." },
      { title: "Tout inclus, aucun supplément", desc: "Sport, films, 4K, chaînes françaises et néerlandaises et chaînes internationales — tout est dans un seul abonnement sans frais cachés." },
      { title: "Des flux 4K stables sans coupure", desc: "Nos serveurs proches des Pays-Bas offrent une image fluide, même en heure de pointe. Fini les saccades pendant votre programme préféré." },
    ],
  },

  // ── Section 5: Features ─────────────────────────────────────────────────
  features: {
    eyebrow: "Ce que vous obtenez",
    title: "Une IPTV premium aux avantages uniques",
    subtitle: "Chaque abonnement contient ces caractéristiques — sans frais supplémentaires.",
    features: [
      { title: "4K & 8K Ultra HD", desc: "Une image ultra-nette avec HDR. Streamez films, sport et séries dans la plus haute résolution, sans saccades." },
      { title: "Zéro coupure garantie", desc: "La technologie de débit adaptatif ajuste automatiquement la qualité à votre connexion. Aucun blocage pendant le sport ou les films." },
      { title: "Toutes les chaînes françaises & NL", desc: "Un large choix de chaînes françaises (généralistes, publiques, cinéma, culture) et néerlandaises (publiques, privées, sport) ainsi que les chaînes régionales, en HD et 4K." },
      { title: "Fonctionne sur chaque appareil", desc: "Smart TV, Fire TV Stick, Android TV, Apple TV, iPhone, iPad, Windows, Mac et box MAG. Un abonnement, tous vos écrans." },
      { title: "Bibliothèque VOD complète", desc: "140.000+ films et séries à la demande, avec sous-titres. Toujours quelque chose de nouveau à découvrir, sans frais supplémentaires." },
      { title: "Période d’essai gratuite", desc: "Testez le service complet une heure gratuitement — sans carte bancaire ni risque. Découvrez pourquoi Abonnement Pour IPTV est le meilleur choix." },
    ],
  },

  // ── Section 6: Why Us ───────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Pourquoi Abonnement Pour IPTV",
    title: "Pourquoi nous sommes le meilleur fournisseur IPTV",
    subtitle: "En tant que fournisseur IPTV de référence pour l’IPTV aux Pays-Bas, nous faisons les choses différemment. Voici ce qui fait la différence.",
    reasons: [
      { title: "Nos propres serveurs proches des Pays-Bas", desc: "Aucune infrastructure étrangère partagée. Nos serveurs se trouvent aux Pays-Bas et en Belgique pour la latence la plus faible, les changements de chaîne les plus rapides et une stabilité maximale." },
      { title: "Support francophone, 24/7", desc: "Pas de chatbots ni d’anglais approximatif. Notre équipe est joignable jour et nuit via WhatsApp avec un temps de réponse inférieur à 5 minutes. Par des humains, pas des robots." },
      { title: "Toujours à jour et complet", desc: "Des milliers de chaînes de plus de 190 pays, mises à jour chaque jour. De nouvelles chaînes et de la VOD sont ajoutées en continu, sans aucune action de votre part." },
    ],
  },

  // ── Section 7: How It Works ─────────────────────────────────────────────
  how: {
    eyebrow: "Pour commencer",
    title: "Prêt à streamer en 3 étapes",
    subtitle: "De la découverte au visionnage en moins de 10 minutes. Aucun frais d’installation ni connaissance technique requis.",
    steps: [
      { step: "01", title: "Demandez un essai gratuit", desc: "Contactez-nous via WhatsApp et recevez immédiatement une heure d’essai gratuite. Testez toutes les chaînes, la qualité d’image et la stabilité sur votre propre appareil." },
      { step: "02", title: "Choisissez votre abonnement idéal", desc: "Sélectionnez la durée et le nombre de connexions. Plus la durée est longue, plus le prix mensuel est bas — sans frais cachés." },
      { step: "03", title: "Streamez sans limite en 4K", desc: "Après le paiement, vous recevez en 5 minutes votre lien M3U et vos Xtream Codes. Saisissez-les dans votre application IPTV et streamez aussitôt des milliers de chaînes." },
    ],
  },

  // ── Section 8: Device Compatibility ──────────────────────────────────────
  devices: {
    eyebrow: "Utilisable partout",
    title: "Fonctionne sur presque tous les appareils",
    subtitle: "Que vous utilisiez une Smart TV, un téléphone, une tablette ou un ordinateur — notre abonnement IPTV fonctionne sur tous vos appareils.",
    deviceGroups: [
      { name: "Smart TV", items: ["Samsung Smart TV", "LG webOS", "Sony Android TV", "Philips Android TV", "Panasonic", "Hisense", "TCL"] },
      { name: "Appareils de streaming", items: ["Amazon Fire TV Stick", "Chromecast with Google TV", "Nvidia Shield", "Apple TV 4K", "Roku", "Formuler Z11"] },
      { name: "Mobile & tablette", items: ["iPhone", "iPad", "Samsung Galaxy", "Google Pixel", "Huawei", "OnePlus", "Xiaomi"] },
      { name: "Ordinateur", items: ["PC Windows", "MacBook & iMac", "Linux", "VLC Media Player", "IPTV Smarters Pro", "TiviMate"] },
    ],
    ctaText: "Voir la liste complète",
  },

  // ── Section 9: Channels ─────────────────────────────────────────────────
  channels: {
    eyebrow: "L’offre",
    title: "31.000+ chaînes de plus de 190 pays",
    subtitle: "Des meilleures chaînes françaises et néerlandaises au sport international — toutes les chaînes premium au même endroit.",
    channelGroups: [
      { name: "Offre française & NL", items: ["Chaînes généralistes FR", "Chaînes cinéma & culture", "Chaînes publiques NL", "Chaînes privées NL", "Chaînes sport", "Chaînes régionales", "Chaînes musique & divertissement"] },
      { name: "Sport en direct", items: ["Football", "Compétitions européennes", "Sport automobile", "Sports moto", "Sports de combat", "Basket & sports US", "Tennis"] },
      { name: "Chaînes internationales", items: ["Chaînes info internationales", "Cinéma & documentaires", "Chaînes jeunesse", "Chaînes allemandes, espagnoles", "Chaînes arabes & turques", "Chaînes africaines & asiatiques"] },
      { name: "Films & séries (VOD)", items: ["Dernières sorties ciné", "Originaux exclusifs", "Coffrets de séries complets", "Top 250 IMDb", "Documentaires", "Films jeunesse"] },
    ],
  },

  // ── Section 10: Pricing (uses existing component) ─────────────────────────
  pricing: {
    pillText: "Nos tarifs",
    title: "Choisissez l’abonnement IPTV qui vous convient",
    subtitle: "Plus la durée est longue, plus votre abonnement IPTV est avantageux. Tous les forfaits de notre service IPTV incluent le sport, la 4K et les chaînes françaises et néerlandaises.",
  },

  // ── Section 11: Comparison vs Competitors ────────────────────────────────
  comparison: {
    eyebrow: "Comparatif",
    title: "Abonnement Pour IPTV face aux fournisseurs TV traditionnels",
    subtitle: "Même sur les meilleurs points, nous faisons mieux. Voici pourquoi de plus en plus de foyers passent le cap.",
    rows: [
      { feature: "Prix mensuel", us: "À partir de 7,99 €/mois", them: "50 € - 80 €/mois" },
      { feature: "Nombre de chaînes", us: "31.000+", them: "50 - 100" },
      { feature: "Qualité 4K & 8K", us: "Incluse de série", them: "Non ou en supplément" },
      { feature: "Bibliothèque VOD", us: "140.000+ titres", them: "Limitée ou absente" },
      { feature: "Contrat annuel", us: "Non requis", them: "Obligatoire 1-2 ans" },
      { feature: "Pénalité de résiliation", us: "Aucune", them: "Jusqu’à 150 €" },
      { feature: "Chaînes internationales", us: "190+ pays", them: "Local uniquement" },
      { feature: "Support 24/7", us: "Francophone", them: "Limité / anglais" },
      { feature: "Essai gratuit", us: "Oui, 1 heure", them: "Non" },
    ],
  },

  // ── Section 12: Testimonials ─────────────────────────────────────────────
  testimonials: {
    eyebrow: "Ce que disent les clients",
    title: "4,9/5 sur Google — évalué par des milliers",
    subtitle: "Nos clients nous attribuent la meilleure note parmi les fournisseurs IPTV aux Pays-Bas.",
  },

  // ── Section 13: Security & Reliability ────────────────────────────────────
  security: {
    eyebrow: "Sûr & fiable",
    title: "Votre vie privée et la stabilité sont notre priorité",
    subtitle: "Nous prenons la sécurité et la fiabilité au sérieux — sans exception.",
    items: [
      { title: "Paiements chiffrés SSL", desc: "Toutes les transactions passent par des connexions sécurisées avec des partenaires de paiement reconnus comme Mollie et Stripe. Vos données de paiement ne sont jamais stockées." },
      { title: "99,9 % de disponibilité serveur", desc: "Nos serveurs sont surveillés 24/7 avec des systèmes redondants. Les pannes sont détectées automatiquement et redirigées en quelques secondes." },
      { title: "Vie privée dès la conception", desc: "Nous appliquons des normes strictes de confidentialité et ne partageons jamais vos données avec des tiers. Vos habitudes de visionnage ne sont ni suivies ni vendues." },
      { title: "Technologie anti-freeze", desc: "Une répartition de charge intelligente garde les flux fluides, même en heure de pointe. Spécialement développée pour le marché néerlandais." },
    ],
  },

  // ── Section 14: FAQ (exactly 8) ─────────────────────────────────────────
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes sur Abonnement Pour IPTV",
    subtitle: "Tout ce que vous devez savoir sur notre service.",
    faqs: [
      {
        question: "Qu’est-ce qu’Abonnement Pour IPTV exactement ?",
        answer: "Abonnement Pour IPTV est un service IPTV premium qui diffuse la télévision en direct, le sport, les films et les séries via votre connexion internet. Aucun câble ni parabole. Vous streamez sur chaque appareil des milliers de chaînes en 4K, à un prix fixe sans contrat annuel."
      },
      {
        question: "En quoi Abonnement Pour IPTV se distingue-t-il des autres ?",
        answer: "Nous nous distinguons par une infrastructure de serveurs propre proche des Pays-Bas, un support francophone 24/7 (sans chatbots), une offre de chaînes mise à jour chaque jour et une garantie satisfait ou remboursé. Notre note de 4,9/5 sur Google confirme notre qualité."
      },
      {
        question: "Sur quels appareils fonctionne Abonnement Pour IPTV ?",
        answer: "Sur presque tous les appareils modernes : Smart TV Samsung, LG et Sony, Amazon Fire TV Stick, box Android TV, Apple TV, iPhone, iPad, téléphones Android, ordinateurs Windows et Mac, et box MAG/Formuler. Votre abonnement fonctionne sur plusieurs appareils."
      },
      {
        question: "Puis-je tester gratuitement avant de m’abonner ?",
        answer: "Oui, vous recevez une heure d’essai gratuite avec un accès complet à toutes les chaînes, au sport et à la bibliothèque VOD. Demandez votre essai via WhatsApp et jugez vous-même la qualité sur votre propre appareil — sans risque."
      },
      {
        question: "Quelles chaînes françaises, néerlandaises et sportives puis-je regarder ?",
        answer: "Un large choix de chaînes populaires françaises (généralistes, publiques, cinéma) et néerlandaises (publiques, privées, sport) ainsi que les chaînes régionales. En plus, du football, du sport automobile, du basket, du tennis et bien plus — en HD et 4K. L’offre disponible peut varier selon la région."
      },
      {
        question: "Abonnement Pour IPTV est-il sûr et fiable ?",
        answer: "Absolument. Nous appliquons les normes de sécurité les plus élevées avec des paiements chiffrés SSL et des règles strictes de confidentialité. Nos serveurs ont une disponibilité de 99,9 % et sont surveillés 24/7. Vos données ne sont jamais partagées avec des tiers."
      },
      {
        question: "Quels moyens de paiement sont acceptés ?",
        answer: "Vous pouvez payer en toute sécurité avec iDEAL, carte bancaire (Visa, Mastercard) et PayPal. Tous les paiements passent par un environnement sécurisé et chiffré. Une fois reçu, votre compte est activé en quelques minutes."
      },
      {
        question: "Puis-je résilier ou modifier mon abonnement ?",
        answer: "Oui, vous pouvez à tout moment passer à plus de connexions ou à une durée plus longue. La résiliation est simple via notre équipe support — sans frais ni pénalité. Votre service reste actif jusqu’à la fin de la période payée."
      },
    ],
  },

  // ── Section 15: Internal Linking Hub ──────────────────────────────────────
  internalLinks: {
    eyebrow: "Découvrez-en plus",
    title: "Tout sur l’IPTV aux Pays-Bas",
    subtitle: "Approfondissez les différents aspects de notre service.",
    links: [LINK.kopen, LINK.abonnement, LINK.aanbieder, LINK.nederland, LINK.smarters],
  },

  // ── Section 16: Final CTA ────────────────────────────────────────────────
  finalCta: {
    title: "Commencez aujourd’hui avec Abonnement Pour IPTV",
    description: "Rejoignez des milliers de téléspectateurs satisfaits aux Pays-Bas. Accédez immédiatement à toutes les chaînes, au sport et aux films — ou commencez par un essai gratuit.",
  },
};

export default home;
