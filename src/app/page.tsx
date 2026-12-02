import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { blogPosts } from "@/lib/blog-content";

const expertiseItems = [
  {
    title: "Diagnostic et cartographie",
    description:
      "Mesurer la maturité numérique, cartographier les processus et prioriser les gains rapides avant de choisir un outil.",
  },
  {
    title: "GED et archivage numérique",
    description:
      "Organiser les documents, sécuriser les données et retrouver vite l’information utile, sans perdre la traçabilité.",
  },
  {
    title: "Automatisation et tableaux de bord",
    description:
      "Réduire les tâches répétitives et suivre la performance avec des indicateurs clairs, adaptés au terrain.",
  },
  {
    title: "IA utile et formation",
    description:
      "Utiliser l’IA sur des cas concrets — courriers, factures, rapports — et former les équipes à l’utiliser avec prudence.",
  },
];

const methodology = [
  "Découverte des réalités opérationnelles",
  "Diagnostic de maturité numérique",
  "Cartographie et priorisation des gains rapides",
  "Déploiement progressif, formation et suivi des gains",
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0A2540]">
                Qui sommes-nous ?
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl">
                Un cabinet africain de transformation numérique
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-slate-600">
              Digifind accompagne les PME, ONG et administrations africaines avec une méthodologie rigoureuse : comprendre le terrain, choisir la bonne technologie au bon coût, déployer par étapes et rendre les équipes autonomes.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {expertiseItems.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FB] text-lg font-bold text-[#0B84D8]">
                  •
                </div>
                <h3 className="text-xl font-semibold text-[#0A2540]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#0A2540] py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0B84D8]">
                Nos solutions
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Des réponses concrètes aux enjeux de transformation
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {[
                "Démarrage numérique des petites structures",
                "Automatisation des PME",
                "GED et archivage numérique",
                "Tableaux de bord et analyse",
                "IA utile aux métiers",
                "Formation et accompagnement",
              ].map((solution) => (
                <div
                  key={solution}
                  className="rounded-3xl border border-slate-700 bg-white/5 p-6"
                >
                  <div className="mb-4 h-12 w-12 rounded-2xl bg-[#0A2540]" />
                  <h3 className="text-xl font-semibold">{solution}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Une solution choisie selon le budget, la connectivité et les compétences réelles de l’organisation.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0A2540]">
                Méthodologie
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl">
                La méthodologie Digifind Transformation Framework
              </h2>
            </div>
            <div className="space-y-5">
              {methodology.map((step, index) => (
                <div
                  key={step}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0A2540] font-bold text-white">
                    {index + 1}
                  </div>
                  <p className="text-lg font-medium text-[#0A2540]">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#0A2540] py-20 text-white">
          <div aria-hidden="true" className="digifind-grid-bg absolute inset-0" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
              <img src="/digifind-team.svg" alt="Équipe africaine en session de travail numérique" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9fd8ff]">Du terrain au pilotage</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Le numérique devient utile quand les équipes l’adoptent.</h2>
              <p className="mt-5 leading-7 text-white/70">
                Digifind part des réalités locales — budget, connectivité, compétences, électricité — puis déploie par étapes : documents retrouvables, tâches automatisées, indicateurs visibles et formation pratique.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {["Moins de papier", "Moins de doubles saisies", "Plus de visibilité"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-sm font-semibold backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.1]">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#EAF4FB] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex items-end justify-between gap-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0A2540]">
                  Actualités
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl">
                  Les derniers articles du blog
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-sm font-semibold text-[#0A2540] hover:text-[#0A2540]"
              >
                Voir tous les articles →
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {blogPosts.map((post) => (
                <article
                  key={post.slug}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="h-44 bg-gradient-to-br from-[#0A2540] to-[#0B84D8]" />
                  <div className="p-6">
                    <span className="inline-flex rounded-full bg-[#EAF4FB] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B84D8]">
                      {post.category}
                    </span>
                    <h3 className="mt-4 text-xl font-semibold text-[#0A2540]">
                      <a href={"/blog/" + post.slug} className="hover:text-[#0B84D8]">{post.title}</a>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {post.excerpt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-[#0A2540] px-6 py-12 text-center text-white shadow-xl sm:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9ad8c3]">
              Prêt à avancer ?
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Trouvez la bonne technologie, au bon coût
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/devis"
                className="rounded-full bg-[#0B84D8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#075E9E]"
              >
                Demander un devis
              </a>
              <a
                href="/contact"
                className="rounded-full border border-white/30 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0A2540]"
              >
                Nous contacter
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
