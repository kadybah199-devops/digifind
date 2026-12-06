import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";

const values = [
  "Pragmatisme : régler le blocage réel avant d’ajouter un outil",
  "Proximité : parler relances, reçus et dossiers, pas jargon",
  "Exigence : mesurer avant, comparer après",
  "Transparence : aucun chiffre inventé, aucun client fictif",
  "Souveraineté : vos données restent vos données",
  "Transmission : former vos équipes sur vos vrais cas",
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero eyebrow="À propos" title="Digifind, la bonne technologie" accent="au bon coût." text="Un cabinet guinéen qui aide les PME, ONG et administrations à suivre leurs paiements, retrouver leurs dossiers et former leurs équipes sans usine à gaz." />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
<div className="grid gap-8 lg:grid-cols-3">
          <div className="digifind-card-tilt rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#19B89A]">Mission</p>
            <h2 className="mt-4 text-2xl font-bold text-[#123B35]">Faire gagner du temps là où ça bloque.</h2>
            <p className="mt-4 text-slate-600">
              Commencer par un blocage réel — retard de paiement, dossier perdu, validation lente — puis mettre en place l’outil le plus simple qui règle ce blocage.
            </p>
          </div>
          <div className="digifind-card-tilt rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#19B89A]">Vision</p>
            <h2 className="mt-4 text-2xl font-bold text-[#123B35]">Rendre le numérique utile, même avec peu de moyens.</h2>
            <p className="mt-4 text-slate-600">
              Permettre à une petite structure de Conakry de suivre ses clients, ses reçus et ses dossiers aussi clairement qu’une grande organisation.
            </p>
          </div>
          <div className="digifind-card-tilt rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#19B89A]">Philosophie</p>
            <h2 className="mt-4 text-2xl font-bold text-[#123B35]">La bonne technologie, au bon coût.</h2>
            <p className="mt-4 text-slate-600">
              Le bon outil, au bon niveau, pour le budget et les compétences réels du client. Si WhatsApp et un tableau clair suffisent au départ, on commence là.
            </p>
          </div>
        </div>

        <section className="mt-20 grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#123B35]">Notre approche</p>
            <h2 className="mt-4 text-3xl font-bold text-[#123B35]">On part de vos cahiers, messages et dossiers.</h2>
            <p className="mt-5 text-slate-600">
              Nous connaissons les réalités du terrain : budgets serrés, connexion variable, WhatsApp au centre des échanges, et besoin de résultats visibles rapidement.
            </p>
            <p className="mt-4 text-slate-600">
              C’est pourquoi nous avançons par petits pas mesurables : diagnostic, premier gain, formation sur vos cas réels, puis amélioration seulement si elle sert.
            </p>
          </div>
          <div className="rounded-[2rem] bg-[#123B35] p-8 text-white">
            <h3 className="text-2xl font-bold">Nos valeurs</h3>
            <ul className="mt-6 space-y-4">
              {values.map((value) => (
                <li key={value} className="flex items-start gap-3 text-slate-200">
                  <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#19B89A] text-xs font-bold text-[#123B35]">✓</span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
