import { Clapperboard, Globe2, Trophy, Tv } from "lucide-react";

const highlights = [
  {
    icon: Tv,
    eyebrow: "31.000+ chaînes",
    title: "Télévision en direct",
    description:
      "Toutes les chaînes françaises et néerlandaises, la TV régionale et des centaines de chaînes d’info internationales — en direct et sans latence.",
    bullets: ["Chaînes généralistes FR", "Chaînes cinéma & culture", "Chaînes publiques & privées NL"],
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/25",
    glow: "hover:border-france-400/35",
    badge: "bg-france-500/15 text-france-300 border-france-500/20",
  },
  {
    icon: Clapperboard,
    eyebrow: "140.000+ titres",
    title: "Films & séries",
    description:
      "Une vaste bibliothèque vidéo avec les derniers blockbusters, les classiques et des séries à binge-watcher en 4K HDR.",
    bullets: ["Dernières sorties", "Séries populaires", "Documentaires & animés"],
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/25",
    glow: "hover:border-rouge-400/35",
    badge: "bg-rouge-500/15 text-rouge-300 border-rouge-500/20",
  },
  {
    icon: Trophy,
    eyebrow: "Toutes les grandes compétitions",
    title: "Sport & événements",
    description:
      "Du football aux grandes compétitions européennes, en passant par le sport automobile, le tennis et bien plus — ne manquez plus aucun match.",
    bullets: ["Football en direct", "Sport automobile", "Tennis & cyclisme"],
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/25",
    glow: "hover:border-france-400/35",
    badge: "bg-france-500/15 text-france-300 border-france-500/20",
  },
  {
    icon: Globe2,
    eyebrow: "190+ pays",
    title: "Chaînes internationales",
    description:
      "Regardez des chaînes arabes, turques, marocaines, anglaises et des dizaines d’autres chaînes internationales — le tout dans un seul abonnement.",
    bullets: ["Arabe & turc", "Marocain & français", "R-U, US & plus"],
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/25",
    glow: "hover:border-rouge-400/35",
    badge: "bg-rouge-500/15 text-rouge-300 border-rouge-500/20",
  },
];

const ContentHighlights = () => {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 700px" }}
    >
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-125 bg-france-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Votre divertissement
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Tout ce que vous voulez regarder,{" "}
            <span className="text-gradient">au même endroit</span>
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Des infos en direct aux blockbusters, du spectacle sportif aux chaînes
            internationales — Abonnement Pour IPTV a tout.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`animate-slide-up glass rounded-3xl p-7 group border border-blanc-50/5 ${item.glow} transition-all duration-300 flex flex-col`}
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg border ${item.border}`}
                >
                  <Icon size={24} className={item.color} aria-hidden="true" />
                </div>

                <span
                  className={`inline-block self-start text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border mb-3 ${item.badge}`}
                >
                  {item.eyebrow}
                </span>

                <h3 className="font-display font-bold text-xl mb-3 text-blanc-50">
                  {item.title}
                </h3>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium mb-5 flex-1">
                  {item.description}
                </p>

                <ul className="space-y-1.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 text-blanc-300 text-sm"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${item.color.replace("text-", "bg-")}`}
                        aria-hidden="true"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContentHighlights;
