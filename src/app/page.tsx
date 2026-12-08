import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Reveal } from "@/components/interactive/reveal";
import { MaturitySimulator } from "@/components/interactive/maturity-simulator";
import { TransformationSlider } from "@/components/interactive/transformation-slider";
import { ProblemPicker } from "@/components/interactive/problem-picker";
import { MethodologyJourney } from "@/components/interactive/methodology-journey";
import { ProofMockups } from "@/components/interactive/proof-mockups";
import { AiBeforeAfter } from "@/components/interactive/ai-before-after";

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
  { title: "Sortir des cahiers", text: "Listes clients, paiements et documents de base enfin rangés.", tone: "bg-[#123B35]", span: "sm:col-span-2 sm:row-span-2 sm:min-h-[420px]", size: "text-4xl" },
  { title: "Réponses qui avancent", text: "Messages clients préparés, relances suivies, reçus retrouvables.", tone: "bg-[#19B89A]", span: "", size: "text-2xl" },
  { title: "Dossiers sans chasse", text: "Pièces classées et validations visibles par les bonnes personnes.", tone: "bg-[#C47B3A]", span: "", size: "text-2xl" },
  { title: "Chiffres du jour", text: "Encaissements, retards et dossiers en attente, sans attendre la fin du mois.", tone: "bg-[#123B35]", span: "sm:col-span-2", size: "text-2xl" },
  { title: "IA sans gadget", text: "Résumés, réponses et contrôles utiles, encadrés par vos règles.", tone: "bg-[#19B89A]", span: "", size: "text-2xl" },
  { title: "Équipes autonomes", text: "Formation pratique sur vos vrais cas, jusqu’à l’usage quotidien.", tone: "bg-[#123B35]", span: "", size: "text-2xl" },
];

const sectors = [
  {
    title: "PME & services",
    text: "Relances suivies, paiements retrouvables, reçus clairs.",
    photo: "/photos/secteur-pme.svg",
    alt: "Responsable administrative consultant un tableau de suivi pendant que son équipe travaille",
  },
  {
    title: "Écoles privées",
    text: "Dossiers élèves classés, reçus retrouvables, parents relancés proprement.",
    photo: "/photos/secteur-ecole.svg",
    alt: "Employée africaine cherchant un dossier parmi des classeurs dans un bureau",
  },
  {
    title: "ONG & organisations",
    text: "Documents classés, validations tracées, rapports plus simples.",
    photo: "/photos/secteur-ong.svg",
    alt: "Agent administratif consultant des fichiers numériques sur son ordinateur",
  },
];

const caseStudies = [
  {
    title: "Vendeur WhatsApp",
    problem: "Commandes et dettes mélangées dans les messages.",
    architecture: "Formulaire de commande + tableau de suivi automatique + rappels WhatsApp.",
    gain: "Zéro commande oubliée sur 50 messages par jour.",
    offset: "",
  },
  {
    title: "École privée",
    problem: "Dossiers élèves et frais scolaires suivis au cahier.",
    architecture: "Base élèves centralisée + reçus PDF automatiques + relances aux parents.",
    gain: "De 3 jours pour retrouver un historique de paiement papier à 10 secondes sur tablette ou téléphone.",
    offset: "lg:translate-y-8",
  },
  {
    title: "PME de services",
    problem: "Devis envoyés, validations orales, factures oubliées.",
    architecture: "Suivi des devis + validations tracées + alertes d’échéance automatiques.",
    gain: "Chaque échéance visible : plus aucune facture oubliée.",
    offset: "",
  },
];

