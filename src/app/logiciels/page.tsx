import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { ProductCard, StatusBadge, products, type ProductStatus } from "@/components/products";

export const metadata = {
  title: "Nos logiciels métier en Guinée",
  description:
    "Découvrez les logiciels métier DigiFind : Schoolia, gestion d’école disponible maintenant, DigiFind MSP et DigiFind SiteOps en pilote sur invitation, avec captures réelles des applications. Yaaden, covoiturage en pilote.",
};

const statuses: { status: ProductStatus; meaning: string }[] = [
  {
    status: "disponible",
    meaning:
      "Le logiciel est terminé, commercialisé et utilisable par les clients. Vous pouvez demander une démonstration et souscrire.",
  },
  {
    status: "pilote",
    meaning:
      "Le logiciel fonctionne et s'utilise sur invitation : demande dans l'application, validation par DigiFind, puis code d'accès. Pas d'inscription libre.",
  },
  {
    status: "developpement",
    meaning:
      "Le logiciel est en cours de conception. Il n'est pas encore utilisable ; les visuels présentés sont alors des maquettes étiquetées.",
  },
  {
    status: "prochainement",
    meaning:
      "Le logiciel est annoncé dans notre feuille de route, mais son développement n'a pas encore commencé.",
  },
];

export default function LogicielsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Nos logiciels"
          title="Des logiciels pensés pour"
          accent="votre métier."
          text="Secteur par secteur. Chaque produit affiche son statut réel, sans promesse déguisée."
          image="/photos/hero-equipe-1280.svg"
          imageAlt="Équipe professionnelle africaine autour d'un ordinateur"
          caption="Des logiciels métier, des statuts réels."
        />

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Le catalogue</p>
              </div>
              <h2 className="mt-5 max-w-2xl text-3xl sm:text-4xl">
                Quatre produits, leurs statuts réels, <span className="signature text-[#116B53]">en toute transparence.</span>
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#37443C]">
                Soyons clairs dès le départ : <strong className="text-[#092F29]">Schoolia est
                disponible maintenant</strong> pour les écoles privées. DigiFind MSP et DigiFind
                SiteOps sont en <strong className="text-[#092F29]">pilote sur invitation</strong>.
                Les captures ci-dessous sont celles des applications réelles, avec des données
                d&apos;exemple. Yaaden est l&apos;application de covoiturage développée par
                DigiFind ; elle est en pilote, premiers conducteurs en recrutement.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {products.map((product, index) => (
                <Reveal key={product.slug} delay={index * 120} className="h-full">
                  <ProductCard product={product} index={index} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[#092F29]/40 bg-[#F8F8F5] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Lire le catalogue</p>
              </div>
              <h2 className="mt-5 max-w-2xl text-3xl sm:text-4xl">Ce que signifient les statuts</h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#37443C]">
                Un cabinet qui développe ses propres logiciels doit dire où en sont ses produits. Voici les quatre statuts que vous
                rencontrerez dans ce catalogue, et ce qu&apos;ils engagent de notre part.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {statuses.map((item, index) => (
                <Reveal key={item.status} delay={index * 100} className="h-full">
                  <article className="card flex h-full flex-col p-6">
                    <StatusBadge status={item.status} />
                    <p className="mt-4 leading-7 text-[#37443C]">{item.meaning}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={150}>
              <p className="mt-10 max-w-3xl leading-8 text-[#37443C]">
                Aujourd&apos;hui, DigiFind MSP et DigiFind SiteOps portent le statut{" "}
                <strong className="text-[#092F29]">« Pilote sur invitation »</strong>, et Yaaden
                le statut <strong className="text-[#092F29]">« Pilote »</strong> : l&apos;application fonctionne, les
                premiers conducteurs sont en recrutement.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="py-20" aria-labelledby="prix-pilote">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Prix et pilote</p>
              </div>
              <h2 id="prix-pilote" className="mt-5 max-w-2xl text-3xl sm:text-4xl">
                Des prix annoncés, un pilote en toute clarté
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Reveal className="h-full">
                <article className="card service-card h-full p-8">
                  <h3 className="text-2xl">PaySuivi, disponible en lancement</h3>
                  <p className="mt-4 leading-8 text-[#37443C]">
                    Notre suivi des paiements pour écoles privées, vendeurs WhatsApp et PME :
                    qui vous doit encore, qui a payé, qui relancer, avec reçus.
                  </p>
                  <ul className="mt-5 space-y-2.5 leading-7 text-[#37443C]">
                    <li><strong className="text-[#092F29]">Vendeur : 45 000 GNF</strong></li>
                    <li><strong className="text-[#092F29]">PME : 125 000 GNF</strong></li>
                    <li><strong className="text-[#092F29]">École : 175 000 GNF</strong></li>
                  </ul>
                  <p className="mt-5 leading-7 text-[#37443C]">
                    Pour les services et le sur-mesure : devis gratuit, prix annoncé
                    avant de commencer, délai écrit dans le devis.
                  </p>
                </article>
              </Reveal>
              <Reveal delay={120} className="h-full">
                <article className="card service-card h-full p-8">
                  <h3 className="text-2xl">Ce que reçoit une organisation pilote</h3>
                  <ul className="mt-5 space-y-3 leading-7 text-[#37443C]">
                    <li><strong className="text-[#092F29]">Accès sur invitation</strong> : demande dans l&apos;application, validation, code d&apos;accès.</li>
                    <li><strong className="text-[#092F29]">Accompagnement direct</strong> de l&apos;équipe DigiFind, sur vos cas réels.</li>
                    <li><strong className="text-[#092F29]">Votre retour d&apos;expérience</strong> façonne le produit final.</li>
                  </ul>
                  <p className="mt-5 leading-7 text-[#37443C]">
                    Les conditions du pilote — durée, éventuelle participation, engagement —
                    vous sont présentées avant toute candidature. Aucun engagement caché.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-[#092F29] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="eyebrow-on-dark">Votre métier d&apos;abord</p>
              <h2 className="mt-5 max-w-2xl text-3xl !text-[#F8F8F5] sm:text-4xl">
                Vous recherchez un outil adapté à votre activité ?
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#D9A97E]">
                Prestataire informatique, entreprise de services multisites, ou un autre métier confronté à un problème
                de gestion précis : décrivez-nous votre besoin. Vos retours nourrissent directement l&apos;évolution de
                nos logiciels.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-on-dark">
                  Parlons de votre besoin
                </Link>
                <Link href="/expertises" className="btn-secondary">
                  Découvrir nos solutions sur mesure
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#E9EFEA]" aria-label="Illustration">
          <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
            <figure>
              <div className="photo-frame photo-shadow-forest aspect-[21/9] w-full">
                <img src="/photos/prop-b-yaaden-1200.svg" width="1024" height="683" loading="lazy" decoding="async" alt="Conducteur accueillant deux passagères à Conakry" />
              </div>
              <figcaption className="photo-caption mt-4">Yaaden — le pilote déjà sur la route.</figcaption>
            </figure>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
