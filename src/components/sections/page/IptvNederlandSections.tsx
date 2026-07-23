import { CheckCircle2 } from "lucide-react";

const nlChannelGroups = [
  // NOTE: Generic content categories — not named third-party broadcasters.
  // Specific channel trademarks were removed for broadcast-licensing compliance.
  {
    category: "Chaînes françaises",
    channels: ["Généralistes HD", "Chaînes publiques HD", "Cinéma & séries HD", "Divertissement HD", "Culture HD", "Chaînes régionales FR"],
    color: "text-france-400",
    border: "border-france-500/20",
    bg: "bg-france-500/5",
  },
  {
    category: "Chaînes néerlandaises",
    channels: ["Chaînes publiques HD", "Chaînes privées HD", "Divertissement HD", "Chaînes famille HD", "Chaînes lifestyle HD", "Chaînes régionales NL"],
    color: "text-rouge-400",
    border: "border-rouge-500/20",
    bg: "bg-rouge-500/5",
  },
  {
    category: "Sport & actualités",
    channels: ["Sport en direct HD", "Football HD", "Sport automobile HD", "Chaînes info FR", "Actualités internationales", "Info en continu"],
    color: "text-france-400",
    border: "border-france-500/20",
    bg: "bg-france-500/5",
  },
  {
    category: "TV régionale (NL)",
    channels: ["Chaînes régionales HD", "Info locale", "Chaînes provinciales", "Actualités régionales", "Culture régionale", "Sport régional"],
    color: "text-rouge-400",
    border: "border-rouge-500/20",
    bg: "bg-rouge-500/5",
  },
];

export function IptvNederlandZenders() {
  return (
    <section
      className="py-24 relative overflow-hidden bg-black/25"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 660px" }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Chaînes IPTV Pays-Bas
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Toutes les{" "}
            <span className="text-gradient">chaînes françaises & néerlandaises</span> en IPTV
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Avec l’IPTV aux Pays-Bas, vous regardez toutes les chaînes françaises,
            néerlandaises, sport et régionales en qualité HD ou 4K.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {nlChannelGroups.map((group, idx) => (
            <div
              key={idx}
              className={`animate-slide-up glass rounded-3xl p-6 border ${group.border} ${group.bg} transition-all duration-300`}
              style={{ animationDelay: `${0.1 * idx}s` }}
            >
              <h3
                className={`font-display font-bold text-base mb-4 ${group.color} uppercase tracking-wider`}
              >
                {group.category}
              </h3>
              <ul className="space-y-2">
                {group.channels.map((ch) => (
                  <li
                    key={ch}
                    className="flex items-center gap-2 text-sm text-blanc-300"
                  >
                    <CheckCircle2
                      size={13}
                      className={`shrink-0 ${group.color}`}
                      aria-hidden="true"
                    />
                    {ch}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-blanc-500 text-sm font-medium mt-8">
          + <span className="text-blanc-300 font-bold">30.900+ autres chaînes</span>{" "}
          de plus de 190 pays incluses
        </p>
      </div>
    </section>
  );
}

const nlFaqs = [
  {
    q: "Quelles chaînes sont disponibles via l’IPTV Pays-Bas ?",
    a: "Via l’IPTV aux Pays-Bas, vous regardez un large choix de chaînes françaises (généralistes, publiques, cinéma), néerlandaises (publiques, privées), des chaînes de sport, d’actualités et régionales. Le tout en HD ou 4K.",
  },
  {
    q: "L’IPTV est-elle disponible aux Pays-Bas sans ligne fixe ?",
    a: "Oui. L’IPTV fonctionne via votre connexion internet existante : fibre, câble ou même internet mobile 4G/5G. Vous n’avez besoin ni de câble coaxial, ni de parabole, ni de technicien. Branchez, configurez, regardez.",
  },
  {
    q: "Puis-je regarder le football en direct via l’IPTV Pays-Bas ?",
    a: "Nos forfaits IPTV incluent des chaînes de sport en direct en HD et 4K, avec une large couverture du football et des grandes compétitions. Le contenu disponible dépend de la région et peut évoluer. Regardez sur mobile, tablette et Smart TV.",
  },
];

export function IptvNederlandFaq() {
  return (
    <section
      className="py-16 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 420px" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
              IPTV Pays-Bas — questions
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-3 text-blanc-50">
              Questions fréquentes sur{" "}
              <span className="text-gradient">l’IPTV Pays-Bas</span>
            </h2>
          </div>
          <div className="space-y-4">
            {nlFaqs.map((item, idx) => (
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
