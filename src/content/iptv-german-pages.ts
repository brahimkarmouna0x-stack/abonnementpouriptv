import { absoluteUrl, OG_IMAGE } from "@/lib/seo";

// ═════════════════════════════════════════════════════════════════════════════
//  PHASE 2 — RICH PAGE SCHEMA
//  ---------------------------------------------------------------------------
//  This is the new type system that the rebuilt dynamic route + PageRenderer
//  (Phase 4) and the section component library (Phase 6) consume. It is added
//  ALONGSIDE the legacy `IptvGermanPage`/`Vault*` types so the app keeps
//  compiling during the migration; the legacy types below are removed once the
//  route is switched over to `IPTV_GERMAN_PAGES` of type `IPTVPage[]`.
//
//  Design notes:
//   • `metaTitle` is the FINAL <title> string (keyword-first, brand included,
//     ≤60 chars) and is emitted via `title.absolute` to avoid the root layout's
//     `%s | IPTV Streaming` template double-suffixing the brand.
//   • URL-bearing fields (`canonicalUrl`, `ogImage`, hreflang values) are
//     absolute and built from `SITE.url` in `@/lib/seo`.
//   • `sections` is a discriminated union rendered by a switch in PageRenderer;
//     each `type` maps to one lazy-loaded section component.
// ═════════════════════════════════════════════════════════════════════════════

export type PageLanguage = "nl" | "en";

/** Search intent — drives the section mix and copy a page receives. */
export type PageIntent =
  | "general" // broad informational ("was ist iptv")
  | "guide" // how-to / informational deep-dive
  | "app" // player / app pages (smarters, tivimate, …)
  | "device" // boxes, smart TV, receivers
  | "subscription" // commercial: abos, prices, buying
  | "provider" // choosing/comparing providers
  | "legal" // legality, fines, risks
  | "playlist" // m3u / playlist / free
  | "quality" // 4K / bitrate / performance
  | "landing"; // high-intent commercial landing

/** schema.org type a page emits as JSON-LD (see Phase 4 `JsonLd`). */
export type StructuredDataType =
  | "FAQPage"
  | "Article"
  | "Product"
  | "BreadcrumbList"
  | "WebPage";

export type Breadcrumb = { label: string; href: string };

export type CTAButton = { label: string; href: string };

export type PageFaq = { question: string; answer: string };

export type InternalLink = {
  label: string;
  href: string;
  description?: string;
};

// ── Section payload sub-types ────────────────────────────────────────────────

/** A single feature card. `icon` is a lucide-react icon name. */
export type Feature = {
  icon?: string;
  title: string;
  description: string;
};

export type PricingTier = {
  name: string;
  price: string; // formatted incl. currency, e.g. "12,99 €"
  period?: string; // e.g. "/ Monat"
  description?: string;
  features: string[];
  cta: CTAButton;
  highlighted?: boolean; // "Beliebteste" tier
  badge?: string;
};

/** A comparison row. Each value lines up with `ComparisonSection.columns`. */
export type ComparisonRow = {
  label: string;
  values: (boolean | string)[];
};

export type DevicePlatform =
  | "android"
  | "ios"
  | "smart-tv"
  | "browser"
  | "box"
  | "windows"
  | "other";

export type DeviceCard = {
  name: string;
  icon?: string;
  platform: DevicePlatform;
  steps: number; // number of setup steps
  href?: string;
};

export type Step = {
  title: string;
  description: string;
};

export type Review = {
  author: string;
  country?: string; // label or emoji flag, e.g. "🇩🇪"
  rating: number; // 1–5
  text: string;
};

export type ChannelCategory = {
  name: string;
  count?: number;
  examples: string[];
};

// ── Discriminated union of renderable sections ───────────────────────────────
export type PageSection =
  | { type: "richText"; heading?: string; html: string }
  | { type: "features"; heading?: string; subheading?: string; items: Feature[] }
  | {
      type: "pricing";
      heading?: string;
      subheading?: string;
      tiers: PricingTier[];
    }
  | {
      type: "comparison";
      heading?: string;
      subheading?: string;
      columns: string[];
      rows: ComparisonRow[];
    }
  | {
      type: "devices";
      heading?: string;
      subheading?: string;
      list: DeviceCard[];
    }
  | { type: "howItWorks"; heading?: string; subheading?: string; steps: Step[] }
  | {
      type: "testimonials";
      heading?: string;
      subheading?: string;
      reviews: Review[];
    }
  | {
      type: "channelList";
      heading?: string;
      subheading?: string;
      categories: ChannelCategory[];
    }
  | { type: "faq"; heading?: string; items: PageFaq[] }
  | {
      type: "cta";
      heading: string;
      text?: string;
      cta: CTAButton;
      variant: "primary" | "secondary";
    };

export type PageSectionType = PageSection["type"];

export type HeroBlock = {
  headline: string; // H1 — contains the exact-match primary keyword
  subheadline: string;
  cta: CTAButton;
  badgeTags: string[]; // 3–4 trust signals, e.g. ["4K/8K", "7-Tage Test"]
  background?: string; // optional hero background image (absolute or /public)
};

/** The rebuilt page model. Replaces the legacy `IptvGermanPage` after Phase 4. */
export type IPTVPage = {
  slug: string;
  keyword: string; // primary keyword (used for search index + labels)
  lang: PageLanguage;
  intent: PageIntent;
  hreflang: { nl: string; en?: string };
  metaTitle: string; // final <title>, keyword-first, ≤60 chars
  metaDescription: string; // ≤155 chars, action verb + benefit + CTA
  canonicalUrl: string; // absolute
  ogImage: string; // absolute
  structuredData: StructuredDataType;
  breadcrumbs: Breadcrumb[];
  hero: HeroBlock;
  sections: PageSection[]; // ≥5 per page
  faq: PageFaq[]; // ≥5 per page
  internalLinks: InternalLink[]; // ≥4 per page
  updatedAt: string; // ISO date
};

// ═══════════════════════════ LEGACY TYPES (pre-migration) ═══════════════════
// Still consumed by the current route + VaultPageTemplate; removed in Phase 4.

export type VaultFaq = {
  question: string;
  answer: string;
};

export type VaultInternalLink = {
  label: string;
  href: string;
  description: string;
};

export type VaultSection = {
  heading: string;
  body: string;
  points: string[];
};

export type IptvGermanPage = {
  slug: string;
  keyword: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroHeading: string;
  introCopy: string;
  benefits: string[];
  sections: VaultSection[];
  faqs: VaultFaq[];
  internalLinks: VaultInternalLink[];
  language: "nl" | "en" | "fr" | "es" | "de";
  intent:
    | "general"
    | "netherlands"
    | "app"
    | "device"
    | "subscription"
    | "legal"
    | "playlist"
    | "quality"
    | "provider"
    | "adult";
  isCentered?: boolean;
  heroBg?: string;
};

const basePath = "/iptv-gids";

/**
 * Slugs that have been promoted to dedicated root-level landing pages. Any
 * internal link to one of these must point straight at the canonical root URL
 * so we never emit a 308 redirect hop (`/iptv-gids/x` → `/x`). External/stale
 * inbound links are still caught by the redirects in `next.config.ts`.
 */
export const PROMOTED_TO_ROOT: Record<string, string> = {
  "iptv-abonnement": "/iptv-abonnement",
  "iptv-smarters-pro": "/iptv-smarters-pro",
  "iptv-nederland": "/iptv-nederland",
  "iptv-kopen": "/iptv-kopen",
  "iptv-aanbieder": "/iptv-aanbieder",
};

/** Canonical in-app path for a vault slug (root URL for promoted slugs). */
export const iptvPath = (slug: string): string =>
  PROMOTED_TO_ROOT[slug] ?? `${basePath}/${slug}`;

export const IPTV_GERMAN_SLUGS = [
  "iptv",
  "iptv-ott-service",
  "iptv-service",
  "service-iptv",
  "meilleur-service-iptv",
  "iptv-services",
  "services-iptv",
  "iptv-smarters-pro",
  "abonnement-iptv",
  "iptv-abonnement",
  "iptv-boitier",
  "iptv-smart-player",
  "iptv-smarters",
  "boitier-iptv",
  "iptv-deutschland",
  "iptv-stream-player",
  "smart-iptv",
  "iptv-premium",
  "free-popular-iptv-playlist",
  "iptv-illegal",
  "iptv-pro",
  "iptv-smarter-pro",
  "iptv-smarters-pro-apk",
  "meilleur-iptv",
  "code-iptv",
  "france-iptv",
  "ip-smart-iptv",
  "iptv-smarters-player",
  "iptv-tv",
  "application-iptv",
  "code-iptv-gratuit-2025",
  "iptv-app",
  "iptv-application",
  "iptv-smarters-pro-gratuit",
  "smart-iptv-ip",
  "app-iptv",
  "code-downloader-iptv-gratuit-2025",
  "french-iptv",
  "iptv-gratuit",
  "iptv-smarter",
  "iptv-smarters-pro-android",
  "iptv-smarters-pro-windows",
  "iron-iptv",
  "setting-iptv",
  "xtream-iptv",
  "zen-iptv",
  "atlas-iptv",
  "comment-avoir-les-codes-iptv-gratuit",
  "telecharger-iptv-gratuit",
  "abonnement-iptv-12-mois-smart-tv",
  "atlas-pro-iptv",
  "decodeur-iptv-avec-code",
  "hot-iptv",
  "iptv-free-trial",
  "iptv-legal",
  "iptv-player",
  "lynk-iptv",
  "m3u-iptv",
  "meilleur-abonnement-iptv",
  "premium-iptv",
  "programme-tv-iptv",
  "pure-iptv",
  "set-iptv",
  "smarters-iptv-pro",
  "smartone-iptv",
  "xenon-iptv",
  "appli-iptv",
  "arcom-iptv",
  "code-iptv-smarters-pro-gratuit-2025",
  "ip-iptv",
  "iptv-4k",
  "iptv-laws",
  "iptv-prix",
  "iptv-smart-player-pro",
  "iptv-ss",
  "premium-iptv-tv",
  "programme-iptv",
  "smarter-iptv",
  "smarters-iptv",
  "test-iptv",
  "telecharger-iptv-smarters-pro-apk",
  "abonnement-iptv-france",
  "agence-iptv",
  "boitier-iptv-amazon",
  "box-iptv",
  "decodeur-iptv",
  "fournisseur-iptv",
  "iptv-amende",
  "iptv-atlas",
  "iptv-az",
  "iptv-box",
  "iptv-code",
  "iptv-gratuit-sans-code",
  "iptv-pas-cher",
  "iptv-smart",
  "iptv-smarter-player-pro",
  "iptv-smarters-lite",
  "iptv-test-gratuit",
  "iptv-with-4k",
  "king-iptv",
  "legality-of-iptv",
  "mario-iptv",
  "meilleur-application-iptv",
  "meilleurs-iptv",
  "net-iptv",
] as const;

type RawSlug = (typeof IPTV_GERMAN_SLUGS)[number];

const titleOverrides: Partial<Record<RawSlug, string>> = {
  iptv: "Guide IPTV pour un streaming stable et sûr",
  "iptv-illegal": "IPTV illégale : faits, risques et alternatives sûres",
  "iptv-amende": "Amendes IPTV aux Pays-Bas : ce qu’il faut savoir",
  "free-popular-iptv-playlist":
    "Utiliser une playlist IPTV en toute sécurité : streamer légalement et sans risque",
};

