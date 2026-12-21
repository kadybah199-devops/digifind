import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { PilotBadge, ProductMockup, pilotContactHref, pilotWhatsappHref, products, PilotInfo } from "@/components/products";

export const metadata = {
  title: "DigiFind SiteOps — Suivi des équipes et sites en Guinée",
  description:
    "DigiFind SiteOps, en développement en Guinée : suivi des équipes multisites, planning, checklists, preuves d'exécution et rapports terrain. Programme pilote ouvert aux entreprises de services.",
};

const product = products[1];

const questions = [
  {
    word: "Quoi",
    title: "Ce qui a été fait",
    text: "Nettoyage, entretien, maintenance de locaux : chaque prestation prévue au contrat doit pouvoir être distinguée de ce qui a réellement été réalisé sur le site.",
  },
  {
    word: "Qui",
    title: "Par quelle équipe",
    text: "Équipes réparties, remplacements, absences : savoir qui était présent sur chaque site évite les zones grises quand un client signale un manquement.",
  },
  {
    word: "Quand",
    title: "À quel moment",
    text: "Heures d'arrivée et de départ, durée de la prestation : le temps passé sur site est la base du contrat comme de la facturation.",
  },
  {
    word: "Preuve",
    title: "Avec quelle preuve",
    text: "Photos, observations, checklists validées : une preuve d'exécution datée vaut mieux qu'une discussion sans fin avec le client.",
  },
];

const modules = [
  { name: "Clients et contrats", text: "Les clients, leurs contrats et les prestations promises sur chaque site." },
  { name: "Sites", text: "Chaque lieu d'intervention décrit : adresse, accès, particularités et consignes." },
  { name: "Équipes", text: "Les agents et les équipes, leurs affectations et leurs rôles sur le terrain." },
  { name: "Planning", text: "Les passages prévus par site et par équipe, visibles avant le jour même." },
  { name: "Présences", text: "Qui est arrivé, qui est parti, à quelle heure — constaté sur place, pas reconstruit après coup." },
  { name: "Checklists", text: "Les tâches à accomplir sur chaque site, cochées au fur et à mesure de la prestation." },
  { name: "Contrôle qualité", text: "Les vérifications effectuées, les écarts constatés et les actions correctives." },
  { name: "Preuves d'exécution", text: "Photos, observations, heures et validation : la trace de ce qui a été fait." },
  { name: "Rapports", text: "Des rapports par site et par période, prêts à partager avec le client." },
  { name: "Pilotage", text: "La vue d'ensemble : sites couverts, prestations réalisées, points de vigilance." },
];

