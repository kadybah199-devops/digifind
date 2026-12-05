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
    <section className="relative overflow-hidden bg-[#07182E] text-white">
      <img src="/conakry-aerial.svg" alt="" aria-hidden="true" className="animate-digifind-kenburns absolute inset-0 h-full w-full object-cover opacity-60" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#07182E]/92 via-[#07182E]/68 to-[#07182E]/25" />
      <div aria-hidden="true" className="digifind-grid-bg absolute inset-0 opacity-60" />
      <div aria-hidden="true" className="animate-digifind-drift absolute -right-48 -top-56 h-[38rem] w-[38rem] rounded-full bg-[#FF6B4A]/35 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-72 left-1/3 h-[30rem] w-[30rem] rounded-full bg-[#00A6FB]/15 blur-3xl" />
      <div aria-hidden="true" className="animate-digifind-orbit absolute right-[8%] top-24 hidden h-56 w-56 rounded-full border border-dashed border-white/15 lg:block" />
      <div aria-hidden="true" className="absolute inset-0 hidden sm:block">
        {[
          "left-[12%] top-[30%]",
          "left-[34%] top-[18%]",
          "left-[58%] top-[38%]",
          "left-[76%] top-[24%]",
          "left-[86%] top-[58%]",
        ].map((position, index) => (
          <span key={position} className={`animate-digifind-pin absolute ${position} h-3 w-3 rounded-full bg-[#8FE3FF] shadow-[0_0_24px_rgba(159,216,255,0.95)]`} style={{ animationDelay: `${index * 420}ms` }} />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:pb-24 lg:pt-24">
        <div className="animate-digifind-rise">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-[#00A6FB]" />
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8FE3FF]">PME, ONG et administrations — Guinée</p>
          </div>
          <h1 className="mt-8 max-w-3xl text-[2.55rem] font-black leading-[1.0] sm:text-6xl lg:text-[4.4rem]">
            Paiements, documents, réponses clients.
            <span className="serif-accent block text-[#8FE3FF]">Tout devient retrouvable.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/72">
            Digifind aide les organisations guinéennes à sortir des cahiers, messages perdus et validations qui traînent : paiements suivis, documents classés et chiffres visibles.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/devis" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#00A6FB] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#FF6B4A]/25 transition hover:-translate-y-1">
              Demander un devis
            </Link>
            <Link href="#diagnostic-express" className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/20">
              Tester ma maturité
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {["Paiements suivis", "Documents retrouvables", "Réponses préparées"].map((item) => (
              <span key={item} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white/80 backdrop-blur">{item}</span>
            ))}
          </div>
        </div>

        <div className="animate-digifind-rise relative [animation-delay:140ms]">
          <div className="relative rotate-[-2deg] overflow-hidden rounded-[2.2rem] border border-white/15 shadow-[0_40px_110px_rgba(255,107,74,0.22)]">
            <img src="/digifind-team.svg" alt="Professionnels africains travaillant ensemble sur des ordinateurs" className="aspect-[4/3] w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#07182E]/80 via-transparent to-transparent" />
          </div>

          <div className="animate-digifind-float relative z-10 mx-3 -mt-12 rotate-[1.5deg] rounded-[1.8rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur sm:mx-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8FE3FF]">Pilotage Digifind</p>
                <h2 className="mt-2 text-xl font-black">Trouver. Comprendre. Réussir.</h2>
              </div>
              <span className="rounded-full bg-[#00A6FB] px-3 py-1 text-xs font-bold">DTF</span>
            </div>
            <div className="mt-6 space-y-4">
              {[
                ["Clients en retard visibles", "À suivre", "86%"],
                ["Reçus retrouvables", "Prêt", "72%"],
                ["Validations suivies", "Mesuré", "64%"],
              ].map(([label, status, width], index) => (
                <div key={label}>
                  <div className="flex justify-between text-xs font-semibold text-white/70">
                    <span>{label}</span>
                    <span>{status}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="animate-digifind-bar h-full rounded-full bg-gradient-to-r from-[#00A6FB] to-[#8FE3FF]" style={{ width, animationDelay: `${index * 180}ms` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-white/45">Le pilotage recherché : voir les retards, retrouver les preuves et décider sans attendre la fin du mois.</p>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative mx-3 mb-3 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] py-4 backdrop-blur sm:mx-6">
        <div className="animate-digifind-marquee flex w-max gap-10 whitespace-nowrap text-sm font-bold uppercase tracking-[0.24em] text-white/50">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
