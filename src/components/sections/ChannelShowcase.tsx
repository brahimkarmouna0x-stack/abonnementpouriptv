// NOTE: These are GENERIC content categories, not named third-party
// broadcasters. The previous version listed specific broadcaster/channel
// trademarks (beIN Sports, Canal+, ESPN, BBC, National Geographic, …) framed as
// included channels. Those were removed for trademark/broadcast-licensing
// compliance. Do not reintroduce named third-party channels as "included"
// without a documented carriage/distribution licence.
const dutchChannels = [
  { name: "Chaînes généralistes FR", tag: "Généraliste" },
  { name: "Chaînes publiques FR", tag: "Public" },
  { name: "Divertissement FR", tag: "Divertissement" },
  { name: "Cinéma & séries", tag: "Ciné" },
  { name: "Sport en direct", tag: "Sport" },
  { name: "Football", tag: "Sport" },
  { name: "Chaînes publiques NL", tag: "Public NL" },
  { name: "Divertissement NL", tag: "Divertissement" },
  { name: "Chaînes régionales NL", tag: "Régional" },
  { name: "Chaînes sport NL", tag: "Sport" },
];

const internationalChannels = [
  { name: "Chaînes info (R-U)", tag: "R-U" },
  { name: "Actualités internationales", tag: "Actu" },
  { name: "Documentaires", tag: "Docu" },
  { name: "Découverte & nature", tag: "Docu" },
  { name: "Sport international", tag: "Sport" },
  { name: "Chaînes culture", tag: "Culture" },
  { name: "Sport automobile", tag: "Sport" },
  { name: "Actualités arabes", tag: "Actu" },
  { name: "Chaînes francophones", tag: "Français" },
  { name: "Sports de combat", tag: "Sport" },
  { name: "Chaînes cinéma", tag: "Ciné" },
  { name: "Chaînes suisses", tag: "Suisse" },
];

interface ChannelPillProps {
  name: string;
  tag: string;
  variant?: "primary" | "secondary";
}

const ChannelPill = ({ name, tag, variant = "primary" }: ChannelPillProps) => (
  <div
    className={`flex items-center gap-3 rounded-2xl px-4 py-3 border transition-all duration-200 hover:-translate-y-0.5 cursor-default ${
      variant === "primary"
        ? "glass border-france-400/15 hover:border-france-400/30"
        : "glass border-blanc-50/5 hover:border-blanc-50/10"
    }`}
  >
    <div
      className={`w-2 h-2 rounded-full shrink-0 ${
        variant === "primary" ? "bg-france-400" : "bg-blanc-500"
      }`}
    />
    <span className="font-bold text-blanc-50 text-sm whitespace-nowrap">{name}</span>
    <span
      className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
        variant === "primary"
          ? "bg-france-500/15 text-france-300"
          : "bg-blanc-50/5 text-blanc-500"
      }`}
    >
      {tag}
    </span>
  </div>
);

const ChannelShowcase = () => {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 600px" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Offre de chaînes
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Chaînes <span className="text-gradient">populaires</span>
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Des chaînes françaises et néerlandaises aux grandes compétitions
            sportives internationales — le tout dans un seul abonnement.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px flex-1 bg-blanc-50/5" />
              <span className="text-xs font-black uppercase tracking-widest text-france-400">
                Chaînes françaises & néerlandaises
              </span>
              <span className="h-px flex-1 bg-blanc-50/5" />
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              {dutchChannels.map((ch) => (
                <ChannelPill key={ch.name} {...ch} variant="primary" />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px flex-1 bg-blanc-50/5" />
              <span className="text-xs font-black uppercase tracking-widest text-blanc-500">
                Chaînes internationales
              </span>
              <span className="h-px flex-1 bg-blanc-50/5" />
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              {internationalChannels.map((ch) => (
                <ChannelPill key={ch.name} {...ch} variant="secondary" />
              ))}
            </div>
          </div>

          <p className="text-center text-blanc-500 text-sm font-medium">
            + <span className="text-blanc-300 font-bold">30.976 autres chaînes</span> de
            plus de 190 pays
          </p>
        </div>
      </div>
    </section>
  );
};

export default ChannelShowcase;
