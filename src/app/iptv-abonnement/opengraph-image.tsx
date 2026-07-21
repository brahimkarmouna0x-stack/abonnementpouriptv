import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Le meilleur abonnement IPTV des Pays-Bas — Abonnement Pour IPTV";

export default function Image() {
  return renderOgImage({
    eyebrow: "Abonnement IPTV",
    title: "Le meilleur abonnement IPTV",
    subtitle: "Durées flexibles, des milliers de chaînes et une qualité 4K/8K.",
  });
}
