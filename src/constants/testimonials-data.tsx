export interface Testimonial {
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
  border: string;
  time: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Julien Moreau",
    role: "Utilisateur premium",
    content: "Vraiment top ! Au début, j’étais sceptique sur l’IPTV, mais ça fonctionne parfaitement. Aucune coupure pendant le football en direct, c’était le plus important pour moi. L’installation sur mon Apple TV a pris 5 minutes.",
    time: "il y a 2 jours",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5,
    border: "border-france-400/30",
  },
  {
    name: "Camille Lefèvre",
    role: "Cliente vérifiée",
    content: "Enfin un fournisseur qui propose toutes les chaînes françaises sans le moindre problème. La qualité des films est vraiment incroyable. La recherche est parfois un peu lente sur ma vieille Samsung TV, mais rien d’autre à redire.",
    time: "il y a 1 semaine",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 4.5,
    border: "border-rouge-500/30",
  },
  {
    name: "Thomas Girard",
    role: "Passionné de sport",
    content: "Service excellent. J’avais une question sur le paiement et j’ai eu une réponse presque immédiate via WhatsApp. Je l’utilise depuis un mois et je suis totalement convaincu. J’ai déjà résilié mon ancien abonnement TV.",
    time: "il y a 3 semaines",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    rating: 5,
    border: "border-france-400/30",
  },
  {
    name: "Sophie Dubois",
    role: "Cliente vérifiée",
    content: "Mon mari regarde le foot et moi mes séries — idéal de pouvoir regarder en même temps sur deux écrans. L’installation a demandé un peu de réflexion pour la débutante que je suis, mais le guide m’a beaucoup aidée.",
    time: "il y a 1 mois",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 4.5,
    border: "border-france-400/30",
  },
  {
    name: "Maxime Laurent",
    role: "Abonné premium",
    content: "La meilleure qualité que j’aie vue jusqu’ici. J’ai essayé beaucoup d’autres fournisseurs, mais c’est le premier à livrer vraiment de la 4K constante sans coupure. À recommander à tous les fans de sport.",
    time: "il y a 2 mois",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    rating: 5,
    border: "border-rouge-500/30",
  },
  {
    name: "Léa Martin",
    role: "Cliente vérifiée",
    content: "Quel plaisir de retrouver toutes les chaînes françaises maintenant que je vis à l’étranger. Ça marche parfaitement sur iPad et PC. Génial !",
    time: "il y a 3 mois",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    rating: 5,
    border: "border-rouge-500/35",
  },
  {
    name: "Nicolas Bernard",
    role: "Client vérifié",
    content: "Le service client vaut vraiment de l’or. Ils m’ont aidé tard le soir pour l’installation sur ma box Formuler. Le changement de chaîne est ultra-rapide, on dirait de la vraie télé par câble.",
    time: "il y a 4 mois",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
    rating: 5,
    border: "border-france-400/30",
  },
];
