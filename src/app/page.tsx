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
    title: "Diagnostic terrain",
    description: "On regarde vos cahiers, fichiers et messages avant de proposer un outil.",
    tag: "Terrain",
  },
  {
    number: "02",
    title: "Paiements et relances",
    description: "Qui doit payer, combien, depuis quand : suivi clair et messages prêts.",
    tag: "Argent suivi",
  },
  {
    number: "03",
    title: "Documents et validations",
    description: "Dossiers classés, pièces retrouvables, validations tracées sans courir après les signatures.",
    tag: "Dossiers",
  },
  {
    number: "04",
    title: "Tableaux de bord et formation",
    description: "Vos chiffres utiles en un coup d’œil, puis vos équipes formées pour tenir le rythme.",
    tag: "Autonomie",
  },
];

const solutions = [
  { title: "Sortir des cahiers", text: "Listes clients, paiements et documents de base enfin rangés.", tone: "from-[#123B35] to-[#19B89A]" },
  { title: "Réponses qui avancent", text: "Messages clients préparés, relances suivies, reçus retrouvables.", tone: "from-[#19B89A] to-[#123B35]" },
  { title: "Dossiers sans chasse", text: "Pièces classées et validations visibles par les bonnes personnes.", tone: "from-[#123B35] to-[#123B35]" },
  { title: "Chiffres du jour", text: "Encaissements, retards et dossiers en attente, sans attendre la fin du mois.", tone: "from-[#123B35] to-[#19B89A]" },
  { title: "IA sans gadget", text: "Résumés, réponses et contrôles utiles, encadrés par vos règles.", tone: "from-[#123B35] to-[#123B35]" },
  { title: "Équipes autonomes", text: "Formation pratique sur vos vrais cas, jusqu’à l’usage quotidien.", tone: "from-[#C47B3A] to-[#19B89A]" },
];

