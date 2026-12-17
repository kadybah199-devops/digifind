import Link from "next/link";

const marqueeItems = [
  "Relances clients",
  "Reçus clairs",
  "Dossiers retrouvables",
  "Validations suivies",
  "WhatsApp pro",
  "Formation terrain",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F8F8F5] text-[#092F29]">
      <img src="/conakry-aerial.svg" alt="" aria-hidden="true" className="animate-digifind-kenburns absolute inset-0 h-full w-full object-cover opacity-25" />
      <div aria-hidden="true" className="absolute inset-0 bg-[#F8F8F5]/85" />
      <div aria-hidden="true" className="animate-digifind-orbit absolute right-[8%] top-24 hidden h-56 w-56 rounded-full border border-dashed border-[#9A6A3F]/30 lg:block" />
      <div aria-hidden="true" className="absolute inset-0 hidden sm:block">
        {[
          "left-[12%] top-[30%]",
          "left-[34%] top-[18%]",
          "left-[58%] top-[38%]",
          "left-[76%] top-[24%]",
          "left-[86%] top-[58%]",
        ].map((position, index) => (
          <span key={position} className={`animate-digifind-pin absolute ${position} h-3 w-3 rounded-full bg-[#E9EFEA] shadow-[0_0_24px_rgba(234, 88, 12,0.95)]`} style={{ animationDelay: `${index * 420}ms` }} />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:pb-24 lg:pt-24">
        <div className="animate-digifind-rise">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-[#9A6A3F]" />
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#9A6A3F]">PME, ONG et administrations — Guinée</p>
          </div>
          <h1 className="mt-8 max-w-3xl text-[2.55rem] font-black leading-[1.0] sm:text-6xl lg:text-[4.4rem]">
            Structurez vos processus. <span className="serif-accent block text-[#9A6A3F]">Automatisez l&apos;essentiel.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-[#4A5750]">
            Transformez vos cahiers, fichiers dispersés et tâches répétitives en flux simples et fiables, adaptés à votre façon de travailler.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="#diagnostic-express" className="digifind-btn-shadow-copper inline-flex items-center justify-center rounded-lg bg-[#9A6A3F] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#9A6A3F]">
              Évaluer mon organisation
            </Link>
            <Link href="#exemples-concrets" className="digifind-btn-shadow inline-flex items-center justify-center rounded-lg border border-[#092F29]/20 bg-white/75 px-7 py-4 text-sm font-bold text-[#092F29] backdrop-blur transition hover:-translate-y-1 hover:bg-white">
              Voir des exemples concrets
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {["Paiements suivis", "Documents retrouvables", "Réponses préparées"].map((item) => (
              <span key={item} className="rounded-full border border-[#9A6A3F]/25 bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#092F29]/75 backdrop-blur">{item}</span>
            ))}
          </div>
        </div>

        <div className="animate-digifind-rise relative [animation-delay:140ms]">
          <div className="relative rotate-[-2deg] overflow-hidden rounded-[2.2rem] border border-white/70 shadow-[0_40px_110px_rgba(15, 23, 42,0.18)]">
            <img src="/photos/hero-equipe.svg" alt="Équipe professionnelle africaine réunie autour d'un ordinateur pour étudier un processus de digitalisation" className="aspect-[4/3] w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-[#092F29]/45" />
            <p className="absolute bottom-4 left-5 right-5 text-sm font-bold leading-6 text-white">Une équipe qui travaille ensemble, pas un logiciel imposé.</p>
          </div>

          <div aria-hidden="true" className="digifind-glass animate-digifind-float absolute -left-4 top-8 hidden rounded-2xl px-4 py-3 text-xs font-black text-[#092F29] sm:block">
            <span className="text-[#116B53]">●</span> Dossier retrouvé
          </div>
          <div aria-hidden="true" className="digifind-glass animate-digifind-float absolute -right-3 top-1/3 hidden rounded-2xl px-4 py-3 text-xs font-black text-[#092F29] [animation-delay:900ms] sm:block">
            <span className="text-[#9A6A3F]">●</span> Relance envoyée
          </div>

          <div className="digifind-glass animate-digifind-float relative z-10 mx-3 -mt-12 rotate-[1.5deg] rounded-[1.8rem] p-6 text-[#092F29] sm:mx-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A6A3F]">Pilotage Digifind</p>
                <h2 className="mt-2 text-xl font-black">Trouver. Comprendre. Réussir.</h2>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {[
                ["Clients en retard visibles", "À suivre", "w-4/5"],
                ["Reçus retrouvables", "Prêt", "w-3/4"],
                ["Validations suivies", "Mesuré", "w-2/3"],
              ].map(([label, status, width], index) => (
                <div key={label}>
                  <div className="flex justify-between text-xs font-semibold text-[#4A5750]">
                    <span>{label}</span>
                    <span>{status}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className={`animate-digifind-bar h-full rounded-full bg-[#9A6A3F] ${width}`} style={{ animationDelay: `${index * 180}ms` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-[#4A5750]/80">Le pilotage recherché : voir les retards, retrouver les preuves et décider sans attendre la fin du mois.</p>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="digifind-glass relative mx-3 mb-3 overflow-hidden rounded-[2rem] py-4 sm:mx-6">
        <div className="animate-digifind-marquee flex w-max gap-10 whitespace-nowrap text-sm font-bold uppercase tracking-[0.24em] text-[#092F29]/55">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