// French display keywords for slugs whose raw tokens are French/English.
// The URL slug stays untouched (legacy SEO); only the rendered label/title is
// translated so every visible string on the site reads as French.
const KEYWORD_DE: Partial<Record<string, string>> = {
  "iptv-ott-service": "Services IPTV OTT",
  "iptv-service": "Service IPTV premium",
  "service-iptv": "Service IPTV fiable",
  "meilleur-service-iptv": "Meilleur service IPTV Pays-Bas",
  "iptv-services": "Meilleurs services IPTV",
  "services-iptv": "Comparer les services IPTV",
  "iptv-boitier": "Acheter un boîtier IPTV",
  "boitier-iptv": "Meilleur boîtier IPTV",
  "boitier-iptv-amazon": "Boîtier IPTV Amazon",
  "box-iptv": "Box Android IPTV",
  "decodeur-iptv": "Décodeur IPTV",
  "decodeur-iptv-avec-code": "Décodeur IPTV avec code",
  "meilleur-iptv": "Meilleur fournisseur IPTV",
  "meilleurs-iptv": "Meilleurs services IPTV en 2025",
  "meilleur-abonnement-iptv": "Meilleur abonnement IPTV 2025",
  "meilleur-application-iptv": "Meilleure application IPTV pour Smart TV",
  "fournisseur-iptv": "Fournisseur IPTV Pays-Bas",
  "agence-iptv": "Agence IPTV premium",
  "france-iptv": "Offre IPTV France",
  "french-iptv": "Chaînes IPTV françaises",
  "abonnement-iptv-france": "Acheter un abonnement IPTV France",
  "iptv-gratuit": "IPTV essai gratuit",
  "iptv-gratuit-sans-code": "Essayer l’IPTV gratuitement",
  "iptv-test-gratuit": "Test IPTV 24 heures",
  "iptv-free-trial": "Essai gratuit IPTV Pays-Bas",
  "iptv-smarters-pro-gratuit": "Configurer IPTV Smarters Pro",
  "code-iptv-gratuit-2025": "Infos codes IPTV 2025",
  "code-iptv-smarters-pro-gratuit-2025": "Activation IPTV Smarters Pro",
  "code-downloader-iptv-gratuit-2025": "Codes téléchargeur IPTV",
  "comment-avoir-les-codes-iptv-gratuit": "Obtenir des codes IPTV légalement",
  "telecharger-iptv-gratuit": "Télécharger les applications IPTV",
  "telecharger-iptv-smarters-pro-apk": "Installation APK IPTV Smarters Pro",
  "iptv-prix": "Comparer les prix IPTV",
  "iptv-pas-cher": "Abonnement IPTV pas cher",
  "programme-tv-iptv": "Guide TV & EPG IPTV",
  "programme-iptv": "Aperçu des programmes IPTV",
  "application-iptv": "Meilleures applications IPTV",
  "iptv-application": "Meilleure application IPTV",
  "appli-iptv": "Installer une appli IPTV",
  "setting-iptv": "Configurer les réglages IPTV",
  "free-popular-iptv-playlist": "Playlist M3U IPTV populaire",
  "iptv-laws": "Législation IPTV aux Pays-Bas",
  "legality-of-iptv": "L’IPTV est-elle légale ?",
  "iptv-with-4k": "IPTV en 4K Ultra HD",
  "iptv-deutschland": "IPTV Pays-Bas premium",
};

const formatKeyword = (slug: string): string =>
  KEYWORD_DE[slug] ??
  slug
    .replace(/-/g, " ")
    .replace(/\biptv\b/gi, "IPTV")
    .replace(/\b4k\b/gi, "4K")
    .replace(/\bdeutschland\b/gi, "Pays-Bas")
    .replace(/\bnederland\b/gi, "Pays-Bas")
    .replace(/\bkpn\b/gi, "KPN")
    .replace(/\bcz\b/gi, "CZ")
    .replace(/\bss\b/gi, "SS")
    .replace(/\big\b/gi, "IG")
    .replace(/\bm3u\b/gi, "M3U")
    .replace(/\bandroid\b/gi, "Android")
    .replace(/\bwindows\b/gi, "Windows")
    .replace(/\breddit\b/gi, "Reddit")
    .replace(/\bmytvonline\b/gi, "MYTVOnline")
    .replace(/\bswiss\b/gi, "Swiss")
    .replace(/\bosterreich\b/gi, "Österreich");

const titleCase = (value: string) =>
  value.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

const detectLanguage = (slug: string): IptvGermanPage["language"] => {
  if (slug.includes("aplicacion")) return "es";
  if (slug.includes("appli")) return "fr";
  if (slug.includes("bestes") || slug.includes("bester") || slug.includes("deutschland") || slug.includes("german")) return "de";
  if (
    slug.includes("best-") ||
    slug.includes("top-rated") ||
    slug.includes("free")
  ) {
    return "en";
  }
  return "de";
};

const detectIntent = (slug: string): IptvGermanPage["intent"] => {
  if (
    slug.includes("illegaal") ||
    slug.includes("boete") ||
    slug.includes("illegal") ||
    slug.includes("amende") ||
    slug.includes("laws") ||
    slug.includes("legal")
  )
    return "legal";
  if (slug.includes("porn")) return "adult";
  if (
    slug.includes("playlist") ||
    slug.includes("m3u") ||
    slug.includes("gratis") ||
    slug.includes("gratuit") ||
    slug.includes("free")
  ) {
    return "playlist";
  }
  if (
    slug.includes("deutschland") ||
    slug.includes("german") ||
    slug.includes("nederland") ||
    slug.includes("dutch") ||
    slug.includes("kpn") ||
    slug.includes("nederlandse") ||
    slug.includes("france") ||
    slug.includes("french")
  ) {
    return "netherlands";
  }
  if (
    slug.includes("app") ||
    slug.includes("application") ||
    slug.includes("player") ||
    slug.includes("smarters") ||
    slug.includes("tivimate") ||
    slug.includes("smartone") ||
    slug.includes("smart-one") ||
    slug.includes("net-iptv") ||
    slug.includes("set-iptv") ||
    slug.includes("ss-iptv") ||
    slug.includes("flix") ||
    slug.includes("xtream") ||
    slug.includes("appli")
  ) {
    return "app";
  }
  if (
    slug.includes("box") ||
    slug.includes("kastje") ||
    slug.includes("amiko") ||
    slug.includes("boitier") ||
    slug.includes("decodeur")
  )
    return "device";
  if (slug.includes("4k")) return "quality";
  if (
    slug.includes("aanbieder") ||
    slug.includes("aanbieders") ||
    slug.includes("provider") ||
    slug.includes("suppliers") ||
    slug.includes("fournisseur") ||
    slug.includes("agence")
  ) {
    return "provider";
  }
  if (
    slug.includes("abonnement") ||
    slug.includes("abbonement") ||
    slug.includes("kopen") ||
    slug.includes("test") ||
    slug.includes("prix") ||
    slug.includes("pas-cher")
  ) {
    return "subscription";
  }
  return "general";
};

const languageAngle: Record<IptvGermanPage["language"], string> = {
  nl: "voor Nederlandstalige kijkers",
  en: "voor internationale kijkers",
  fr: "voor Nederlandstalige gebruikers",
  es: "voor Nederlandstalige gebruikers",
  de: "voor Nederlandstalige gebruikers",
};

const intentCopy: Record<
  IptvGermanPage["intent"],
  {
    label: string;
    promise: string;
    benefitSeed: string[];
    setup: string;
    safety: string;
  }
> = {
  general: {
    label: "Orientation IPTV",
    promise:
      "een heldere manier om live-tv, films en series via internet te begrijpen",
    benefitSeed: [
      "duidelijke kanaalstructuur",
      "stabiele weergave",
      "snelle start op meerdere apparaten",
    ],
    setup:
      "Begin met uw apparaat, kies een betrouwbare speler en zorg dat uw netwerk stabiel genoeg is voor HD of 4K.",
    safety:
      "Gebruik alleen bronnen waarvoor u toestemming heeft en vermijd onbekende lijsten die rechten of privacy kunnen schenden.",
  },
  netherlands: {
    label: "Meilleure IPTV Pays-Bas",
    promise:
      "een praktische gids voor lokale kanalen, regionale content en Nederlandstalige televisie",
    benefitSeed: [
      "focus op Nederlandse kanalen",
      "EPG in het Nederlands",
      "support afgestemd op lokale gewoonten",
    ],
    setup:
      "Let op Nederlandse kanaalgroepen, juiste tijdzones in de EPG en apps die goed werken op Smart-tv en Android TV.",
    safety:
      "Controleer altijd de herkomst van de content en kies transparante voorwaarden in plaats van anonieme beloften.",
  },
  app: {
    label: "Application et lecteur",
    promise:
      "een soepele ervaring met heldere installatie, EPG en playlists",
    benefitSeed: [
      "M3U- en Xtream-ondersteuning",
      "prettige navigatie",
      "compatibel met gangbare spelers",
    ],
    setup:
      "Installeer de speler uit een betrouwbare store, voer uw gegevens zorgvuldig in en test de zaptijd, EPG en ondertiteling.",
    safety:
      "Bewaar uw inloggegevens veilig en download apps alleen uit betrouwbare bronnen.",
  },
  device: {
    label: "Configuration d’appareil",
    promise: "een handige oriëntatie voor boxen, ontvangers en tv-toestellen",
    benefitSeed: [
      "geoptimaliseerd voor de afstandsbediening",
      "4K-compatibele hardware",
      "stabiele kabel- of wifi-verbinding",
    ],
    setup:
      "Werk de firmware bij, gebruik indien mogelijk ethernet en kies een lichte speler die past bij de processor van uw apparaat.",
    safety:
      "Vermijd voorgeïnstalleerde boxen met obscure lijsten; dit kan gevaarlijk zijn en juridische risico's met zich meebrengen.",
  },
  subscription: {
    label: "Choix d’abonnement",
    promise:
      "een praktische manier om pakketten, proefperiodes en verwachtingen te vergelijken",
    benefitSeed: [
      "duidelijke looptijd",
      "geen verborgen voorwaarden",
      "hulp bij de activering",
    ],
    setup:
      "Vergelijk pakketlooptijd, gelijktijdige verbindingen, proefmogelijkheden en support voordat u betaalt.",
    safety:
      "Kies aanbieders die transparant zijn over voorwaarden, contactmogelijkheden en verantwoord gebruik.",
  },
  legal: {
    label: "Cadre juridique",
    promise: "neutrale uitleg over risico's, rechten en verantwoord streamen",
    benefitSeed: [
      "feitelijke uitleg",
      "geen illegale instructies",
      "focus op een veilige keuze",
    ],
    setup:
      "Controleer of een dienst de contentrechten bezit, lees de voorwaarden en wees voorzichtig met extreem goedkope aanbiedingen.",
    safety:
      "Deze pagina bevat algemene informatie en moedigt geen onbevoegde toegang tot kanalen of streams aan.",
  },
  playlist: {
    label: "Sécurité des playlists",
    promise:
      "veilige informatie over M3U-lijsten zonder gehackte streams of dubieuze downloads",
    benefitSeed: [
      "uitleg over playlist-formaten",
      "privacyvriendelijke controle",
      "geen illegale streaminglinks",
    ],
    setup:
      "Gebruik M3U alleen als formaat voor legitieme bronnen en test lijsten in een speler zonder persoonlijke gegevens te delen.",
    safety:
      "Wij publiceren geen gekraakte playlists en raden af om onbekende streaminglinks te openen.",
  },
  quality: {
    label: "Streaming 4K",
    promise: "tips over beeldkwaliteit, bitrate en netwerkstabiliteit",
    benefitSeed: [
      "focus op 4K en Full HD",
      "minder buffering",
      "realistische snelheidsverwachtingen",
    ],
    setup:
      "Gebruik een snelle verbinding, geschikte HDMI-kabels en een speler met hardware-decodering.",
    safety:
      "Maak kwaliteit niet tot enige criterium; betrouwbaarheid, rechten en support blijven belangrijk.",
  },
  provider: {
    label: "Orientation fournisseur",
    promise:
      "een evenwichtige aanpak voor de keuze van een aanbieder, zonder vooringenomenheid of marketing",
    benefitSeed: [
      "neutrale vergelijking",
      "servicecontrole",
      "transparantie van voorwaarden",
    ],
    setup:
      "Controleer de betrouwbaarheid van de aanbieder, contactmogelijkheden, beschikbaarheid van support en klantbeoordelingen voordat u zich abonneert.",
    safety:
      "Wees voorzichtig met aanbieders zonder bedrijfsinformatie, contactkanaal of duidelijke servicevoorwaarden.",
  },
  adult: {
    label: "Contenu pour adultes",
    promise:
      "privacyvriendelijke informatie over filters, leeftijdsinstellingen en verantwoord kijken",
    benefitSeed: [
      "kinderslot",
      "privacy-instellingen",
      "bewuste kanaalkeuze",
    ],
    setup:
      "Controleer of uw speler profielen, pincodebeveiliging en kanaalblokkering ondersteunt.",
    safety:
      "Zorg dat de content legaal beschikbaar is en blokkeer categorieën voor volwassenen voor minderjarigen.",
  },
};

