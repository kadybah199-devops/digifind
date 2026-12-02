import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";

const expertiseItems = [
  {
    title: "Conseil et diagnostic de transformation numérique",
    description: "Analyse du niveau de maturité numérique, évaluation des processus, identification des priorités et plan d’action chiffré.",
  },
  {
    title: "Audit et optimisation des processus métiers",
    description: "Cartographie des flux, identification des goulots d’étranglement et mise en place d’une meilleure organisation de travail.",
  },
  {
    title: "Gestion électronique des documents (GED)",
    description: "Mise en place d’un système d’archivage et de circulation des documents pour plus de sécurité et de rapidité.",
  },
  {
    title: "Dématérialisation et archivage numérique",
    description: "Transformation des documents papiers vers un environnement numérique plus fiable, accessible et traçable.",
  },
  {
    title: "Automatisation des processus",
    description: "Mise en place de workflows, d’automatisations et d’outils pour réduire les tâches répétitives et améliorer le service.",
  },
  {
    title: "IA, données et performance",
    description: "Utilisation de la donnée et de l’IA pour mieux piloter les activités, améliorer le reporting et la prise de décision.",
  },
];

export default function ExpertisesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero eyebrow="Expertises" title="Des expertises pensées" accent="pour le terrain africain." text="Digifind intervient là où le numérique change le quotidien : processus, documents, données, automatisation et formation, avec des gains mesurés." />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
<div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {expertiseItems.map((item) => (
            <article key={item.title} className="digifind-card-tilt rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF7FF] text-xl font-bold text-[#00A6FB]">
                ✓
              </div>
              <h2 className="text-2xl font-bold text-[#07182E]">{item.title}</h2>
              <p className="mt-4 text-slate-600">{item.description}</p>
              <a href="/devis" className="mt-6 inline-flex text-sm font-semibold text-[#07182E] hover:text-[#07182E]">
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
