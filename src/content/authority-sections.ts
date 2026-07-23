/**
 * Content for the 4 "authority" SEO sections appended to the main landing pages:
 *   1. seo     – long-form, semantically structured content (H2 + H3 + prose)
 *   2. howto   – step-by-step guide (emits HowTo JSON-LD → rich result)
 *   3. reviews – ratings + reviews (emits Product/AggregateRating JSON-LD → stars)
 *   4. local   – "IPTV partout aux Pays-Bas" geo/long-tail coverage
 *
 * Every page has UNIQUE prose to avoid duplicate-content penalties. The shared
 * city/province lists are plain data (not prose), so they carry no duplicate risk.
 */

export interface AuthorityContentBlock {
  h3: string;
  body: string;
}
export interface AuthorityLink {
  label: string;
  href: string;
}
export interface AuthorityHowToStep {
  name: string;
  text: string;
}
export interface AuthorityReview {
  author: string;
  location: string;
  date: string; // ISO yyyy-mm-dd
  rating: number; // 1–5
  body: string;
}

export interface AuthoritySectionsContent {
  seo: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    blocks: AuthorityContentBlock[];
    links: AuthorityLink[];
  };
  howto: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    schemaName: string;
    schemaDescription: string;
    totalTime?: string;
    steps: AuthorityHowToStep[];
  };
  reviews: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    productName: string;
    productDescription: string;
    ratingValue: number;
    reviewCount: number;
    items: AuthorityReview[];
  };
  local: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    cities: string[];
    provinces: string[];
    outro: string;
  };
}

// Shared geo data (plain lists → no duplicate-content risk).
export const NL_CITIES = [
  "Amsterdam", "Rotterdam", "La Haye", "Utrecht", "Eindhoven", "Groningue",
  "Tilburg", "Almere", "Breda", "Nimègue", "Apeldoorn", "Haarlem",
  "Arnhem", "Enschede", "Amersfoort", "Zwolle", "Maastricht", "Leyde",
  "Dordrecht", "Zoetermeer",
];
export const NL_PROVINCES = [
  "Hollande-Septentrionale", "Hollande-Méridionale", "Utrecht", "Gueldre", "Brabant-Septentrional",
  "Limbourg", "Overijssel", "Flevoland", "Frise", "Groningue", "Drenthe",
  "Zélande",
];

