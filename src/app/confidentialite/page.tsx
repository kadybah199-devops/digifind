import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment DigiFind traite les informations transmises via ce site.",
  alternates: { canonical: "/confidentialite" },
};

/* Contenu factuel minimal, à compléter et valider par DigiFind.
   Aucun engagement juridique inventé. */
export default function ConfidentialitePage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Confidentialité"
          title="Politique de confidentialité"
          text="Ce que nous faisons des informations que vous nous transmettez via ce site."
        />
        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="space-y-8 leading-7 text-[#4A5750]">
            <div>
              <h2 className="text-xl">Informations collectées</h2>
              <p className="mt-2">
                Les formulaires de ce site (contact, devis, rendez-vous, candidature au
                programme pilote) collectent uniquement les informations que vous
                saisissez : nom, coordonnées et description de votre besoin. Elles
                servent à traiter votre demande et à vous recontacter.
              </p>
            </div>
            <div>
              <h2 className="text-xl">WhatsApp</h2>
              <p className="mt-2">
                Certains boutons ouvrent WhatsApp avec un message prérempli que vous
                choisissez d’envoyer. L’échange se déroule alors sur WhatsApp, selon
                les conditions de ce service.
              </p>
            </div>
            <div>
              <h2 className="text-xl">Partage</h2>
              <p className="mt-2">
                Vos informations ne sont pas vendues. Elles ne sont partagées qu’avec
                les prestataires techniques nécessaires au fonctionnement du site et
                au traitement de votre demande.
              </p>
            </div>
            <div>
              <h2 className="text-xl">Vos droits</h2>
              <p className="mt-2">
                Vous pouvez demander l’accès, la correction ou la suppression de vos
                informations en nous écrivant sur WhatsApp au{" "}
                <a className="font-semibold text-[#116B53] hover:underline" href="https://wa.me/224610007561" target="_blank" rel="noopener noreferrer">
                  +224 610 00 75 61
                </a>
                .
              </p>
              <p className="mt-2 italic">
                Cette page présente l’essentiel, en langage clair. Une version
                juridique complète sera publiée après validation par DigiFind.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