const buildMetaDescription = (
  keyword: string,
  intent: IptvGermanPage["intent"],
  index: number,
) => {
  const copy = intentCopy[intent];
  return `${keyword} : ${copy.label.toLowerCase()} avec des explications pratiques sur l’installation, la sécurité, la compatibilité et la qualité d’image. Guide Abonnement Pour IPTV ${index + 1}.`;
};

const createFaqs = (
  keyword: string,
  intent: IptvGermanPage["intent"],
  _language: IptvGermanPage["language"],
): VaultFaq[] => {
  const copy = intentCopy[intent];
  const localized =
    "De installatie hangt af van uw app, apparaat en de bron van de content.";

  return [
    {
      question: `Waar moet ik op letten bij ${keyword}?`,
      answer: `${copy.setup} Controleer ook de support, updates en of de dienst past bij uw dagelijkse kijkgewoonten.`,
    },
    {
      question: `Is ${keyword} geschikt voor 4K-streaming?`,
      answer: `Ja, zolang uw apparaat, speler en internetverbinding dit ondersteunen. Voor 4K adviseren wij een stabiele verbinding en bij voorkeur ethernet voor vaste tv-installaties.`,
    },
    {
      question: `Hoe gebruik ik ${keyword} veilig?`,
      answer: `${copy.safety} ${localized}`,
    },
  ];
};

const relatedSlugsFor = (
  slug: string,
  intent: IptvGermanPage["intent"],
) => {
  const preferredByIntent: Record<IptvGermanPage["intent"], RawSlug[]> = {
    general: ["iptv", "meilleur-iptv", "abonnement-iptv", "iptv-abonnement"],
    netherlands: ["france-iptv", "french-iptv", "meilleur-iptv", "agence-iptv"],
    app: [
      "iptv-smarters",
      "iptv-smarters-pro",
      "iptv-player",
      "meilleur-application-iptv",
    ],
    device: ["iptv-box", "boitier-iptv", "box-iptv", "decodeur-iptv"],
    subscription: [
      "iptv-abonnement",
      "abonnement-iptv",
      "iptv-prix",
      "test-iptv",
    ],
    legal: ["iptv-illegal", "iptv-amende", "iptv", "fournisseur-iptv"],
    playlist: [
      "m3u-iptv",
      "iptv-gratuit",
      "free-popular-iptv-playlist",
      "iptv-player",
    ],
    quality: ["iptv-4k", "iptv-with-4k", "meilleur-iptv", "iptv-premium"],
    provider: [
      "fournisseur-iptv",
      "agence-iptv",
      "iptv-atlas",
      "meilleur-iptv",
    ],
    adult: ["iptv-app", "smart-iptv", "iptv-player", "iptv"],
  };

  return preferredByIntent[intent]
    .filter((relatedSlug) => relatedSlug !== slug)
    .slice(0, 4);
};

const createPage = (
  slug: RawSlug,
  index: number,
): Omit<IptvGermanPage, "internalLinks"> => {
  const keyword = formatKeyword(slug);
  const readableKeyword = titleCase(keyword);
  const language = detectLanguage(slug);
  const intent = detectIntent(slug);
  const copy = intentCopy[intent];
  const title =
    titleOverrides[slug] ?? `${readableKeyword} : guide pratique Abonnement Pour IPTV`;
  const metaTitle = `${title} | Abonnement Pour IPTV`;
  const heroHeading =
    slug === "iptv"
      ? "L’IPTV sans devinettes : choisir clairement, regarder stable"
      : `${readableKeyword} avec l’approche pragmatique d’Abonnement Pour IPTV`;

  return {
    slug,
    keyword,
    title,
    metaTitle,
    metaDescription: buildMetaDescription(keyword, intent, index),
    heroHeading,
    language,
    intent,
    introCopy: `${readableKeyword} vraagt om meer dan alleen een zoekterm. Deze pagina helpt u bij ${copy.promise}, met bijzondere aandacht voor prestaties, apparaatkeuze, privacy en verantwoord gebruik ${languageAngle[language]}.`,
    benefits: copy.benefitSeed.map(
      (benefit, benefitIndex) =>
        `${benefit} voor ${keyword} ${benefitIndex + 1}`,
    ),
    sections: [
      {
        heading: `${readableKeyword} in de praktijk`,
        body: `Bij ${keyword} draait alles om de combinatie van contentbron, speler, apparaat en netwerk. IPTV Streaming ziet dit als een complete kijkervaring, zodat u niet alleen start, maar ook begrijpt waarom het vloeiend of instabiel loopt.`,
        points: [
          "Controleer de compatibiliteit voordat u een pakket of app kiest.",
          "Gebruik een heldere EPG en logische kanaalgroepen.",
          "Test de kwaliteit op het apparaat waarop u daadwerkelijk gaat kijken.",
        ],
      },
      {
        heading: `Installatie-checklist voor ${readableKeyword}`,
        body: copy.setup,
        points: [
          "Noteer welke app, tv-box of Smart-tv u gebruikt.",
          "Controleer uw internetsnelheid en wifi-dekking op de kijkplek.",
          "Bewaar accountgegevens en playlist op een veilige plek.",
        ],
      },
      {
        heading: `Veilig en verantwoord gebruik van ${readableKeyword}`,
        body: copy.safety,
        points: [
          "Vermijd onbekende downloads, gekraakte apps en anonieme lijsten.",
          "Deel geen persoonlijke gegevens met dubieuze aanbieders.",
          "Kies bronnen met duidelijke voorwaarden en toegankelijke support.",
        ],
      },
    ],
    faqs: createFaqs(keyword, intent, language),
  };
};

const pagesWithoutLinks = IPTV_GERMAN_SLUGS.map(createPage);

export const IPTV_GERMAN_PAGES: IptvGermanPage[] =
  pagesWithoutLinks.map((page) => {
    const isAbonnement =
      page.slug === "iptv-abonnement" || page.slug === "abonnement-iptv";

    return {
      ...page,
      heroHeading: isAbonnement
        ? "IPTV aux Pays-Bas : redécouvrez la télévision"
        : page.heroHeading,
      metaTitle: isAbonnement
        ? "Abonnement IPTV Pays-Bas – streaming en direct, chaînes françaises & néerlandaises, 4K/8K, VOD | Abonnement Pour IPTV"
        : page.metaTitle,
      metaDescription: isAbonnement
        ? "Abonnement & streaming IPTV aux Pays-Bas avec 31.000+ chaînes et 140.000+ films & séries en 4K/8K. Activation immédiate, serveurs stables, tous les appareils pris en charge et abonnements IPTV premium pour les Pays-Bas et la Belgique."
        : page.metaDescription,
      heroBg: isAbonnement ? "/images/abonnement-bg.webp" : undefined,
      internalLinks: relatedSlugsFor(page.slug, page.intent).map(
        (relatedSlug) => {
          const related = pagesWithoutLinks.find(
            (candidate) => candidate.slug === relatedSlug,
          );
          const label = related?.keyword ?? formatKeyword(relatedSlug);

          return {
            label,
            href: iptvPath(relatedSlug),
            description: `Lees meer over ${label} in de IPTV Streaming kennisbank.`,
          };
        },
      ),
    };
  });

export const IPTV_GERMAN_PAGE_MAP = new Map(
  IPTV_GERMAN_PAGES.map((page) => [page.slug, page]),
);

export const getIptvGermanPage = (slug: string) =>
  IPTV_GERMAN_PAGE_MAP.get(slug);

export const getIptvGermanPath = (slug: string) => iptvPath(slug);

// ═════════════════════════════════════════════════════════════════════════════
//  PHASE 3 — RICH CONTENT ENGINE  (emits IPTVPage[] for all 105 slugs)
//  ---------------------------------------------------------------------------
//  Every page gets ≥5 discriminated-union sections, ≥5 FAQs and ≥4 internal
//  links. Content is differentiated by search intent (no near-duplicate copy).
//  Exported under V2 names; Phase 4 switches the route over, after which the
//  legacy block above is removed and these become canonical.
// ═════════════════════════════════════════════════════════════════════════════

const UPDATED_AT = "2026-05-31";
// Primary CTA target across all vault pages — points at the root money page
// directly (no /iptv-gids redirect hop).
const ORDER_HREF = iptvPath("iptv-abonnement");
const OG = OG_IMAGE.url;

/** Truncate to a hard max length, appending an ellipsis at a word boundary. */
const clamp = (value: string, max: number): string => {
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
};

// ── Intent detection (German-market focused; fixes the legacy FR heuristics) ──
const detectIntentV2 = (slug: string): PageIntent => {
  const has = (...keys: string[]) => keys.some((k) => slug.includes(k));
  if (has("illegal", "amende", "laws", "legal", "arcom", "strafe", "abmahn"))
    return "legal";
  if (has("meilleur", "meilleurs", "beste", "bester", "fournisseur", "agence", "anbieter", "provider", "atlas", "king", "mario", "lynk", "iron", "zen", "xenon", "pure"))
    return "provider";
  if (has("playlist", "m3u", "gratuit", "gratis", "kostenlos", "code", "telecharger", "downloader", "free"))
    return "playlist";
  if (has("4k", "8k", "uhd"))
    return "quality";
  if (has("boitier", "decodeur", "box", "kastje", "receiver", "stick", "mag"))
    return "device";
  if (has("smarters", "smarter", "smart-player", "smart-iptv", "tivimate", "smartone", "smart-one", "net-iptv", "set-iptv", "ss-iptv", "iptv-ss", "flix", "xtream", "player", "application", "appli", "app", "smart"))
    return "app";
  if (has("abonnement", "abbonement", "kaufen", "kopen", "prix", "pas-cher", "premium", "test", "trial", "12-mois"))
    return "subscription";
  if (has("deutschland", "german", "germany", "france", "french", "swiss", "osterreich"))
    return "landing";
  if (has("programme", "setting", "comment", "was-ist", "guide"))
    return "guide";
  return "general";
};

