import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Reveal } from "@/components/interactive/reveal";
import { MaturitySimulator } from "@/components/interactive/maturity-simulator";
import { TransformationSlider } from "@/components/interactive/transformation-slider";
import { ProblemPicker } from "@/components/interactive/problem-picker";

const expertiseItems = [
  {
    number: "01",
    title: "Diagnostic et cartographie",
    description: "Voir clair avant d’investir.",
    tag: "Comprendre",
  },
  {
    number: "02",
    title: "Documents et processus",
    description: "Retrouver, valider et suivre sans friction.",
    tag: "Fluidifier",
  },
  {
    number: "03",
    title: "Automatisation et tableaux de bord",
    description: "Automatiser. Mesurer. Décider.",
    tag: "Piloter",
  },
  {
    number: "04",
    title: "IA utile et formation",
    description: "IA concrète, équipes autonomes.",
    tag: "Autonomiser",
  },
];

const solutions = [
  { title: "Démarrage numérique", text: "Le premier niveau pour sortir du papier et structurer l’essentiel.", tone: "from-[#07182E] to-[#00A6FB]" },
  { title: "Automatisation PME", text: "Relances, validations et suivis sans doubles saisies.", tone: "from-[#00A6FB] to-[#0077B6]" },
  { title: "Documents et processus", text: "Des flux clairs, des validations suivies, moins d’attente.", tone: "from-[#07182E] to-[#07182E]" },
  { title: "Tableaux de bord", text: "Les chiffres utiles, visibles au bon moment.", tone: "from-[#0077B6] to-[#00A6FB]" },
  { title: "IA utile aux métiers", text: "Des cas concrets, encadrés et mesurables.", tone: "from-[#07182E] to-[#07182E]" },
  { title: "Formation des équipes", text: "L’adoption réelle, jusqu’à l’autonomie.", tone: "from-[#FF6B4A] to-[#00A6FB]" },
];

