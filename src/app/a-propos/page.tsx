import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const values = [
  "Pragmatisme : la technologie qui résout le problème réel",
  "Proximité : le langage et les réalités du terrain",
  "Exigence : une méthodologie rigoureuse et reproductible",
  "Transparence : des gains mesurés, pas des promesses vagues",
  "Souveraineté : le client reste maître de ses données",
  "Transmission : former pour rendre autonome",
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0A2540]">À propos</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-[#0A2540] sm:text-5xl">
            Digifind, la bonne technologie au bon coût.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Digifind est un cabinet de conseil et d’intégration spécialisé dans la transformation numérique des PME, ONG et administrations africaines. Nous ne vendons pas des logiciels : nous appliquons une méthodologie, choisissons le bon niveau d’outillage et mesurons les gains obtenus.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0B84D8]">Mission</p>
            <h2 className="mt-4 text-2xl font-bold text-[#0A2540]">Mettre la technologie au service des résultats.</h2>
            <p className="mt-4 text-slate-600">
              Accompagner chaque organisation avec la bonne technologie au bon coût, en déployant progressivement et en formant les utilisateurs.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0B84D8]">Vision</p>
            <h2 className="mt-4 text-2xl font-bold text-[#0A2540]">Devenir un acteur de référence en transformation numérique.</h2>
            <p className="mt-4 text-slate-600">
              Faire de la transformation numérique un levier accessible à toutes les organisations africaines, sans les laisser à l’écart faute de moyens.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0B84D8]">Philosophie</p>
            <h2 className="mt-4 text-2xl font-bold text-[#0A2540]">La bonne technologie, au bon coût.</h2>
            <p className="mt-4 text-slate-600">
              Le bon outil, au bon niveau, pour le budget et les compétences réels du client — avec une préférence pour les solutions ouvertes quand elles servent le client.
            </p>
          </div>
        </div>

        <section className="mt-20 grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0A2540]">Notre approche</p>
            <h2 className="mt-4 text-3xl font-bold text-[#0A2540]">Des solutions pensées pour le terrain.</h2>
            <p className="mt-5 text-slate-600">
              Nous comprenons les réalités des organisations africaines : contraintes budgétaires, besoin de résultats rapides, nécessité d’outils fiables et évolutifs, et besoin d’accompagnement durable.
            </p>
            <p className="mt-4 text-slate-600">
              C’est pourquoi notre modèle privilégie l’écoute, le diagnostic, la simplicité de mise en œuvre et le transfert de compétences pour renforcer les capacités internes.
            </p>
          </div>
          <div className="rounded-[2rem] bg-[#0A2540] p-8 text-white">
            <h3 className="text-2xl font-bold">Nos valeurs</h3>
            <ul className="mt-6 space-y-4">
              {values.map((value) => (
                <li key={value} className="flex items-start gap-3 text-slate-200">
                  <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0B84D8] text-xs font-bold text-[#0A2540]">✓</span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