const articles = [
  {
    slug: "digitalisation-processus",
    category: "Transformation",
    date: "14 novembre 2026",
    readingTime: 4,
    title: "Pourquoi la digitalisation commence par les processus",
    excerpt: "Avant de choisir un outil, comprendre le travail réel aide à bâtir une transformation utile et durable.",
  },
  {
    slug: "mesurer-gain-productivite",
    category: "Performance",
    date: "8 novembre 2026",
    readingTime: 5,
    title: "Comment mesurer le gain de productivité d’une structure",
    excerpt: "Quelques repères pour suivre les effets réels d’un changement de méthode, d’outil ou de workflow.",
  },
  {
    slug: "ia-donnees-pme",
    category: "Data",
    date: "2 novembre 2026",
    readingTime: 6,
    title: "IA et données : trois leviers pour mieux piloter l’activité",
    excerpt: "Comment les données internes et les outils d’IA peuvent éclairer les décisions opérationnelles.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-[#F7F9F7]">
        {/* 1 — Hero lumineux, photo humaine, éléments 3D */}
        <Hero />

        {/* 2 — Problèmes métier, cartes interactives */}
        <ProblemPicker />

        {/* 3 — Services, mosaïque asymétrique */}
        <section className="relative my-10 overflow-hidden py-24 text-[#123B35]">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C47B3A]">Solutions</p>
                  <h2 className="mt-4 max-w-xl text-4xl font-black leading-[1.05] text-[#123B35] sm:text-5xl">
                    Des résultats concrets, <span className="serif-accent text-[#19B89A]">pas des promesses.</span>
                  </h2>
                </div>
                <Link href="/solutions" className="text-sm font-bold text-[#19B89A] hover:text-[#123B35]">Voir toutes les solutions →</Link>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {solutions.map((solution, index) => (
                <Reveal key={solution.title} delay={index * 70} className={solution.span}>
                  <article className={`digifind-card-tilt flex h-full min-h-[220px] flex-col rounded-[2rem] ${solution.tone} p-7 text-white shadow-xl ${solution.span.includes("row-span-2") ? "sm:min-h-[420px]" : ""}`}>
                    <span className="text-4xl font-black text-white/25">0{index + 1}</span>
                    <h3 className={`mt-6 ${solution.size} font-black leading-tight`}>{solution.title}</h3>
                    <p className="mt-3 text-base leading-7 text-white/80">{solution.text}</p>
                    <a href={`https://wa.me/224610007561?text=${encodeURIComponent(`Bonjour Digifind, je veux en savoir plus sur : ${solution.title}.`)}`} target="_blank" rel="noreferrer" className="digifind-btn-shadow mt-auto inline-flex w-fit rounded-full bg-white px-6 py-3 text-sm font-bold text-[#123B35] transition hover:-translate-y-1">
                      En parler
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4 — Preuves visuelles : ce que voit le client */}
        <section className="my-10 py-24 text-[#123B35]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Preuves visuelles</p>
                <h2 className="mt-4 text-4xl font-black leading-[1.05] text-[#123B35] sm:text-5xl">
                  Ce que voit le client, <span className="serif-accent text-[#19B89A]">concrètement.</span>
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
                  Pas de visuels génériques : voici les écrans que vos équipes utilisent chaque jour — un tableau de bord de trésorerie, un reçu PDF généré automatiquement et un fil WhatsApp Business structuré.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-12">
                <ProofMockups />
              </div>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 text-sm leading-6 text-slate-500">
                Ces écrans sont des exemples illustratifs (« cas type ») : ils montrent le fonctionnement, pas les résultats d’un client réel.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 5 — Méthodologie DTF et comment on travaille, en une seule section */}
        <section id="diagnostic-express" className="digifind-shell relative my-10 overflow-hidden bg-[#123B35] py-24 text-white">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-10 max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#E8B48C]">Méthodologie DTF — Comment on travaille</p>
                <h2 className="mt-4 text-4xl font-black leading-[1.05] sm:text-5xl">
                  Quatre mouvements, un cap : <span className="serif-accent text-[#E8B48C]">des équipes autonomes.</span>
                </h2>
                <p className="mt-5 text-base leading-7 text-white/65">Touchez une étape pour voir comment elle se déroule chez vous.</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <MethodologyJourney />
            </Reveal>
            <Reveal delay={150}>
              <div className="mt-14 grid gap-8 border-t border-white/10 pt-12 md:grid-cols-2 lg:grid-cols-4">
                {expertiseItems.map((item) => (
                  <div key={item.title} className="group">
                    <span className="text-4xl font-black text-[#C47B3A]/60 transition group-hover:text-[#C47B3A]">{item.number}</span>
                    <h3 className="mt-3 text-lg font-black leading-snug text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">{item.description}</p>
                    <span className="mt-3 inline-block rounded-full border border-[#19B89A]/40 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#D5E8DF]">{item.tag}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="mt-16 border-t border-white/10 pt-12">
                <div className="mb-10 max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#E8B48C]">Diagnostic express</p>
                  <h3 className="mt-4 text-3xl font-black leading-[1.08] sm:text-4xl">Votre organisation perd du temps <span className="serif-accent text-[#E8B48C]">où ?</span></h3>
                  <p className="mt-4 text-base leading-7 text-white/65">Quatre questions, quatre clics : une recommandation immédiate, puis l’envoi sur WhatsApp.</p>
                </div>
                <MaturitySimulator />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6 — Démonstrations : automatisations, avant/après, IA sans gadget */}
        <section className="digifind-shell digifind-future-bg relative my-10 overflow-hidden py-24 text-[#123B35]">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <Reveal>
                <div className="lg:sticky lg:top-32">
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Automatisation concrète</p>
                  <h2 className="mt-4 text-4xl font-black leading-[1.05] text-[#123B35] sm:text-5xl">
                    Trois automatisations. <span className="serif-accent text-[#19B89A]">Trois gains concrets.</span>
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">Le suivi des paiements pour récupérer l&apos;argent plus vite, le classement des documents pour ne plus chercher pendant des heures, et les réponses clients préparées pour ne plus faire attendre. Digifind choisit avec vous l&apos;automatisation qui fait gagner le plus de temps et d&apos;argent.</p>
                  <div className="mt-8 space-y-3">
                    {["Paiement suivi", "Document retrouvé", "Client répondu"].map((step, index) => (
                      <div key={step} className="digifind-glass flex items-center gap-4 rounded-2xl px-5 py-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#123B35] text-sm font-black text-[#E8B48C]">0{index + 1}</span>
                        <span className="font-black text-[#123B35]">{step}</span>
                      </div>
                    ))}
                  </div>
                  <a href="https://wa.me/224610007561?text=Bonjour%20Digifind%2C%20je%20veux%20automatiser%20mes%20t%C3%A2ches%20r%C3%A9p%C3%A9titives." target="_blank" rel="noreferrer" className="digifind-btn-shadow-copper mt-8 inline-flex rounded-full bg-[#C47B3A] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#19B89A]">Automatiser mes tâches répétitives</a>
                  <p className="mt-5 text-sm leading-6 text-slate-500">On mesure avant, on automatise, on compare après. Pas de chiffres inventés.</p>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Avant / après</p>
                  <h3 className="mt-3 text-2xl font-black leading-tight text-[#123B35]">Le changement se voit dans la journée de travail.</h3>
                  <p className="mt-3 leading-7 text-slate-600">Faites glisser : cahier et attente d’un côté, suivi clair de l’autre.</p>
                  <div className="mt-6">
                    <TransformationSlider />
                  </div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="digifind-section-shadow rounded-2xl bg-[#123B35] p-5 text-white">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E8B48C]">Cas type — École privée</p>
                      <p className="mt-2 text-lg font-black leading-snug">De 3 jours pour retrouver un historique de paiement papier à 10 secondes sur tablette ou téléphone.</p>
                    </div>
                    <div className="digifind-section-shadow rounded-2xl bg-[#123B35] p-5 text-white">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E8B48C]">Cas type — Vendeur WhatsApp</p>
                      <p className="mt-2 text-lg font-black leading-snug">Zéro commande oubliée sur 50 messages par jour, grâce à un formulaire relié à un tableau de suivi automatique.</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-500">Scénarios illustratifs étiquetés « cas type » : ils montrent l’ordre de grandeur visé, pas des résultats de clients réels.</p>
                </div>
              </Reveal>
            </div>

            <Reveal>
              <div className="mt-20 border-t-2 border-[#123B35]/10 pt-14">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">IA sans gadget</p>
                <h3 className="mt-4 max-w-3xl text-3xl font-black leading-[1.08] text-[#123B35] sm:text-4xl">
                  Un message désordonné entre, <span className="serif-accent text-[#19B89A]">un brouillon prêt à valider sort.</span>
                </h3>
                <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                  L’IA ne décide pas à votre place : elle extrait les informations utiles d’un message ou d’une facture, et prépare un brouillon que vous validez avant tout envoi.
                </p>
                <div className="mt-10">
                  <AiBeforeAfter />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7 — Secteurs, cartes uniformisées */}
        <section className="my-10 py-24 text-[#123B35]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C47B3A]">Secteurs d’intervention</p>
                  <h2 className="mt-4 max-w-xl text-4xl font-black leading-[1.05] text-[#123B35] sm:text-5xl">
                    Des gains concrets, <span className="serif-accent text-[#19B89A]">secteur par secteur.</span>
                  </h2>
                </div>
                <p className="max-w-md leading-7 text-slate-600">Les noms clients sont publiés avec leur accord. Voici les gains suivis par secteur, sans références inventées.</p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sectors.map((sector, index) => (
                <Reveal key={sector.title} delay={index * 90}>
                  <article className="group relative h-full overflow-hidden rounded-[2rem] shadow-xl">
                    <img src={sector.photo} alt={sector.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
                    <div aria-hidden="true" className="absolute inset-0 bg-[#123B35]/40" />
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <p className="text-sm font-black uppercase tracking-[0.16em] text-[#E8B48C]">{sector.title}</p>
                      <p className="mt-2 max-w-md text-lg font-bold leading-7 text-white">{sector.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 8 — Mini-études de cas : Problème → Architecture → Gain */}
        <section className="digifind-shell relative my-10 overflow-hidden bg-white py-24 text-[#123B35]">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Cas concrets en Guinée</p>
                <h2 className="mt-4 text-4xl font-black leading-[1.05] text-[#123B35] sm:text-5xl">Trois blocages que Digifind sait traiter.</h2>
                <p className="mt-5 leading-7 text-slate-600">
                  Pour chaque blocage : le problème, l’architecture mise en place et le gain visé. Les gains sont des scénarios illustratifs étiquetés « cas type », pas des résultats de clients réels.
                </p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {caseStudies.map((item, index) => (
                <Reveal key={item.title} delay={index * 90} className={item.offset}>
                  <article className="digifind-section-shadow flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-slate-200 bg-[#F7F9F7]">
                    <div className="flex items-center justify-between bg-[#123B35] px-6 py-4">
                      <span className="text-xs font-black uppercase tracking-[0.18em] text-[#E8B48C]">Étude de cas</span>
                      <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">{item.title}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-sm leading-6 text-slate-600"><strong className="text-[#123B35]">Problème :</strong> {item.problem}</p>
                      <div aria-hidden="true" className="my-4 h-px bg-[#C47B3A]" />
                      <p className="text-sm leading-6 text-slate-600"><strong className="text-[#123B35]">Architecture :</strong> {item.architecture}</p>
                      <div aria-hidden="true" className="my-4 h-px bg-[#C47B3A]" />
                      <p className="text-sm leading-6 text-slate-600"><strong className="text-[#123B35]">Gain (cas type) :</strong> {item.gain}</p>
                      <span className="mt-auto w-fit rounded-full bg-[#123B35] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white">Cas type — exemple illustratif</span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal delay={150}>
              <div className="mt-12 rounded-[2rem] border-2 border-dashed border-[#19B89A]/40 bg-[#F7F9F7] p-7 sm:p-9">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#19B89A]">Témoignages clients — à venir</p>
                <h3 className="mt-3 max-w-2xl text-2xl font-black leading-tight text-[#123B35]">La preuve par ceux qui travaillent avec Digifind.</h3>
                <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                  Dès qu’un client accepte, son témoignage apparaîtra ici : nom, fonction, ville à Conakry ou en région, et un indicateur précis — nombre de dossiers numérisés, heures gagnées par semaine. Aucun témoignage n’est publié sans son accord.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 9 — Ressources, mise en page éditoriale */}
        <section className="my-10 bg-[#D5E8DF]/45 py-24 text-[#123B35]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Le journal Digifind</p>
                  <h2 className="mt-4 text-4xl font-black leading-[1.05] text-[#123B35] sm:text-5xl">Lire avant <span className="serif-accent text-[#C47B3A]">de décider.</span></h2>
                </div>
                <Link href="/blog" className="text-sm font-bold text-[#19B89A] hover:text-[#123B35]">Tous les articles →</Link>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <Reveal>
                <Link href={`/blog/${articles[0].slug}`} className="group block overflow-hidden rounded-[2rem] bg-[#123B35] p-8 text-white shadow-xl transition hover:-translate-y-1 sm:p-10">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#E8B48C]">{articles[0].category}</span>
                  <h3 className="mt-6 max-w-xl text-3xl font-black leading-tight sm:text-4xl">{articles[0].title}</h3>
                  <p className="mt-4 max-w-xl leading-7 text-white/70">{articles[0].excerpt}</p>
                  <p className="mt-8 text-sm font-bold text-white/55">{articles[0].date} · {articles[0].readingTime} min de lecture <span className="ml-2 text-[#E8B48C]">Lire →</span></p>
                </Link>
              </Reveal>
              <div className="grid gap-6">
                {articles.slice(1).map((article, index) => (
                  <Reveal key={article.slug} delay={index * 90}>
                    <Link href={`/blog/${article.slug}`} className="digifind-section-shadow group flex h-full flex-col justify-between rounded-[2rem] border border-[#123B35]/10 bg-white p-7 transition hover:-translate-y-1">
                      <div>
                        <span className="rounded-full bg-[#D5E8DF] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#123B35]">{article.category}</span>
                        <h3 className="mt-4 text-2xl font-black leading-tight text-[#123B35]">{article.title}</h3>
                        <p className="mt-3 leading-7 text-slate-600">{article.excerpt}</p>
                      </div>
                      <p className="mt-6 text-sm font-bold text-slate-500">{article.date} · {article.readingTime} min de lecture <span className="ml-2 text-[#19B89A]">Lire →</span></p>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10 — Contact, grande composition graphique */}
        <section className="px-4 pb-24 pt-6 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#123B35] text-white shadow-2xl lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative hidden lg:block">
                <img src="/photos/contact-entrepreneur.svg" alt="Entrepreneur africain utilisant un assistant numérique sur son ordinateur portable" className="h-full w-full object-cover" />
              </div>
              <div className="relative px-6 py-16 sm:px-10 lg:py-20">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#E8B48C]">Prêt à avancer ?</p>
                <h2 className="mt-5 max-w-xl text-4xl font-black leading-[1.05] sm:text-5xl">Trouvez la bonne technologie, <span className="serif-accent text-[#E8B48C]">au bon coût.</span></h2>
                <p className="mt-5 max-w-lg leading-7 text-white/70">Racontez votre blocage en une phrase : on vous répond avec un premier pas concret, pas un catalogue.</p>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a href="/devis" className="rounded-full bg-[#C47B3A] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#19B89A]">Demander un devis</a>
                  <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-[#123B35]">WhatsApp Digifind</a>
                </div>
                <p className="mt-6 text-sm text-white/50">Réponse humaine, en français, sans engagement.</p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
