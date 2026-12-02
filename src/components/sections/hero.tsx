import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#EAF4FB]">
      <div aria-hidden="true" className="absolute -right-32 -top-36 h-96 w-96 rounded-full bg-[#0B84D8]/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0A2540]/15 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A2540]">
            Transformation numérique des PME et administrations africaines
          </p>
          <h1 className="max-w-2xl text-5xl font-black leading-[1.02] tracking-tight text-[#0A2540] sm:text-6xl lg:text-7xl">
            La bonne technologie au bon coût<span className="text-[#0B84D8]">.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#52616F]">
            Digifind accompagne les PME, ONG et administrations africaines : diagnostic, solutions adaptées au budget réel, déploiement progressif et formation des équipes.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/devis" className="inline-flex items-center justify-center rounded-full bg-[#0B84D8] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#075E9E]">
              Parler de votre projet <span aria-hidden="true" className="ml-2">↗</span>
            </Link>
            <Link href="/expertises" className="inline-flex items-center justify-center rounded-full border border-[#0A2540]/25 bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#0A2540] transition hover:bg-white">
              Découvrir nos expertises
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#0A2540]/15 pt-6 text-sm text-[#52616F]">
            <span>Diagnostic pragmatique</span><span>Solutions adaptées</span><span>Formation et autonomie</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -left-5 top-10 h-24 w-24 rounded-full bg-[#0B84D8] sm:-left-8" />
          <div className="relative rounded-[2rem] bg-[#0A2540] p-6 text-white shadow-[0_32px_80px_rgba(10,37,64,0.22)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAF4FB]/65">Méthodologie DTF</p>
                <h2 className="mt-2 text-2xl font-bold">Trouver. Comprendre. Réussir.</h2>
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-[#EAF4FB]">Digifind</span>
            </div>
            <div className="mt-9 space-y-3">
              {[
                ["01", "Découvrir et diagnostiquer", "Mesurer la maturité numérique et les processus réels."],
                ["02", "Prioriser les gains rapides", "Choisir la bonne technologie selon le budget et les compétences."],
                ["03", "Déployer, former, mesurer", "Avancer par étapes et vérifier les gains obtenus."],
              ].map(([number, title, description], index) => (
                <div key={number} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <span className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold " + (index === 1 ? "bg-[#0B84D8] text-white" : "bg-[#EAF4FB]/10 text-[#EAF4FB]")}>{number}</span>
                  <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-white/65">{description}</p></div>
                </div>
              ))}
            </div>
            <p className="mt-6 border-t border-white/10 pt-5 text-sm text-[#EAF4FB]/65">Digifind ne vend pas des logiciels : il fait gagner du temps et rend les équipes autonomes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