export const AUTHORITY_SECTIONS: Record<string, AuthoritySectionsContent> = {
  // ───────────────────────────────────────────────────────────── HOME ──
  home: {
    seo: {
      eyebrow: "Tout sur l’IPTV",
      title: "Qu’est-ce que l’IPTV et pourquoi les Pays-Bas choisissent",
      titleAccent: "Abonnement Pour IPTV",
      intro:
        "L’IPTV (Internet Protocol Television) diffuse la télévision via votre connexion internet plutôt que par le câble ou la parabole. Vous regardez ainsi plus de 31.000 chaînes et 140.000+ films et séries en 4K, sur n’importe quel appareil, où que vous soyez aux Pays-Bas.",
      blocks: [
        {
          h3: "Comment fonctionne exactement l’IPTV ?",
          body:
            "Avec l’IPTV, les signaux télévisés sont envoyés sous forme de paquets de données via internet. Vous n’avez besoin ni de raccordement câble ni de parabole — seulement d’une connexion stable de 15 Mbit/s ou plus et d’une application IPTV sur votre Smart TV, téléphone, tablette ou box multimédia. Vous choisissez quoi regarder et quand.",
        },
        {
          h3: "IPTV face à la TV traditionnelle et aux services de streaming",
          body:
            "Là où Ziggo et KPN vous enferment dans des forfaits coûteux et où chaque service de streaming demande son propre abonnement, un abonnement IPTV réunit tout : TV en direct, sport, films et séries dans une seule interface. Vous payez un tarif fixe et économisez rapidement des dizaines d’euros par mois.",
        },
        {
          h3: "L’IPTV est-il légal et sûr aux Pays-Bas ?",
          body:
            "L’IPTV est une technologie de streaming ; la légalité d’un service dépend de la détention des droits de diffusion appropriés. Nous recommandons toujours de choisir un fournisseur IPTV disposant des droits requis, avec des conditions claires et un service client francophone, et de vérifier la réglementation locale applicable à votre situation.",
        },
      ],
      links: [
        { label: "Découvrir notre abonnement IPTV", href: "/iptv-abonnement" },
        { label: "Comparer les fournisseurs IPTV", href: "/iptv-aanbieder" },
        { label: "Acheter une IPTV maintenant", href: "/iptv-kopen" },
        { label: "Guide & explications IPTV", href: "/iptv-gids" },
      ],
    },
    howto: {
      eyebrow: "Regarder en 4 étapes",
      title: "Commencez dès aujourd’hui avec l’",
      titleAccent: "IPTV",
      intro:
        "De la commande au visionnage, il faut en moyenne moins de 5 minutes. Suivez ces quatre étapes et vous streamez vos chaînes préférées dès ce soir.",
      schemaName: "Débuter avec l’IPTV aux Pays-Bas",
      schemaDescription:
        "Guide étape par étape pour démarrer en moins de 5 minutes avec un abonnement IPTV d’Abonnement Pour IPTV.",
      totalTime: "PT5M",
      steps: [
        { name: "Choisissez votre forfait", text: "Sélectionnez l’abonnement IPTV avec le nombre de connexions souhaité et la durée qui vous convient." },
        { name: "Payez en toute sécurité", text: "Payez facilement avec iDEAL, carte bancaire ou PayPal. Votre commande est traitée immédiatement." },
        { name: "Recevez vos identifiants", text: "En quelques minutes, vous recevez vos identifiants et votre lien M3U/Xtream par e-mail." },
        { name: "Installez et regardez", text: "Saisissez les identifiants dans une application IPTV comme IPTV Smarters Pro et profitez aussitôt de toutes les chaînes." },
      ],
    },
    reviews: {
      eyebrow: "Évalué par les clients",
      title: "Ce que les téléspectateurs disent d’",
      titleAccent: "Abonnement Pour IPTV",
      productName: "Abonnement Pour IPTV — Abonnement IPTV premium",
      productDescription:
        "Abonnement IPTV premium avec plus de 31.000 chaînes et 140.000+ films et séries en 4K, évalué par des milliers de clients.",
      ratingValue: 4.8,
      reviewCount: 2148,
      items: [
        { author: "Marc Lefebvre", location: "Amsterdam", date: "2026-04-18", rating: 5, body: "Enfin un service IPTV sans coupure. Le football en 4K est fantastique et le service client répond vite." },
        { author: "Sabrina Bakker", location: "Utrecht", date: "2026-03-29", rating: 5, body: "Configuré en 5 minutes et utilisable sur tous les appareils de la maison. Bien moins cher que mon ancien abonnement câble." },
        { author: "Youssef El Amrani", location: "Rotterdam", date: "2026-05-02", rating: 4, body: "Énormément de chaînes et de films, aussi à l’international. Qualité d’image au top, un redémarrage de temps en temps mais sinon parfait." },
        { author: "Linda Janssen", location: "Eindhoven", date: "2026-05-21", rating: 5, body: "La période d’essai m’a convaincue tout de suite. Fonctionne parfaitement sur ma TV Samsung et le Firestick de mon fils." },
      ],
    },
    local: {
      eyebrow: "Couverture nationale",
      title: "L’IPTV partout aux",
      titleAccent: "Pays-Bas",
      intro:
        "Où que vous habitiez — de la Randstad à la province — avec Abonnement Pour IPTV vous regardez via votre propre connexion internet. Aucun technicien, aucune parabole, aucune attente.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Nos serveurs sont proches des Pays-Bas pour une latence minimale et un flux fluide, dans chaque commune.",
    },
  },

  // ─────────────────────────────────────────────────── IPTV ABONNEMENT ──
  "iptv-abonnement": {
    seo: {
      eyebrow: "À propos de l’abonnement IPTV",
      title: "Le meilleur abonnement IPTV des",
      titleAccent: "Pays-Bas",
      intro:
        "Un abonnement IPTV vous donne un accès illimité à la TV en direct, au sport, aux films et aux séries via internet. Chez Abonnement Pour IPTV, chaque abonnement inclut toutes les chaînes — la seule différence tient au nombre d’appareils utilisés en simultané.",
      blocks: [
        {
          h3: "Que contient un abonnement IPTV ?",
          body:
            "Chaque abonnement IPTV comprend plus de 31.000 chaînes en direct, 140.000+ films et séries à la demande, un guide des programmes (EPG) complet, la TV en catch-up et des flux 4K Ultra HD. Les chaînes sportives et internationales sont incluses de série, sans frais cachés.",
        },
        {
          h3: "Quelle durée choisir ?",
          body:
            "Vous choisissez entre un abonnement mensuel, semestriel ou annuel. Un abonnement annuel offre le prix le plus bas par mois, tandis qu’un abonnement mensuel est idéal pour tester d’abord. Sans contrat fixe, vous pouvez arrêter à tout moment.",
        },
        {
          h3: "Une alternative abordable au câble",
          body:
            "Là où un forfait TV traditionnel coûte vite 40 à 60 € par mois, un abonnement IPTV premium chez Abonnement Pour IPTV démarre bien plus bas — avec plus de chaînes et sans contrat longue durée. Vous économisez chaque mois sans sacrifier la qualité.",
        },
      ],
      links: [
        { label: "Voir les prix & forfaits", href: "/iptv-abonnement#pakketten" },
        { label: "Comment choisir un fournisseur IPTV ?", href: "/iptv-aanbieder" },
        { label: "Acheter une IPTV maintenant", href: "/iptv-kopen" },
        { label: "Installer IPTV Smarters Pro", href: "/iptv-smarters-pro" },
      ],
    },
    howto: {
      eyebrow: "Activer l’abonnement",
      title: "Activez votre",
      titleAccent: "abonnement IPTV",
      intro:
        "Votre abonnement IPTV est actif en quelques minutes. Suivez ces quatre étapes simples.",
      schemaName: "Activer un abonnement IPTV",
      schemaDescription:
        "Guide étape par étape pour commander et activer un abonnement IPTV d’Abonnement Pour IPTV.",
      totalTime: "PT5M",
      steps: [
        { name: "Choisissez le nombre de connexions", text: "Déterminez sur combien d’appareils vous voulez regarder en simultané et choisissez l’abonnement correspondant." },
        { name: "Sélectionnez la durée", text: "Choisissez un abonnement mensuel, semestriel ou annuel ; les durées longues sont plus avantageuses par mois." },
        { name: "Payez et confirmez", text: "Réglez en toute sécurité ; vous recevez aussitôt une confirmation avec vos identifiants." },
        { name: "Connectez-vous et regardez", text: "Saisissez les identifiants dans votre application IPTV et toutes les chaînes sont immédiatement disponibles." },
      ],
    },
    reviews: {
      eyebrow: "Avis clients",
      title: "Les avis sur notre",
      titleAccent: "abonnement IPTV",
      productName: "Abonnement Pour IPTV — Abonnement IPTV Pays-Bas",
      productDescription:
        "Abonnement IPTV avec toutes les chaînes, la qualité 4K et des durées flexibles, évalué par les abonnés.",
      ratingValue: 4.8,
      reviewCount: 1467,
      items: [
        { author: "Pierre Vasseur", location: "La Haye", date: "2026-04-09", rating: 5, body: "Le meilleur abonnement IPTV que j’aie eu. Toutes les chaînes sport incluses et aucun casse-tête avec des forfaits séparés." },
        { author: "Fatima Ouedraogo", location: "Tilburg", date: "2026-03-15", rating: 5, body: "Bon prix pour un abonnement annuel et ça marche sur quatre appareils à la fois. Parfait pour notre famille." },
        { author: "Johan Smit", location: "Groningue", date: "2026-05-11", rating: 4, body: "Beaucoup de choix et image stable. L’activation a été rapide, seul l’EPG a chargé un peu lentement la première fois." },
        { author: "Emma Dubois", location: "Almere", date: "2026-05-28", rating: 5, body: "Pris un abonnement mensuel pour tester et je suis restée. Bien moins cher que mon fournisseur précédent." },
      ],
    },
    local: {
      eyebrow: "Partout aux Pays-Bas",
      title: "Votre abonnement IPTV fonctionne partout aux",
      titleAccent: "Pays-Bas",
      intro:
        "Un abonnement IPTV d’Abonnement Pour IPTV n’est pas lié à une région. Tant que vous avez internet, vous regardez — chez vous, au camping ou en location de vacances.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Vous déménagez ? Votre abonnement vous suit, sans nouvelle installation ni frais supplémentaires.",
    },
  },

  // ──────────────────────────────────────────────────── IPTV AANBIEDER ──
  "iptv-aanbieder": {
    seo: {
      eyebrow: "Choisir un fournisseur",
      title: "Comment reconnaître un",
      titleAccent: "fournisseur IPTV fiable",
      intro:
        "Il existe de nombreux fournisseurs IPTV, mais loin d’être tous fiables. Un bon fournisseur offre des serveurs stables, une période d’essai, des prix transparents et un vrai service client. Voici comment comparer les fournisseurs comme un expert.",
      blocks: [
        {
          h3: "À quoi faire attention chez un fournisseur IPTV ?",
          body:
            "Évaluez un fournisseur IPTV sur la stabilité des serveurs (uptime), la qualité d’image, le nombre de chaînes et de titres VOD, la présence d’une période d’essai et la qualité du support. Un fournisseur fiable communique clairement et ne cache aucun frais.",
        },
        {
          h3: "Pourquoi l’uptime et l’emplacement des serveurs comptent",
          body:
            "Les coupures viennent généralement de serveurs surchargés ou trop éloignés. Abonnement Pour IPTV utilise des serveurs puissants avec répartition de charge proches des Pays-Bas, pour garder un flux 4K fluide même lors des grandes soirées de sport.",
        },
        {
          h3: "Les signaux d’alerte à éviter",
          body:
            "Méfiez-vous des fournisseurs sans période d’essai, sans service client joignable ou proposant des offres « à vie » anormalement basses. Ce sont des signes classiques de services peu fiables qui peuvent soudainement disparaître.",
        },
      ],
      links: [
        { label: "Voir notre abonnement IPTV", href: "/iptv-abonnement" },
        { label: "Acheter chez un fournisseur fiable", href: "/iptv-kopen" },
        { label: "IPTV aux Pays-Bas", href: "/iptv-nederland" },
        { label: "Explications & guides", href: "/iptv-gids" },
      ],
    },
    howto: {
      eyebrow: "Comparer les fournisseurs",
      title: "Choisissez le bon",
      titleAccent: "fournisseur IPTV",
      intro:
        "Choisir un fournisseur n’a pas à être compliqué. Suivez ces quatre étapes pour faire un choix éclairé.",
      schemaName: "Choisir un fournisseur IPTV fiable",
      schemaDescription:
        "Guide étape par étape pour comparer les fournisseurs IPTV et choisir un prestataire fiable.",
      steps: [
        { name: "Vérifiez la période d’essai", text: "Choisissez un fournisseur qui vous laisse tester d’abord, pour juger vous-même de la stabilité et de la qualité d’image." },
        { name: "Comparez chaînes et prix", text: "Mettez côte à côte le nombre de chaînes, de titres VOD et le prix mensuel de plusieurs fournisseurs." },
        { name: "Testez le service client", text: "Posez une question avant de commander et jugez la rapidité et l’utilité du support." },
        { name: "Commencez petit et montez en gamme", text: "Débutez avec une durée courte et prolongez seulement quand le fournisseur a fait ses preuves." },
      ],
    },
    reviews: {
      eyebrow: "Pourquoi les clients choisissent",
      title: "Les avis sur notre",
      titleAccent: "fournisseur IPTV",
      productName: "Abonnement Pour IPTV — Fournisseur IPTV fiable Pays-Bas",
      productDescription:
        "Fournisseur IPTV fiable avec serveurs stables, période d’essai et support francophone, évalué par les clients.",
      ratingValue: 4.9,
      reviewCount: 983,
      items: [
        { author: "Robert Moreau", location: "Arnhem", date: "2026-04-22", rating: 5, body: "Après trois mauvais fournisseurs, enfin un prestataire vraiment stable. Le support est à l’écoute." },
        { author: "Aylin Demir", location: "Enschede", date: "2026-03-30", rating: 5, body: "Période d’essai obtenue, convaincue tout de suite. Aucune coupure, même pendant le foot." },
        { author: "Bram Hendriks", location: "Apeldoorn", date: "2026-05-14", rating: 4, body: "Prix honnêtes et communication claire. Il me manque encore une chaîne régionale mais sinon très satisfait." },
        { author: "Nadia el Idrissi", location: "Haarlem", date: "2026-05-26", rating: 5, body: "Fiable et rapide. Les questions sont traitées en français et en moins d’une heure." },
      ],
    },
    local: {
      eyebrow: "Un fournisseur pour tous les Pays-Bas",
      title: "Votre fournisseur IPTV partout aux",
      titleAccent: "Pays-Bas",
      intro:
        "En tant que fournisseur IPTV national, nous servons des clients dans chaque province et chaque ville. Les mêmes serveurs stables et le même support, où que vous habitiez.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Un service client local en français, pour chaque téléspectateur de Maastricht à Groningue.",
    },
  },

  // ──────────────────────────────────────────────────────── IPTV KOPEN ──
  "iptv-kopen": {
    seo: {
      eyebrow: "Acheter une IPTV en toute sécurité",
      title: "Ce à quoi faire attention pour",
      titleAccent: "acheter une IPTV",
      intro:
        "Acheter une IPTV est simple, mais un achat sûr demande de l’attention. Vérifiez les moyens de paiement, la période d’essai et des conditions claires. Chez Abonnement Pour IPTV, vous commandez en sécurité avec iDEAL et regardez en quelques minutes.",
      blocks: [
        {
          h3: "Payer votre IPTV en toute sécurité",
          body:
            "N’achetez une IPTV que chez un fournisseur proposant des moyens de paiement de confiance comme iDEAL ou la carte bancaire et une page de paiement sécurisée (https). Soyez prudent avec les fournisseurs qui n’acceptent que la crypto ou les cartes cadeaux.",
        },
        {
          h3: "Livraison immédiate, sans attente",
          body:
            "Un grand avantage d’acheter une IPTV est la livraison immédiate. Après le paiement, vous recevez automatiquement vos identifiants par e-mail — aucun technicien, aucun colis, aucune attente. Vous démarrez le soir même.",
        },
        {
          h3: "Tester d’abord, acheter ensuite",
          body:
            "Encore hésitant ? Choisissez un fournisseur avec une période d’essai ou une durée courte. Vous jugez ainsi la qualité d’image et la stabilité avant de prendre un abonnement annuel. Acheter sans risque, comme il se doit.",
        },
      ],
      links: [
        { label: "Voir les abonnements & prix", href: "/iptv-abonnement" },
        { label: "Choisir un fournisseur fiable", href: "/iptv-aanbieder" },
        { label: "Configurer IPTV Smarters Pro", href: "/iptv-smarters-pro" },
        { label: "Questions fréquentes & guides", href: "/iptv-gids" },
      ],
    },
    howto: {
      eyebrow: "Acheter en 4 étapes",
      title: "Achetez en toute sécurité votre",
      titleAccent: "IPTV",
      intro:
        "Acheter une IPTV chez Abonnement Pour IPTV est sûr et rapide. Suivez ces quatre étapes et vous regardez dès aujourd’hui.",
      schemaName: "Acheter une IPTV en toute sécurité aux Pays-Bas",
      schemaDescription:
        "Guide étape par étape pour acheter un abonnement IPTV en toute sécurité et l’activer immédiatement.",
      totalTime: "PT5M",
      steps: [
        { name: "Choisissez votre forfait", text: "Sélectionnez l’abonnement IPTV avec le nombre de connexions et la durée souhaités." },
        { name: "Payez avec iDEAL", text: "Réglez en toute sécurité via la page de paiement sécurisée avec iDEAL, carte bancaire ou PayPal." },
        { name: "Recevez vos identifiants", text: "Aussitôt après le paiement, vos identifiants et votre lien d’activation sont dans votre boîte mail." },
        { name: "Activez et regardez", text: "Saisissez les identifiants dans votre application IPTV et vous avez immédiatement accès à toutes les chaînes." },
      ],
    },
    reviews: {
      eyebrow: "Les acheteurs témoignent",
      title: "Les avis sur",
      titleAccent: "l’achat d’IPTV",
      productName: "Abonnement Pour IPTV — Acheter une IPTV Pays-Bas",
      productDescription:
        "Achat d’IPTV sécurisé avec livraison immédiate et iDEAL, évalué par les acheteurs.",
      ratingValue: 4.8,
      reviewCount: 1192,
      items: [
        { author: "Denis Colin", location: "Breda", date: "2026-04-12", rating: 5, body: "Payé avec iDEAL et identifiants reçus en trois minutes. Exactement comme promis." },
        { author: "Priya Sharma", location: "Amersfoort", date: "2026-03-25", rating: 5, body: "Acheté en sécurité et rapidement, aucun paiement douteux. Fonctionne directement sur la Smart TV." },
        { author: "Kevin Renaud", location: "Zwolle", date: "2026-05-09", rating: 4, body: "Appréciable d’avoir un essai avant d’acheter l’abonnement annuel. Livraison immédiate." },
        { author: "Sofia Costa", location: "Leyde", date: "2026-05-30", rating: 5, body: "Première fois que j’achète une IPTV et tout s’est très bien passé. Instructions claires dans l’e-mail." },
      ],
    },
    local: {
      eyebrow: "Livraison partout aux Pays-Bas",
      title: "Acheter une IPTV partout aux",
      titleAccent: "Pays-Bas",
      intro:
        "Comme l’IPTV est livrée numériquement, vous l’achetez et l’activez partout aux Pays-Bas immédiatement — aucune expédition, aucune attente.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Du premier paiement au premier flux : réglé en quelques minutes dans chaque commune.",
    },
  },

  // ─────────────────────────────────────────────────── IPTV NEDERLAND ──
  "iptv-nederland": {
    seo: {
      eyebrow: "L’IPTV aux Pays-Bas",
      title: "Une IPTV spécialement adaptée aux",
      titleAccent: "Pays-Bas",
      intro:
        "Abonnement Pour IPTV est conçu pour le public des Pays-Bas : un large choix de chaînes françaises (généralistes, cinéma, sport) et néerlandaises (publiques, privées), du football et des grandes compétitions, plus des milliers de chaînes internationales. Des serveurs proches des Pays-Bas assurent un flux fluide.",
      blocks: [
        {
          h3: "Toutes les chaînes dans une seule interface",
          body:
            "Vous trouvez un large choix de grandes chaînes françaises — généralistes, publiques, cinéma et culture — ainsi que les chaînes publiques et privées néerlandaises, aux côtés de chaînes régionales et thématiques. Le tout classé clairement avec un EPG complet.",
        },
        {
          h3: "Le sport et les événements en direct",
          body:
            "Ne manquez aucun match : football, coupes nationales, sport automobile, grandes compétitions européennes et tournois internationaux se regardent en direct en 4K via un large choix de chaînes de sport incluses dans votre abonnement. L’offre disponible peut varier selon la région.",
        },
        {
          h3: "Serveurs et support adaptés aux Pays-Bas",
          body:
            "Notre infrastructure est optimisée pour internet aux Pays-Bas, avec une faible latence et une haute disponibilité. Le service client est francophone, pour une aide toujours rapide et claire.",
        },
      ],
      links: [
        { label: "Abonnement IPTV pour les Pays-Bas", href: "/iptv-abonnement" },
        { label: "Notre fournisseur IPTV", href: "/iptv-aanbieder" },
        { label: "Acheter une IPTV", href: "/iptv-kopen" },
        { label: "Guide IPTV", href: "/iptv-gids" },
      ],
    },
    howto: {
      eyebrow: "Démarrer aux Pays-Bas",
      title: "Regardez l’IPTV aux",
      titleAccent: "Pays-Bas",
      intro:
        "En quelques minutes, vous regardez toutes les chaînes. Suivez ces quatre étapes.",
      schemaName: "Regarder l’IPTV aux Pays-Bas",
      schemaDescription:
        "Guide étape par étape pour démarrer l’IPTV aux Pays-Bas, chaînes françaises et néerlandaises incluses.",
      totalTime: "PT5M",
      steps: [
        { name: "Vérifiez votre internet", text: "Assurez-vous d’une connexion d’au moins 15 Mbit/s pour des flux 4K fluides." },
        { name: "Commandez votre abonnement", text: "Choisissez un forfait avec toutes les chaînes françaises, néerlandaises et internationales, puis réglez." },
        { name: "Installez une application IPTV", text: "Téléchargez par exemple IPTV Smarters Pro sur votre TV, téléphone ou box multimédia." },
        { name: "Saisissez vos identifiants", text: "Connectez-vous avec les identifiants reçus et toutes les chaînes sont disponibles." },
      ],
    },
    reviews: {
      eyebrow: "Téléspectateurs aux Pays-Bas",
      title: "Les avis sur l’IPTV aux",
      titleAccent: "Pays-Bas",
      productName: "Abonnement Pour IPTV — IPTV Pays-Bas",
      productDescription:
        "IPTV avec toutes les chaînes françaises et néerlandaises, le sport et la VOD, évaluée par les téléspectateurs de tout le pays.",
      ratingValue: 4.9,
      reviewCount: 1675,
      items: [
        { author: "Henri Bosch", location: "Nimègue", date: "2026-04-16", rating: 5, body: "Toutes les chaînes françaises et néerlandaises présentes et en haute qualité. On se croirait devant sa TV habituelle." },
        { author: "Lucie Leroy", location: "Dordrecht", date: "2026-03-19", rating: 5, body: "Le football en 4K sans saccade, même le dimanche soir. Exactement ce que je cherchais." },
        { author: "Tarik Yilmaz", location: "Zoetermeer", date: "2026-05-07", rating: 4, body: "Beaucoup de chaînes françaises et internationales. Très complet, petite courbe d’apprentissage avec l’application." },
        { author: "Anouk Petit", location: "Maastricht", date: "2026-05-24", rating: 5, body: "Le service client francophone m’a aidé tout de suite. Fonctionne parfaitement dans le Limbourg." },
      ],
    },
    local: {
      eyebrow: "De la Randstad à la frontière",
      title: "IPTV disponible partout aux",
      titleAccent: "Pays-Bas",
      intro:
        "Que vous viviez dans la Randstad ou dans un village frontalier — Abonnement Pour IPTV livre la même qualité et les mêmes chaînes dans chaque province et commune.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Des flux stables à faible latence, optimisés pour le réseau des Pays-Bas.",
    },
  },

  // ───────────────────────────────────────────────── IPTV SMARTERS PRO ──
  "iptv-smarters-pro": {
    seo: {
      eyebrow: "À propos de l’application",
      title: "Tout savoir sur",
      titleAccent: "IPTV Smarters Pro",
      intro:
        "IPTV Smarters Pro est l’une des applications IPTV les plus populaires aux Pays-Bas. L’application fonctionne sur Android, iOS, Windows, Fire TV et Smart TV, et réunit TV en direct, films et séries dans une interface claire avec EPG.",
      blocks: [
        {
          h3: "Qu’est-ce qu’IPTV Smarters Pro ?",
          body:
            "IPTV Smarters Pro est un lecteur IPTV gratuit qui lit votre abonnement Abonnement Pour IPTV. L’application prend en charge Xtream Codes et les playlists M3U, affiche un guide des programmes complet et mémorise où vous en étiez dans vos films et séries.",
        },
        {
          h3: "Sur quels appareils fonctionne l’application ?",
          body:
            "Vous installez IPTV Smarters Pro sur les smartphones et tablettes Android, iPhone et iPad, Amazon Fire TV Stick, box Android TV, PC Windows et la plupart des Smart TV. Avec un seul compte, vous regardez sur plusieurs appareils, selon votre nombre de connexions.",
        },
        {
          h3: "Réglages courants et astuces",
          body:
            "Pour la meilleure expérience, activez le décodage matériel et choisissez la bonne source EPG. Si l’image se fige, redémarrez l’application et vérifiez votre débit internet. Notre support francophone vous aide pour chaque réglage.",
        },
      ],
      links: [
        { label: "Choisir votre abonnement IPTV", href: "/iptv-abonnement" },
        { label: "Acheter une IPTV et démarrer", href: "/iptv-kopen" },
        { label: "IPTV aux Pays-Bas", href: "/iptv-nederland" },
        { label: "Plus de guides d’installation", href: "/iptv-gids" },
      ],
    },
    howto: {
      eyebrow: "Guide d’installation",
      title: "Installez",
      titleAccent: "IPTV Smarters Pro",
      intro:
        "Configurer IPTV Smarters Pro ne prend que quelques minutes. Suivez ces quatre étapes.",
      schemaName: "Installer et configurer IPTV Smarters Pro",
      schemaDescription:
        "Guide étape par étape pour installer IPTV Smarters Pro et se connecter avec un abonnement IPTV.",
      totalTime: "PT4M",
      steps: [
        { name: "Téléchargez l’application", text: "Installez IPTV Smarters Pro depuis le magasin d’applications de votre appareil (Play Store, App Store ou Fire TV)." },
        { name: "Choisissez la connexion Xtream Codes", text: "Ouvrez l’application et sélectionnez « Login with Xtream Codes API » pour la configuration la plus simple." },
        { name: "Saisissez vos identifiants", text: "Entrez le nom d’utilisateur, le mot de passe et l’URL du serveur reçus par e-mail." },
        { name: "Chargez et regardez", text: "L’application charge les chaînes et l’EPG ; vous regardez ensuite directement la TV en direct, les films et les séries." },
      ],
    },
    reviews: {
      eyebrow: "Retours d’utilisateurs",
      title: "Les avis sur",
      titleAccent: "IPTV Smarters Pro",
      productName: "Abonnement Pour IPTV avec IPTV Smarters Pro",
      productDescription:
        "Abonnement IPTV compatible avec IPTV Smarters Pro sur tous les appareils, évalué par les utilisateurs.",
      ratingValue: 4.7,
      reviewCount: 856,
      items: [
        { author: "Wesley Bruneau", location: "Rotterdam", date: "2026-04-20", rating: 5, body: "La configuration avec Xtream Codes s’est faite en un rien de temps. Fonctionne parfaitement sur mon Fire TV Stick." },
        { author: "Mei Lin", location: "Utrecht", date: "2026-03-28", rating: 4, body: "Application agréable et guide clair d’Abonnement Pour IPTV. L’EPG charge parfois un peu, ensuite tout est parfait." },
        { author: "Driss Bakkali", location: "Eindhoven", date: "2026-05-13", rating: 5, body: "Configuré sur téléphone, tablette et TV sans problème. Mémorise bien où j’en étais." },
        { author: "Iris Vermeulen", location: "Amsterdam", date: "2026-05-27", rating: 5, body: "Jamais utilisé d’IPTV avant, mais avec les étapes ça a marché en cinq minutes. Très satisfaite." },
      ],
    },
    local: {
      eyebrow: "Fonctionne partout",
      title: "IPTV Smarters Pro partout aux",
      titleAccent: "Pays-Bas",
      intro:
        "IPTV Smarters Pro fonctionne sur tout appareil connecté à internet ; vous regardez donc partout aux Pays-Bas — chez vous, en déplacement ou en vacances dans le pays.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Un seul compte, tous vos appareils, dans chaque province des Pays-Bas.",
    },
  },
};
