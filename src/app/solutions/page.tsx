import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";

const categories = [
  {
    title: "Sortir des cahiers",
    description: "Pour les structures encore au papier et sur WhatsApp : listes clients, paiements et documents de base enfin rangés.",
  },
  {
    title: "Relances qui avancent",
    description: "Retards visibles, messages de relance prêts, réponses suivies et reçus retrouvables.",
  },
  {
    title: "Dossiers sans chasse",
    description: "Pièces classées, validations tracées et dossiers retrouvables par les bonnes personnes.",
  },
  {
    title: "Chiffres du jour",
    description: "Encaissements, retards et dossiers en attente visibles en un coup d’œil.",
  },
  {
    title: "Équipes autonomes",
    description: "Formation courte sur vos vrais cas : relances, documents, suivi et IA utile, sans théorie inutile.",
  },
  {
    title: "IA sans gadget",
    description: "Résumés, réponses et contrôles utiles, encadrés par vos règles et mesurés avant/après.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero eyebrow="Solutions" title="Des solutions par" accent="résultat concret." text="Sortir des cahiers, relancer sans oublier, retrouver un dossier, voir les chiffres du jour : chaque solution part d’un blocage réel." />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
<div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <article key={category.title} className="digifind-card-tilt rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF7FF] text-xl font-bold text-[#00A6FB]">
                •
              </div>
              <h2 className="text-2xl font-bold text-[#07182E]">{category.title}</h2>
              <p className="mt-4 text-slate-600">{category.description}</p>
            </article>
          ))}
        </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
