export function PageHero({
  eyebrow, title, accent, text, badge, image, imageAlt, caption,
}: {
  eyebrow: string; title: string; accent?: string; text: string;
  badge?: React.ReactNode; image?: string; imageAlt?: string; caption?: string;
}) {
  return (
    <section className="border-b-2 border-[#092F29] bg-[#F8F8F5]">
      <div className="mx-auto max-w-[1400px] px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:px-10">
        <div className="animate-digifind-rise">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="crosshair" aria-hidden="true" />
            <p className="eyebrow ml-3">{eyebrow}</p>
            {badge}
            <span className="coord ml-auto hidden text-[#37443C] sm:block" aria-hidden="true">
              DigiFind — Conakry
            </span>
          </div>
          <div className={image ? "mt-8 grid items-end gap-10 lg:grid-cols-12" : "mt-8"}>
            <div className={image ? "lg:col-span-7" : ""}>
              <h1 className="page-hero-title max-w-4xl uppercase">
                {title}{" "}
                {accent ? <span className="outline-forest">{accent}</span> : null}
              </h1>
              <p className="mt-6 max-w-xl border-t-2 border-[#092F29] pt-5 text-lg leading-8 text-[#37443C]">{text}</p>
            </div>
            {image ? (
              <figure className="lg:col-span-5 lg:-mb-24">
                <div className="photo-frame photo-shadow-copper aspect-[4/3] w-full">
                  <img src={image} width="1024" height="683" loading="eager" decoding="async" alt={imageAlt ?? ""} />
                </div>
                {caption ? <figcaption className="photo-caption mt-4">{caption}</figcaption> : null}
              </figure>
            ) : null}
          </div>
        </div>
      </div>
      {image ? <div className="hidden h-16 bg-[#E9EFEA] lg:block" aria-hidden="true" /> : null}
    </section>
  );
}