// ── Shared content blocks (reused across pages) ──────────────────────────────
const PRICING_TIERS: PricingTier[] = [
  {
    name: "1 mois",
    price: "12,99 €",
    period: "/ mois",
    description: "Flexible pour essayer",
    features: [
      "31.000+ chaînes en direct",
      "140.000+ films & séries",
      "Full HD & 4K",
      "1 appareil à la fois",
      "Service client 24/7",
    ],
    cta: { label: "Commander", href: ORDER_HREF },
  },
  {
    name: "3 mois",
    price: "29,99 €",
    period: "/ 3 mois",
    description: "Meilleur rapport qualité-prix",
    features: [
      "Tout le forfait mensuel",
      "Streaming 4K / 8K",
      "2 appareils à la fois",
      "Serveurs anti-coupure",
      "Accès VOD complet",
    ],
    cta: { label: "Forfait le plus populaire", href: ORDER_HREF },
    highlighted: true,
    badge: "Le plus populaire",
  },
  {
    name: "12 mois",
    price: "79,99 €",
    period: "/ an",
    description: "Seulement 6,66 € par mois",
    features: [
      "Tout le forfait 3 mois",
      "Jusqu’à 5 appareils",
      "Service client prioritaire",
      "Mises à jour gratuites",
      "Sans contrat",
    ],
    cta: { label: "Prendre le forfait annuel", href: ORDER_HREF },
  },
];

const COMPARISON_COLUMNS = ["Abonnement Pour IPTV", "Autres fournisseurs", "Câble & Sat"];
const COMPARISON_ROWS: ComparisonRow[] = [
  { label: "Chaînes en direct", values: ["31.000+", "quelques milliers", "100–300"] },
  { label: "Films & séries (VOD)", values: ["140.000+", "limité", false] },
  { label: "Qualité 4K / 8K", values: [true, "en partie", false] },
  { label: "Appareils simultanés", values: ["jusqu’à 5", "1–2", "1"] },
  { label: "Contrat", values: ["aucun", "souvent 24 mois", "12–24 mois"] },
  { label: "Essai gratuit", values: [true, false, false] },
  { label: "Prix par mois à partir de", values: ["6,66 €", "15–30 €", "dès 40 €"] },
  { label: "Service client 24/7", values: [true, "variable", "Ligne téléphonique"] },
];

const DEVICE_CARDS: DeviceCard[] = [
  { name: "Amazon Fire TV Stick", platform: "box", steps: 4, icon: "Tv" },
  { name: "Android TV & Box", platform: "android", steps: 4, icon: "MonitorSmartphone" },
  { name: "Smart TV Samsung & LG", platform: "smart-tv", steps: 5, icon: "Tv" },
  { name: "iPhone & iPad", platform: "ios", steps: 4, icon: "Smartphone" },
  { name: "MAG Box", platform: "box", steps: 3, icon: "Box" },
  { name: "Windows PC", platform: "windows", steps: 3, icon: "Monitor" },
  { name: "Apple TV", platform: "box", steps: 4, icon: "Tv" },
  { name: "Webbrowser", platform: "browser", steps: 2, icon: "Globe" },
];

const TESTIMONIAL_REVIEWS: Review[] = [
  { author: "Julien M.", country: "🇳🇱", rating: 5, text: "Enfin plus de coupures. La Ligue 1 passe en 4K de façon totalement fluide – l’installation sur la Fire TV Stick a pris 5 minutes." },
  { author: "Camille L.", country: "🇳🇱", rating: 5, text: "Un choix immense de films et de séries, plus un service client qui répond vraiment en quelques minutes. Je recommande vivement." },
  { author: "Thomas V.", country: "🇧🇪", rating: 4, text: "Très stable et des prix honnêtes sans contrat. L’essai gratuit m’a convaincu – j’utilise maintenant le forfait annuel." },
  { author: "Sophie K.", country: "🇳🇱", rating: 5, text: "Fonctionne en même temps sur Smart TV, téléphone et tablette. L’EPG est bien en français et les chaînes sont parfaitement classées." },
];

const CHANNEL_CATEGORIES: ChannelCategory[] = [
  { name: "Sport", count: 1200, examples: ["BeIN Sports", "Canal+ Sport", "Ligue 1", "Ligue des Champions"] },
  { name: "Films & séries", count: 140000, examples: ["Blockbusters", "Coffrets", "Nouveautés", "Classiques"] },
  { name: "Actualités", count: 800, examples: ["TF1", "France 24", "BFM TV", "BBC"] },
  { name: "Enfants", count: 500, examples: ["Gulli", "Disney", "Nickelodeon", "Cartoon Network"] },
  { name: "International", count: 20000, examples: ["🇹🇷 Türkçe", "🇬🇧 UK", "🇮🇹 IT", "🇪🇸 ES"] },
  { name: "4K / UHD", count: 600, examples: ["4K Live", "UHD VOD", "HDR", "8K Demo"] },
];

const HOW_STEPS: Step[] = [
  { title: "Choisir un forfait", description: "Choisissez la durée qui convient (1, 3 ou 12 mois) – totalement sans contrat." },
  { title: "Recevoir les identifiants", description: "Aussitôt après votre commande, vous recevez automatiquement par e-mail vos identifiants ou vos données M3U/Xtream." },
  { title: "Installer l’application", description: "Installez un lecteur compatible sur votre Smart TV, Fire TV Stick, smartphone ou PC." },
  { title: "Se connecter & streamer", description: "Saisissez les identifiants, l’EPG se charge automatiquement – et vous streamez aussitôt jusqu’en 4K." },
];

// ── Per-intent profile (label, hero copy, feature cards, deep-dive text) ──────
type IntentProfile = {
  label: string;
  headline: (kw: string) => string;
  subheadline: string;
  badgeTags: string[];
  ctaLabel: string;
  structuredData: StructuredDataType;
  features: Feature[];
  intro: (kw: string) => string;
  deepDive: (kw: string) => { heading: string; html: string };
  metaDescription: (kw: string) => string;
  extraFaqs: (kw: string) => PageFaq[];
};

const F = (icon: string, title: string, description: string): Feature => ({ icon, title, description });

