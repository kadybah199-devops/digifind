import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Reveal } from "@/components/interactive/reveal";
import { MaturitySimulator } from "@/components/interactive/maturity-simulator";
import { TransformationSlider } from "@/components/interactive/transformation-slider";
import { blogPosts } from "@/lib/blog-content";

const expertiseItems = [
  {
    number: "01",
    title: "Diagnostic et cartographie",
    description: "Mesurer la maturité numérique, cartographier les processus et prioriser les gains rapides avant de choisir un outil.",
    tag: "Comprendre",
  },
  {
    number: "02",
    title: "GED et archivage numérique",
    description: "Organiser les documents, sécuriser les données et retrouver vite l’information utile, sans perdre la traçabilité.",
    tag: "Retrouver",
  },
  {
    number: "03",
    title: "Automatisation et tableaux de bord",
    description: "Réduire les tâches répétitives et suivre la performance avec des indicateurs clairs, adaptés au terrain.",
    tag: "Piloter",
  },
  {
    number: "04",
    title: "IA utile et formation",
    description: "Utiliser l’IA sur des cas concrets — courriers, factures, rapports — et former les équipes à l’utiliser avec prudence.",
    tag: "Autonomiser",
  },
];

const solutions = [
  { title: "Démarrage numérique", text: "Le premier niveau pour sortir du papier et structurer l’essentiel.", tone: "from-[#0A2540] to-[#0B84D8]" },
  { title: "Automatisation PME", text: "Relances, validations et suivis sans doubles saisies.", tone: "from-[#0B84D8] to-[#075E9E]" },
  { title: "GED et archivage", text: "Des documents classés, protégés et retrouvables.", tone: "from-[#061A30] to-[#0A2540]" },
  { title: "Tableaux de bord", text: "Les chiffres utiles, visibles au bon moment.", tone: "from-[#075E9E] to-[#0B84D8]" },
  { title: "IA utile aux métiers", text: "Des cas concrets, encadrés et mesurables.", tone: "from-[#0A2540] to-[#061A30]" },
  { title: "Formation des équipes", text: "L’adoption réelle, jusqu’à l’autonomie.", tone: "from-[#0B84D8] to-[#9fd8ff]" },
];