const methodology = [
  ["Découverte", "Voir le terrain."],
  ["Diagnostic", "Mesurer les frictions."],
  ["Priorisation", "Choisir les gains rapides."],
  ["Déploiement", "Déployer. Former. Mesurer."],
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-[#FFF6EE]">
        <Hero />
        <ProblemPicker />

        <section className="digifind-shell digifind-future-bg relative my-6 overflow-hidden py-20 text-[#07182E]">
          <div aria-hidden="true" className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#FF6B4A]/25 blur-3xl" />
          <div aria-hidden="true" className="digifind-gradient-line absolute left-6 right-6 top-6 opacity-80" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <Reveal>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#00A6FB]">Automatisation concrète</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#07182E] sm:text-4xl">Moins de relances manuelles. <span className="serif-accent text-[#00A6FB]">Plus d’argent suivi.</span></h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">Exemple simple : quand un paiement est en retard, le message part prêt, la réponse est suivie, le reçu reste retrouvable.</p>
                <a href="https://wa.me/224610007561?text=Bonjour%20Digifind%2C%20je%20veux%20automatiser%20mes%20relances%20de%20paiement." target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-[#FF6B4A] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#00A6FB]">Automatiser mes relances</a>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="rounded-[2rem] bg-[#07182E] p-6 text-white shadow-2xl sm:p-8">
                <div className="grid gap-3 sm:grid-cols-3">
                  {["Paiement en retard", "Message prêt", "Suivi clair"].map((step, index) => (
                    <div key={step} className="rounded-2xl border border-white/12 bg-white/8 p-5">
                      <span className="text-2xl font-black text-[#8FE3FF]">0{index + 1}</span>
                      <p className="mt-3 font-black leading-tight">{step}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    ["Temps de relance", "à mesurer"],
                    ["Réponses suivies", "à mesurer"],
                    ["Paiements récupérés", "à mesurer"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl bg-[#FFF6EE] p-5 text-[#07182E]">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#00A6FB]">{label}</p>
                      <p className="mt-2 text-xl font-black">{value}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-6 text-white/55">On mesure avant, on automatise, on compare après. Pas de chiffres inventés.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="digifind-shell digifind-future-bg relative my-6 overflow-hidden py-20 text-[#07182E]">
          <div aria-hidden="true" className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#00A6FB]/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#FF6B4A]/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#00A6FB]">Qui sommes-nous ?</p>
                  <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#07182E] sm:text-4xl">
                    Un cabinet qui transforme <span className="serif-accent text-[#00A6FB]">sans compliquer.</span>
                  </h2>
                </div>
                <p className="max-w-2xl text-base leading-7 text-slate-600">
                  Le terrain d’abord. La technologie ensuite.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 divide-y divide-slate-200 border-y border-slate-200">
              {expertiseItems.map((item, index) => (
                <Reveal key={item.title} delay={index * 70}>
                  <article className="group grid gap-5 py-7 transition hover:bg-white/60 sm:px-4 md:grid-cols-[90px_1fr_1.2fr_auto] md:items-center">
                    <span className="text-3xl font-black text-[#00A6FB]/35 transition group-hover:text-[#00A6FB]">{item.number}</span>
                    <h3 className="text-xl font-black text-[#07182E]">{item.title}</h3>
                    <p className="leading-7 text-slate-600">{item.description}</p>
                    <span className="w-fit rounded-full border border-[#00A6FB]/25 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#00A6FB]">{item.tag}</span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="diagnostic-express" className="digifind-shell relative my-6 overflow-hidden bg-[#07182E] py-20 text-white">
          <div aria-hidden="true" className="digifind-grid-bg absolute inset-0" />
          <div aria-hidden="true" className="animate-digifind-drift absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#00A6FB]/30 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-12 max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8FE3FF]">Diagnostic express</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] sm:text-4xl">Où en est votre organisation, <span className="serif-accent text-[#8FE3FF]">vraiment ?</span></h2>
                <p className="mt-5 text-base leading-7 text-white/65">Quatre curseurs. Un cap.</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <MaturitySimulator />
            </Reveal>
          </div>
        </section>

        <section className="digifind-shell digifind-future-bg my-6 overflow-hidden py-20 text-[#07182E]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#00A6FB]">Solutions</p>
                  <h2 className="mt-4 text-3xl font-black text-[#07182E] sm:text-4xl">Des niveaux, pas des usines à gaz.</h2>
                </div>
                <Link href="/solutions" className="text-sm font-bold text-[#00A6FB] hover:text-[#0077B6]">Voir toutes les solutions →</Link>
              </div>
            </Reveal>
          </div>
          <div className="flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            {solutions.map((solution, index) => (
              <article key={solution.title} className={`digifind-card-tilt flex min-h-[72svh] w-[86vw] max-w-[380px] shrink-0 snap-center flex-col rounded-[2rem] bg-gradient-to-br ${solution.tone} p-7 text-white shadow-xl sm:min-h-[420px]`}>
                <span className="text-5xl font-black text-white/20">0{index + 1}</span>
                <h3 className="mt-10 text-3xl font-black leading-tight">{solution.title}</h3>
                <p className="mt-4 text-base leading-7 text-white/75">{solution.text}</p>
                <a href={`https://wa.me/224610007561?text=${encodeURIComponent(`Bonjour Digifind, je veux en savoir plus sur : ${solution.title}.`)}`} target="_blank" rel="noreferrer" className="mt-auto inline-flex w-fit rounded-full bg-white px-6 py-3 text-sm font-bold text-[#07182E] transition hover:-translate-y-1">
                  En parler
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="digifind-shell digifind-future-bg my-6 py-20 text-[#07182E]">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#00A6FB]">Avant / après</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#07182E] sm:text-4xl">La transformation se voit dans le quotidien.</h2>
                <p className="mt-5 leading-8 text-slate-600">Faites glisser. Voyez le changement.</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <TransformationSlider />
            </Reveal>
          </div>
        </section>

        <section className="digifind-shell relative my-6 overflow-hidden bg-[#07182E] py-20 text-white">
          <div aria-hidden="true" className="absolute inset-0 opacity-25">
            <img src="/digifind-team.svg" alt="" className="h-full w-full object-cover" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#07182E] via-[#07182E]/92 to-[#07182E]/55" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <Reveal>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8FE3FF]">Méthodologie DTF</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] sm:text-4xl">Quatre mouvements, un cap : <span className="serif-accent text-[#8FE3FF]">l’autonomie.</span></h2>
              </div>
            </Reveal>
            <div className="relative space-y-4">
              <div aria-hidden="true" className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-[#8FE3FF] via-[#00A6FB] to-white/10" />
              {methodology.map(([title, text], index) => (
                <Reveal key={title} delay={index * 110}>
                  <div className="relative flex gap-5">
                    <span className="animate-digifind-pulse relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A6FB] font-black shadow-[0_0_28px_rgba(11,132,216,0.55)]" style={{ animationDelay: `${index * 350}ms` }}>{index + 1}</span>
                    <div className="digifind-glass-dark flex-1 rounded-[1.6rem] p-6 transition hover:-translate-y-1">
                      <h3 className="text-xl font-black">{title}</h3>
                      <p className="mt-2 leading-7 text-white/68">{text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="digifind-shell digifind-future-bg my-6 py-20 text-[#07182E]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#00A6FB]">Preuves par secteur</p>
                  <h2 className="mt-4 text-3xl font-black text-[#07182E] sm:text-4xl">Des résultats à mesurer</h2>
                </div>
                <p className="max-w-md leading-7 text-slate-600">Les noms clients sont publiés avec leur accord. En attendant, voici les gains que Digifind sait suivre sans inventer de références.</p>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { title: "PME & services", text: "Relances suivies, paiements retrouvables, reçus clairs." },
                { title: "ONG & organisations", text: "Documents classés, validations tracées, rapports plus simples." },
                { title: "Administrations", text: "Processus suivis, décisions mesurées, dossiers retrouvables." },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 80}>
                  <div className="min-h-36 rounded-[1.6rem] border border-[#00A6FB]/25 bg-white/85 p-6 shadow-sm">
                    <p className="text-sm font-black uppercase tracking-[0.16em] text-[#07182E]">{item.title}</p>
                    <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#07182E] px-6 py-16 text-center text-white shadow-2xl sm:px-10">
              <div aria-hidden="true" className="digifind-grid-bg absolute inset-0" />
              <div aria-hidden="true" className="animate-digifind-orbit absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8FE3FF]">Prêt à avancer ?</p>
                <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-[1.08] sm:text-4xl">Trouvez la bonne technologie, <span className="serif-accent text-[#8FE3FF]">au bon coût.</span></h2>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <a href="/devis" className="rounded-full bg-[#00A6FB] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#0077B6]">Demander un devis</a>
                  <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-[#07182E]">WhatsApp Digifind</a>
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