const INTENT_PROFILE: Record<PageIntent, IntentProfile> = {
  general: {
    label: "Les bases de l’IPTV",
    headline: (kw) => `${kw} expliqué simplement`,
    subheadline: "TV en direct, films et séries via internet – simple, stable et jusqu’en 4K/8K.",
    badgeTags: ["Expliqué clairement", "Pratique", "À jour 2026"],
    ctaLabel: "Voir les forfaits",
    structuredData: "Article",
    features: [
      F("Tv", "31.000+ chaînes en direct", "Offre complète de chaînes françaises et néerlandaises plus des programmes internationaux au même endroit."),
      F("Film", "140.000+ titres VOD", "Films et séries à la demande – toujours mettre en pause, reprendre ou recommencer."),
      F("Wifi", "Stable & fluide", "Des serveurs anti-coupure optimisés assurent une image fiable sans saccades."),
      F("MonitorSmartphone", "Tous les appareils", "Smart TV, Fire TV Stick, smartphone, tablette, box ou PC – un seul accès pour tout."),
    ],
    intro: (kw) =>
      `<p><strong>${kw}</strong> désigne la télévision via internet : au lieu du câble, du satellite ou de l’antenne, les chaînes et contenus sont transmis sous forme de flux de données. Cela permet d’énormes bibliothèques de chaînes et de VOD, le visionnage en différé et l’utilisation sur presque tous les appareils.</p><p>Ce guide explique clairement comment fonctionne ${kw}, ce qui compte pour la qualité et la sécurité, et comment être prêt à regarder en quelques minutes.</p>`,
    deepDive: (kw) => ({
      heading: `Ce qui compte vraiment pour ${kw}`,
      html: `<p>Trois facteurs déterminent une bonne expérience : la <strong>source</strong> du contenu, le <strong>lecteur</strong> et votre <strong>réseau</strong>. Une source fiable avec un EPG bien entretenu, un lecteur léger et compatible et une connexion stable (idéalement en LAN) assurent ensemble une image fluide – même en 4K.</p>`,
    }),
    metaDescription: (kw) =>
      `Qu’est-ce que ${kw} ? Expliqué clairement : 31.000+ chaînes, 140.000+ films & séries, 4K/8K, tous les appareils. Découvrez Abonnement Pour IPTV et essayez 7 jours.`,
    extraFaqs: (kw) => [
      { question: "Quelle est la différence entre l’IPTV et la télévision classique ?", answer: `Avec ${kw}, le contenu est transmis par internet au lieu du câble, du satellite ou de l’antenne. Cela permet des bibliothèques de chaînes et de VOD bien plus larges, le visionnage en différé et l’utilisation sur plusieurs appareils à la fois.` },
      { question: `Ai-je besoin de matériel spécial pour ${kw} ?`, answer: "Non, un appareil existant comme une Fire TV Stick, une Smart TV ou un smartphone suffit généralement. Une connexion internet stable est plus importante qu’un matériel coûteux." },
    ],
  },
  guide: {
    label: "Guide IPTV",
    headline: (kw) => `${kw} : le guide complet`,
    subheadline: "Tout ce qu’il vous faut pour un démarrage facile – clair et pratique.",
    badgeTags: ["Pas à pas", "Pratique", "À jour 2026"],
    ctaLabel: "Commencer",
    structuredData: "Article",
    features: [
      F("ListChecks", "Étapes claires", "De l’installation à la première chaîne – expliqué sans jargon."),
      F("Settings", "Réglages optimaux", "Configurer correctement le buffer, l’EPG, les sous-titres et la qualité d’image."),
      F("ShieldCheck", "En toute sécurité", "À quoi faire attention pour streamer de façon fiable et légale."),
      F("Headphones", "Aide en cas de problème", "Les erreurs courantes et leurs solutions rapides en un coup d’œil."),
    ],
    intro: (kw) =>
      `<p>Ce guide vous accompagne pas à pas dans <strong>${kw}</strong> – du choix du bon lecteur, à l’installation avec M3U ou Xtream Codes, jusqu’au réglage fin de la qualité d’image et de l’EPG.</p>`,
    deepDive: (kw) => ({
      heading: `Éviter les erreurs courantes avec ${kw}`,
      html: `<p>La plupart des problèmes viennent d’un wifi instable, de mauvais réglages de buffer ou de sources peu fiables. Utilisez le LAN quand c’est possible, gardez l’application à jour et choisissez un fournisseur aux conditions transparentes avec support.</p>`,
    }),
    metaDescription: (kw) =>
      `Configurer ${kw} pas à pas – avec checklist, conseils par appareil et recommandations de sécurité. Lisez, démarrez avec Abonnement Pour IPTV et essayez 7 jours.`,
    extraFaqs: (kw) => [
      { question: `Combien de temps dure l’installation de ${kw} ?`, answer: "Généralement quelques minutes seulement. Après réception de vos identifiants, vous les saisissez dans votre lecteur, l’EPG se charge automatiquement et vous pouvez streamer aussitôt." },
      { question: "Que faire si une chaîne ne se charge pas ?", answer: "Vérifiez votre connexion internet, redémarrez l’application et videz éventuellement le cache. Si le problème persiste, le support 24/7 d’Abonnement Pour IPTV vous aide rapidement." },
    ],
  },
  app: {
    label: "Application & lecteur",
    headline: (kw) => `Configurer & utiliser ${kw} au mieux`,
    subheadline: "Installation, EPG et playlists sans frustration – compatible avec tous les appareils courants.",
    badgeTags: ["Installation simple", "M3U & Xtream", "Tous les appareils", "Support 24/7"],
    ctaLabel: "Obtenir l’accès",
    structuredData: "Article",
    features: [
      F("Download", "M3U & Xtream", "Prise en charge complète des playlists M3U et des Xtream Codes – configuration rapide."),
      F("CalendarClock", "EPG soigné", "Guide des programmes en français avec les bons fuseaux horaires et les logos."),
      F("PlayCircle", "Zapping fluide", "Temps de changement courts et affichage stable grâce à des serveurs optimisés."),
      F("MonitorSmartphone", "Sur tous les appareils", "Configurez une fois, utilisez sur Smart TV, box, téléphone et PC."),
    ],
    intro: (kw) =>
      `<p><strong>${kw}</strong> est un lecteur populaire pour lire du contenu IPTV. Ce guide montre comment installer ${kw}, le connecter avec M3U ou Xtream Codes et régler au mieux l’image, l’EPG et les sous-titres.</p>`,
    deepDive: (kw) => ({
      heading: `Configurer correctement ${kw}`,
      html: `<p>Saisissez soigneusement vos identifiants (serveur, nom d’utilisateur, mot de passe ou URL M3U). Activez le décodage matériel, adaptez la taille du buffer à votre réseau et chargez l’EPG pour un aperçu complet des programmes.</p>`,
    }),
    metaDescription: (kw) =>
      `Installer & configurer ${kw} : M3U/Xtream, EPG et tous les appareils. Guide d’Abonnement Pour IPTV – démarrez et essayez 7 jours sans risque.`,
    extraFaqs: (kw) => [
      { question: `Comment configurer ${kw} avec M3U ou Xtream ?`, answer: "Ouvrez l’application, choisissez « Ajouter une playlist » et saisissez l’URL M3U ou vos Xtream Codes (serveur, nom d’utilisateur, mot de passe). L’EPG se charge ensuite automatiquement." },
      { question: `Pourquoi ${kw} coupe-t-il parfois ?`, answer: "Les causes fréquentes sont les variations du wifi, un appareil surchargé ou un buffer trop petit. Utilisez le LAN, fermez les applications en arrière-plan et augmentez la taille du buffer dans les réglages." },
    ],
  },
  device: {
    label: "Appareils & installation",
    headline: (kw) => `${kw} : configuré en quelques minutes`,
    subheadline: "Voici comment faire fonctionner votre appareil en quelques étapes – stable et dans la meilleure qualité.",
    badgeTags: ["Installation simple", "Tous les appareils", "Compatible 4K", "Support 24/7"],
    ctaLabel: "Obtenir l’accès",
    structuredData: "Article",
    features: [
      F("Box", "Plug & play", "Compatible avec Fire TV Stick, MAG, box Android et Smart TV."),
      F("Wifi", "Stable via LAN", "Conseil ethernet pour une 4K sans saccade sur les installations fixes."),
      F("Cpu", "Décodage matériel", "Un affichage fluide adapté aux performances de votre appareil."),
      F("RefreshCw", "Toujours à jour", "Les mises à jour firmware et application gardent l’affichage rapide et sûr."),
    ],
    intro: (kw) =>
      `<p>Avec <strong>${kw}</strong>, votre téléviseur devient un véritable centre de streaming. Nous montrons quels réglages assurent une image fluide et comment configurer l’appareil en quelques étapes.</p>`,
    deepDive: (kw) => ({
      heading: `Réglages optimaux pour ${kw}`,
      html: `<p>Mettez d’abord le firmware à jour, connectez l’appareil en ethernet si possible et choisissez un lecteur léger. Activez le décodage matériel et réglez la résolution selon votre téléviseur.</p>`,
    }),
    metaDescription: (kw) =>
      `Configurer ${kw} en quelques minutes : guide pas à pas, astuces & support. Streamez maintenant en 4K stable avec Abonnement Pour IPTV.`,
    extraFaqs: (kw) => [
      { question: `Quels réglages sont optimaux pour ${kw} ?`, answer: "Mettez le firmware à jour, utilisez l’ethernet si possible, activez le décodage matériel et choisissez un lecteur léger adapté aux performances de votre appareil." },
      { question: `Ai-je besoin d’un internet rapide pour ${kw} ?`, answer: "Pour la Full HD, environ 16 Mbit/s suffisent ; pour la 4K, nous conseillons 25 Mbit/s ou plus. Le plus déterminant est une connexion stable à faible latence – le LAN est préférable au wifi." },
    ],
  },
  subscription: {
    label: "Abonnement & prix",
    headline: (kw) => `${kw} – forfaits, prix & essai`,
    subheadline: "Des forfaits transparents sans contrat – avec activation immédiate et essai gratuit.",
    badgeTags: ["Dès 6,66 €/mois", "Essai gratuit", "Sans contrat", "Actif immédiatement"],
    ctaLabel: "Essayer gratuitement",
    structuredData: "Product",
    features: [
      F("CreditCard", "Prix honnêtes", "Des forfaits clairs dès 6,66 €/mois – sans frais cachés ni engagement."),
      F("Zap", "Actif immédiatement", "Activation généralement en quelques minutes après la commande."),
      F("ShieldCheck", "Essai gratuit", "Testez tranquillement la stabilité, les chaînes et la qualité d’image avant de choisir."),
      F("Server", "Serveurs premium", "Une infrastructure anti-coupure pour une image fluide en heure de pointe."),
    ],
    intro: (kw) =>
      `<p>Pour <strong>${kw}</strong>, tout compte : la durée, le nombre d’appareils simultanés, la qualité d’image, la stabilité et le support. Abonnement Pour IPTV propose des forfaits transparents sans contrat et avec activation immédiate.</p>`,
    deepDive: (kw) => ({
      heading: `${kw} : bien comparer`,
      html: `<p>Ne regardez pas seulement le prix, mais le nombre de chaînes et de titres VOD, les connexions simultanées, la qualité des serveurs et la disponibilité du support. Une période d’essai est le meilleur moyen d’évaluer la qualité avant l’achat.</p>`,
    }),
    metaDescription: () =>
      `Abonnement IPTV dès 6,66 € : 31.000+ chaînes, 140.000+ VOD, 4K/8K, sans contrat. Choisissez un forfait, activez immédiatement et essayez 7 jours.`,
    extraFaqs: (kw) => [
      { question: `${kw} implique-t-il un contrat ?`, answer: "Non. Vous choisissez des durées flexibles (1, 3 ou 12 mois) sans reconduction automatique ni préavis." },
      { question: `Puis-je d’abord essayer ${kw} ?`, answer: "Oui, un essai gratuit est possible pour tester tranquillement la stabilité, les chaînes et la qualité d’image avant de choisir." },
      { question: "En combien de temps mon accès est-il activé ?", answer: "L’activation est généralement immédiate, soit en quelques minutes après le paiement – les identifiants arrivent automatiquement par e-mail." },
    ],
  },
  provider: {
    label: "Comparatif de fournisseurs",
    headline: (kw) => `${kw} comparé`,
    subheadline: "Un regard neutre sur les chaînes, les prix, la qualité et le service – pour bien choisir.",
    badgeTags: ["Comparaison neutre", "Transparent", "Essai gratuit"],
    ctaLabel: "Essayer Abonnement Pour IPTV",
    structuredData: "Article",
    features: [
      F("Scale", "Comparaison neutre", "Chaînes, prix, qualité et support factuellement mis côte à côte."),
      F("BadgeCheck", "Vérifier la fiabilité", "Conditions transparentes, support joignable et vrais avis."),
      F("Wallet", "Conditions honnêtes", "Des prix clairs sans promesses douteuses « à vie »."),
      F("Star", "Qualité prouvée", "Des serveurs stables et une offre soignée plutôt que des promesses publicitaires vides."),
    ],
    intro: (kw) =>
      `<p>Dans la recherche de <strong>${kw}</strong>, une comparaison lucide est payante. Nous montrons quels critères comptent vraiment et à quoi reconnaître un service fiable – sans discours marketing.</p>`,
    deepDive: (kw) => ({
      heading: `${kw} : à quoi faire attention`,
      html: `<p>Les fournisseurs fiables affichent des prix transparents, offrent un support joignable et une période d’essai, et ne font pas de promesses irréalistes. Méfiez-vous des offres « à vie » extrêmement bon marché sans informations d’entreprise ni contact.</p>`,
    }),
    metaDescription: (kw) =>
      `${kw} : comparé de façon neutre – chaînes, prix, qualité & support. Trouvez le bon fournisseur et essayez Abonnement Pour IPTV 7 jours.`,
    extraFaqs: () => [
      { question: "À quoi reconnaît-on un fournisseur IPTV fiable ?", answer: "Regardez les prix transparents, le support joignable, des conditions claires, une période d’essai et de vrais avis clients. Méfiez-vous des offres « à vie » extrêmement bon marché." },
      { question: "Combien coûte un bon service IPTV ?", answer: "Les services fiables se situent généralement entre 7 et 13 € par mois, avec des réductions sur les durées plus longues. Les offres anormalement bon marché sont souvent instables ou juridiquement problématiques." },
    ],
  },
  legal: {
    label: "Cadre juridique",
    headline: (kw) => `${kw} : qu’est-ce qui est autorisé ?`,
    subheadline: "Une orientation factuelle sur la loi et les risques – plus des alternatives sûres et légales.",
    badgeTags: ["Factuel & neutre", "Alternatives légales", "Vie privée"],
    ctaLabel: "Voir l’alternative légale",
    structuredData: "Article",
    features: [
      F("Scale", "Clarté juridique", "L’IPTV en tant que technologie est légale – ce qui compte, c’est la licence de la source."),
      F("ShieldAlert", "Connaître les risques", "Mises en demeure et amendes ne menacent que pour des flux clairement illégaux."),
      F("Lock", "Vie privée", "Pas d’applications douteuses, aucun partage de données personnelles."),
      F("CheckCircle2", "Choix sûr", "Des services licenciés et transparents plutôt que des offres anonymes."),
    ],
    intro: (kw) =>
      `<p>Autour du thème <strong>${kw}</strong> règne beaucoup d’incertitude. Important : la technologie IPTV elle-même est parfaitement légale. La légalité d’une offre dépend uniquement du fait que le fournisseur possède les licences nécessaires pour le contenu diffusé.</p>`,
    deepDive: () => ({
      heading: "Streamer légalement – en toute sécurité",
      html: `<p>Choisissez des services aux conditions transparentes, avec informations d’entreprise et support joignable. Les offres extrêmement bon marché avec des milliers de chaînes premium pour quelques euros sont un signal d’alarme. En cas de doute : préférez un fournisseur fiable et licencié.</p>`,
    }),
    metaDescription: (kw) =>
      `${kw} : informations factuelles sur la loi, les risques & les alternatives sûres aux Pays-Bas. Informez-vous et streamez légalement avec Abonnement Pour IPTV.`,
    extraFaqs: (kw) => [
      { question: `${kw} est-il légal aux Pays-Bas ?`, answer: "L’IPTV en tant que technologie est légale. Ce qui compte, c’est la source : seuls les fournisseurs disposant des licences nécessaires sont légaux. Nous déconseillons expressément les flux piratés ou anonymes." },
      { question: "Risque-t-on des amendes avec une IPTV illégale ?", answer: "L’utilisation de flux clairement illégaux peut exposer à des mises en demeure et des amendes. Choisissez des services transparents et licenciés pour rester du bon côté." },
    ],
  },
  playlist: {
    label: "Playlists & M3U",
    headline: (kw) => `Utiliser ${kw} en toute sécurité`,
    subheadline: "Bien comprendre les playlists et les utiliser en sécurité – sans téléchargements ni liens douteux.",
    badgeTags: ["Sûr & fiable", "M3U / Xtream", "Pas de liens douteux"],
    ctaLabel: "Voir une source sûre",
    structuredData: "Article",
    features: [
      F("FileCode", "M3U & Xtream", "Explication claire des formats de playlist et de leur installation."),
      F("Lock", "Respectueux de la vie privée", "Aucun partage de données personnelles, pas de téléchargements douteux."),
      F("ShieldCheck", "Sources fiables", "À quoi faire attention pour éviter les logiciels malveillants et les tracas."),
      F("PlayCircle", "Utilisable aussitôt", "Testez les listes directement dans le lecteur – rapide et simple."),
    ],
    intro: (kw) =>
      `<p>Une <strong>${kw}</strong> n’est finalement qu’un format (le plus souvent M3U ou Xtream) qui regroupe des chaînes et des flux. Ce guide explique comment fonctionnent les playlists et comment les utiliser de façon sûre et fiable.</p>`,
    deepDive: () => ({
      heading: "Attention aux listes gratuites",
      html: `<p>Les listes gratuites de sources inconnues sont souvent obsolètes, instables ou juridiquement problématiques et peuvent contenir des logiciels malveillants. Plus sûr : un service licencié avec sa propre offre soignée et un support.</p>`,
    }),
    metaDescription: (kw) =>
      `Comprendre & utiliser ${kw} en sécurité – sans liens douteux. Configurer correctement M3U/Xtream. Lisez et streamez en sécurité avec Abonnement Pour IPTV.`,
    extraFaqs: (kw) => [
      { question: `Les ${kw} gratuites sont-elles sûres ?`, answer: "Les listes gratuites de sources inconnues sont souvent instables, obsolètes ou juridiquement problématiques et peuvent contenir des logiciels malveillants. Plus sûr : un service licencié avec une offre soignée." },
      { question: "Comment ajouter une playlist M3U au lecteur ?", answer: "Dans votre lecteur, choisissez « Ajouter une playlist », saisissez l’URL M3U et attendez le chargement des chaînes et de l’EPG. Avec les Xtream Codes, saisissez plutôt le serveur, le nom d’utilisateur et le mot de passe." },
    ],
  },
  quality: {
    label: "Qualité d’image & 4K",
    headline: (kw) => `${kw} en 4K & 8K`,
    subheadline: "Une image ultra-nette sans coupure – avec les bons réglages pour la 4K et la 8K.",
    badgeTags: ["4K / 8K", "Anti-coupure", "Débit élevé"],
    ctaLabel: "Streamer en 4K",
    structuredData: "Article",
    features: [
      F("Sparkles", "Image brillante", "Des flux 4K et 8K natifs à haut débit pour une netteté maximale."),
      F("Gauge", "Peu de coupures", "Des serveurs optimisés et de bons réglages réduisent les saccades."),
      F("Wifi", "Conseils réseau", "Voici comment régler le wifi et le LAN pour un streaming haut de gamme stable."),
      F("Cpu", "Matériel adapté", "Des appareils avec décodage matériel pour un affichage UHD sans saccade."),
    ],
    intro: (kw) =>
      `<p>Pour <strong>${kw}</strong>, tout est question d’équilibre entre bande passante, matériel et source. Nous montrons quelles valeurs il vous faut et comment éviter les coupures.</p>`,
    deepDive: () => ({
      heading: "Bande passante, débit & stabilité",
      html: `<p>À titre indicatif : environ 16 Mbit/s pour la Full HD, 25 Mbit/s pour la 4K et davantage pour la 8K. Plus important que la vitesse brute : une connexion stable à faible latence. Pour les installations TV fixes, l’ethernet est le meilleur choix.</p>`,
    }),
    metaDescription: (kw) =>
      `${kw} : streamer ultra-net sans coupure – régler débit, matériel & réseau. Démarrez avec Abonnement Pour IPTV en 4K/8K.`,
    extraFaqs: (kw) => [
      { question: `Quelle vitesse internet me faut-il pour ${kw} ?`, answer: "À titre indicatif : env. 16 Mbit/s pour la Full HD, 25 Mbit/s pour la 4K et davantage pour la 8K. Plus important que la vitesse brute : une connexion stable à faible latence." },
      { question: "Pourquoi y a-t-il des coupures malgré un internet rapide ?", answer: "Souvent, cela vient des variations du wifi, d’un appareil surchargé ou d’un buffer trop petit. Utilisez le LAN, activez le décodage matériel et augmentez la taille du buffer." },
    ],
  },
  landing: {
    label: "IPTV Premium",
    headline: (kw) => `${kw} : streaming premium sans limite`,
    subheadline: "31.000+ chaînes, 140.000+ films & séries, 4K/8K – sur tous les appareils, sans contrat.",
    badgeTags: ["31.000+ chaînes", "4K / 8K", "Essai gratuit", "Sans contrat"],
    ctaLabel: "Essayer 7 jours",
    structuredData: "Product",
    features: [
      F("Tv", "31.000+ chaînes", "Offre complète de chaînes françaises et néerlandaises plus des programmes internationaux."),
      F("Film", "140.000+ VOD", "Une immense bibliothèque de films et séries à la demande, toujours disponible."),
      F("Sparkles", "4K / 8K", "Une image ultra-nette grâce au haut débit et aux serveurs premium."),
      F("MonitorSmartphone", "Tous les appareils", "Smart TV, Fire TV Stick, téléphone, tablette, box et PC – un seul accès."),
    ],
    intro: (kw) =>
      `<p><strong>${kw}</strong> incarne le streaming premium sans compromis : un choix immense de chaînes et de VOD, une qualité 4K/8K brillante et des serveurs stables – le tout sans contrat et avec activation immédiate.</p>`,
    deepDive: () => ({
      heading: "Pourquoi Abonnement Pour IPTV ?",
      html: `<p>Nous combinons une offre soignée avec une infrastructure anti-coupure, un EPG en français et un support rapide. Grâce à l’essai gratuit, vous vous convainquez de la qualité avant de choisir.</p>`,
    }),
    metaDescription: (kw) =>
      `${kw} : IPTV premium avec 31.000+ chaînes, 140.000+ films & séries en 4K/8K. Sans contrat. Essayez 7 jours !`,
    extraFaqs: () => [
      { question: "Qu’est-ce qui rend Abonnement Pour IPTV meilleur que les autres ?", answer: "Une offre soignée avec 31.000+ chaînes, des serveurs anti-coupure, un EPG en français, des prix honnêtes sans contrat et un essai gratuit pour tout tester sans risque." },
      { question: "Y a-t-il un contrat ou une période d’essai ?", answer: "Il n’y a aucun contrat – vous choisissez des durées flexibles. Un essai gratuit permet de tester au préalable la stabilité, les chaînes et la qualité d’image." },
    ],
  },
};

