export function PageHero({ eyebrow, title, accent, text }: { eyebrow: string; title: string; accent?: string; text: string }) {
  return (
    <section className="relative overflow-hidden bg-[#07182E] text-white">
      <img src="/conakry-aerial.svg" alt="" aria-hidden="true" className="animate-digifind-kenburns absolute inset-0 h-full w-full object-cover opacity-40" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#07182E] via-[#07182E]/85 to-[#07182E]/40" />
      <div aria-hidden="true" className="digifind-grid-bg absolute inset-0 opacity-60" />
      <div aria-hidden="true" className="animate-digifind-drift absolute -right-32 -top-40 h-96 w-96 rounded-full bg-[#00A6FB]/35 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="animate-digifind-rise">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-[#00A6FB]" />
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8FE3FF]">{eyebrow}</p>
          </div>
          <h1 className="mt-6 max-w-3xl text-3xl font-black leading-[1.08] sm:text-4xl lg:text-5xl">
            {title} {accent ? <span className="serif-accent text-[#8FE3FF]">{accent}</span> : null}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/70">{text}</p>
        </div>
        <div className="animate-digifind-rise relative hidden lg:block [animation-delay:120ms]">
          <div className="rotate-[-2deg] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
            <img src="/digifind-team.svg" alt="Professionnels africains travaillant ensemble" className="aspect-[16/10] w-full object-cover" />
          </div>
          <div className="animate-digifind-float absolute -bottom-6 left-8 rounded-full border border-white/20 bg-[#07182E]/90 px-5 py-3 text-sm font-bold shadow-xl backdrop-blur">
            Trouver. Comprendre. Réussir.
          </div>
        </div>
      </div>
    </section>
  );
}
