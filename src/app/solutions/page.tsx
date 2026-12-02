import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const categories = [
  {
    title: "Démarrage numérique",
    description: "Pour les petites structures encore au papier et sur WhatsApp : messagerie professionnelle, documents partagés, sauvegarde et formation de base.",
  },
  {
    title: "Automatisation PME",
    description: "Diagnostic, cartographie d’un processus clé, documents organisés, automatisations utiles et tableau de bord simple.",
  },
  {
    title: "Transformation complète",
    description: "Pour les organisations structurées : feuille de route, GED avancée, workflows, IA interne et formation par vagues.",
  },
  {
    title: "Diagnostic numérique",
    description: "Un point de départ clair : maturité numérique, priorités et recommandations avant tout investissement.",
  },
  {
    title: "Formation des équipes",
    description: "Des sessions pratiques pour utiliser les outils et l’IA avec prudence, sans dépendance technique.",
  },
  {
    title: "Packs et maintenance",
    description: "Des solutions réutilisables pour des besoins ciblés, avec un suivi pour garder le système utile dans le temps.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0A2540]">Solutions</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-[#0A2540] sm:text-5xl">Des offres par niveau de maturité.</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Digifind avance par niveaux : démarrer simplement, automatiser ce qui coûte du temps, puis transformer plus largement quand l’organisation est prête.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <article key={category.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FB] text-xl font-bold text-[#0B84D8]">
                •
              </div>
              <h2 className="text-2xl font-bold text-[#0A2540]">{category.title}</h2>
              <p className="mt-4 text-slate-600">{category.description}</p>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