// ── Why Choose Us — trust-signal features per intent ─────────────────────────
const WHY_CHOOSE_US_FEATURES: Record<PageIntent, Feature[]> = {
  general: [
    F("BadgeCheck", "Des années d’expérience", "Actifs depuis des années sur le marché de l’IPTV avec des milliers de clients satisfaits aux Pays-Bas et en Belgique."),
    F("Eye", "Fonctionnement transparent", "Aucun frais caché, des informations claires et des conditions honnêtes – de A à Z."),
    F("Server", "Serveurs premium", "Une infrastructure anti-coupure pour une expérience stable, 24/7."),
    F("Headphones", "Support personnalisé", "Notre service client est disponible 24/7 – rapide, aimable et en français."),
  ],
  guide: [
    F("BookOpen", "Expertise", "Des années d’expérience réunies dans des guides clairs et pratiques, sans jargon."),
    F("ListChecks", "Pas à pas", "Des explications claires, adaptées aux débutants, avec le souci du détail."),
    F("RefreshCw", "Toujours à jour", "Des informations actualisées sur les dernières applications, appareils et techniques."),
    F("Wrench", "Résolution de problèmes", "Les erreurs courantes et leurs solutions directement applicables en un aperçu."),
  ],
  app: [
    F("Download", "Installation simple", "Prêt en 5 minutes avec des instructions claires pour chaque application et lecteur."),
    F("AppWindow", "Tous les lecteurs pris en charge", "M3U, Xtream Codes – compatible avec Smarters Pro, TiviMate, XCIPTV et plus."),
    F("RotateCcw", "Mises à jour régulières", "Toujours les dernières fonctions, performances et mises à jour de sécurité."),
    F("Navigation", "Facile à utiliser", "EPG en français, navigation intuitive et groupes de chaînes logiques."),
  ],
  device: [
    F("MonitorSmartphone", "La compatibilité la plus large", "Fire TV Stick, Smart TV, MAG, Android TV, Apple TV – tout est pris en charge."),
    F("Zap", "Optimisé", "Décodage matériel pour un affichage 4K fluide, adapté à votre appareil."),
    F("Settings", "Facile à configurer", "Un guide pas à pas pour chaque plateforme – aucune connaissance technique requise."),
    F("Wifi", "LAN et wifi", "Streaming stable via ethernet ou conseils wifi optimaux pour les installations sans fil."),
  ],
  subscription: [
    F("BadgeEuro", "Meilleur rapport qualité-prix", "IPTV premium dès seulement 6,66 € par mois, sans frais cachés."),
    F("Zap", "Activation immédiate", "Accès direct après votre commande – aucun frais d’installation, aucun tracas."),
    F("Gift", "Période d’essai gratuite", "Testez 7 jours sans risque avant de vous décider."),
    F("FileX", "Sans contrat", "Des durées flexibles sans reconduction automatique ni préavis."),
  ],
  provider: [
    F("Star", "Fiabilité prouvée", "Des milliers de clients nous évaluent avec une moyenne de 4,9 étoiles."),
    F("Scale", "Comparé honnêtement", "Pas de discours marketing, mais des informations factuelles pour comparer les fournisseurs."),
    F("ShieldCheck", "Service garanti", "Satisfait ou remboursé sous 30 jours – votre satisfaction avant tout."),
    F("MessageCircle", "Toujours joignable", "Via WhatsApp, e-mail et téléphone – disponible 24/7 en français."),
  ],
  legal: [
    F("Scale", "Entièrement légal", "Nous travaillons uniquement avec du contenu licencié et des sources transparentes."),
    F("Lock", "La vie privée d’abord", "Vos données sont en sécurité et ne sont jamais partagées avec des tiers."),
    F("ShieldCheck", "Sans risque", "Aucune mise en demeure ni amende – vous choisissez un service légal et sûr."),
    F("Lightbulb", "Conseils clairs", "Des informations honnêtes sur les droits, les risques et le streaming responsable."),
  ],
  playlist: [
    F("FileCheck", "Listes fiables", "Des playlists M3U et Xtream stables sans liens morts ni logiciels malveillants."),
    F("RefreshCw", "Toujours à jour", "Les playlists sont régulièrement rafraîchies pour une expérience optimale."),
    F("ShieldCheck", "Utilisation sûre", "Pas de sources douteuses, aucun script caché, aucun risque pour votre vie privée."),
    F("MessageCircle", "Support rapide", "De l’aide pour installer votre playlist dans tout lecteur courant."),
  ],
  quality: [
    F("Sparkles", "Image ultra-nette", "Des flux 4K et 8K natifs à haut débit pour une netteté maximale."),
    F("Gauge", "Coupures minimales", "Des serveurs premium anti-coupure pour une image fluide, même en heure de pointe."),
    F("SlidersHorizontal", "Réglage optimal", "Des conseils sur le débit, le matériel et le réseau pour le meilleur résultat."),
    F("Sun", "Prise en charge HDR", "HDR10 et Dolby Vision sur les appareils et contenus compatibles."),
  ],
  landing: [
    F("Gem", "Tout-en-un", "IPTV premium avec chaînes, VOD, 4K/8K et support dans un forfait complet."),
    F("Flag", "En français", "EPG en français, support dans votre langue et services adaptés localement."),
    F("Star", "Qualité prouvée", "12.000+ clients satisfaits et une note moyenne de 4,9 étoiles."),
    F("Gift", "Essayer sans risque", "7 jours d’essai gratuit, vous ne payez qu’ensuite – aucun risque."),
  ],
};

