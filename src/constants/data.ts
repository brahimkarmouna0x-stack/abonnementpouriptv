import { Link } from ".";
import {
  getIptvGermanPath,
  IPTV_GERMAN_PAGES,
} from "@/content/iptv-german-pages";

export const NAV_LINKS: Link[] = [
  {
    label: "Abonnement Pour IPTV",
    href: "/",
  },
  {
    label: "Tarifs",
    href: "#prijzen",
  },
  {
    label: "Acheter IPTV",
    href: "/iptv-kopen",
  },
  {
    label: "Abonnement",
    href: "/iptv-abonnement",
  },
  {
    label: "Fournisseur",
    href: "/iptv-aanbieder",
  },
  {
    label: "IPTV Pays-Bas",
    href: "/iptv-nederland",
  },
  {
    label: "IPTV Smarters Pro",
    href: "/iptv-smarters-pro",
  },
  {
    label: "Contact",
    href: "/support/contact",
  },
];
export const productsFooterLinks: Link[] = [
  {
    label: "Avantages",
    href: "/#voordelen",
  },
  {
    label: "Tarifs",
    href: "/#prijzen",
  },
  {
    label: "Chaînes",
    href: "/#kanalen",
  },
  {
    label: "Forfaits",
    href: "/#pakketten",
  },
];

export const supportFooterLinks: Link[] = [
  {
    label: "Centre d’aide",
    href: "/support",
  },
  {
    label: "Guides d’installation",
    href: "/support/guides",
  },
  {
    label: "Contact",
    href: "/support/contact",
  },
  {
    label: "État du système",
    href: "/support/status",
  },
  {
    label: "À propos",
    href: "/over-ons",
  },
];

export const categories = [
  {
    name: "Sport",
    count: "Des centaines de chaînes sport",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80&auto=format&fit=crop",
  },
  {
    name: "Films",
    count: "Des milliers de films",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=82&auto=format&fit=crop&crop=entropy",
  },
  {
    name: "Séries",
    count: "Des milliers de séries",
    image:
      "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=1200&q=82&auto=format&fit=crop&crop=entropy",
  },
  {
    name: "Documentaires",
    count: "Large sélection",
    image:
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1200&q=82&auto=format&fit=crop&crop=entropy",
  },
  {
    name: "Chaînes enfants",
    count: "Sûr et varié",
    image:
      "https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=1200&q=82&auto=format&fit=crop&crop=entropy",
  },
  {
    name: "Chaînes internationales",
    count: "190+ pays",
    image:
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200&q=82&auto=format&fit=crop&crop=entropy",
  },
];

export const features = [
  {
    title: "Streaming Ultra HD 4K",
    description:
      "Résolution 4K limpide avec prise en charge HDR. Vivez chaque image avec des détails à couper le souffle.",
    icon: "tv",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    hoverBorder: "hover:border-france-500/40",
  },
  {
    title: "Serveurs ultra-rapides",
    description:
      "Réseau CDN mondial avec 99,9 % de disponibilité. Le contenu est diffusé depuis le serveur le plus proche.",
    icon: "server",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    hoverBorder: "hover:border-rouge-500/40",
  },
  {
    title: "Zéro coupure",
    description:
      "Le streaming à débit adaptatif garantit une lecture fluide, même avec une connexion internet plus lente.",
    icon: "bolt",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    hoverBorder: "hover:border-france-500/40",
  },
  {
    title: "Multi-appareils",
    description:
      "Regardez sur Smart TV, téléphone, tablette ou ordinateur portable. Synchronisation fluide entre tous vos appareils.",
    icon: "mobile",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    hoverBorder: "hover:border-rouge-500/40",
  },
  {
    title: "Chaînes du monde entier",
    description:
      "Accédez à des contenus de plus de 190 pays. Chaînes locales et internationales réunies au même endroit.",
    icon: "globe",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    hoverBorder: "hover:border-france-500/40",
  },
  {
    title: "Service client 24/7",
    description:
      "Une assistance experte jour et nuit. Temps de réponse moyen inférieur à 5 minutes.",
    icon: "headset",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    hoverBorder: "hover:border-rouge-500/40",
  },
];

