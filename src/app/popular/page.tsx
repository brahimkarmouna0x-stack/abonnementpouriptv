import type { Metadata } from "next";
import PopularContent from "@/components/sections/PopularContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contenu IPTV populaire — Films, séries & TV en direct | Abonnement Pour IPTV",
  description:
    "Découvrez les films, séries et chaînes TV en direct les plus regardés via Abonnement Pour IPTV. 140.000+ titres en 4K disponibles pour tous les abonnés.",
  path: "/popular",
});

export default function PopularPage() {
  return (
    <main className="min-h-screen">
      <PopularContent />
    </main>
  );
}
