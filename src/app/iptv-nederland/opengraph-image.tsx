import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "IPTV Pays-Bas — toutes les chaînes, sport & 4K — Abonnement Pour IPTV";

export default function Image() {
  return renderOgImage({
    eyebrow: "IPTV Pays-Bas",
    title: "IPTV Pays-Bas",
    subtitle: "Toutes les chaînes françaises & néerlandaises, le football et le sport en 4K.",
  });
}