const methodology = [
  ["Découverte", "Écouter les blocages réels."],
  ["Diagnostic", "Mesurer retards, pertes et attentes."],
  ["Priorisation", "Choisir le premier gain visible."],
  ["Déploiement", "Mettre en place, former, comparer."],
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-[#F7F9F7]">
        <Hero />
        <ProblemPicker />

        <section className="digifind-shell digifind-future-bg relative my-6 overflow-hidden py-20 text-[#123B35]">
          <div aria-hidden="true" className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#C47B3A]/25 blur-3xl" />
          <div aria-hidden="true" className="digifind-gradient-line absolute left-6 right-6 top-6 opacity-80" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <Reveal>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Automatisation concrète</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#123B35] sm:text-4xl">Trois automatisations. <span className="serif-accent text-[#19B89A]">Trois gains concrets.</span></h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">Le suivi des paiements pour récupérer l'argent plus vite, le classement des documents pour ne plus chercher pendant des heures, et les réponses clients préparées pour ne plus faire attendre. Digifind choisit avec vous l'automatisation qui fait gagner le plus de temps et d'argent.</p>
                <a href="https://wa.me/224610007561?text=Bonjour%20Digifind%2C%20je%20veux%20automatiser%20mes%20t%C3%A2ches%20r%C3%A9p%C3%A9titives." target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-[#C47B3A] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#19B89A]">Automatiser mes tâches répétitives</a>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="rounded-[2rem] bg-[#123B35] p-6 text-white shadow-2xl sm:p-8">
                <div className="grid gap-3 sm:grid-cols-3">
                  {["Paiement suivi", "Document retrouvé", "Client répondu"].map((step, index) => (
                    <div key={step} className="rounded-2xl border border-white/12 bg-white/8 p-5">
                      <span className="text-2xl font-black text-[#E8B48C]">0{index + 1}</span>
                      <p className="mt-3 font-black leading-tight">{step}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    ["Temps de relance", "à mesurer"],
                    ["Temps de recherche", "à mesurer"],
                    ["Délai de réponse", "à mesurer"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl bg-[#F7F9F7] p-5 text-[#123B35]">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#19B89A]">{label}</p>
                      <p className="mt-2 text-xl font-black">{value}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-6 text-white/55">On mesure avant, on automatise, on compare après. Pas de chiffres inventés.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="digifind-shell my-6 overflow-hidden bg-white py-20 text-[#123B35]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Cas concrets en Guinée</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#123B35] sm:text-4xl">Trois blocages que Digifind sait traiter.</h2>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {[
                { title: "Vendeur WhatsApp", before: "Commandes et dettes mélangées dans les messages.", after: "Commandes triées, réponses préparées, chaque reste à payer visible.", measure: "Temps de réponse" },
                { title: "École privée", before: "Dossiers élèves et frais scolaires suivis au cahier.", after: "Dossiers classés, reçus retrouvables, parents relancés proprement.", measure: "Documents retrouvés" },
                { title: "PME de services", before: "Devis envoyés, validations orales, factures oubliées.", after: "Devis suivis, validations tracées, échéances visibles.", measure: "Validations suivies" },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 80}>
                  <article className="flex h-full flex-col rounded-[1.8rem] border border-slate-200 bg-[#F7F9F7] p-6 shadow-sm">
                    <p className="text-sm font-black uppercase tracking-[0.16em] text-[#19B89A]">{item.title}</p>
                    <p className="mt-5 text-sm leading-6 text-slate-600"><strong className="text-[#123B35]">Avant :</strong> {item.before}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600"><strong className="text-[#123B35]">Avec Digifind :</strong> {item.after}</p>
                    <span className="mt-auto w-fit rounded-full bg-[#123B35] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white">{item.measure} : à mesurer</span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="digifind-shell digifind-future-bg relative my-6 overflow-hidden py-20 text-[#123B35]">
          <div aria-hidden="true" className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#19B89A]/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#C47B3A]/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Qui sommes-nous ?</p>
                  <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#123B35] sm:text-4xl">
                    Un cabinet guinéen qui part <span className="serif-accent text-[#19B89A]">de vos blocages réels.</span>
                  </h2>
                </div>
                <p className="max-w-2xl text-base leading-7 text-slate-600">
                  Pas de logiciel imposé : on commence par le paiement qui traîne, le dossier introuvable ou la validation bloquée.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 divide-y divide-slate-200 border-y border-slate-200">
              {expertiseItems.map((item, index) => (
                <Reveal key={item.title} delay={index * 70}>
                  <article className="group grid gap-5 py-7 transition hover:bg-white/60 sm:px-4 md:grid-cols-[90px_1fr_1.2fr_auto] md:items-center">
                    <span className="text-3xl font-black text-[#19B89A]/35 transition group-hover:text-[#19B89A]">{item.number}</span>
                    <h3 className="text-xl font-black text-[#123B35]">{item.title}</h3>
                    <p className="leading-7 text-slate-600">{item.description}</p>
                    <span className="w-fit rounded-full border border-[#19B89A]/25 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#19B89A]">{item.tag}</span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="diagnostic-express" className="digifind-shell relative my-6 overflow-hidden bg-[#123B35] py-20 text-white">
          <div aria-hidden="true" className="digifind-grid-bg absolute inset-0" />
          <div aria-hidden="true" className="animate-digifind-drift absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#19B89A]/30 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-12 max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#E8B48C]">Diagnostic express</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] sm:text-4xl">Votre organisation perd du temps <span className="serif-accent text-[#E8B48C]">où ?</span></h2>
                <p className="mt-5 text-base leading-7 text-white/65">Quatre curseurs pour repérer le premier gain.</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <MaturitySimulator />
            </Reveal>
          </div>
        </section>

        <section className="digifind-shell digifind-future-bg my-6 overflow-hidden py-20 text-[#123B35]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Solutions</p>
                  <h2 className="mt-4 text-3xl font-black text-[#123B35] sm:text-4xl">Des résultats concrets, pas des promesses.</h2>
                </div>
                <Link href="/solutions" className="text-sm font-bold text-[#19B89A] hover:text-[#123B35]">Voir toutes les solutions →</Link>
              </div>
            </Reveal>
          </div>
          <div className="flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            {solutions.map((solution, index) => (
              <article key={solution.title} className={`digifind-card-tilt flex min-h-[72svh] w-[86vw] max-w-[380px] shrink-0 snap-center flex-col rounded-[2rem] bg-gradient-to-br ${solution.tone} p-7 text-white shadow-xl sm:min-h-[420px]`}>
                <span className="text-5xl font-black text-white/20">0{index + 1}</span>
                <h3 className="mt-10 text-3xl font-black leading-tight">{solution.title}</h3>
                <p className="mt-4 text-base leading-7 text-white/75">{solution.text}</p>
                <a href={`https://wa.me/224610007561?text=${encodeURIComponent(`Bonjour Digifind, je veux en savoir plus sur : ${solution.title}.`)}`} target="_blank" rel="noreferrer" className="mt-auto inline-flex w-fit rounded-full bg-white px-6 py-3 text-sm font-bold text-[#123B35] transition hover:-translate-y-1">
                  En parler
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="digifind-shell digifind-future-bg my-6 py-20 text-[#123B35]">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Avant / après</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#123B35] sm:text-4xl">Le changement se voit dans la journée de travail.</h2>
                <p className="mt-5 leading-8 text-slate-600">Faites glisser : cahier et attente d’un côté, suivi clair de l’autre.</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <TransformationSlider />
            </Reveal>
          </div>
        </section>

        <section className="digifind-shell relative my-6 overflow-hidden bg-[#123B35] py-20 text-white">
          <div aria-hidden="true" className="absolute inset-0 opacity-25">
            <img src="/digifind-team.svg" alt="" className="h-full w-full object-cover" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#123B35] via-[#123B35]/92 to-[#123B35]/55" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <Reveal>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#E8B48C]">Méthodologie DTF</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] sm:text-4xl">Quatre mouvements, un cap : <span className="serif-accent text-[#E8B48C]">des équipes autonomes.</span></h2>
              </div>
            </Reveal>
            <div className="relative space-y-4">
              <div aria-hidden="true" className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-[#E8B48C] via-[#19B89A] to-white/10" />
              {methodology.map(([title, text], index) => (
                <Reveal key={title} delay={index * 110}>
                  <div className="relative flex gap-5">
                    <span className="animate-digifind-pulse relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#19B89A] font-black shadow-[0_0_28px_rgba(25,184,154,0.55)]" style={{ animationDelay: `${index * 350}ms` }}>{index + 1}</span>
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

        <section className="digifind-shell digifind-future-bg my-6 py-20 text-[#123B35]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Preuves par secteur</p>
                  <h2 className="mt-4 text-3xl font-black text-[#123B35] sm:text-4xl">Des résultats à mesurer</h2>
                </div>
                <p className="max-w-md leading-7 text-slate-600">Les noms clients sont publiés avec leur accord. Voici les gains suivis par secteur, sans références inventées.</p>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { title: "PME & services", text: "Relances suivies, paiements retrouvables, reçus clairs." },
                { title: "ONG & organisations", text: "Documents classés, validations tracées, rapports plus simples." },
                { title: "Administrations", text: "Processus suivis, décisions mesurées, dossiers retrouvables." },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 80}>
                  <div className="min-h-36 rounded-[1.6rem] border border-[#19B89A]/25 bg-white/85 p-6 shadow-sm">
                    <p className="text-sm font-black uppercase tracking-[0.16em] text-[#123B35]">{item.title}</p>
                    <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#123B35] px-6 py-16 text-center text-white shadow-2xl sm:px-10">
              <div aria-hidden="true" className="digifind-grid-bg absolute inset-0" />
              <div aria-hidden="true" className="animate-digifind-orbit absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#E8B48C]">Prêt à avancer ?</p>
                <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-[1.08] sm:text-4xl">Trouvez la bonne technologie, <span className="serif-accent text-[#E8B48C]">au bon coût.</span></h2>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <a href="/devis" className="rounded-full bg-[#19B89A] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#123B35]">Demander un devis</a>
                  <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-[#123B35]">WhatsApp Digifind</a>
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
