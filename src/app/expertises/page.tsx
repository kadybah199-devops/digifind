import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";

const expertiseItems = [
  {
    title: "Diagnostic terrain",
    description: "On regarde vos cahiers, fichiers et messages pour repérer le premier gain : retard, perte de temps ou dossier introuvable.",
  },
  {
    title: "Paiements et relances",
    description: "Qui doit payer, combien, depuis quand : suivi clair, messages prêts et reçus retrouvables après paiement.",
  },
  {
    title: "Documents retrouvables",
    description: "Classement simple par client, élève, projet ou service, avec accès contrôlé pour les bonnes personnes.",
  },
  {
    title: "Validations sans attente",
    description: "Demandes, signatures et validations suivies sans courir après les dossiers ni multiplier les appels.",
  },
  {
    title: "Tableaux de bord du jour",
    description: "Encaissements, retards et dossiers en attente visibles sans attendre la fin du mois.",
  },
  {
    title: "IA utile et formation",
    description: "Résumés, réponses et contrôles utiles, encadrés par vos règles, puis formation pratique de vos équipes.",
  },
];

export default function ExpertisesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero eyebrow="Expertises" title="Des expertises pour" accent="vos blocages réels." text="Paiements en retard, dossiers perdus, validations lentes : Digifind intervient là où le numérique fait gagner du temps ou de l’argent, avec des gains à mesurer." />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
<div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {expertiseItems.map((item) => (
            <article key={item.title} className="digifind-card-tilt rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1F5F9] text-xl font-bold text-[#EA580C]">
                ✓
              </div>
              <h2 className="text-2xl font-bold text-[#0F172A]">{item.title}</h2>
              <p className="mt-4 text-slate-600">{item.description}</p>
              <a href="/devis" className="mt-6 inline-flex text-sm font-semibold text-[#0F172A] hover:text-[#0F172A]">
                Demander un devis →
              </a>
            </article>
          ))}
        </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