export const faqs = [
  {
    question: "Qu’est-ce qu’un abonnement IPTV exactement ?",
    answer:
      "Un abonnement IPTV (Internet Protocol Television) vous permet de diffuser des chaînes TV en direct, des films et des séries via votre connexion internet, plutôt que par le câble ou la parabole traditionnels. Avec Abonnement Pour IPTV, vous regardez sur n’importe quel appareil, où que vous soyez, avec plus de 31.000 chaînes et une vaste bibliothèque VOD en 4K.",
  },
  {
    question: "Quels appareils sont pris en charge ?",
    answer:
      "Abonnement Pour IPTV fonctionne sur pratiquement tous les appareils modernes : Smart TV (Samsung, LG, Sony), smartphones et tablettes Android, iPhone et iPad, ordinateurs Windows et Mac, Amazon Fire TV Stick, box Android TV, Chromecast et appareils MAG. Nous prenons aussi en charge les applications IPTV populaires comme IPTV Smarters Pro, TiviMate et VLC.",
  },
  {
    question: "Comment configurer mon abonnement IPTV ?",
    answer:
      "L’installation prend moins de 5 minutes. Après votre commande, vous recevez immédiatement un e-mail contenant votre URL de playlist M3U et vos identifiants Xtream Codes API. Saisissez ces informations dans votre application IPTV préférée et vous pouvez regarder aussitôt. Notre équipe support vous accompagne 24/7 lors de l’installation.",
  },
  {
    question: "Un essai gratuit est-il disponible ?",
    answer:
      "Oui ! Nous proposons un essai IPTV gratuit pour que vous puissiez tester notre service avant de vous décider. La période d’essai donne un accès complet à toutes les chaînes et au contenu VOD. Contactez notre équipe support via WhatsApp pour demander votre essai gratuit.",
  },
  {
    question: "Puis-je regarder sur plusieurs appareils en même temps ?",
    answer:
      "Oui ! Selon votre abonnement, vous pouvez diffuser sur 1 à 4 appareils simultanément. Toute la famille peut ainsi regarder différents programmes en même temps sur différents appareils, sans interruption.",
  },
  {
    question: "De quelle vitesse internet ai-je besoin pour l’IPTV ?",
    answer:
      "Pour un streaming optimal, nous recommandons : qualité SD (10 Mbps), qualité HD (15 Mbps) et 4K Ultra HD (25 Mbps). Notre technologie de streaming adaptatif ajuste automatiquement la qualité à votre connexion afin d’éviter les coupures.",
  },
  {
    question: "Quel est le meilleur fournisseur IPTV aux Pays-Bas ?",
    answer:
      "Le meilleur fournisseur IPTV offre une connexion stable, la qualité 4K, un large choix de chaînes néerlandaises, françaises et internationales, des serveurs rapides et un service client 24/7 fiable. Abonnement Pour IPTV combine tout cela avec des prix compétitifs et un essai gratuit, ce qui nous place parmi les meilleurs fournisseurs IPTV premium des Pays-Bas.",
  },
  {
    question: "L’IPTV est-il légal aux Pays-Bas ?",
    answer:
      "Regarder du contenu via IPTV se situe dans une zone grise. Nous vous conseillons de toujours choisir des services disposant des droits appropriés. Abonnement Pour IPTV fournit un service technique de streaming ; vérifiez toujours la législation locale applicable à votre situation.",
  },
  {
    question: "Quelles chaînes sont disponibles ?",
    answer:
      "Notre offre comprend toutes les chaînes néerlandaises populaires — NPO 1, 2 et 3, RTL 4, 5, 7 et 8, SBS6, Net5, Veronica, Ziggo Sport et ESPN — ainsi que de nombreuses chaînes françaises comme TF1, France 2, France 3, Canal+, M6, BeIN Sports et RMC Sport. Vous accédez en plus à des milliers de chaînes internationales de plus de 190 pays.",
  },
  {
    question: "Puis-je regarder du sport en direct comme la Ligue 1 ou l’Eredivisie ?",
    answer:
      "Absolument. Vous pouvez suivre le sport en direct via BeIN Sports, RMC Sport, Canal+, ESPN, Ziggo Sport et des chaînes sportives internationales. Ligue 1, Eredivisie, Ligue des Champions, Formule 1, tennis et bien plus sont proposés en HD et 4K, pour ne manquer aucun match.",
  },
  {
    question: "Quelle est la différence entre l’IPTV et la télévision par câble classique ?",
    answer:
      "Avec la télévision par câble classique, vous payez un forfait fixe via un câble coaxial ou une parabole. L’IPTV diffuse le contenu par internet, ce qui vous donne bien plus de chaînes, films et séries pour un prix inférieur, sans contrat fixe et utilisable sur tous vos appareils.",
  },
  {
    question: "Comment commander un abonnement IPTV ?",
    answer:
      "Vous choisissez simplement un forfait sur notre page tarifs, sélectionnez le nombre de connexions et la durée, puis finalisez la commande. Aussitôt après, vous recevez vos identifiants par e-mail. Commander une IPTV chez Abonnement Pour IPTV se fait en quelques minutes.",
  },
  {
    question: "Quel lecteur ou application IPTV recommandez-vous ?",
    answer:
      "Les lecteurs IPTV populaires sont IPTV Smarters Pro, TiviMate et VLC. Sur Fire TV Stick, IPTV Smarters Pro fonctionne parfaitement, tandis que TiviMate est le favori sur Android TV. Nous vous fournissons un guide clair pour chaque application.",
  },
  {
    question: "Prenez-vous en charge le streaming 4K et 8K ?",
    answer:
      "Oui. Une grande partie de notre offre est disponible en 4K Ultra HD avec HDR, et une sélection de contenus même en 8K. Pour la 4K, nous recommandons une vitesse internet d’au moins 25 Mbps pour une expérience fluide sans coupure.",
  },
  {
    question: "Abonnement Pour IPTV est-il un abonnement IPTV pas cher ?",
    answer:
      "Nous proposons une IPTV premium à prix compétitif. Plus la durée choisie est longue, plus le tarif mensuel est bas. Nous offrons ainsi l’un des abonnements IPTV les plus avantageux et fiables des Pays-Bas, sans compromis sur la qualité.",
  },
  {
    question: "Comment comparer différents abonnements IPTV ?",
    answer:
      "Pour comparer les abonnements IPTV, tenez compte de la qualité d’image (HD/4K), du nombre de chaînes, de la stabilité des serveurs, du nombre de connexions simultanées, du service client et du prix. Sur notre page tarifs, tout est présenté clairement côte à côte.",
  },
  {
    question: "L’IPTV fonctionne-t-il aussi avec un VPN ?",
    answer:
      "Oui, notre service fonctionne parfaitement avec un VPN. Un VPN peut même être utile si votre fournisseur internet limite certains flux. La qualité du streaming peut légèrement varier selon le serveur VPN choisi.",
  },
  {
    question: "Ai-je aussi accès aux films et séries à la demande (VOD) ?",
    answer:
      "Bien sûr. En plus de la TV en direct, vous accédez à une vaste bibliothèque VOD de films et séries, y compris les dernières sorties. Vous regardez quand cela vous convient, avec des sous-titres lorsqu’ils sont disponibles.",
  },
  {
    question: "Que se passe-t-il si une chaîne ne fonctionne pas ?",
    answer:
      "Nos serveurs sont surveillés 24/7 et les problèmes sont généralement résolus en quelques minutes. Une chaîne ne fonctionne pas malgré tout ? Contactez-nous via WhatsApp ou e-mail ; notre équipe support est disponible jour et nuit.",
  },
  {
    question: "Mon paiement est-il sécurisé ?",
    answer:
      "Tous les paiements passent par une connexion sécurisée. Nous traitons vos données avec soin et ne les partageons jamais avec des tiers. Consultez notre politique de confidentialité pour en savoir plus sur la protection de vos données.",
  },
  {
    question: "Puis-je renouveler ou améliorer mon abonnement IPTV ?",
    answer:
      "Oui, vous pouvez renouveler ou améliorer votre abonnement à tout moment vers plus de connexions ou une durée plus longue. Contactez notre équipe support et nous effectuons la modification sans interruption de votre service.",
  },
  {
    question: "Comment résilier mon abonnement ?",
    answer:
      "Vous pouvez résilier à tout moment en contactant notre équipe support. Il n’y a ni frais de résiliation ni coûts cachés. Votre service reste actif jusqu’à la fin de votre période de facturation en cours.",
  },
];
export const FOOTER_PAGES: Link[] = IPTV_GERMAN_PAGES.map((page) => ({
  label: page.keyword.toLowerCase(),
  href: getIptvGermanPath(page.slug),
}));
