import type { Metadata } from "next";
import PopularContent from "@/components/sections/PopularContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contenu populaire — Films & séries à découvrir | Abonnement Pour IPTV",
  description:
    "Explorez les films et séries les plus populaires du moment et les catégories de contenu proposées par Abonnement Pour IPTV. Données de films/séries fournies par TMDB.",
  path: "/popular",
});

export default function PopularPage() {
  return (
    <main className="min-h-screen">
      <PopularContent />
    </main>
  );
}
