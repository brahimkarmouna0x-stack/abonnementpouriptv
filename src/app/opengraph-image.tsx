import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Abonnement Pour IPTV — Abonnement IPTV premium aux Pays-Bas";

export default function Image() {
  return renderOgImage({
    eyebrow: "IPTV Premium · Pays-Bas",
    title: "Abonnement IPTV Pays-Bas — 31.000+ chaînes en 4K",
    subtitle: "Des milliers de chaînes & films en 4K/8K. Activation immédiate.",
  });
}