// ── IPTV Benefits — cost-savings & convenience features per intent ────────────
const IPTV_BENEFITS_FEATURES: Record<PageIntent, Feature[]> = {
  general: [
    F("Wallet", "Économisez sur vos frais TV", "L’IPTV est nettement plus avantageuse qu’un abonnement câble ou satellite traditionnel."),
    F("Tv", "Un choix immense de chaînes", "31.000+ chaînes locales et internationales – sport, actualités, films, séries et plus."),
    F("MonitorSmartphone", "Regardez sur votre appareil", "Smart TV, smartphone, tablette, ordinateur portable ou box – vous choisissez où et quand."),
    F("Sparkles", "Streamez en haute qualité", "Full HD, 4K et même 8K – selon votre appareil et votre connexion internet."),
  ],
  guide: [
    F("BookOpen", "Apprenez à votre rythme", "Expliqué clairement avec des exemples, des étapes et des astuces pratiques."),
    F("Lightbulb", "Comprenez la technologie", "Pas de jargon compliqué, mais des explications claires directement applicables."),
    F("ShieldCheck", "Évitez les erreurs", "Apprenez des erreurs courantes et gagnez du temps et évitez la frustration."),
    F("Zap", "Streamez en confiance", "Après avoir lu ce guide, vous savez exactement comment tout fonctionne."),
  ],
  app: [
    F("AppWindow", "Utilisez n’importe quel lecteur", "Compatible avec Smarters Pro, TiviMate, IPTV Smarters, XCIPTV et bien d’autres."),
    F("MonitorSmartphone", "Un compte, tout accessible", "Configurez une fois et regardez partout – sur tous vos appareils à la fois."),
    F("CalendarClock", "EPG en français", "Guide des programmes en français avec les bons fuseaux horaires et des infos claires."),
    F("Zap", "Changement rapide", "Des temps de zapping courts et un affichage fluide de toutes vos chaînes."),
  ],
  device: [
    F("MonitorSmartphone", "Un appareil, un visionnage sans fin", "Smart TV, Fire TV Stick, box Android, Apple TV – toutes les plateformes sont prises en charge."),
    F("Sparkles", "Toujours la meilleure image", "Adaptation automatique à votre appareil, jusqu’à la 4K et le HDR."),
    F("Wallet", "Pas de matériel coûteux", "Votre appareil existant suffit généralement – aucun investissement supplémentaire."),
    F("Smartphone", "Aussi en déplacement", "Regardez en mobilité sur smartphone et tablette, où que vous soyez."),
  ],
  subscription: [
    F("Wallet", "Aucun frais caché", "Tout inclus dès 6,66 € par mois – aucun frais d’installation ni surprise."),
    F("FileX", "Résiliation flexible", "Pas de contrat longue durée, pas de préavis, une liberté totale."),
    F("Sparkles", "Qualité premium", "Serveurs anti-coupure, image 4K/8K, 140.000+ titres VOD et 31.000+ chaînes."),
    F("MonitorSmartphone", "Plusieurs appareils", "Streamez sur jusqu’à 5 appareils à la fois, selon votre forfait."),
  ],
  provider: [
    F("Scale", "Comparez en connaissance de cause", "Obtenez une vision claire des chaînes, prix, qualité et du vrai service."),
    F("Server", "De vraies performances", "Pas de promesses marketing creuses, mais de vrais serveurs et une image prouvée."),
    F("BadgeCheck", "La transparence avant tout", "Des conditions claires, des prix honnêtes et des avis clients visibles."),
    F("Gift", "Essayez avant d’acheter", "Une période d’essai gratuite pour tout évaluer tranquillement sans risque."),
  ],
  legal: [
    F("ShieldCheck", "Streamez l’esprit tranquille", "Une IPTV légale, c’est aucun risque d’amende ni de problème juridique."),
    F("Server", "Stable et fiable", "La qualité d’une source licenciée avec des droits clairs."),
    F("Lock", "Vie privée protégée", "Aucune collecte de données par des acteurs douteux, aucun tracking."),
    F("Wallet", "Payez pour la qualité", "Un prix honnête pour un service honnête avec un vrai support."),
  ],
  playlist: [
    F("List", "Un visionnage organisé", "Des playlists M3U avec des groupes de chaînes logiques et une prise en charge complète de l’EPG."),
    F("Settings", "Gérez vous-même", "Organisez votre playlist, groupez les chaînes et définissez vos favoris."),
    F("Zap", "Pas de liens morts", "Un service fiable avec des flux à jour et fonctionnels – aucun tracas."),
    F("ShieldCheck", "Sûr et lisible", "Pas de logiciels malveillants, pas de phishing – uniquement des chaînes sûres et fonctionnelles."),
  ],
  quality: [
    F("Sparkles", "La 4K comme il se doit", "De vrais flux 4K à haut débit, sans image suréchantillonnée."),
    F("Gauge", "Aucune saccade", "Des serveurs anti-coupure pour un affichage fluide, même en heure de pointe."),
    F("Sun", "HDR10 et Dolby Vision", "Prise en charge des dernières normes HDR sur les appareils compatibles."),
    F("Cpu", "Prêt pour l’avenir", "Au-delà de la 4K, aussi prêt pour la 8K des derniers téléviseurs et écrans."),
  ],
  landing: [
    F("Tv", "Une expérience TV complète", "31.000+ chaînes, 140.000+ films & séries et 4K/8K – tout dans un seul abonnement."),
    F("Wallet", "Une économie importante", "Jusqu’à 80% moins cher qu’un abonnement câble traditionnel."),
    F("MonitorSmartphone", "Partout et tout le temps", "Regardez chez vous sur votre TV ou en déplacement sur votre téléphone – où que vous soyez."),
    F("Gift", "Essayez gratuitement", "7 jours gratuits, vous ne payez qu’ensuite – sans aucun risque."),
  ],
};

// ── Internal-link hubs per intent (all targets exist in IPTV_GERMAN_SLUGS) ────
const INTENT_LINKS: Record<PageIntent, RawSlug[]> = {
  general: ["iptv-deutschland", "iptv-abonnement", "iptv-smarters-pro", "iptv-box", "m3u-iptv", "iptv-illegal"],
  guide: ["iptv", "iptv-smarters-pro", "iptv-player", "m3u-iptv", "test-iptv", "iptv-illegal"],
  app: ["iptv-smarters-pro", "iptv-player", "smart-iptv", "iptv-box", "m3u-iptv", "iptv-abonnement"],
  device: ["iptv-box", "iptv-smarters-pro", "smart-iptv", "iptv-abonnement", "iptv-4k", "iptv-player"],
  subscription: ["iptv-abonnement", "iptv-deutschland", "iptv-4k", "test-iptv", "iptv-smarters-pro", "fournisseur-iptv"],
  provider: ["fournisseur-iptv", "meilleur-iptv", "iptv-abonnement", "iptv-deutschland", "test-iptv", "iptv-illegal"],
  legal: ["iptv-illegal", "iptv-amende", "iptv", "iptv-abonnement", "fournisseur-iptv", "test-iptv"],
  playlist: ["m3u-iptv", "iptv-player", "iptv-smarters-pro", "iptv-gratuit", "free-popular-iptv-playlist", "iptv-abonnement"],
  quality: ["iptv-4k", "iptv-with-4k", "iptv-abonnement", "iptv-box", "iptv-deutschland", "iptv-smarters-pro"],
  landing: ["iptv-deutschland", "iptv-abonnement", "iptv-smarters-pro", "iptv-box", "iptv-4k", "test-iptv"],
};

// ── Section builders ─────────────────────────────────────────────────────────
const featuresSection = (profile: IntentProfile): PageSection => ({
  type: "features",
  heading: "Ce qui distingue Abonnement Pour IPTV",
  subheading: profile.label,
  items: profile.features,
});

const howSection = (): PageSection => ({
  type: "howItWorks",
  heading: "Prêt en 4 étapes",
  subheading: "C’est aussi simple que ça",
  steps: HOW_STEPS,
});

const pricingSection = (): PageSection => ({
  type: "pricing",
  heading: "Forfaits & prix",
  subheading: "Flexible, honnête et sans contrat",
  tiers: PRICING_TIERS,
});

const comparisonSection = (): PageSection => ({
  type: "comparison",
  heading: "Abonnement Pour IPTV comparé",
  subheading: "Voici comment l’IPTV premium se compare aux alternatives",
  columns: COMPARISON_COLUMNS,
  rows: COMPARISON_ROWS,
});

const devicesSection = (): PageSection => ({
  type: "devices",
  heading: "Sur tous vos appareils",
  subheading: "Compatible avec les plateformes les plus populaires",
  list: DEVICE_CARDS,
});

const testimonialsSection = (): PageSection => ({
  type: "testimonials",
  heading: "Ce que disent nos clients",
  subheading: "Plus de 12.000 téléspectateurs satisfaits",
  reviews: TESTIMONIAL_REVIEWS,
});

const channelSection = (): PageSection => ({
  type: "channelList",
  heading: "31.000+ chaînes & 140.000+ VOD",
  subheading: "Un aperçu de l’offre",
  categories: CHANNEL_CATEGORIES,
});

