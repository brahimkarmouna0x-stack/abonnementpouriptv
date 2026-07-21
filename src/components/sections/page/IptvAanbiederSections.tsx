import { BadgeCheck, Globe2, Headphones, Server, ShieldCheck, Zap } from "lucide-react";

const criteria = [
  {
    icon: Server,
    title: "Serveurs stables à haute disponibilité",
    desc: "Un bon fournisseur IPTV fonctionne sur une infrastructure de serveurs professionnelle avec au moins 99,5 % de disponibilité. Abonnement Pour IPTV garantit 99,9 % grâce à une architecture de centres de données redondante.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    icon: Globe2,
    title: "Une offre de chaînes vaste et à jour",
    desc: "Le meilleur fournisseur IPTV des Pays-Bas propose plus de 31.000 chaînes, dont toutes les chaînes françaises et néerlandaises, le sport international et les chaînes régionales — une offre mise à jour chaque jour.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
  {
    icon: Headphones,
    title: "Service client francophone",
    desc: "Un fournisseur IPTV fiable aux Pays-Bas offre un support en français, via WhatsApp ou chat, avec un délai de réponse court. Pas de scripts en anglais ni d’attentes de plusieurs jours.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    icon: ShieldCheck,
    title: "Paiement sécurisé et transparent",
    desc: "Les fournisseurs IPTV fiables acceptent iDEAL, PayPal ou carte bancaire via une connexion sécurisée. Aucun moyen de paiement obscur, aucune exigence de crypto ou de virement.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
  {
    icon: Zap,
    title: "Qualité 4K sans coupure",
    desc: "Un fournisseur IPTV premium délivre de vrais flux 4K UHD à débit adaptatif. Aucune baisse de qualité en cas d’affluence — même pendant les finales de Ligue des Champions ou les courses de Formule 1.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    icon: BadgeCheck,
    title: "Essai gratuit sans risque",
    desc: "Les meilleurs fournisseurs IPTV soutiennent leur service avec une période d’essai gratuite. Testez toutes les chaînes et fonctions avant de payer — un fournisseur sérieux ne craint pas une évaluation honnête.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
];

export function IptvAanbiederCriteria() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 700px" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Évaluez votre fournisseur
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            6 critères du meilleur{" "}
            <span className="text-gradient">fournisseur IPTV</span>
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Utilisez ces critères pour comparer les fournisseurs IPTV et faire le
            choix le plus fiable pour votre situation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {criteria.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="animate-slide-up glass rounded-3xl p-7 group border border-blanc-50/5 hover:border-france-400/20 transition-all duration-300"
                style={{ animationDelay: `${0.08 * idx}s` }}
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 border ${item.border}`}
                >
                  <Icon size={22} className={item.color} aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg mb-3 text-blanc-50">
                  {item.title}
                </h3>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const aanbiederFaqs = [
  {
    q: "Comment choisir le meilleur fournisseur IPTV aux Pays-Bas ?",
    a: "Comparez les fournisseurs IPTV sur la disponibilité (au moins 99 %), l’offre de chaînes (31.000+), le service client (francophone, rapide) et le paiement sécurisé. Testez toujours d’abord via un essai gratuit. Abonnement Pour IPTV est le meilleur sur tous les critères.",
  },
  {
    q: "Qu’est-ce qui rend Abonnement Pour IPTV meilleur que les autres ?",
    a: "Abonnement Pour IPTV combine la plus vaste offre de chaînes (31.000+), la qualité 4K, 99,9 % de disponibilité et un support WhatsApp 24/7 en français — le tout à un prix compétitif. Aucun autre fournisseur ne propose ce forfait complet.",
  },
  {
    q: "Abonnement Pour IPTV est-il un fournisseur IPTV légal ?",
    a: "Abonnement Pour IPTV fournit un service technique de streaming. Consultez la législation locale applicable à votre situation. Notre plateforme est conçue techniquement pour offrir aux utilisateurs la meilleure expérience de visionnage.",
  },
];

export function IptvAanbiederFaq() {
  return (
    <section
      className="py-16 relative overflow-hidden bg-black/20"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 420px" }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
              Fournisseur IPTV — questions
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-3 text-blanc-50">
              Questions sur le{" "}
              <span className="text-gradient">fournisseur IPTV</span>
            </h2>
          </div>
          <div className="space-y-4">
            {aanbiederFaqs.map((item, idx) => (
              <details
                key={idx}
                className="group glass rounded-2xl overflow-hidden border border-blanc-50/5 open:border-france-400/30 transition-all duration-300"
              >
                <summary className="list-none flex items-center justify-between p-5 cursor-pointer">
                  <span className="font-bold text-blanc-50 pr-4 text-sm">
                    {item.q}
                  </span>
                  <span className="text-france-400 text-xl shrink-0 group-open:rotate-45 transition-transform duration-300">
                    +
                  </span>
                </summary>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium px-5 pb-5">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
