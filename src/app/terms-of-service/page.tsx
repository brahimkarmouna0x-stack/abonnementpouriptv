import type { Metadata } from "next";
import { Info, MessageCircle } from "lucide-react";
import { getPhoneNumber, whatsappUrl } from "@/lib/settings";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Conditions générales de l’abonnement IPTV | Abonnement Pour IPTV",
  description:
    "Lisez les conditions générales d’Abonnement Pour IPTV pour votre abonnement IPTV. Des règles claires sur l’utilisation, le paiement et la garantie.",
  path: "/terms-of-service",
});

const TermsOfServicePage = async () => {
  const phone = await getPhoneNumber();
  const whatsapp = phone ? whatsappUrl(phone) : "#";
  return (
    <main className="pt-28 sm:pt-32 pb-20 sm:pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
            Mentions légales
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl mb-6 text-blanc-50 leading-tight">
            Conditions <span className="text-gradient">générales</span>
          </h1>
          <p className="text-blanc-400 text-lg">
            Dernière mise à jour : 6 mai 2026
          </p>
        </div>

        <div className="glass rounded-2xl p-5 sm:p-8 lg:p-12 space-y-10 sm:space-y-12 animate-slide-up">
          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">1. Acceptation des conditions</h2>
            <p className="text-blanc-300 leading-relaxed">
              En visitant ou en utilisant Abonnement Pour IPTV, vous acceptez ces conditions générales. Si vous n’acceptez pas l’ensemble des conditions, vous ne pouvez pas utiliser le service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">2. Description du service</h2>
            <p className="text-blanc-300 leading-relaxed">
              Abonnement Pour IPTV propose un service d’abonnement IPTV qui donne aux utilisateurs accès à des chaînes TV en direct et à du contenu à la demande via internet. La disponibilité du contenu peut varier selon la région et est susceptible d’évoluer.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">3. Obligations de l’utilisateur</h2>
            <ul className="space-y-4">
              {[
                "Vous devez avoir au moins 18 ans pour utiliser ce service.",
                "Vous êtes responsable de la confidentialité de votre compte.",
                "Le service est exclusivement destiné à un usage personnel et non commercial.",
                "Vous vous engagez à ne pas diffuser ni publier le contenu proposé.",
                "Un abonnement n’est valable que pour le nombre de connexions d’appareils indiqué."
              ].map((item, index) => (
                <li key={index} className="flex gap-3 text-blanc-300">
                  <Info
                    className="mt-1 h-5 w-5 shrink-0 text-rouge-500"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">4. Paiement et remboursements</h2>
            <p className="text-blanc-300 leading-relaxed">
              Les abonnements sont facturés à l’avance sur une base récurrente. Tous les paiements sont non remboursables, sauf obligation légale ou disposition contraire de notre politique de remboursement. Nous nous réservons le droit de modifier nos prix à tout moment moyennant un préavis.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">5. Limitation de responsabilité</h2>
            <p className="text-blanc-300 leading-relaxed">
              Abonnement Pour IPTV n’est pas responsable des dommages indirects, accessoires, spéciaux ou consécutifs résultant de l’utilisation ou de l’impossibilité d’utiliser le service.
            </p>
          </section>

          <section className="pt-8 border-t border-blanc-50/10 text-center">
            <p className="text-blanc-400 mb-6 font-medium">
              Besoin d’un éclaircissement sur nos conditions ?
            </p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass text-blanc-50 font-bold hover:bg-blanc-50/10 transition-all border border-blanc-50/10"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Discuter sur WhatsApp
            </a>
          </section>
        </div>
      </div>
    </main>
  );
};

export default TermsOfServicePage;
