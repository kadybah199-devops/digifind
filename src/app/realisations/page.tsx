import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { ProductMockup } from "@/components/products";
import { Shot } from "@/components/product-space";

export const metadata: Metadata = {
  title: "Nos réalisations et démonstrations",
  description:
    "Démonstrations de méthode DigiFind, clairement identifiées : devis WhatsApp structurés, gestion électronique des documents, logiciels métier en pilote sur invitation avec captures réelles. Aucun résultat inventé.",
  alternates: { canonical: "/realisations" },
};

const demos = [
  {
    title: "Devis WhatsApp perdus : la relance structurée",
    context: "Cas type d'une PME de services qui reçoit ses demandes de devis sur WhatsApp, sans registre de suivi.",
    problem: "Les demandes se perdent entre les conversations, personne ne sait lesquelles attendent une réponse, et les relances dépendent de la mémoire de chacun.",
    solution: "Un registre unique des demandes avec statuts simples (reçue, devis envoyé, relancée, signée), et des messages de relance préparés, à envoyer depuis WhatsApp en un geste.",
    technologies: "Application web légère, messages WhatsApp préremplis, hébergement économique.",
    results: "Démonstration de méthode : aucun résultat client n'est revendiqué. Les indicateurs à suivre sont définis dès le départ (délai de réponse, taux de devis relancés, taux de signature).",
    rows: [
      { label: "Demande de devis — reçue lundi", state: "À traiter" },
      { label: "Devis envoyé — en attente", state: "Relance J+3" },
      { label: "Devis signé — chantier planifié", state: "Signé" },
    ],
  },
  {
    title: "Documents d'entreprise : la GED en pratique",
    context: "Cas type d'une organisation dont les contrats, factures et dossiers sont dispersés entre papier, courriels et téléphones.",
    problem: "Retrouver une pièce précise prend des heures, les versions se contredisent, et l'accès aux documents sensibles n'est pas contrôlé.",
    solution: "Une gestion électronique des documents open source : classement par dossier, recherche plein texte, droits d'accès par rôle et historique des versions.",
    technologies: "Solution GED open source, hébergement adapté au budget, formation des équipes en français.",
    results: "Démonstration de méthode : aucun résultat client n'est revendiqué. Le gain se mesure au temps de recherche d'un document et au taux de pièces retrouvées du premier coup.",
    rows: [
      { label: "Contrats clients 2026", state: "Classé" },
      { label: "Factures fournisseurs", state: "Recherchable" },
      { label: "Dossier sensible — accès restreint", state: "Protégé" },
    ],
  },
  {
    title: "Logiciels métier DigiFind : MSP et SiteOps",
    context: "Nos deux logiciels propriétaires, en pilote sur invitation : demande dans l'application, validation, code d'accès.",
    problem: "Les prestataires informatiques et les entreprises multisites pilotent contrats, interventions et équipes terrain avec des tableurs et des appels.",
    solution: "DigiFind MSP centralise contrats, parc client et rentabilité par client ; DigiFind SiteOps trace l'exécution terrain site par site, avec preuves.",
    technologies: "Applications web et mobiles, montants en francs guinéens, fonctionnement adapté aux connexions irrégulières.",
    results: "Applications réelles en pilote sur invitation : les captures ci-contre sont celles des produits, avec des données d'exemple étiquetées.",
    rows: [
      { label: "DigiFind MSP — pilote", state: "Sur invitation" },
      { label: "DigiFind SiteOps — pilote", state: "Sur invitation" },
      { label: "Yaaden — covoiturage pilote", state: "En recrutement" },
    ],
  },
];

