import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Reveal } from "@/components/interactive/reveal";
import { MaturitySimulator } from "@/components/interactive/maturity-simulator";
import { ProofMockups } from "@/components/interactive/proof-mockups";
import { AiBeforeAfter } from "@/components/interactive/ai-before-after";

const digitalisationItems = [
  {
    title: "Saisie unique",
    text: "Fini les notes éparpillées sur papier ou dans plusieurs discussions. Chaque demande ou opération suit un cadre simple.",
  },
  {
    title: "Dossiers centralisés",
    text: "Retrouvez fiches, justificatifs et historiques au même endroit, sans perdre de temps à chercher.",
  },
  {
    title: "Étapes visibles",
    text: "Chacun sait ce qui est en cours, ce qui est validé et ce qui attend une action.",
  },
];

const automatisationItems = [
  {
    title: "Suivi des paiements",
    text: "Repérage rapide des échéances dépassées, préparation des relances et génération de reçus.",
  },
  {
    title: "Tri et orientation",
    text: "Classement automatique des demandes entrantes et mise à jour des tableaux de suivi sans double saisie.",
  },
  {
    title: "Alertes utiles",
    text: "Rappels ciblés avant les dates clés et synthèses prêtes pour vos points de pilotage.",
  },
];

const exemplesConcrets = [
  {
    title: "Cabinet de conseil ou agence de services",
    avant: "Devis envoyés dans des messages, validations notées à la main et relances de factures parfois oubliées.",
    apres: "Suivi clair de chaque devis à l'encaissement, alertes sur les factures proches de l'échéance et messages de relance prêts à valider.",
  },
  {
    title: "Clinique, école ou centre de formation",
    avant: "Dossiers et reçus tenus sur registres papier, rendant la recherche d'un historique longue et fastidieuse.",
    apres: "Dossiers numériques classés par nom ou référence, reçus générés proprement et consultation immédiate de l'historique.",
  },
  {
    title: "Entreprise de distribution ou négoce",
    avant: "Commandes reçues sur plusieurs canaux avec des écarts de stock ou de solde découverts trop tard.",
    apres: "Enregistrement structuré des commandes, calcul automatique des montants restants et mise à jour des quantités disponibles.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-[#F8FAFC]">
        {/* 1 — Hero */}
        <Hero />

        {/* 2 — Digitalisation des processus */}
        <section className="my-10 py-24 text-[#0F172A]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#EA580C]">Structurer avant d&apos;automatiser</p>
                <h2 className="mt-4 text-4xl font-black leading-[1.05] text-[#0F172A] sm:text-5xl">
                  Des processus clairs, du premier contact jusqu&apos;au bilan
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
                  Une automatisation solide repose sur des informations bien rangées. Nous aidons vos équipes à mettre de l&apos;ordre dans leurs opérations quotidiennes.
                </p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {digitalisationItems.map((item, index) => (
                <Reveal key={item.title} delay={index * 90}>
                  <article className="digifind-section-shadow flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-7">
                    <span className="font-mono text-2xl font-bold text-[#EA580C]">0{index + 1}</span>
                    <h3 className="mt-4 text-xl font-black leading-tight text-[#0F172A]">{item.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3 — Automatisation au quotidien */}
        <section className="digifind-shell relative my-10 overflow-hidden bg-[#0F172A] py-24 text-white">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#FFEDD5]">Gagner du temps sans complexité</p>
                <h2 className="mt-4 text-4xl font-black leading-[1.05] sm:text-5xl">
                  Laissez le système gérer ce qui se répète
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-white/65">
                  Une fois vos données structurées, l&apos;automatisation prend en charge les actions régulières tout en gardant l&apos;humain aux commandes.
                </p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {automatisationItems.map((item, index) => (
                <Reveal key={item.title} delay={index * 90}>
                  <article className="digifind-glass-dark flex h-full flex-col rounded-2xl p-7">
                    <span className="font-mono text-2xl font-bold text-[#EA580C]">0{index + 1}</span>
                    <h3 className="mt-4 text-xl font-black leading-tight text-white">{item.title}</h3>
                    <p className="mt-3 leading-7 text-white/70">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Preuves visuelles : ce que voit le client */}
        <section className="my-10 py-24 text-[#0F172A]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#EA580C]">Preuves visuelles</p>
                <h2 className="mt-4 text-4xl font-black leading-[1.05] text-[#0F172A] sm:text-5xl">
                  Ce que voit le client, <span className="serif-accent text-[#EA580C]">concrètement.</span>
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

        {/* IA sans gadget */}
        <section className="digifind-shell digifind-future-bg relative my-10 overflow-hidden py-24 text-[#0F172A]">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#EA580C]">IA sans gadget</p>
              <h3 className="mt-4 max-w-3xl text-3xl font-black leading-[1.08] text-[#0F172A] sm:text-4xl">
                Un message désordonné entre, <span className="serif-accent text-[#EA580C]">un brouillon prêt à valider sort.</span>
              </h3>
              <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                L’IA ne décide pas à votre place : elle extrait les informations utiles d’un message ou d’une facture, et prépare un brouillon que vous validez avant tout envoi.
              </p>
              <div className="mt-10">
                <AiBeforeAfter />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4 — Exemples concrets */}
        <section id="exemples-concrets" className="my-10 py-24 text-[#0F172A]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#EA580C]">Exemples concrets</p>
                <h2 className="mt-4 text-4xl font-black leading-[1.05] text-[#0F172A] sm:text-5xl">
                  Avant / après, <span className="serif-accent text-[#EA580C]">métier par métier.</span>
                </h2>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {exemplesConcrets.map((item, index) => (
                <Reveal key={item.title} delay={index * 90}>
                  <article className="digifind-section-shadow flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
                    <div className="bg-[#0F172A] px-6 py-4">
                      <span className="text-xs font-black uppercase tracking-[0.18em] text-[#FFEDD5]">Exemple concret</span>
                      <h3 className="mt-2 text-lg font-black leading-snug text-white">{item.title}</h3>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-sm leading-6 text-slate-600"><strong className="text-[#0F172A]">Avant :</strong> {item.avant}</p>
                      <div aria-hidden="true" className="my-4 h-px bg-[#EA580C]" />
                      <p className="text-sm leading-6 text-slate-600"><strong className="text-[#0F172A]">Après :</strong> {item.apres}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5 — Accompagnement et adoption */}
        <section className="my-10 py-24 text-[#0F172A]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="digifind-section-shadow mx-auto max-w-4xl rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center sm:p-12">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#EA580C]">Accompagnement et adoption</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#0F172A] sm:text-4xl">
                  Des outils utiles, adoptés par vos équipes
                </h2>
                <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
                  Nous mettons en place des solutions progressives, testées sur vos cas réels et accompagnées d&apos;une prise en main pratique pour que chacun soit à l&apos;aise dès les premiers jours.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Diagnostic express — quiz en 4 clics */}
        <section id="diagnostic-express" className="digifind-shell relative my-10 overflow-hidden bg-[#0F172A] py-24 text-white">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-10 max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#FFEDD5]">Diagnostic express</p>
                <h3 className="mt-4 text-3xl font-black leading-[1.08] sm:text-4xl">Votre organisation perd du temps <span className="serif-accent text-[#FFEDD5]">où ?</span></h3>
                <p className="mt-4 text-base leading-7 text-white/65">Quatre questions, quatre clics : une recommandation immédiate, puis l’envoi sur WhatsApp.</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <MaturitySimulator />
            </Reveal>
          </div>
        </section>

        {/* 6 — Appel à l'action final */}
        <section className="px-4 pb-24 pt-6 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#0F172A] px-6 py-16 text-center text-white shadow-2xl sm:px-10 lg:py-20">
              <h2 className="mx-auto max-w-3xl text-4xl font-black leading-[1.05] sm:text-5xl">Identifiez ce qui ralentit le plus vos équipes aujourd&apos;hui</h2>
              <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/70">En quelques minutes, repérez les tâches manuelles les plus coûteuses en temps et les pistes d&apos;automatisation prioritaires.</p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <a href="#diagnostic-express" className="rounded-lg bg-[#EA580C] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#C2410C]">Démarrer le diagnostic</a>
                <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="rounded-lg border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-[#0F172A]">WhatsApp Digifind</a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
