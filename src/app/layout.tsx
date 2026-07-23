import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/layouts/NavBar";
import Footer from "@/components/layouts/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import HashScrollManager from "@/components/shared/HashScrollManager";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { getPhoneNumber } from "@/lib/settings";
import Analytics from "@/components/analytics/Analytics";
import WebVitals from "@/components/analytics/WebVitals";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abonnementpouriptv.nl"),
  applicationName: "Abonnement Pour IPTV",
  title: {
    default:
      "Abonnement IPTV Pays-Bas 31.000+ Chaînes 4K | Activation Immédiate | Abonnement Pour IPTV",
    template: "%s | Abonnement Pour IPTV",
  },
  description:
    "Abonnement IPTV premium aux Pays-Bas : plus de 31.000 chaînes TV, films et séries en 4K, sans coupure. Activation immédiate et serveurs rapides chez Abonnement Pour IPTV.",
  keywords: [
    "abonnement iptv",
    "abonnement iptv pays-bas",
    "iptv pays-bas",
    "meilleur iptv",
    "iptv premium pays-bas",
    "iptv francophone",
    "iptv pas cher",
    "acheter iptv",
    "iptv 4k",
    "abonnement iptv 4k",
    "iptv smarters pro",
    "iptv néerlandais",
  ],
  authors: [{ name: "Abonnement Pour IPTV" }],
  // hreflang is emitted per-page via metadata.alternates; here we declare the
  // site's primary content language for crawlers.
  alternates: {
    languages: {
      "fr-NL": "https://abonnementpouriptv.nl",
      "x-default": "https://abonnementpouriptv.nl",
    },
  },
  manifest: "/site.webmanifest",
  // `?v=6` busts aggressive browser favicon caching after the icon refresh.
  icons: {
    icon: [
      { url: "/favicon.ico?v=6", sizes: "any", type: "image/x-icon" },
      { url: "/favicon-16x16.png?v=6", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png?v=6", type: "image/png", sizes: "32x32" },
      { url: "/favicon-48x48.png?v=6", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png?v=6", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192x192.png?v=6", type: "image/png", sizes: "192x192" },
      { url: "/favicon-256x256.png?v=6", type: "image/png", sizes: "256x256" },
    ],
    shortcut: ["/favicon.ico?v=6"],
    apple: [
      { url: "/apple-touch-icon.png?v=6", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon-152x152.png?v=6", sizes: "152x152", type: "image/png" },
      { url: "/apple-touch-icon-167x167.png?v=6", sizes: "167x167", type: "image/png" },
    ],
    other: [
      {
        rel: "apple-touch-icon-precomposed",
        url: "/apple-touch-icon.png?v=6",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "fr_NL",
    url: "https://abonnementpouriptv.nl",
    siteName: "Abonnement Pour IPTV",
    title:
      "Abonnement IPTV Pays-Bas 31.000+ Chaînes 4K | Abonnement Pour IPTV",
    description:
      "Streaming 4K stable, plus de 31.000 chaînes et zéro coupure.",
    images: [
      {
        url: "https://abonnementpouriptv.nl/images/logo-iptv-streaming.png",
        width: 1505,
        height: 1352,
        alt: "Abonnement Pour IPTV – Abonnement IPTV premium aux Pays-Bas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Abonnement IPTV Pays-Bas 31.000+ Chaînes 4K | Abonnement Pour IPTV",
    description:
      "Streaming 4K stable, plus de 31.000 chaînes et zéro coupure.",
    images: ["https://abonnementpouriptv.nl/images/logo-iptv-streaming.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  // Google Search Console verification — hardcoded token (emits
  // <meta name="google-site-verification" content="…"> in <head>).
  verification: {
    google: "o4G_tLrmH256Z9UOuMDB7tm8A5Dswf7C8fxqWw04Kk8",
  },
};

// Theme color + color scheme belong in the viewport export in Next.js 16.
export const viewport: Viewport = {
  themeColor: "#060B16",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const phoneNumber = await getPhoneNumber();
  return (
    <html
      lang="fr"
      className={`h-full antialiased ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://image.tmdb.org" />
        <link rel="dns-prefetch" href="https://image.tmdb.org" />
        <link rel="preconnect" href="https://api.themoviedb.org" />
        <link rel="dns-prefetch" href="https://api.themoviedb.org" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema(phoneNumber)),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema()),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Analytics (env-gated, afterInteractive) + Core Web Vitals reporting */}
        <Analytics />
        <WebVitals />

        {/* Skip-to-content link for keyboard users — first focusable element */}
        <a
          href="#main-content"
          id="skip-to-content"
          className="fixed -top-40 left-4 z-[9999] rounded-xl bg-rouge-500 px-6 py-3 font-black text-blanc-50 shadow-lg transition-all focus:top-4 focus:outline-2 focus:outline-france-400"
        >
          Aller au contenu
        </a>

        <NavBar />
        <HashScrollManager />

        <div id="main-content" className="flex-1 flex flex-col">
          {children}
        </div>

        <WhatsAppButton />

        <Footer />
      </body>
    </html>
  );
}
