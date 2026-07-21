import { CreditCard, Mail, Package, Play } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Package,
    title: "Choisissez votre forfait",
    description:
      "Sélectionnez l’abonnement qui vous convient — de 1 à 4 connexions simultanées, avec des durées à partir d’1 mois.",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "Payez en toute sécurité",
    description:
      "Finalisez la commande via un moyen de paiement sécurisé. Vos données personnelles sont protégées à tout moment.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    border: "border-rouge-500/25",
  },
  {
    step: "03",
    icon: Mail,
    title: "Recevez vos identifiants",
    description:
      "Aussitôt après le paiement, vous recevez un e-mail avec vos identifiants personnels et un guide d’installation clair.",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
  },
  {
    step: "04",
    icon: Play,
    title: "Commencez à regarder",
    description:
      "Saisissez vos identifiants sur votre appareil et profitez immédiatement de plus de 31.000 chaînes, films et séries en 4K époustouflante.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    border: "border-rouge-500/25",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="hoe-werkt-het"
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 600px" }}
    >
      <div className="absolute inset-x-0 top-0 h-64 bg-linear-to-b from-rouge-500/5 to-transparent pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
            Pour commencer
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            En 4 étapes <span className="text-gradient">prêt à regarder</span>
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            De la commande au streaming en moins de 5 minutes. Aucune
            connaissance technique requise.
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="animate-slide-up glass rounded-3xl p-8 text-center group border border-blanc-50/5 hover:border-blanc-50/10 transition-all duration-300"
                  style={{ animationDelay: `${0.12 * idx}s` }}
                >
                  <div className="relative inline-flex mb-6">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg border ${item.border}`}
                    >
                      <Icon size={26} className={item.color} aria-hidden="true" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-france-500 text-blanc-50 text-[10px] font-black flex items-center justify-center shadow-md">
                      {idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg mb-3 text-blanc-50">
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
      </div>
    </section>
  );
};

export default HowItWorks;
