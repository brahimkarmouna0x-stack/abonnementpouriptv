import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Acheter une IPTV aux Pays-Bas — Abonnement Pour IPTV";

export default function Image() {
  return renderOgImage({
    eyebrow: "Acheter IPTV",
    title: "Acheter une IPTV aux Pays-Bas",
    subtitle: "Commande sécurisée, activation immédiate et streaming en 5 minutes.",
  });
}
