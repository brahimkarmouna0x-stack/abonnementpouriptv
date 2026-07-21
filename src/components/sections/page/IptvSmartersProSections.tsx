import {
  Download,
  List,
  Play,
  Settings,
  Smartphone,
} from "lucide-react";

const smartersFeatures = [
  {
    title: "Prise en charge des playlists M3U",
    desc: "IPTV Smarters Pro charge instantanément n’importe quel lien M3U. Collez l’URL de votre playlist et toutes les chaînes apparaissent aussitôt, triées dans l’application.",
  },
  {
    title: "API Xtream Codes",
    desc: "Connectez-vous avec votre nom d’utilisateur, votre mot de passe et l’adresse du serveur d’Abonnement Pour IPTV. L’application récupère automatiquement vos chaînes, la VOD et l’EPG.",
  },
  {
    title: "TV en direct, VOD et séries",
    desc: "Une seule application pour tout : chaînes en direct, films à la demande et séries dans des onglets séparés. Basculez sans effort d’un contenu à l’autre.",
  },
  {
    title: "Guide électronique des programmes (EPG)",
    desc: "IPTV Smarters Pro affiche le guide EPG complet. Voyez ce qui passe maintenant et plus tard sur chaque chaîne.",
  },
  {
    title: "Multi-écrans & contrôle parental",
    desc: "Créez plusieurs profils pour chaque membre de la famille, avec ses propres favoris et un contrôle parental par profil.",
  },
  {
    title: "Streaming 4K & HDR",
    desc: "L’application prend entièrement en charge le contenu 4K UHD et HDR. Reliez votre compte Abonnement Pour IPTV pour une qualité d’image maximale.",
  },
];

export function IptvSmartersAbout() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 680px" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            L’application expliquée
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Qu’est-ce qu’
            <span className="text-gradient">IPTV Smarters Pro</span> ?
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            IPTV Smarters Pro est l’une des applications IPTV les plus populaires au
            monde. Elle fonctionne parfaitement avec votre abonnement Abonnement Pour
            IPTV sur Android, iOS, Fire TV Stick et plus encore.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {smartersFeatures.map((item, idx) => (
            <div
              key={idx}
              className="animate-slide-up glass rounded-2xl p-6 border border-blanc-50/5 hover:border-france-400/20 transition-all duration-300 group"
              style={{ animationDelay: `${0.07 * idx}s` }}
            >
              <h3 className="font-display font-bold text-base mb-2 text-blanc-50">
                {item.title}
              </h3>
              <p className="text-blanc-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const installSteps = [
  {
    step: "01",
    icon: Download,
    title: "Téléchargez IPTV Smarters Pro",
    desc: 'Cherchez « IPTV Smarters Pro » sur le Google Play Store, l’Apple App Store ou l’Amazon Appstore. Téléchargez et installez l’application gratuite sur votre appareil.',
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
  },
  {
    step: "02",
    icon: Settings,
    title: "Choisissez votre méthode de connexion",
    desc: 'Ouvrez l’application et choisissez « Login with Xtream Codes API » pour la configuration la plus simple, ou « Add URL/M3U » si vous avez reçu un lien de playlist d’Abonnement Pour IPTV.',
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    border: "border-rouge-500/25",
  },
  {
    step: "03",
    icon: List,
    title: "Saisissez vos identifiants Abonnement Pour IPTV",
    desc: "Entrez votre nom d’utilisateur, votre mot de passe et l’URL du serveur reçus par e-mail après l’achat. Appuyez sur Ajouter — l’application charge vos chaînes automatiquement.",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
  },
  {
    step: "04",
    icon: Smartphone,
    title: "Réglez vos préférences",
    desc: "Ajoutez vos chaînes favorites, configurez l’EPG pour le guide des programmes et activez le contrôle parental si vous le souhaitez. L’interface est en anglais mais intuitive.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    border: "border-rouge-500/25",
  },
  {
    step: "05",
    icon: Play,
    title: "Commencez à streamer",
    desc: "Sélectionnez Live TV, VOD ou Séries et choisissez une chaîne ou un film. IPTV Smarters Pro se connecte immédiatement aux serveurs d’Abonnement Pour IPTV pour un flux 4K stable.",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
  },
];

export function IptvSmartersInstall() {
  return (
    <section
      className="py-24 relative overflow-hidden bg-black/25"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 680px" }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
            Pas à pas
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Installer <span className="text-gradient">IPTV Smarters Pro</span> avec
            Abonnement Pour IPTV
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Du téléchargement à la TV en direct en moins de 5 minutes — suivez ces
            étapes simples pour IPTV Smarters Pro.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-10 top-10 bottom-10 w-px bg-linear-to-b from-france-500/30 via-rouge-500/20 to-transparent"
          />

          <div className="space-y-6">
            {installSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="animate-slide-up glass rounded-3xl p-6 lg:p-7 border border-blanc-50/5 hover:border-france-400/20 transition-all duration-300 flex gap-5 lg:gap-7 items-start group"
                  style={{ animationDelay: `${0.1 * idx}s` }}
                >
                  <div className="relative shrink-0">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center border ${item.border} group-hover:scale-105 transition-transform duration-300`}
                    >
                      <Icon
                        size={24}
                        className={item.color}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-france-500 text-blanc-50 text-[10px] font-black flex items-center justify-center shadow-md">
                      {idx + 1}
                    </span>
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
      </div>
    </section>
  );
}
