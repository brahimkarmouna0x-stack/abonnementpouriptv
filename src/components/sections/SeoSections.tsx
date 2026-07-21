import {
  Award,
  ChevronDown,
  Globe2,
  Headphones,
  MessageCircle,
  MonitorPlay,
  Server,
  ShieldCheck,
  Sparkles,
  Tv,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { faqSchema } from "@/lib/structured-data";

/**
 * The four brand SEO sections required for the fr-NL homepage:
 *   1. Pourquoi choisir Abonnement Pour IPTV aux Pays-Bas ?
 *   2. Les fonctionnalités de notre abonnement IPTV Premium
 *   3. Questions fréquentes sur notre abonnement IPTV  (+ FAQPage JSON-LD)
 *   4. Pourquoi les utilisateurs francophones aux Pays-Bas nous choisissent ?
 *
 * Reuses the existing design system (glass cards, france/rouge palette,
 * gradient headings) so the visual identity stays unchanged.
 */

const whyChoose = [
  {
    icon: Tv,
    title: "Plus de 31.000 chaînes en 4K",
    description:
      "Chaînes françaises, néerlandaises et internationales, films et séries en qualité 4K et Full HD — le catalogue le plus complet des Pays-Bas dans un seul abonnement.",
  },
  {
    icon: Zap,
    title: "Activation immédiate",
    description:
      "Recevez vos identifiants par e-mail en quelques minutes après le paiement. Aucun technicien, aucune parabole, aucune attente.",
  },
  {
    icon: Server,
    title: "Serveurs rapides & stables",
    description:
      "Une infrastructure à haute disponibilité proche des Pays-Bas garantit un flux 4K fluide sans coupure, même lors des grandes soirées de sport.",
  },
  {
    icon: Headphones,
    title: "Support francophone 24/7",
    description:
      "Notre équipe vous répond en français jour et nuit via WhatsApp, avec un temps de réponse moyen de moins de 5 minutes.",
  },
  {
    icon: Wallet,
    title: "Sans engagement",
    description:
      "Pas de contrat fixe ni de frais cachés. Choisissez la durée qui vous convient et arrêtez quand vous voulez.",
  },
  {
    icon: ShieldCheck,
    title: "Paiement 100% sécurisé",
    description:
      "Réglez via une connexion chiffrée avec iDEAL, carte bancaire ou PayPal. Vos données sont protégées à tout moment.",
  },
];

const features = [
  {
    icon: MonitorPlay,
    title: "Qualité 4K, Full HD & HDR",
    description:
      "Une image nette et détaillée sur chaque appareil, avec adaptation automatique du débit pour éviter les coupures.",
  },
  {
    icon: Globe2,
    title: "Chaînes de plus de 190 pays",
    description:
      "Chaînes françaises, arabes, turques, marocaines, anglaises et internationales réunies au même endroit.",
  },
  {
    icon: Sparkles,
    title: "Films & séries à la demande",
    description:
      "Plus de 140.000 titres VOD, des dernières sorties aux classiques, disponibles quand vous le souhaitez.",
  },
  {
    icon: Users,
    title: "Jusqu’à 4 appareils simultanés",
    description:
      "Toute la famille regarde en même temps sur Smart TV, smartphone, tablette, box ou ordinateur, sans interruption.",
  },
  {
    icon: Award,
    title: "Guide des programmes (EPG) & catch-up",
    description:
      "Un EPG complet et la TV en replay pour retrouver facilement vos émissions préférées.",
  },
  {
    icon: Zap,
    title: "Compatible avec toutes les apps IPTV",
    description:
      "IPTV Smarters Pro, TiviMate, VLC et bien d’autres, via Xtream Codes ou playlist M3U.",
  },
];

const faqs = [
  {
    question: "Que comprend l’abonnement IPTV d’Abonnement Pour IPTV ?",
    answer:
      "Chaque abonnement inclut plus de 31.000 chaînes en direct, 140.000+ films et séries à la demande, la qualité 4K/Full HD, un guide des programmes complet et les chaînes sportives et internationales — sans frais cachés.",
  },
  {
    question: "L’activation est-elle vraiment immédiate ?",
    answer:
      "Oui. Après votre paiement, vous recevez vos identifiants et votre lien d’activation par e-mail en quelques minutes. Vous pouvez commencer à regarder le soir même.",
  },
  {
    question: "Sur quels appareils puis-je regarder ?",
    answer:
      "Sur Smart TV (Samsung, LG, Sony), smartphones et tablettes Android/iOS, Amazon Fire TV Stick, box Android TV, ordinateurs Windows et Mac, ainsi que les applications IPTV populaires comme IPTV Smarters Pro, TiviMate et VLC.",
  },
  {
    question: "Y a-t-il un essai gratuit ?",
    answer:
      "Oui, nous proposons un essai gratuit pour tester la qualité et la stabilité avant de choisir votre abonnement. Contactez notre équipe via WhatsApp pour en profiter.",
  },
  {
    question: "Le service est-il disponible en français aux Pays-Bas ?",
    answer:
      "Absolument. Abonnement Pour IPTV est pensé pour les francophones aux Pays-Bas : chaînes françaises, interface et support client entièrement en français, disponibles 24/7.",
  },
  {
    question: "Puis-je résilier à tout moment ?",
    answer:
      "Oui. Il n’y a aucun engagement ni frais de résiliation. Votre service reste actif jusqu’à la fin de votre période en cours.",
  },
];

const francophoneReasons = [
  {
    icon: Globe2,
    title: "Toutes vos chaînes françaises",
    description:
      "TF1, France 2, France 3, Canal+, M6, Arte, BeIN Sports, RMC Sport et bien plus — retrouvez la télévision française où que vous soyez aux Pays-Bas.",
  },
  {
    icon: MessageCircle,
    title: "Un service 100% en français",
    description:
      "Interface, guides d’installation et service client entièrement en français, pour une expérience simple et sans barrière de langue.",
  },
  {
    icon: ShieldCheck,
    title: "Fiabilité et transparence",
    description:
      "Des serveurs stables, des prix clairs et un essai gratuit : la tranquillité d’esprit qu’attend la communauté francophone des Pays-Bas.",
  },
];

function Eyebrow({
  children,
  tone = "gold",
}: {
  children: React.ReactNode;
  tone?: "gold" | "red";
}) {
  return (
    <span
      className={`inline-block px-4 py-1.5 rounded-full glass text-sm font-bold mb-4 uppercase tracking-wider ${
        tone === "red" ? "text-rouge-400 glow-red" : "text-france-400 glow-gold"
      }`}
    >
      {children}
    </span>
  );
}

function IconCard({
  Icon,
  title,
  description,
}: {
  Icon: typeof Tv;
  title: string;
  description: string;
}) {
  return (
    <div className="glass rounded-3xl p-7 group border border-blanc-50/5 hover:border-france-400/25 transition-all duration-300">
      <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-france-600/25 to-france-400/10 flex items-center justify-center mb-5 border border-france-500/20 group-hover:scale-110 transition-transform duration-300 shadow-lg">
        <Icon size={24} className="text-france-400" aria-hidden="true" />
      </div>
      <h3 className="font-display font-bold text-lg mb-3 text-blanc-50">
        {title}
      </h3>
      <p className="text-blanc-400 text-sm leading-relaxed font-medium">
        {description}
      </p>
    </div>
  );
}

const SeoSections = () => {
  return (
    <>
      {/* FAQPage structured data for the section-3 questions (rich result) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(faqs)).replace(/</g, "\\u003c"),
        }}
      />

      {/* ── 1 — Pourquoi choisir ─────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ contentVisibility: "auto", containIntrinsicSize: "auto 760px" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <Eyebrow>Le choix n°1 aux Pays-Bas</Eyebrow>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 text-blanc-50">
              Pourquoi choisir{" "}
              <span className="text-gradient">Abonnement Pour IPTV</span> aux Pays-Bas&nbsp;?
            </h2>
            <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
              Un abonnement IPTV premium pensé pour les Pays-Bas : plus de chaînes,
              une meilleure qualité et un service francophone, à prix juste.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item) => (
              <IconCard
                key={item.title}
                Icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 2 — Fonctionnalités ──────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden bg-black/20"
        style={{ contentVisibility: "auto", containIntrinsicSize: "auto 760px" }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <Eyebrow tone="red">Fonctionnalités premium</Eyebrow>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 text-blanc-50">
              Les fonctionnalités de notre{" "}
              <span className="text-gradient">abonnement IPTV Premium</span>
            </h2>
            <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
              Tout ce qu’il faut pour une expérience de streaming complète, fluide
              et sans compromis.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item) => (
              <IconCard
                key={item.title}
                Icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 3 — FAQ ──────────────────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ contentVisibility: "auto", containIntrinsicSize: "auto 680px" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 text-blanc-50">
              Questions fréquentes sur notre{" "}
              <span className="text-gradient">abonnement IPTV</span>
            </h2>
            <p className="text-blanc-400 font-medium">
              Les réponses aux questions les plus posées par nos abonnés aux Pays-Bas.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group animate-slide-up glass rounded-2xl overflow-hidden border border-blanc-50/5 transition-all duration-300 open:border-france-400/30 open:glow-gold"
                style={{ animationDelay: `${0.08 * idx}s` }}
              >
                <summary className="list-none w-full flex items-center justify-between p-6 text-left cursor-pointer">
                  <span className="font-bold text-blanc-50 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className="text-france-400 transition-transform duration-300 shrink-0 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium px-6 pb-6">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4 — Pourquoi les francophones nous choisissent ───────────────── */}
      <section
        className="py-24 relative overflow-hidden bg-black/20"
        style={{ contentVisibility: "auto", containIntrinsicSize: "auto 620px" }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <Eyebrow tone="red">Communauté francophone</Eyebrow>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 text-blanc-50">
              Pourquoi les utilisateurs francophones aux Pays-Bas{" "}
              <span className="text-gradient">nous choisissent</span>&nbsp;?
            </h2>
            <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
              Une IPTV française, un service en français et la fiabilité qu’attend
              la communauté francophone des Pays-Bas.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {francophoneReasons.map((item) => (
              <IconCard
                key={item.title}
                Icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default SeoSections;
