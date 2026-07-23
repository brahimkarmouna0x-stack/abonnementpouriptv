import type { SixteenSectionContent } from "./types";

const LINK = {
  home: { label: "Accueil Abonnement Pour IPTV", href: "/", description: "Le meilleur abonnement IPTV des Pays-Bas avec 31.000+ chaînes." },
  kopen: { label: "Acheter IPTV", href: "/iptv-kopen", description: "Acheter une IPTV immédiatement avec paiement sécurisé et activation instantanée." },
  abonnement: { label: "Abonnement IPTV", href: "/iptv-abonnement", description: "Comparez les abonnements IPTV avec des durées flexibles." },
  aanbieder: { label: "Fournisseur IPTV", href: "/iptv-aanbieder", description: "Comparez les fournisseurs IPTV et découvrez le meilleur choix." },
  nederland: { label: "IPTV Pays-Bas", href: "/iptv-nederland", description: "Tout sur l’IPTV aux Pays-Bas : chaînes, sport et installation." },
};

const smartersPro: SixteenSectionContent = {
  slug: "iptv-smarters-pro",
  path: "/iptv-smarters-pro",
  meta: {
    title: "IPTV Smarters Pro ✓ Guide d’Installation & Configuration 2026",
    description: "Guide d’installation IPTV Smarters Pro pour Smart TV, Fire TV Stick, Android et iOS. Recevez vos liens M3U et Xtream Codes pour une activation immédiate.",
    h1: "IPTV Smarters Pro – guide d’installation et configuration pour chaque appareil",
  },

  // ── Section 1: Hero ─────────────────────────────────────────────────────
  hero: {
    pill: "IPTV Smarters Pro · Pas à pas",
    title: "Installez IPTV Smarters Pro en quelques minutes",
    subtitle: "Suivez notre guide clair pour installer IPTV Smarters Pro sur votre Smart TV, Fire TV Stick, téléphone ou tablette. Explications M3U et Xtream Codes incluses.",
    bg: "/images/hero-bg.webp",
    ctaPrimary: "Voir le guide d’installation",
    ctaPrimaryHref: "#installatie",
    ctaSecondary: "M3U & Xtream Codes",
    ctaSecondaryHref: "#pakketten",
  },

  // ── Section 2: Trust bar ────────────────────────────────────────────────
  trustBar: {
    items: [
      { label: "guides par appareil", value: "10+" },
      { label: "note de l’application", value: "4,5/5" },
      { label: "activations par jour", value: "100+" },
      { label: "assistance francophone", value: "24/7" },
    ],
  },

  // ── Section 3: Problem ──────────────────────────────────────────────────
  problem: {
    eyebrow: "Des problèmes bien connus",
    title: "Pourquoi l’installation d’IPTV Smarters Pro échoue parfois",
    subtitle: "Beaucoup d’utilisateurs bloquent lors de la configuration d’IPTV Smarters Pro. Voici les obstacles les plus courants.",
    pains: [
      { title: "IPTV Smarters Pro : l’appareil ne fonctionne pas avec l’application", desc: "Tous les appareils ne prennent pas en charge IPTV Smarters Pro. Ou l’application est disponible mais ne fonctionne pas correctement à cause d’un firmware obsolète ou de codecs manquants." },
      { title: "IPTV Smarters Pro : le lien M3U ou les Xtream Codes ne marchent pas", desc: "Les identifiants reçus sont mal saisis, contiennent une faute de frappe, ou le fournisseur a donné des instructions floues. Résultat : un écran noir." },
      { title: "IPTV Smarters Pro : l’EPG (guide des programmes) ne se charge pas", desc: "Sans guide électronique fonctionnel, vous manquez des fonctions essentielles. Vous ne voyez que des numéros de chaîne sans informations de programme." },
      { title: "IPTV Smarters Pro : aucune aide d’installation en français", desc: "En cas de problème, vous êtes seul. Les vidéos YouTube sont en anglais ou obsolètes. Les guides pas à pas en français manquent." },
    ],
  },

  // ── Section 4: Solution ─────────────────────────────────────────────────
  solution: {
    eyebrow: "Notre approche",
    title: "Voici comment installer IPTV Smarters Pro sans erreur",
    subtitle: "Avec cette approche structurée, IPTV Smarters Pro fonctionne en 5 minutes sur chaque appareil.",
    points: [
      { title: "IPTV Smarters Pro : choisissez la bonne version d’application", desc: "IPTV Smarters Pro est disponible pour Smart TV (Samsung, LG, Android TV), Fire TV Stick, iOS et Android. Téléchargez toujours la version officielle depuis le magasin d’applications de votre appareil." },
      { title: "IPTV Smarters Pro : saisissez correctement vos identifiants", desc: "Vous recevez de notre part un lien M3U et des Xtream Codes. Copiez-les exactement — sensible à la casse — et collez-les dans l’application. Nous fournissons des exemples clairs." },
      { title: "IPTV Smarters Pro : activez le guide EPG", desc: "Après la saisie de vos identifiants, l’application charge automatiquement le guide des programmes. Vérifiez que l’URL de l’EPG est correcte pour des informations complètes." },
      { title: "IPTV Smarters Pro : une aide en français à chaque étape", desc: "Notre équipe support vous accompagne via WhatsApp à chaque étape de l’installation. Envoyez une photo du problème et nous le résolvons en 5 minutes." },
    ],
  },

  // ── Section 5: Features ─────────────────────────────────────────────────
  features: {
    eyebrow: "Fonctionnalités de l’application",
    title: "Pourquoi IPTV Smarters Pro est la meilleure application IPTV",
    subtitle: "Découvrez les fonctionnalités qui font d’IPTV Smarters Pro l’application IPTV la plus populaire.",
    features: [
      { title: "IPTV Smarters Pro : interface conviviale", desc: "Une interface claire et intuitive qui montre immédiatement comment utiliser les chaînes, les films et le guide des programmes. Adaptée à tous les âges." },
      { title: "IPTV Smarters Pro : prise en charge M3U et Xtream Codes", desc: "Deux façons de relier votre abonnement IPTV. M3U pour des playlists simples, Xtream Codes pour des fonctionnalités avancées comme l’EPG et la VOD." },
      { title: "IPTV Smarters Pro : intégration complète de l’EPG", desc: "Un guide des programmes complet avec noms, descriptions, horaires et genres. Recherchez, filtrez et découvrez de nouveaux programmes." },
      { title: "IPTV Smarters Pro : prise en charge multi-écrans", desc: "Regardez la TV en direct et des films sur plusieurs écrans à la fois. Idéal pour les familles où chacun veut regarder son programme sur son appareil." },
      { title: "IPTV Smarters Pro : catch-up et timeshift", desc: "Revoyez les programmes manqués avec le catch-up. Mettez en pause et rembobinez la TV en direct avec le timeshift. Disponible aussi pour les chaînes françaises et néerlandaises." },
      { title: "IPTV Smarters Pro : favoris et contrôle parental", desc: "Créez votre propre liste de favoris avec vos chaînes les plus regardées. Configurez le contrôle parental pour certaines chaînes ou contenus." },
    ],
  },

  // ── Section 6: Why Us ───────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Pourquoi nous",
    title: "Voilà pourquoi nous fonctionnons le mieux avec IPTV Smarters Pro",
    subtitle: "Notre service est entièrement optimisé pour IPTV Smarters Pro.",
    reasons: [
      { title: "IPTV Smarters Pro : M3U & Xtream Codes pré-testés", desc: "Nous testons chaque lien M3U et chaque Xtream Code avant que vous ne les receviez. Garantie que cela fonctionne immédiatement dans IPTV Smarters Pro sur chaque appareil." },
      { title: "IPTV Smarters Pro : guides d’installation en français", desc: "Pas de vidéos YouTube en anglais ni de forums obsolètes. Nous proposons des guides pas à pas à jour, en français, avec des captures d’écran par appareil." },
      { title: "IPTV Smarters Pro : aide WhatsApp 24/7 pour l’installation", desc: "Cela ne marche pas ? Envoyez un message et notre équipe vous aide à distance pour l’installation d’IPTV Smarters Pro. Réponse en 5 minutes." },
    ],
  },

  // ── Section 7: How It Works ─────────────────────────────────────────────
  how: {
    eyebrow: "Installation en 3 étapes",
    title: "Voici comment installer IPTV Smarters Pro avec Abonnement Pour IPTV",
    subtitle: "Suivez ces 3 étapes et vous regardez des milliers de chaînes en 5 minutes.",
    steps: [
      { step: "01", title: "Téléchargez IPTV Smarters Pro", desc: "Rendez-vous dans le magasin d’applications de votre appareil (Samsung Smart Hub, LG Content Store, Google Play, App Store ou Amazon Appstore) et installez l’application officielle IPTV Smarters Pro." },
      { step: "02", title: "IPTV Smarters Pro : saisissez vos identifiants", desc: "Ouvrez l’application et choisissez « Login with Xtream Codes » ou « Load Your Playlist via M3U URL ». Saisissez les identifiants fournis exactement comme reçus par e-mail ou WhatsApp." },
      { step: "03", title: "IPTV Smarters Pro : commencez à streamer", desc: "Après le chargement de la playlist, toutes les chaînes, l’EPG et la bibliothèque VOD apparaissent. Choisissez une chaîne et commencez à regarder en qualité 4K." },
    ],
  },

  // ── Section 8: Device Compatibility ──────────────────────────────────────
  devices: {
    eyebrow: "Appareils pris en charge",
    title: "IPTV Smarters Pro fonctionne le mieux sur ces appareils",
    subtitle: "IPTV Smarters Pro est disponible pour la plupart des appareils modernes.",
    deviceGroups: [
      { name: "Smart TV", items: ["Samsung Smart TV (2017+)", "LG webOS (2018+)", "Android TV (Sony, Philips, TCL)", "Hisense VIDAA", "Panasonic"] },
      { name: "Appareils de streaming", items: ["Amazon Fire TV Stick 4K Max", "Google Chromecast with Google TV", "Nvidia Shield TV Pro", "Formuler Z11", "Dune HD", "MAG 524"] },
      { name: "Appareils mobiles", items: ["iPhone 12-16 (iOS 15+)", "iPad Pro/Air/Mini (iPadOS)", "Samsung Galaxy S23-25", "Google Pixel 7-9", "OnePlus 12/13", "Xiaomi 14T"] },
      { name: "Autres plateformes", items: ["PC Windows (via BlueStacks)", "Mac (via émulateur Android)", "Linux (via émulateur Android)", "IPTV Smarters PC Edition"] },
    ],
    ctaText: "Voir le guide d’installation complet par appareil",
  },

  // ── Section 9: Channels ─────────────────────────────────────────────────
  channels: {
    eyebrow: "Chaînes dans l’application",
    title: "Voici les chaînes que vous regardez via IPTV Smarters Pro",
    subtitle: "Un aperçu de l’offre qui apparaît dans l’application après la saisie de vos identifiants.",
    channelGroups: [
      { name: "Offre française & NL", items: ["Généralistes FR HD", "Cinéma FR HD", "Chaînes publiques NL HD", "Chaînes privées NL HD", "Chaînes sport HD", "Football HD", "Culture HD", "Comédie HD"] },
      { name: "Films & séries (VOD)", items: ["Dernières sorties ciné", "Originaux exclusifs", "Séries complètes", "Top 250 IMDb", "Documentaires", "Programmes jeunesse"] },
      { name: "Sport international", items: ["Sport britannique", "Sport à la demande", "Sport américain", "Football international", "Sport européen", "Sport africain", "Sport océanien"] },
      { name: "Actualités & information", items: ["Info internationale", "Info britannique", "Info française", "Actualités en continu", "Info européenne", "Actualités arabes"] },
    ],
  },

  // ── Section 10: Pricing ─────────────────────────────────────────────────
  pricing: {
    pillText: "Abonnements",
    title: "Démarrez avec IPTV Smarters Pro",
    subtitle: "Choisissez un abonnement et recevez immédiatement votre lien M3U et vos Xtream Codes pour IPTV Smarters Pro.",
  },

  // ── Section 11: Comparison ────────────────────────────────────────────────
  comparison: {
    eyebrow: "Configurer le M3U",
    title: "IPTV Smarters Pro face aux autres applications IPTV",
    subtitle: "Pourquoi IPTV Smarters Pro est le meilleur choix pour votre abonnement IPTV.",
    rows: [
      { feature: "Facilité d’utilisation", us: "Très simple", them: "Moyenne à difficile" },
      { feature: "Appareils pris en charge", us: "Smart TV, Fire Stick, iOS, Android", them: "Limité à 1-2 plateformes" },
      { feature: "Prise en charge M3U", us: "Oui, complète", them: "Variable" },
      { feature: "API Xtream Codes", us: "Oui", them: "Pas toujours" },
      { feature: "Intégration EPG", us: "Entièrement automatique", them: "Manuelle ou absente" },
      { feature: "Prise en charge VOD", us: "Oui, avec recherche", them: "Limitée" },
      { feature: "Multi-écrans", us: "Oui, illimité", them: "Limité à 1 écran" },
    ],
  },

  // ── Section 12: Testimonials ─────────────────────────────────────────────
  testimonials: {
    eyebrow: "Avis",
    title: "Ce que les utilisateurs disent d’IPTV Smarters Pro + Abonnement Pour IPTV",
    subtitle: "Des milliers d’utilisateurs installent l’application avec notre aide.",
  },

  // ── Section 13: Security & Reliability ────────────────────────────────────
  security: {
    eyebrow: "Assistance",
    title: "Utilisation sécurisée d’IPTV Smarters Pro",
    subtitle: "Nous veillons à la sécurité de vos données et de vos appareils.",
    items: [
      { title: "IPTV Smarters Pro : application officielle, pas d’APK", desc: "Téléchargez toujours IPTV Smarters Pro depuis le magasin officiel de votre appareil. Évitez les fichiers APK de sources inconnues qui peuvent contenir des logiciels malveillants." },
      { title: "IPTV Smarters Pro : liens M3U sécurisés", desc: "Votre lien M3U personnel est unique et ne doit pas être partagé. En cas d’activité suspecte, vous pouvez demander un nouveau lien à notre équipe support." },
      { title: "IPTV Smarters Pro : aucun mot de passe stocké", desc: "Vos identifiants sont uniquement stockés localement sur votre appareil. Nous ne stockons aucun mot de passe et ne partageons aucune donnée avec des tiers." },
      { title: "IPTV Smarters Pro : mises à jour automatiques", desc: "Gardez IPTV Smarters Pro à jour pour la meilleure sécurité et les dernières fonctionnalités. Les mises à jour s’installent automatiquement via le magasin d’applications." },
    ],
  },

  // ── Section 14: FAQ (exactly 8) ─────────────────────────────────────────
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes sur IPTV Smarters Pro",
    subtitle: "Les réponses aux questions les plus posées sur l’installation et l’utilisation.",
    faqs: [
      {
        question: "Qu’est-ce qu’IPTV Smarters Pro exactement ?",
        answer: "IPTV Smarters Pro est une application populaire qui permet de regarder l’IPTV sur différents appareils. L’application prend en charge les playlists M3U et l’API Xtream Codes. Elle est disponible pour Smart TV, Fire TV Stick, iOS, Android et d’autres plateformes."
      },
      {
        question: "Comment installer IPTV Smarters Pro sur ma Smart TV Samsung ?",
        answer: "Rendez-vous dans le Samsung Smart Hub, cherchez « IPTV Smarters Pro » dans le magasin d’applications et installez-la. Ouvrez l’application, choisissez « Login with Xtream Codes » et saisissez vos identifiants. Vos chaînes se chargent automatiquement avec le guide des programmes."
      },
      {
        question: "Quelle est la différence entre M3U et Xtream Codes ?",
        answer: "Le M3U est un lien de playlist contenant toutes vos chaînes. Vous collez l’URL dans l’application et les chaînes se chargent. Xtream Codes est une méthode API où vous saisissez un nom d’utilisateur, un mot de passe et une URL de serveur, pour une expérience plus complète avec EPG et VOD."
      },
      {
        question: "Pourquoi IPTV Smarters Pro ne fonctionne-t-il pas sur mon appareil ?",
        answer: "Cela peut venir d’un firmware obsolète, d’une mémoire insuffisante ou d’une version de système incompatible. Vérifiez que votre appareil prend en charge au moins Android 7.0 ou iOS 14. Pour les Smart TV, l’application doit être disponible dans le magasin officiel."
      },
      {
        question: "Comment ajouter mon abonnement IPTV à IPTV Smarters Pro ?",
        answer: "Ouvrez l’application, cliquez sur « Login » et choisissez « Xtream Codes API » ou « M3U URL ». Saisissez vos identifiants (URL du serveur, nom d’utilisateur, mot de passe ou lien M3U). Après le chargement, votre liste complète de chaînes apparaît avec l’EPG et la VOD."
      },
      {
        question: "Comment faire fonctionner le guide EPG dans IPTV Smarters Pro ?",
        answer: "L’EPG se charge automatiquement après la saisie de vos Xtream Codes ou de votre lien M3U. Si le guide n’apparaît pas, vérifiez que l’URL de l’EPG est correcte. Chez Abonnement Pour IPTV, vous recevez la bonne URL d’EPG dans le cadre de votre configuration."
      },
      {
        question: "Puis-je utiliser IPTV Smarters Pro sur plusieurs appareils à la fois ?",
        answer: "Oui, vous pouvez installer IPTV Smarters Pro sur tous vos appareils. Selon votre abonnement, vous pouvez streamer en même temps sur 1, 2, 3 ou 4 appareils. L’application ne synchronise pas vos favoris entre appareils."
      },
      {
        question: "Que faire si IPTV Smarters Pro continue de couper ?",
        answer: "Vérifiez d’abord votre connexion internet (au moins 25 Mbps pour la HD, 50 Mbps pour la 4K). Fermez les autres applications gourmandes en bande passante. Activez « Hardware Decoding » dans les réglages de l’application. Si le problème persiste, contactez notre équipe support."
      },
    ],
  },

  // ── Section 15: Internal Linking Hub ──────────────────────────────────────
  internalLinks: {
    eyebrow: "Plus de pages d’aide IPTV",
    title: "IPTV Smarters Pro : découvrez-en plus sur l’IPTV et nos services",
    subtitle: "Consultez nos autres pages pour une vue complète de notre offre.",
    links: [LINK.home, LINK.kopen, LINK.abonnement, LINK.aanbieder, LINK.nederland],
  },

  // ── Section 16: Final CTA ────────────────────────────────────────────────
  finalCta: {
    title: "Prêt à installer IPTV Smarters Pro ?",
    description: "Choisissez un abonnement, recevez immédiatement votre lien M3U et vos Xtream Codes, et streamez des milliers de chaînes en 5 minutes sur votre appareil préféré.",
  },
};

export default smartersPro;
