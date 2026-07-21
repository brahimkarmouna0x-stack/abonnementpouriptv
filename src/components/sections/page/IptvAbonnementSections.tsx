import { MonitorPlay, Tv, Users } from "lucide-react";

const profiles = [
  {
    icon: Tv,
    type: "Individuel",
    subtitle: "1 connexion · 1 appareil",
    description:
      "Vous regardez seul et disposez d’une seule TV ou d’un seul appareil. L’abonnement IPTV de base avec 1 connexion simultanée suffit. Vous accédez aux 31.000+ chaînes et à toute la bibliothèque VOD.",
    highlight: "Idéal pour les étudiants et les personnes seules",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
    glow: "hover:border-france-400/35",
  },
  {
    icon: Users,
    type: "Famille",
    subtitle: "2–4 connexions · plusieurs appareils",
    description:
      "À la maison, plusieurs personnes regardent en même temps sur différents appareils. Choisissez un abonnement IPTV avec 2 à 4 connexions simultanées pour que chacun regarde ses programmes préférés sans interruption.",
    highlight: "L’abonnement IPTV le plus choisi",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    border: "border-rouge-500/25",
    glow: "hover:border-rouge-400/35",
  },
  {
    icon: MonitorPlay,
    type: "Sport & Premium",
    subtitle: "Toutes les chaînes · qualité 4K",
    description:
      "Vous ne voulez manquer aucun match et regardez en 4K Ultra HD. Notre abonnement IPTV inclut toutes les chaînes sport (BeIN Sports, Canal+ Sport, ESPN, Sky Sports) avec la Ligue 1, l’Eredivisie et la Ligue des Champions en direct.",
    highlight: "Pour les amateurs de sport et de films",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
    glow: "hover:border-france-400/35",
  },
];

export function IptvAbonnementProfiles() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 640px" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Quel abonnement vous convient ?
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Choisir le bon{" "}
            <span className="text-gradient">abonnement IPTV</span>
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Chaque abonnement IPTV contient toutes les chaînes. La seule différence
            est le nombre d’appareils que vous pouvez utiliser en même temps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {profiles.map((profile, idx) => {
            const Icon = profile.icon;
            return (
              <div
                key={idx}
                className={`animate-slide-up glass rounded-3xl p-8 group border border-blanc-50/5 ${profile.glow} transition-all duration-300 flex flex-col`}
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-linear-to-br ${profile.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg border ${profile.border}`}
                >
                  <Icon
                    size={24}
                    className={profile.color}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display font-bold text-xl mb-1 text-blanc-50">
                  {profile.type}
                </h3>
                <p className="text-xs font-black uppercase tracking-wider text-blanc-500 mb-4">
                  {profile.subtitle}
                </p>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium flex-1 mb-5">
                  {profile.description}
                </p>
                <span
                  className={`inline-block text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full border ${profile.border} bg-linear-to-br ${profile.gradient} ${profile.color}`}
                >
                  {profile.highlight}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const abonnementFaqs = [
  {
    q: "Qu’est-ce qui est inclus dans chaque abonnement IPTV ?",
    a: "Chaque abonnement IPTV d’Abonnement Pour IPTV contient 31.000+ chaînes en direct, 140.000+ films et séries à la demande, un guide EPG, la TV en catch-up, des flux 4K Ultra HD et la prise en charge de toutes les applications IPTV. Aucun frais caché pour le sport ou les chaînes supplémentaires.",
  },
  {
    q: "Puis-je résilier mon abonnement IPTV à tout moment ?",
    a: "Oui. Il n’y a aucun contrat fixe. Vous choisissez la durée et pouvez arrêter ou prolonger à l’échéance. Les abonnements en cours restent actifs jusqu’à la fin de la période payée. Aucun frais de résiliation, aucune procédure pénible.",
  },
  {
    q: "Combien de temps avant que mon abonnement IPTV soit actif ?",
    a: "Après le paiement, vous recevez vos identifiants en 5 minutes par e-mail. Aucune activation manuelle n’est nécessaire. Saisissez les identifiants dans votre application IPTV et vous regardez aussitôt — jour et nuit, week-end compris.",
  },
];

export function IptvAbonnementFaq() {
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
              Abonnement IPTV — questions
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-3 text-blanc-50">
              Questions sur votre{" "}
              <span className="text-gradient">abonnement IPTV</span>
            </h2>
          </div>
          <div className="space-y-4">
            {abonnementFaqs.map((item, idx) => (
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
