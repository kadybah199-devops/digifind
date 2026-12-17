export function PageHero({
  eyebrow,
  title,
  accent,
  text,
  badge,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text: string;
  badge?: React.ReactNode;
}) {
  return (
    <section className="carto-grid-light border-b-2 border-[#092F29] bg-[#F8F8F5]">
      <div className="mx-auto max-w-[1400px] px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-10">
        <div className="animate-digifind-rise">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="crosshair" aria-hidden="true" />
            <p className="eyebrow ml-3">{eyebrow}</p>
            {badge}
            <span className="coord ml-auto hidden text-[#4A5750] sm:block" aria-hidden="true">
              DigiFind — Ingénierie numérique
            </span>
          </div>
          <h1 className="mt-8 max-w-5xl uppercase">
            {title}{" "}
            {accent ? <span className="outline-forest">{accent}</span> : null}
          </h1>
          <div className="mt-8 flex flex-col gap-6 border-t-2 border-[#092F29] pt-6 sm:flex-row sm:items-start sm:justify-between">
            <p className="max-w-2xl text-lg leading-8 text-[#4A5750]">{text}</p>
            <span className="coord shrink-0 text-[#C78C5B]" aria-hidden="true">
              ↓ Suite
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
