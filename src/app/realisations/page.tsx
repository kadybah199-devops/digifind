import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { ProductMockup } from "@/components/products";

export const metadata: Metadata = {
  title: "Nos réalisations et démonstrations",
  description:
    "Démonstrations de méthode DigiFind, clairement identifiées : devis WhatsApp structurés, gestion électronique des documents, logiciels métier en développement. Aucun résultat inventé.",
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
    context: "Nos deux premiers logiciels propriétaires, en développement avec un programme pilote ouvert.",
    problem: "Les prestataires informatiques et les entreprises multisites pilotent contrats, interventions et équipes terrain avec des tableurs et des appels.",
    solution: "DigiFind MSP centralise contrats, parc client et rentabilité par client ; DigiFind SiteOps trace l'exécution terrain site par site, avec preuves.",
    technologies: "Applications web et mobiles, montants en francs guinéens, fonctionnement adapté aux connexions irrégulières.",
    results: "Produits en développement, non commercialisés : les maquettes ci-dessous montrent la conception, pas un logiciel fini.",
    rows: [
      { label: "DigiFind MSP — programme pilote", state: "Ouvert" },
      { label: "DigiFind SiteOps — programme pilote", state: "Ouvert" },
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
                  <ProductMockup title={d.title} rows={d.rows} />
                </article>
              </Reveal>
            ))}
          </div>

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
