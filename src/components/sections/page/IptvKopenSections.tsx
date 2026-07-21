import { BadgeCheck, CreditCard, Info, ShieldCheck } from "lucide-react";

const checklistItems = [
  {
    icon: ShieldCheck,
    title: "Choisissez un fournisseur vérifié",
    desc: "Vérifiez toujours que le fournisseur IPTV a des avis vérifiables, propose un support francophone et accepte des moyens de paiement sûrs comme iDEAL avant d’acheter une IPTV.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    icon: Info,
    title: "Comparez l’offre de chaînes",
    desc: "Tous les forfaits IPTV ne contiennent pas les mêmes chaînes. Vérifiez que les chaînes françaises et néerlandaises, les chaînes sport (BeIN Sports, Canal+, ESPN) et vos chaînes internationales préférées sont incluses.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
  {
    icon: CreditCard,
    title: "Attention au prix total",
    desc: "Comparez l’achat d’IPTV sur le prix mensuel, pas seulement sur le prix d’introduction. Attention aux frais d’activation, aux frais uniques et à ce qui est demandé au renouvellement. Abonnement Pour IPTV applique toujours des tarifs transparents.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    icon: BadgeCheck,
    title: "Testez toujours d’abord avec un essai",
    desc: "Un fournisseur IPTV sérieux propose une période d’essai gratuite. Testez la qualité d’image, la stabilité aux heures de pointe et la facilité d’utilisation avant d’acheter un forfait complet.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
];

export function IptvKopenChecklist() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 600px" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Checklist d’achat IPTV
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            À quoi faire attention pour{" "}
            <span className="text-gradient">acheter une IPTV</span> ?
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Évitez les déceptions : voici les quatre points que tout acheteur avisé
            vérifie avant d’acheter une IPTV.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {checklistItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="animate-slide-up glass rounded-3xl p-7 group border border-blanc-50/5 hover:border-france-400/20 transition-all duration-300 flex gap-5"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 border ${item.border}`}
                >
                  <Icon size={22} className={item.color} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg mb-2 text-blanc-50">
                    {item.title}
                  </h3>
                  <p className="text-blanc-400 text-sm leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const kopenFaqs = [
  {
    q: "Puis-je acheter une IPTV sans contrat annuel ?",
    a: "Oui. Chez Abonnement Pour IPTV, vous choisissez la durée — à partir d’1 mois. Vous ne payez que la période souhaitée, sans être bloqué par un contrat annuel. Plus la durée est longue, plus le prix mensuel est bas.",
  },
  {
    q: "De quoi ai-je besoin pour acheter et utiliser une IPTV ?",
    a: "Il vous faut une connexion internet stable (au moins 10 Mbps pour la HD) et un appareil compatible : Smart TV, téléphone, tablette, Fire TV Stick ou ordinateur. Configurer l’application prend moins de 5 minutes.",
  },
  {
    q: "Acheter une IPTV chez Abonnement Pour IPTV est-il sûr ?",
    a: "Absolument. Votre paiement passe par des connexions sécurisées SSL avec iDEAL, PayPal ou carte bancaire. Vos données ne sont jamais partagées avec des tiers. Nous respectons le RGPD européen.",
  },
];

export function IptvKopenFaq() {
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
              Acheter IPTV — questions
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-3 text-blanc-50">
              Encore des questions sur{" "}
              <span className="text-gradient">l’achat d’IPTV</span> ?
            </h2>
          </div>
          <div className="space-y-4">
            {kopenFaqs.map((item, idx) => (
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