const methodology = [
  ["Découverte", "Observer les réalités opérationnelles avant de proposer un outil."],
  ["Diagnostic", "Mesurer la maturité numérique et les points de friction."],
  ["Priorisation", "Choisir les gains rapides selon le budget et les compétences."],
  ["Déploiement", "Avancer par étapes, former les équipes et suivre les gains."],
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section className="relative overflow-hidden py-24">
          <div aria-hidden="true" className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#EAF4FB] blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#0B84D8]">Qui sommes-nous ?</p>
                  <h2 className="mt-4 text-4xl font-black leading-[1.02] text-[#0A2540] sm:text-5xl">
                    Un cabinet qui transforme <span className="serif-accent text-[#0B84D8]">sans compliquer.</span>
                  </h2>
                </div>
                <p className="max-w-2xl text-lg leading-8 text-slate-600">
                  Digifind accompagne les PME, ONG et administrations africaines avec une règle simple : comprendre le terrain, choisir la bonne technologie au bon coût, déployer par étapes et rendre les équipes autonomes.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 divide-y divide-slate-200 border-y border-slate-200">
              {expertiseItems.map((item, index) => (
                <Reveal key={item.title} delay={index * 70}>
                  <article className="group grid gap-5 py-7 transition hover:bg-[#EAF4FB]/60 sm:px-4 md:grid-cols-[90px_1fr_1.2fr_auto] md:items-center">
                    <span className="text-4xl font-black text-[#0B84D8]/35 transition group-hover:text-[#0B84D8]">{item.number}</span>
                    <h3 className="text-2xl font-black text-[#0A2540]">{item.title}</h3>
                    <p className="leading-7 text-slate-600">{item.description}</p>
                    <span className="w-fit rounded-full border border-[#0B84D8]/25 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B84D8]">{item.tag}</span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="diagnostic-express" className="relative overflow-hidden bg-[#061A30] py-24 text-white">
          <div aria-hidden="true" className="digifind-grid-bg absolute inset-0" />
          <div aria-hidden="true" className="animate-digifind-drift absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#0B84D8]/30 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-12 max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#9fd8ff]">Diagnostic express</p>
                <h2 className="mt-4 text-4xl font-black leading-[1.02] sm:text-5xl">Où en est votre organisation, <span className="serif-accent text-[#9fd8ff]">vraiment ?</span></h2>
                <p className="mt-5 text-lg leading-8 text-white/65">Déplacez les curseurs. Le score vous donne un premier cap, puis Digifind confirme par un diagnostic terrain.</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <MaturitySimulator />
            </Reveal>
          </div>
        </section>

        <section className="overflow-hidden py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#0B84D8]">Solutions</p>
                  <h2 className="mt-4 text-4xl font-black text-[#0A2540] sm:text-5xl">Des niveaux, pas des usines à gaz.</h2>
                </div>
                <Link href="/solutions" className="text-sm font-bold text-[#0B84D8] hover:text-[#075E9E]">Voir toutes les solutions →</Link>
              </div>
            </Reveal>
          </div>
          <div className="flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            {solutions.map((solution, index) => (
              <article key={solution.title} className={`digifind-card-tilt min-h-[320px] w-[82vw] max-w-[360px] shrink-0 snap-start rounded-[2rem] bg-gradient-to-br ${solution.tone} p-7 text-white shadow-xl`}>
                <span className="text-6xl font-black text-white/20">0{index + 1}</span>
                <h3 className="mt-16 text-3xl font-black leading-tight">{solution.title}</h3>
                <p className="mt-4 leading-7 text-white/72">{solution.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#EAF4FB] py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#0B84D8]">Avant / après</p>
                <h2 className="mt-4 text-4xl font-black leading-[1.02] text-[#0A2540] sm:text-5xl">La transformation se voit dans le quotidien.</h2>
                <p className="mt-5 leading-8 text-slate-600">Faites glisser le curseur : Digifind ne vend pas un logiciel de plus, il installe une façon de travailler plus claire, plus rapide et mesurable.</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <TransformationSlider />
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#0A2540] py-24 text-white">
          <div aria-hidden="true" className="absolute inset-0 opacity-25">
            <img src="/digifind-team.svg" alt="" className="h-full w-full object-cover" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#061A30] via-[#0A2540]/92 to-[#0A2540]/55" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <Reveal>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#9fd8ff]">Méthodologie DTF</p>
                <h2 className="mt-4 text-4xl font-black leading-[1.02] sm:text-5xl">Quatre mouvements, un cap : <span className="serif-accent text-[#9fd8ff]">l’autonomie.</span></h2>
              </div>
            </Reveal>
            <div className="space-y-4">
              {methodology.map(([title, text], index) => (
                <Reveal key={title} delay={index * 80}>
                  <div className="digifind-glass-dark flex gap-5 rounded-[1.6rem] p-6 transition hover:-translate-y-1">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0B84D8] font-black">{index + 1}</span>
                    <div>
                      <h3 className="text-xl font-black">{title}</h3>
                      <p className="mt-2 leading-7 text-white/68">{text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-10 flex items-end justify-between gap-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#0B84D8]">Actualités</p>
                  <h2 className="mt-4 text-4xl font-black text-[#0A2540] sm:text-5xl">Idées utiles, sans bruit.</h2>
                </div>
                <Link href="/blog" className="hidden text-sm font-bold text-[#0B84D8] hover:text-[#075E9E] sm:block">Voir tous les articles →</Link>
              </div>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {blogPosts.map((post, index) => (
                <Reveal key={post.slug} delay={index * 80}>
                  <article className="digifind-card-tilt overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                    <div className="relative h-48 overflow-hidden">
                      <img src="/digifind-team.svg" alt="" className="h-full w-full object-cover transition duration-700 hover:scale-110" style={{ objectPosition: `${20 + index * 30}% center` }} />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/70 to-transparent" />
                      <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#0A2540]">{post.category}</span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-black text-[#0A2540]">
                        <a href={"/blog/" + post.slug} className="hover:text-[#0B84D8]">{post.title}</a>
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#061A30] px-6 py-16 text-center text-white shadow-2xl sm:px-10">
              <div aria-hidden="true" className="digifind-grid-bg absolute inset-0" />
              <div aria-hidden="true" className="animate-digifind-orbit absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#9fd8ff]">Prêt à avancer ?</p>
                <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black leading-[1.02] sm:text-5xl">Trouvez la bonne technologie, <span className="serif-accent text-[#9fd8ff]">au bon coût.</span></h2>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <a href="/devis" className="rounded-full bg-[#0B84D8] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#075E9E]">Demander un devis</a>
                  <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-[#0A2540]">WhatsApp Digifind</a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
