import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Votre fournisseur IPTV fiable aux Pays-Bas — Abonnement Pour IPTV";

export default function Image() {
  return renderOgImage({
    eyebrow: "Fournisseur IPTV",
    title: "Votre fournisseur IPTV fiable",
    subtitle: "99,9 % de disponibilité, qualité 4K et support francophone 24/7.",
  });
}
