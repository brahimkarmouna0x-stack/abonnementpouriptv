import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Configurer IPTV Smarters Pro — Abonnement Pour IPTV";

export default function Image() {
  return renderOgImage({
    eyebrow: "IPTV Smarters Pro",
    title: "Configurer IPTV Smarters Pro",
    subtitle: "Connexion avec M3U ou Xtream Codes — pas à pas.",
  });
}
