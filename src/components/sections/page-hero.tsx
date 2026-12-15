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
    <section className="border-b border-[#E0D8C4] bg-[#F4F1E9]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="animate-digifind-rise max-w-3xl">
          <div className="flex flex-wrap items-center gap-4">
            <span className="rule-copper" aria-hidden="true" />
            <p className="eyebrow">{eyebrow}</p>
            {badge}
          </div>
          <h1 className="mt-6">
            {title} {accent ? <span className="signature text-[#087F68]">{accent}</span> : null}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4C5A54]">{text}</p>
        </div>
      </div>
    </section>
  );
}
