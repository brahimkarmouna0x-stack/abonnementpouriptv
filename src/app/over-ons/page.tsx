import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import PageHero from "@/components/sections/page/PageHero";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = buildMetadata({
  title: "À propos | Abonnement Pour IPTV — Le fournisseur IPTV des Pays-Bas",
  description:
    "Découvrez Abonnement Pour IPTV, le fournisseur IPTV premium le plus fiable des Pays-Bas. Nous offrons un support 24/7 et 99,9 % de disponibilité.",
  path: "/over-ons",
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([
            { name: "Accueil", url: "https://abonnementpouriptv.nl" },
            { name: "À propos", url: "https://abonnementpouriptv.nl/over-ons" },
          ])),
        }}
      />
      <main className="flex-1 bg-france-950">
      <PageHero
        hero={{
          headline: "À propos d’Abonnement Pour IPTV",
          subheadline:
            "Le fournisseur IPTV premium le plus fiable des Pays-Bas. Nous croyons en la qualité, la stabilité et la satisfaction client 24/7.",
          cta: { label: "Voir les abonnements", href: "/#pakketten" },
          badgeTags: ["Fiable", "Support 24/7", "Premium 4K"],
        }}
      >
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "À propos", href: "/over-ons" },
          ]}
        />
      </PageHero>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl text-blanc-50">
          <div className="prose prose-invert lg:prose-lg mx-auto prose-a:text-france-400 hover:prose-a:text-france-300">
            <h2>Qui sommes-nous</h2>
            <p>
              Chez <strong>Abonnement Pour IPTV</strong>, nous nous engageons à offrir l’expérience de télévision ultime aux francophones vivant aux Pays-Bas.
              En tant que fournisseur IPTV de référence, nous combinons une technologie de streaming avancée et un service client inégalé.
            </p>

            <h2>Notre mission</h2>
            <p>
              Notre mission est simple : rendre le divertissement sans limites accessible à tous, sans coupure, sans frais cachés et avec la plus haute qualité d’image (4K et 8K HDR).
            </p>

            <h2>Pourquoi nous choisir ?</h2>
            <ul>
              <li><strong>Fiabilité :</strong> nos serveurs offrent une disponibilité garantie de 99,9 %.</li>
              <li><strong>Qualité :</strong> nous proposons des milliers de chaînes en direct et une vaste bibliothèque VOD en qualité 4K limpide.</li>
              <li><strong>Service client :</strong> notre équipe est disponible 24/7 via WhatsApp pour vous aider à l’installation ou pour toute question technique.</li>
            </ul>

            <h2>Contactez-nous</h2>
            <p>
              Vous avez des questions ou souhaitez en savoir plus sur nos services ? Visitez notre <a href="/support">page d’assistance</a> ou contactez-nous directement via WhatsApp.
            </p>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
