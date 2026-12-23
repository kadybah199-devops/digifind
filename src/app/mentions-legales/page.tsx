import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site DigiFind.",
  alternates: { canonical: "/mentions-legales" },
};

/* Contenu factuel minimal : les informations d'immatriculation complètes
   seront ajoutées par DigiFind. Aucune mention juridique inventée. */
export default function MentionsLegalesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Mentions légales"
          title="Mentions légales"
          text="Informations relatives à l'éditeur de ce site."
        />
        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="space-y-8 leading-7 text-[#37443C]">
            <div>
              <h2 className="text-xl">Éditeur du site</h2>
              <p className="mt-2">
                DigiFind — cabinet de conseil et d’intégration en transformation
                numérique, Conakry, Guinée.
              </p>
              <p className="mt-2">
                Contact : WhatsApp{" "}
                <a className="font-semibold text-[#116B53] hover:underline" href="https://wa.me/224610007561" target="_blank" rel="noopener noreferrer">
                  +224 610 00 75 61
                </a>
                .
              </p>
              <p className="mt-2 italic">
                Les informations d’immatriculation complètes (forme juridique, numéro
                d’enregistrement, adresse du siège) seront publiées ici dès leur
                confirmation par DigiFind.
              </p>
            </div>
            <div>
              <h2 className="text-xl">Propriété intellectuelle</h2>
              <p className="mt-2">
                Les contenus de ce site (textes, logo, visuels) appartiennent à
                DigiFind, sauf mention contraire. Les captures des applications
                DigiFind MSP et DigiFind SiteOps montrent des données d&apos;exemple ;
                les maquettes éventuelles sont étiquetées comme telles.
              </p>
            </div>
            <div>
              <h2 className="text-xl">Responsabilité</h2>
              <p className="mt-2">
                DigiFind s’efforce de publier des informations exactes et à jour, sans
                garantir l’absence d’erreurs. Les statuts des produits (disponible,
                pilote sur invitation, en développement) sont indiqués sur chaque page concernée.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
