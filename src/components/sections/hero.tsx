import Link from "next/link";

const marqueeItems = [
  "Diagnostic numérique",
  "GED et archivage",
  "Automatisation",
  "Tableaux de bord",
  "IA utile aux métiers",
  "Formation des équipes",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0A2540] text-white">
      <div aria-hidden="true" className="digifind-grid-bg absolute inset-0" />
      <div aria-hidden="true" className="animate-digifind-drift absolute -right-40 -top-48 h-[32rem] w-[32rem] rounded-full bg-[#0B84D8]/35 blur-3xl" />
      <div aria-hidden="true" className="animate-digifind-drift absolute -bottom-56 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#0B84D8]/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
        <div className="animate-digifind-rise">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#EAF4FB] backdrop-blur">
            Transformation numérique des PME et administrations africaines
          </p>
          <h1 className="max-w-2xl text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            La bonne technologie <span className="text-digifind-gradient">au bon coût.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/75">
            Digifind transforme les organisations sans les écraser sous les outils : diagnostic clair, processus simplifiés, automatisations utiles, IA concrète et équipes formées pour rester autonomes.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/devis" className="inline-flex items-center justify-center rounded-full bg-[#0B84D8] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0B84D8]/30 transition hover:-translate-y-0.5 hover:bg-[#075E9E]">
              Parler de votre projet <span aria-hidden="true" className="ml-2">↗</span>
            </Link>
            <Link href="/solutions" className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20">
              Voir les solutions
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/70">
            <span>Diagnostic pragmatique</span>
            <span>Déploiement progressif</span>
            <span>Gains mesurés</span>
          </div>
        </div>

        <div className="animate-digifind-rise relative mx-auto w-full max-w-xl [animation-delay:120ms]">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.35)]">
            <img src="/digifind-team.svg" alt="Professionnels africains travaillant ensemble sur des ordinateurs" className="h-full w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
              {["Processus", "Documents", "Données", "IA"].map((chip) => (
                <span key={chip} className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="animate-digifind-float relative z-10 mx-4 -mt-10 rounded-[1.75rem] border border-white/15 bg-[#0A2540]/90 p-6 shadow-2xl backdrop-blur sm:mx-8 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9fd8ff]">Méthodologie DTF</p>
                <h2 className="mt-2 text-2xl font-bold">Trouver. Comprendre. Réussir.</h2>
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-[#EAF4FB]">Digifind</span>
            </div>
            <div className="mt-6 space-y-3">
              {[
                ["01", "Découvrir et diagnostiquer", "Mesurer la maturité numérique et les processus réels."],
                ["02", "Prioriser les gains rapides", "Choisir la bonne technologie selon le budget et les compétences."],
                ["03", "Déployer, former, mesurer", "Avancer par étapes et vérifier les gains obtenus."],
              ].map(([number, title, description], index) => (
                <div key={number} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.1]">
                  <span className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold " + (index === 1 ? "bg-[#0B84D8] text-white" : "bg-white/10 text-[#EAF4FB]")}>{number}</span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative border-t border-white/10 bg-white/[0.04] py-4">
        <div className="animate-digifind-marquee flex w-max gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.18em] text-white/55">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
