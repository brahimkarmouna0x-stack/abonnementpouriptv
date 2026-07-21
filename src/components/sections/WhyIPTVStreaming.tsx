import {
  BadgeCheck,
  HeadphonesIcon,
  MonitorPlay,
  PackageCheck,
  Server,
  Tv2,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    icon: Tv2,
    title: "Abonnement Pour IPTV offre le plus grand catalogue des Pays-Bas",
    description:
      "Avec plus de 31.000 chaînes en direct et 140.000+ films et séries, Abonnement Pour IPTV propose le forfait IPTV le plus complet du marché — des chaînes françaises et néerlandaises aux chaînes d’info internationales et aux grands événements sportifs.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    number: "02",
    icon: Server,
    title: "Abonnement Pour IPTV garantit 99,9 % de disponibilité",
    description:
      "Abonnement Pour IPTV fonctionne sur des serveurs redondants à haute disponibilité répartis sur plusieurs centres de données. En cas de panne, nous basculons automatiquement pour que vous ne manquiez jamais une seconde.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
  {
    number: "03",
    icon: MonitorPlay,
    title: "Abonnement Pour IPTV délivre une vraie qualité 4K",
    description:
      "Aucun artefact de compression ni bord pixelisé. Abonnement Pour IPTV diffuse en véritable 4K Ultra HD avec prise en charge HDR, pour que chaque film, série et match en direct soit spectaculaire.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    number: "04",
    icon: HeadphonesIcon,
    title: "Abonnement Pour IPTV vous aide 24/7 via WhatsApp",
    description:
      "Notre équipe support est joignable jour et nuit via WhatsApp, avec un temps de réponse moyen inférieur à 5 minutes. Abonnement Pour IPTV veille à ce que vous soyez toujours aidé rapidement.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
  {
    number: "05",
    icon: BadgeCheck,
    title: "Abonnement Pour IPTV sans engagement ni frais cachés",
    description:
      "Pas de contrat annuel, pas de frais d’installation, pas de tarifs cachés. Abonnement Pour IPTV repose sur une transparence totale : vous ne payez que ce que vous utilisez et arrêtez quand vous voulez.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    number: "06",
    icon: PackageCheck,
    title: "Abonnement Pour IPTV est actif immédiatement après la commande",
    description:
      "Aussitôt après votre paiement, vous recevez vos identifiants personnels par e-mail. L’activation d’Abonnement Pour IPTV prend en moyenne moins de 5 minutes — aucune attente, aucun technicien à domicile.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
];

const WhyIPTVStreaming = () => {
  return (
    <section
      id="waarom-iptv-streaming"
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}
    >
      <div className="absolute left-0 top-1/3 w-[400px] h-[400px] bg-rouge-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
            Pourquoi Abonnement Pour IPTV
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            6 raisons de choisir{" "}
            <span className="text-gradient">Abonnement Pour IPTV</span>
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Abonnement Pour IPTV combine un choix de chaînes inégalé, une qualité
            4K et un service personnalisé — pour un tarif fixe et bas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="animate-slide-up glass rounded-3xl p-7 group border border-blanc-50/5 hover:border-france-400/20 transition-all duration-300"
                style={{ animationDelay: `${0.08 * idx}s` }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 border ${item.border}`}
                  >
                    <Icon size={22} className={item.color} aria-hidden="true" />
                  </div>
                  <span className="text-4xl font-black text-blanc-50/8 leading-none mt-1 select-none">
                    {item.number}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg mb-3 text-blanc-50 leading-snug">
                  {item.title}
                </h3>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyIPTVStreaming;