export default function SiteOpsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Services multisites"
          title="DigiFind SiteOps"
          accent="— savoir ce qui a été fait, partout."
          text="Équipes, sites, prestations : savoir ce qui a été fait, par qui, avec quelle preuve."
          badge={<PilotBadge />}
          image="/motion/siteops-terrain.svg"
          imageAlt="Équipe de terrain en ronde sur un site"
          caption="Illustration du terrain — pas une capture produit."
        />

        <section className="border-b border-[#092F29]/40 bg-[#F8F8F5]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-5 px-4 py-8 sm:px-6 lg:px-8">
            <PilotBadge />
            <p className="max-w-2xl leading-7 text-[#37443C]">
              <strong className="text-[#092F29]">DigiFind SiteOps est en développement</strong> : il n&apos;est pas
              encore commercialisé et aucun tarif n&apos;est annoncé. Il viendra après la validation commerciale de
              notre premier produit, DigiFind MSP.
            </p>
            <div className="flex flex-wrap gap-4 sm:ml-auto">
              <Link href={pilotContactHref(product)} className="btn-primary">
                Rejoindre le pilote SiteOps
              </Link>
              <a href={pilotWhatsappHref(product)} target="_blank" rel="noreferrer" className="btn-secondary">
                Candidature pilote sur WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="eyebrow">Le problème</p>
                <h2 className="mt-5 text-3xl sm:text-4xl">
                  Quatre questions, <span className="signature text-[#116B53]">sur chaque site, chaque jour.</span>
                </h2>
                <p className="mt-5 leading-8 text-[#37443C]">
                  Quand les équipes sont réparties sur plusieurs sites, le dirigeant ne voit pas le travail se faire.
                  Sans trace fiable, il découvre les problèmes par les réclamations des clients — trop tard.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {questions.map((question, index) => (
                <Reveal key={question.word} delay={index * 100} className="h-full">
                  <article className="card card-hover flex h-full flex-col p-7">
                    <p className="signature text-3xl text-[#C78C5B]">{question.word}</p>
                    <h3 className="mt-3 text-xl">{question.title}</h3>
                    <p className="mt-3 leading-7 text-[#37443C]">{question.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <PilotInfo productName="DigiFind SiteOps" />

        <section className="bg-[#092F29] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <Reveal>
                <p className="eyebrow-on-dark">La valeur visée</p>
                <h2 className="mt-5 text-3xl !text-[#F8F8F5] sm:text-4xl">
                  La preuve d&apos;exécution, au cœur du produit
                </h2>
                <div className="mt-5 space-y-4 leading-8 text-[#D9A97E]">
                  <p>
                    Pour une entreprise multisites, la confiance du client repose sur une chose : pouvoir montrer ce
                    qui a été fait. DigiFind SiteOps est conçu autour de cette preuve — photos, observations, heures
                    et validation, rattachées au site, à l&apos;équipe et au contrat.
                  </p>
                  <p>
                    L&apos;objectif n&apos;est pas de surveiller les équipes, mais de protéger tout le monde : le
                    client sait ce qu&apos;il a reçu, l&apos;équipe peut montrer son travail, et le dirigeant pilote
                    ses sites sans courir après l&apos;information.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={150}>
                <ProductMockup
                  title="DigiFind SiteOps — Passage sur site"
                  rows={[
                    { label: "Site et équipe affectée", state: "Planning" },
                    { label: "Présence constatée sur place", state: "Heures" },
                    { label: "Checklist de la prestation", state: "Validée" },
                    { label: "Photos et observations", state: "Preuve" },
                    { label: "Rapport envoyé au client", state: "Rapport" },
                  ]}
                />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="rule-copper" aria-hidden="true" />
                  <p className="eyebrow">Conception en cours</p>
                </div>
                <h2 className="mt-5 text-3xl sm:text-4xl">Les dix modules prévus</h2>
                <p className="mt-5 leading-8 text-[#37443C]">
                  Le périmètre fonctionnel envisagé pour DigiFind SiteOps. Il s&apos;appuiera sur l&apos;architecture
                  construite pour DigiFind MSP, notre premier produit.
                </p>
                <p className="mt-4 leading-8 text-[#37443C]">
                  En toute honnêteté sur le calendrier : <strong className="text-[#092F29]">SiteOps viendra après la
                  validation commerciale de DigiFind MSP</strong>. Nous préférons un premier produit prouvé sur le
                  terrain plutôt que deux produits inachevés. Aucune date de sortie n&apos;est annoncée à ce stade.
                </p>
                <Link href="/produits/msp" className="btn-tertiary mt-6 inline-flex">
                  Découvrir DigiFind MSP, notre premier produit{" "}
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </Reveal>

              <ol className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {modules.map((module, index) => (
                  <Reveal key={module.name} delay={(index % 2) * 100}>
                    <li className="flex gap-4">
                      <span className="num-copper shrink-0 text-xl" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-base">{module.name}</h3>
                        <p className="mt-1 text-sm leading-6 text-[#37443C]">{module.text}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="border-t border-[#092F29]/40 bg-[#F8F8F5] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <PilotBadge />
                <h2 className="mt-6 text-3xl sm:text-4xl">
                  Vous gérez des équipes sur plusieurs sites ?
                </h2>
                <p className="mt-5 leading-8 text-[#37443C]">
                  Rejoignez le programme pilote et racontez-nous comment vous prouvez aujourd&apos;hui vos prestations
                  à vos clients. Vos retours prépareront la conception de DigiFind SiteOps, dès que notre premier
                  produit aura fait ses preuves.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Link href={pilotContactHref(product)} className="btn-primary">
                    Rejoindre le pilote SiteOps
                  </Link>
                  <a href={pilotWhatsappHref(product)} target="_blank" rel="noreferrer" className="btn-secondary">
                    Candidature pilote sur WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