export default function RealisationsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Nos réalisations"
          title="Des démonstrations concrètes,"
          accent="en toute transparence."
          text="Problème, contexte, solution. Une démonstration est étiquetée démonstration. Rien d'inventé."
          image="/photos/prop-b-diagnostic-1200.svg"
          imageAlt="Consultant et dirigeant observant un atelier de production"
          caption="Le terrain d'abord, la démo ensuite."
        />
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-label="Démonstrations">
          <div className="space-y-14">
            {demos.map((d) => (
              <Reveal key={d.title}>
                <article className="grid items-start gap-8 lg:grid-cols-2">
                  <div>
                    <span className="maquette-tag">Démonstration</span>
                    <h2 className="mt-4 text-2xl">{d.title}</h2>
                    <dl className="mt-5 space-y-4 leading-7">
                      <div>
                        <dt className="font-ui font-semibold text-[#092F29]">Contexte</dt>
                        <dd className="text-[#37443C]">{d.context}</dd>
                      </div>
                      <div>
                        <dt className="font-ui font-semibold text-[#092F29]">Problème</dt>
                        <dd className="text-[#37443C]">{d.problem}</dd>
                      </div>
                      <div>
                        <dt className="font-ui font-semibold text-[#092F29]">Solution</dt>
                        <dd className="text-[#37443C]">{d.solution}</dd>
                      </div>
                      <div>
                        <dt className="font-ui font-semibold text-[#092F29]">Technologies</dt>
                        <dd className="text-[#37443C]">{d.technologies}</dd>
                      </div>
                      <div>
                        <dt className="font-ui font-semibold text-[#092F29]">Résultats</dt>
                        <dd className="text-[#37443C]">{d.results}</dd>
                      </div>
                    </dl>
                  </div>
                  {d.title.startsWith("Logiciels métier") ? (
                    <div className="grid gap-8">
                      <Shot
                        src="/produits/msp-tableau-de-bord.svg"
                        width={1100}
                        height={764}
                        alt="Capture réelle de DigiFind MSP : vue d'ensemble, contrats et interventions (données d'exemple)"
                        caption="DigiFind MSP — capture réelle, données d'exemple."
                      />
                      <Shot
                        src="/produits/siteops-tableau-de-bord.svg"
                        width={1100}
                        height={688}
                        alt="Capture réelle de DigiFind SiteOps : prestations du jour et sites actifs (données d'exemple)"
                        caption="DigiFind SiteOps — capture réelle, données d'exemple."
                      />
                    </div>
                  ) : (
                    <ProductMockup title={d.title} rows={d.rows} />
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <article className="mt-16 grid items-start gap-8 lg:grid-cols-2">
              <div>
                <span className="maquette-tag">Exemple chiffré — illustratif</span>
                <h2 className="mt-4 text-2xl">À quoi ressemble un gain mesuré ?</h2>
                <p className="mt-5 leading-7 text-[#37443C]">
                  Voici un <strong className="text-[#092F29]">exemple fictif</strong>, construit pour montrer
                  comment nous mesurons — ce n&apos;est pas le résultat d&apos;un client. Une PME de services
                  qui reçoit 40 demandes de devis par mois sur WhatsApp et en relance la moitié
                  à la mémoire : avec un registre unique et des relances préparées, l&apos;objectif
                  suivi serait de relancer 100 % des devis en attente à J+3.
                </p>
                <dl className="mt-6 grid grid-cols-3 gap-4 text-center">
                  <div className="card p-4">
                    <dt className="coord text-[#37443C]">Devis / mois</dt>
                    <dd className="mt-2 text-3xl font-semibold text-[#092F29]">40</dd>
                  </div>
                  <div className="card p-4">
                    <dt className="coord text-[#37443C]">Relancés avant</dt>
                    <dd className="mt-2 text-3xl font-semibold text-[#092F29]">~50 %</dd>
                  </div>
                  <div className="card p-4">
                    <dt className="coord text-[#37443C]">Objectif suivi</dt>
                    <dd className="mt-2 text-3xl font-semibold text-[#116B53]">100 %</dd>
                  </div>
                </dl>
                <p className="mt-4 text-sm italic leading-6 text-[#4A5750]">
                  Chiffres d&apos;exemple, annoncés comme tels. Chez vous, les indicateurs sont
                  définis dès le diagnostic et mesurés avant / après.
                </p>
              </div>
              <div className="card service-card p-8">
                <span className="maquette-tag">Diagnostic gratuit</span>
                <h2 className="mt-4 text-2xl">Le diagnostic gratuit de votre PME</h2>
                <p className="mt-4 leading-7 text-[#37443C]">
                  Nous regardons vos processus réels — devis, documents, paiements, équipes —
                  et nous vous remettons des recommandations classées par impact et par coût.
                  Sans engagement : vous décidez ensuite, en connaissance de cause.
                </p>
                <Link href="/contact?objet=Diagnostic%20num%C3%A9rique" className="btn-primary mt-7">
                  Demander le diagnostic gratuit <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
                </Link>
                <p className="mt-4 text-sm leading-6 text-[#4A5750]">
                  Ou écrivez-nous sur WhatsApp au +224 610 00 75 61.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal>
            <div className="mt-16 rounded-2xl bg-[#E9EFEA] p-8 text-center sm:p-12">
              <h2>Votre organisation pourrait être la prochaine étude de cas.</h2>
              <p className="mx-auto mt-3 max-w-2xl leading-7 text-[#37443C]">
                Nous commençons par un diagnostic, nous mesurons avant et après, et nous
                ne publions qu'avec votre accord.
              </p>
              <Link href="/contact" className="btn-primary mt-7">
                Discutons de votre projet <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