const ctaSection = (kw: string): PageSection => ({
  type: "cta",
  heading: `Prêt pour ${kw} sans compromis ?`,
  text: "Commencez dès aujourd’hui avec Abonnement Pour IPTV – 31.000+ chaînes, 4K/8K et un support complet sur tous les appareils.",
  cta: { label: "Essayer 7 jours", href: ORDER_HREF },
  variant: "primary",
});

const richIntro = (profile: IntentProfile, kw: string): PageSection => ({
  type: "richText",
  heading: `${kw} – l’essentiel en bref`,
  html: profile.intro(kw),
});

const richDeep = (profile: IntentProfile, kw: string): PageSection => {
  const { heading, html } = profile.deepDive(kw);
  return { type: "richText", heading, html };
};

const whyChooseUsSection = (intent: PageIntent, _kw: string): PageSection => ({
  type: "features",
  heading: "Pourquoi choisir Abonnement Pour IPTV ?",
  subheading: INTENT_PROFILE[intent].label,
  items: WHY_CHOOSE_US_FEATURES[intent],
});

const iptvBenefitsSection = (intent: PageIntent, _kw: string): PageSection => ({
  type: "features",
  heading: "Les avantages de l’IPTV",
  subheading: INTENT_PROFILE[intent].label,
  items: IPTV_BENEFITS_FEATURES[intent],
});

/** Every page gets the full conversion-optimised section flow:
 *  richIntro → features → testimonials → whyChooseUs → iptvBenefits →
 *  devices → howItWorks → [intent-specific extras] → pricing → cta.
 *  No sections are removed from the original intent profiles — the extras
 *  (comparison, channelList, richDeep) are preserved after the core flow.
 */
const buildSectionsFor = (intent: PageIntent, kw: string): PageSection[] => {
  const p = INTENT_PROFILE[intent];

  // ── Core sections (every page gets these in a fixed order) ────────────────
  const sections: PageSection[] = [
    richIntro(p, kw),
    featuresSection(p),
    testimonialsSection(),
    whyChooseUsSection(intent, kw),
    iptvBenefitsSection(intent, kw),
    devicesSection(),
    howSection(),
  ];

  // ── Intent-specific extras (preserves all original differentiating content) ─
  switch (intent) {
    case "subscription":
      sections.push(comparisonSection(), pricingSection(), channelSection());
      break;
    case "landing":
      sections.push(comparisonSection(), channelSection(), pricingSection());
      break;
    case "provider":
      sections.push(comparisonSection(), pricingSection(), richDeep(p, kw));
      break;
    case "device":
      sections.push(comparisonSection(), pricingSection());
      break;
    case "app":
      sections.push(comparisonSection(), pricingSection());
      break;
    case "playlist":
      sections.push(richDeep(p, kw), pricingSection());
      break;
    case "quality":
      sections.push(comparisonSection(), pricingSection());
      break;
    case "legal":
      sections.push(richDeep(p, kw), comparisonSection(), pricingSection());
      break;
    case "guide":
      sections.push(richDeep(p, kw), comparisonSection(), pricingSection());
      break;
    case "general":
    default:
      sections.push(channelSection(), comparisonSection(), pricingSection());
      break;
  }

  // ── Always close with a CTA ──────────────────────────────────────────────
  sections.push(ctaSection(kw));

  return sections;
};

/** Base FAQs shared by every page, plus intent-specific extras (total ≥5). */
const buildFaqsFor = (intent: PageIntent, kw: string): PageFaq[] => {
  const base: PageFaq[] = [
    { question: `De quoi ai-je besoin pour utiliser ${kw} ?`, answer: "Il vous faut un appareil connecté à internet (Smart TV, Fire TV Stick, smartphone, box ou PC), une connexion stable (min. 16 Mbit/s pour la Full HD, 25+ Mbit/s pour la 4K) et un lecteur compatible. Vous recevez vos identifiants par e-mail juste après la commande." },
    { question: `${kw} est-il adapté au streaming 4K et 8K ?`, answer: `Oui. Avec une bande passante suffisante et un appareil puissant, ${kw} fonctionne en 4K et en partie en 8K. Pour les installations fixes, nous conseillons le LAN/ethernet plutôt que le wifi pour éviter les coupures.` },
    { question: `${kw} fonctionne-t-il sur tous les appareils ?`, answer: "Généralement oui – Android, Android TV, Fire TV, Smart TV Samsung & LG, iPhone/iPad, box MAG et Windows sont pris en charge. Le nombre de flux simultanés dépend du forfait choisi." },
  ];
  return [...base, ...INTENT_PROFILE[intent].extraFaqs(kw)];
};

// These three root money pages must appear on every vault page to concentrate
// crawl authority. They are not in IPTV_GERMAN_SLUGS, so they are injected
// as explicit InternalLink objects rather than going through iptvPath().
const MONEY_PAGE_LINKS: InternalLink[] = [
  {
    label: "Acheter IPTV",
    href: "/iptv-kopen",
    description: "Acheter une IPTV en 4 étapes : choisir un forfait, payer et streamer en 5 minutes.",
  },
  {
    label: "Abonnement IPTV",
    href: "/iptv-abonnement",
    description: "Comparez tous les abonnements IPTV avec 31.000+ chaînes et la qualité 4K.",
  },
  {
    label: "Fournisseur IPTV",
    href: "/iptv-aanbieder",
    description: "Découvrez pourquoi Abonnement Pour IPTV est le meilleur fournisseur IPTV des Pays-Bas.",
  },
];

/** ≥4 contextual internal links — always includes the 3 root money pages. */
const buildLinksFor = (slug: string, intent: PageIntent): InternalLink[] => {
  const fallback: RawSlug[] = ["iptv", "iptv-deutschland", "iptv-smarters-pro", "iptv-box", "m3u-iptv"];
  const targets = [...INTENT_LINKS[intent], ...fallback]
    .filter((s, i, arr) => s !== slug && arr.indexOf(s) === i)
    .slice(0, 3);
  const vaultLinks: InternalLink[] = targets.map((target) => {
    const label = titleCase(formatKeyword(target));
    return {
      label,
      href: iptvPath(target),
      description: `En savoir plus : ${label} dans la base de connaissances Abonnement Pour IPTV.`,
    };
  });
  // Money pages first; deduplicate by href so vault links that resolve to the
  // same root path (e.g. iptv-abonnement → /iptv-abonnement) don't appear twice.
  const seen = new Set<string>();
  return [...MONEY_PAGE_LINKS, ...vaultLinks]
    .filter((l) => !seen.has(l.href) && seen.add(l.href) as unknown as boolean)
    .slice(0, 6);
};

// ── Per-page bespoke overrides for the highest-value pages ────────────────────
const PAGE_OVERRIDES: Partial<Record<RawSlug, Partial<IPTVPage>>> = {
  "iptv-abonnement": {
    metaTitle: "Abonnement IPTV Pays-Bas dès 6,66 € | Abonnement Pour IPTV",
    metaDescription: "Abonnement IPTV Pays-Bas : 31.000+ chaînes, 140.000+ films & séries en 4K/8K, sans contrat, actif immédiatement. Essayez 7 jours !",
    hero: {
      headline: "Abonnement IPTV Pays-Bas : redécouvrez la télévision",
      subheadline: "31.000+ chaînes, 140.000+ films & séries en 4K/8K – sans contrat, activé immédiatement et sur chaque appareil.",
      cta: { label: "Essayer 7 jours", href: ORDER_HREF },
      badgeTags: ["31.000+ chaînes", "4K / 8K", "Sans contrat", "Actif immédiatement"],
      background: "/images/abonnement-bg.webp",
    },
  },
  "abonnement-iptv": {
    metaTitle: "Acheter un abonnement IPTV – Premium | Abonnement Pour IPTV",
    hero: {
      headline: "Abonnement IPTV : streaming premium pour les Pays-Bas",
      subheadline: "Forfaits flexibles dès 6,66 €/mois avec 31.000+ chaînes, 4K/8K et activation immédiate – totalement sans contrat.",
      cta: { label: "Essayer 7 jours", href: ORDER_HREF },
      badgeTags: ["Dès 6,66 €/mois", "Essai gratuit", "Sans contrat", "4K / 8K"],
      background: "/images/abonnement-bg.webp",
    },
  },
  "iptv-deutschland": {
    metaTitle: "Meilleure IPTV Pays-Bas – 31.000+ chaînes 4K | Abonnement Pour IPTV",
    metaDescription: "Meilleure IPTV aux Pays-Bas avec toutes les chaînes françaises et néerlandaises, 140.000+ titres VOD en 4K/8K et EPG en français. Sans contrat. Essayez 7 jours !",
  },
  iptv: {
    metaTitle: "Qu’est-ce que l’IPTV ? Guide streaming stable | Abonnement Pour IPTV",
    metaDescription: "L’IPTV expliquée simplement : le fonctionnement de la TV par internet – appareils, installation, sécurité & 4K. Comprenez et démarrez avec Abonnement Pour IPTV.",
  },
  "iptv-smarters-pro": {
    metaTitle: "Configurer IPTV Smarters Pro (guide) | Abonnement Pour IPTV",
    metaDescription: "Installer & configurer IPTV Smarters Pro : M3U/Xtream, EPG, sous-titres sur tous les appareils. Guide pas à pas d’Abonnement Pour IPTV.",
  },
};

// ── Assemble one IPTVPage from a slug ────────────────────────────────────────
const buildIptvPage = (slug: RawSlug): IPTVPage => {
  const keyword = formatKeyword(slug);
  const kw = titleCase(keyword);
  const intent = detectIntentV2(slug);
  const profile = INTENT_PROFILE[intent];
  const path = `${basePath}/${slug}`;
  const canonicalUrl = absoluteUrl(path);
  const lang: PageLanguage = "nl";

  const metaTitle = clamp(`${kw} | Abonnement Pour IPTV`, 60);

  const base: IPTVPage = {
    slug,
    keyword,
    lang,
    intent,
    hreflang: { nl: canonicalUrl },
    metaTitle,
    metaDescription: clamp(profile.metaDescription(kw), 155),
    canonicalUrl,
    ogImage: OG,
    structuredData: profile.structuredData,
    breadcrumbs: [
      { label: "Accueil", href: "/" },
      { label: "Guide IPTV", href: basePath },
      { label: kw, href: path },
    ],
    hero: {
      headline: profile.headline(kw),
      subheadline: profile.subheadline,
      cta: { label: profile.ctaLabel, href: ORDER_HREF },
      badgeTags: profile.badgeTags,
    },
    sections: buildSectionsFor(intent, kw),
    faq: buildFaqsFor(intent, kw),
    internalLinks: buildLinksFor(slug, intent),
    updatedAt: UPDATED_AT,
  };

  const override = PAGE_OVERRIDES[slug];
  if (!override) return base;
  return {
    ...base,
    ...override,
    hero: { ...base.hero, ...(override.hero ?? {}) },
  };
};

export const IPTV_GERMAN_PAGES_V2: IPTVPage[] = IPTV_GERMAN_SLUGS.map(buildIptvPage);

export const IPTV_GERMAN_PAGE_MAP_V2 = new Map(
  IPTV_GERMAN_PAGES_V2.map((page) => [page.slug, page]),
);

export const getIptvGermanPageV2 = (slug: string): IPTVPage | undefined =>
  IPTV_GERMAN_PAGE_MAP_V2.get(slug);
