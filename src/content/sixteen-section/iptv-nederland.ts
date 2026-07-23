import type { SixteenSectionContent } from "./types";

const LINK = {
  home: { label: "Accueil Abonnement Pour IPTV", href: "/", description: "Le meilleur service IPTV des Pays-Bas avec 31.000+ chaînes et la 4K." },
  kopen: { label: "Acheter IPTV", href: "/iptv-kopen", description: "Acheter une IPTV en toute sécurité avec activation immédiate et essai gratuit." },
  abonnement: { label: "Abonnement IPTV", href: "/iptv-abonnement", description: "Comparez les abonnements IPTV avec des durées flexibles." },
  aanbieder: { label: "Fournisseur IPTV", href: "/iptv-aanbieder", description: "Comparez les fournisseurs IPTV et découvrez le meilleur choix." },
  smarters: { label: "IPTV Smarters Pro", href: "/iptv-smarters-pro", description: "Guide d’installation IPTV Smarters Pro pour tous vos appareils." },
};

const nederland: SixteenSectionContent = {
  slug: "iptv-nederland",
  path: "/iptv-nederland",
  meta: {
    title: "IPTV Pays-Bas ✓ Guide Complet des Chaînes & du Sport 2026",
    description: "IPTV Pays-Bas : toutes les chaînes françaises et néerlandaises, football, sport automobile et sport en direct en 4K. La meilleure IPTV avec 31.000+ chaînes. Essai gratuit.",
    h1: "IPTV Pays-Bas – le guide ultime pour les francophones aux Pays-Bas",
  },

  // ── Section 1: Hero ─────────────────────────────────────────────────────
  hero: {
    pill: "IPTV Pays-Bas · Offre française & néerlandaise",
    title: "IPTV Pays-Bas : le meilleur de la TV, du sport et des films",
    subtitle: "Vous cherchez une IPTV avec une offre complète de chaînes françaises et néerlandaises, du football et toutes les chaînes sport ? Chez Abonnement Pour IPTV, vous recevez tout en 4K.",
    bg: "/images/hero-bg.webp",
    ctaPrimary: "Voir l’offre",
    ctaPrimaryHref: "#pakketten",
    ctaSecondary: "Démarrer l’essai gratuit",
    ctaSecondaryHref: "#pakketten",
  },

  // ── Section 2: Trust bar ────────────────────────────────────────────────
  trustBar: {
    items: [
      { label: "chaînes françaises & NL", value: "200+" },
      { label: "équipe support francophone", value: "24/7" },
      { label: "emplacement des serveurs", value: "Pays-Bas" },
      { label: "clients satisfaits", value: "10.000+" },
    ],
  },

  // ── Section 3: Problem ──────────────────────────────────────────────────
  problem: {
    eyebrow: "Ce qui manque",
    title: "Pourquoi les francophones aux Pays-Bas sont déçus de leur TV actuelle",
    subtitle: "Vous vivez aux Pays-Bas et voulez simplement regarder vos chaînes françaises et néerlandaises. Mais votre fournisseur actuel rend cela cher et compliqué.",
    pains: [
      { title: "IPTV Pays-Bas : chaînes françaises peu disponibles", desc: "Les fournisseurs IPTV étrangers proposent souvent des chaînes françaises absentes ou de mauvaise qualité. Les grandes chaînes généralistes et cinéma ne sont pas disponibles ou en basse résolution." },
      { title: "IPTV Pays-Bas : football et sport coûteux", desc: "Par la voie traditionnelle, vous payez des dizaines d’euros de plus pour les chaînes de sport. Un bouquet thématique coûteux en plus de votre abonnement de base." },
      { title: "IPTV Pays-Bas : support en français absent", desc: "En cas de problème, vous devez ressortir votre anglais ou attendre un échange d’e-mails pénible. Aucun service d’assistance francophone qui vous comprend rapidement." },
      { title: "IPTV Pays-Bas : pas de chaînes françaises à l’étranger", desc: "Vivant aux Pays-Bas, vous ne pouvez souvent pas recevoir vos chaînes françaises préférées ni les chaînes régionales néerlandaises." },
    ],
  },

  // ── Section 4: Solution ─────────────────────────────────────────────────
  solution: {
    eyebrow: "La solution pour les francophones aux Pays-Bas",
    title: "IPTV Pays-Bas chez Abonnement Pour IPTV — toutes vos chaînes au même endroit",
    subtitle: "Spécialement pour les francophones aux Pays-Bas. Recevez toutes les chaînes françaises, néerlandaises et régionales sans complication.",
    points: [
      { title: "IPTV Pays-Bas : chaînes FR & NL — tout au complet", desc: "Bouquet complet : chaînes généralistes, publiques, cinéma et sport françaises, ainsi que les chaînes publiques, privées et régionales néerlandaises." },
      { title: "IPTV Pays-Bas : football et sport en 4K", desc: "Football, sport automobile, sports moto, basket et bien plus — un large choix de chaînes sport inclus dans votre abonnement. Aucun bouquet sport supplémentaire." },
      { title: "IPTV Pays-Bas : un support francophone assuré par de vrais conseillers", desc: "Notre équipe parle français et comprend vos questions. Joignable via WhatsApp avec un délai de réponse de 5 minutes maximum." },
      { title: "IPTV Pays-Bas : vos chaînes partout dans le monde", desc: "En vacances ou en déplacement ? Avec l’IPTV, vous recevez partout dans le monde vos chaînes françaises et néerlandaises. Une simple connexion internet suffit." },
    ],
  },

  // ── Section 5: Features ─────────────────────────────────────────────────
  features: {
    eyebrow: "L’offre en détail",
    title: "IPTV Pays-Bas : des fonctionnalités pensées pour les francophones",
    subtitle: "Notre service est spécialement conçu pour les francophones vivant aux Pays-Bas.",
    features: [
      { title: "IPTV Pays-Bas : guide des programmes (EPG) complet", desc: "Un guide électronique des programmes avec les horaires, descriptions et genres. Vous voulez savoir ce qui passe sur vos chaînes françaises ou néerlandaises ? C’est dans le guide." },
      { title: "IPTV Pays-Bas : catch-up TV", desc: "Un épisode manqué de TPMP ou du JT ? Avec le catch-up, vous revoyez les programmes jusqu’à 7 jours en arrière. Pour les chaînes françaises et néerlandaises." },
      { title: "IPTV Pays-Bas : sous-titres français", desc: "Tout notre contenu VOD et une sélection de chaînes en direct proposent des sous-titres français. Films, séries et documentaires sous-titrés." },
      { title: "IPTV Pays-Bas : flux sport en 4K", desc: "Football, sport automobile, sports moto et grandes compétitions en Ultra HD. Spécialement optimisé pour les passionnés de sport." },
      { title: "IPTV Pays-Bas : chaînes régionales néerlandaises au complet", desc: "Toutes les chaînes régionales : Omroep Brabant, RTV Oost, Omroep Gelderland, RTV Noord, Omrop Fryslân, L1, RTV Rijnmond, Omroep West, NH Nieuws, Omroep Zeeland et plus." },
      { title: "IPTV Pays-Bas : chaînes thématiques", desc: "Des chaînes thématiques françaises et néerlandaises : cinéma, cuisine, comédie, musique et bien plus. Découvrez de nouvelles chaînes préférées." },
    ],
  },

  // ── Section 6: Why Us ────────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Pourquoi nous choisir ?",
    title: "Voilà pourquoi Abonnement Pour IPTV est le meilleur choix pour l’IPTV aux Pays-Bas",
    subtitle: "Notre service est spécialement optimisé pour le marché néerlandais et la communauté francophone.",
    reasons: [
      { title: "IPTV Pays-Bas : des serveurs proches pour un flux fluide", desc: "Nos serveurs se trouvent à Amsterdam et en Belgique. La connexion est ultra-rapide, les chaînes démarrent instantanément et les coupures appartiennent au passé. Une prise en charge optimale des fournisseurs internet néerlandais." },
      { title: "IPTV Pays-Bas : tout en français", desc: "Site en français, support en français, guide des programmes en français. Aucune traduction ni complication internationale. Nous parlons votre langue." },
      { title: "IPTV Pays-Bas : à l’aise avec la culture TV française et néerlandaise", desc: "Nous savons ce qui compte pour les francophones aux Pays-Bas : le football, les grands rendez-vous sportifs, les émissions françaises et le sport néerlandais — le tout en haute qualité." },
    ],
  },

  // ── Section 7: How It Works ─────────────────────────────────────────────
  how: {
    eyebrow: "Pour commencer",
    title: "IPTV Pays-Bas : regardez l’IPTV aux Pays-Bas en 3 étapes",
    subtitle: "De l’inscription au streaming de vos chaînes préférées.",
    steps: [
      { step: "01", title: "IPTV Pays-Bas : choisissez un forfait", desc: "Sélectionnez le nombre de connexions et la durée souhaitée. Tous les forfaits incluent l’offre complète de chaînes françaises et néerlandaises et tout le sport sans supplément." },
      { step: "02", title: "IPTV Pays-Bas : installez sur votre appareil", desc: "Téléchargez IPTV Smarters Pro, TiviMate ou VLC sur votre TV, téléphone ou tablette. Saisissez votre lien M3U ou vos Xtream Codes et les chaînes apparaissent." },
      { step: "03", title: "IPTV Pays-Bas : regardez la TV en 4K", desc: "Zappez directement sur vos chaînes françaises, néerlandaises ou régionales préférées. Profitez d’une image nette et de flux fluides — où que vous soyez." },
    ],
  },

  // ── Section 8: Device Compatibility ──────────────────────────────────────
  devices: {
    eyebrow: "Appareils courants",
    title: "IPTV Pays-Bas : fonctionne sur tous les appareils courants aux Pays-Bas",
    subtitle: "Notre service est testé et optimisé pour les appareils les plus populaires dans les foyers néerlandais.",
    deviceGroups: [
      { name: "Smart TV populaires aux NL", items: ["Samsung (leader NL)", "LG OLED", "Philips Ambilight TV", "Sony Bravia", "Panasonic", "Hisense"] },
      { name: "Les plus utilisés aux Pays-Bas", items: ["Ziggo Mediabox Next", "Amazon Fire TV Stick", "Google Chromecast", "Apple TV 4K", "Nvidia Shield", "Formuler Z11"] },
      { name: "Mobile aux Pays-Bas", items: ["Samsung Galaxy série S", "iPhone", "OnePlus", "Motorola", "Fairphone", "iPad"] },
      { name: "Applications IPTV", items: ["IPTV Smarters Pro", "TiviMate", "VLC Media Player", "Kodi", "GSE Smart IPTV", "IPTX"] },
    ],
    ctaText: "Guides d’installation pour chaque appareil",
  },

  // ── Section 9: Channels ─────────────────────────────────────────────────
  channels: {
    eyebrow: "L’offre de chaînes",
    title: "IPTV Pays-Bas : l’offre complète de chaînes françaises et néerlandaises",
    subtitle: "IPTV Pays-Bas : toutes les chaînes que vous attendez — et bien plus.",
    channelGroups: [
      { name: "Chaînes françaises", items: ["Généralistes HD", "Chaînes publiques HD", "Cinéma HD", "Divertissement HD", "Culture HD", "Chaînes jeunesse HD", "Musique HD"] },
      { name: "Chaînes néerlandaises", items: ["Chaînes publiques HD", "Chaînes privées HD", "Divertissement HD", "Chaînes famille HD", "Lifestyle HD", "Chaînes régionales HD", "Musique HD"] },
      { name: "Sport en direct", items: ["Football", "Sport international", "Grands championnats", "Sport automobile", "Sports moto", "Sports de combat", "Tennis", "Basket"] },
      { name: "Régional & thématique", items: ["Chaînes régionales NL", "Info locale", "Chaînes provinciales", "Actualités régionales", "Cuisine & lifestyle", "Musique", "Comédie"] },
    ],
  },

  // ── Section 10: Pricing ─────────────────────────────────────────────────
  pricing: {
    pillText: "Tarifs",
    title: "IPTV Pays-Bas — choisissez votre forfait",
    subtitle: "Consultez les prix. Toutes les chaînes françaises et néerlandaises, le sport et les films inclus. Aucun frais caché.",
  },

  // ── Section 11: Comparison ────────────────────────────────────────────────
  comparison: {
    eyebrow: "Offre comparée",
    title: "Abonnement Pour IPTV face aux fournisseurs TV traditionnels néerlandais",
    subtitle: "Ziggo, KPN et T-Mobile face à Abonnement Pour IPTV — les différences sont grandes.",
    rows: [
      { feature: "Prix mensuel de base", us: "À partir de 7,99 €/mois", them: "55 € - 80 €/mois" },
      { feature: "Chaînes françaises & NL", us: "200+ en HD/4K", them: "50-60 en HD" },
      { feature: "Football & compétitions", us: "Inclus", them: "Bouquet sport +15-30 €" },
      { feature: "Qualité d’image 4K", us: "Standard", them: "HD limité" },
      { feature: "Chaînes régionales", us: "Toutes les 13", them: "TV numérique uniquement" },
      { feature: "Vitesse de changement de chaîne", us: "<1 seconde", them: "1-3 secondes" },
      { feature: "Préavis de résiliation", us: "Aucun", them: "1 mois + pénalité" },
    ],
  },

  // ── Section 12: Testimonials ─────────────────────────────────────────────
  testimonials: {
    eyebrow: "Témoignages",
    title: "Ce que les francophones aux Pays-Bas disent de l’IPTV Pays-Bas",
    subtitle: "Des milliers de téléspectateurs ont partagé leur expérience.",
  },

  // ── Section 13: Security & Reliability ────────────────────────────────────
  security: {
    eyebrow: "Sécurité",
    title: "IPTV Pays-Bas : l’IPTV aux Pays-Bas en toute sécurité chez nous",
    subtitle: "Nous respectons les normes de sécurité néerlandaises et européennes les plus élevées.",
    items: [
      { title: "IPTV Pays-Bas : loi sur la protection des données (RGPD)", desc: "Nous respectons le Règlement général sur la protection des données. Vos données personnelles sont traitées selon la réglementation néerlandaise et européenne." },
      { title: "IPTV Pays-Bas : serveurs situés aux Pays-Bas", desc: "Nos serveurs sont physiquement à Amsterdam. Vos données restent aux Pays-Bas et relèvent du droit néerlandais. Confidentialité et contrôle maximaux." },
      { title: "IPTV Pays-Bas : prestataire de paiement néerlandais", desc: "Nous travaillons avec Mollie et iDEAL — tous deux néerlandais. Vous payez en sécurité via votre propre banque, exactement comme vous en avez l’habitude." },
      { title: "IPTV Pays-Bas : service réclamations aux normes NL", desc: "En cas de réclamation, nous appliquons la même procédure que les opérateurs télécoms néerlandais. Traitement clair, interlocuteurs fixes et possibilités d’escalade." },
    ],
  },

  // ── Section 14: FAQ (exactly 8) ─────────────────────────────────────────
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes sur l’IPTV aux Pays-Bas",
    subtitle: "IPTV Pays-Bas : les questions les plus posées par les téléspectateurs.",
    faqs: [
      {
        question: "Qu’est-ce que l’IPTV aux Pays-Bas exactement ?",
        answer: "L’IPTV (Internet Protocol Television) est la télévision via votre connexion internet plutôt que par le câble ou le satellite. Vous streamez la TV en direct, le sport et les films directement sur votre appareil. Pour l’IPTV aux Pays-Bas, il vous faut seulement un abonnement internet et un appareil compatible."
      },
      {
        question: "Quelles chaînes puis-je recevoir avec l’IPTV aux Pays-Bas ?",
        answer: "Avec Abonnement Pour IPTV, vous recevez un large choix de chaînes françaises (généralistes, publiques, cinéma, sport) et néerlandaises (publiques, privées, sport), ainsi que les chaînes régionales, en HD et 4K."
      },
      {
        question: "Puis-je regarder le football en direct avec l’IPTV ?",
        answer: "Oui, un large choix de chaînes de sport en direct est inclus dans votre abonnement, avec une couverture étendue du football et des grandes compétitions. Le sport automobile, les sports moto, le basket et bien d’autres disciplines sont aussi disponibles en 4K. L’offre disponible peut varier selon la région."
      },
      {
        question: "L’IPTV est-elle légale aux Pays-Bas ?",
        answer: "L’IPTV est une technologie de diffusion de la télévision via internet. La légalité de tout service dépend de la détention des droits de diffusion appropriés. Nous vous recommandons de toujours choisir un service disposant des droits requis et de vérifier la réglementation locale applicable à votre situation."
      },
      {
        question: "Ai-je besoin d’une connexion internet spéciale pour l’IPTV ?",
        answer: "Un abonnement internet néerlandais standard d’au moins 25 Mbps suffit pour les flux HD. Pour la 4K, nous recommandons 50 Mbps ou plus. La plupart des foyers ont amplement de débit. Notre débit adaptatif s’ajuste à votre connexion."
      },
      {
        question: "L’IPTV Pays-Bas fonctionne-t-elle aussi à l’étranger ?",
        answer: "Oui, vous pouvez regarder vos chaînes françaises et néerlandaises partout dans le monde tant que vous avez une connexion internet. Idéal pour les vacances. Les chaînes sport et régionales sont également disponibles dans le monde entier."
      },
      {
        question: "Comment installer l’IPTV sur ma TV Samsung ou LG ?",
        answer: "Sur les Smart TV Samsung et LG, installez simplement l’application IPTV Smarters Pro via le magasin d’applications. Saisissez ensuite votre lien M3U et vos Xtream Codes. Vos chaînes se chargent automatiquement avec le guide des programmes. Des guides pas à pas sont disponibles."
      },
      {
        question: "Puis-je regarder la TV sans parabole ni câble ?",
        answer: "Oui, c’est exactement ce que permet l’IPTV. Vous n’avez besoin ni de parabole, ni de raccordement câble, ni de câble coaxial. Seulement d’une connexion internet et d’un appareil compatible. Cela économise des frais d’installation et permet de regarder la TV partout."
      },
    ],
  },

  // ── Section 15: Internal Linking Hub ──────────────────────────────────────
  internalLinks: {
    eyebrow: "Découvrez-en plus sur l’IPTV",
    title: "IPTV Pays-Bas : approfondissez avec nos autres pages",
    subtitle: "Lisez tout sur l’IPTV, spécialement pour les francophones aux Pays-Bas.",
    links: [LINK.home, LINK.kopen, LINK.abonnement, LINK.aanbieder, LINK.smarters],
  },

  // ── Section 16: Final CTA ────────────────────────────────────────────────
  finalCta: {
    title: "Regardez vos chaînes comme il se doit — en 4K et sans complication",
    description: "Rejoignez des milliers de téléspectateurs. Toutes les chaînes, tout le sport, tout inclus. Sans contrat annuel ni frais cachés.",
  },
};

export default nederland;
