import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/interactive/reveal";
import { PilotBadge } from "@/components/products";

/* ============================================================
   Espaces produits MSP / SiteOps (23 déc. 2026).
   Règle d'or de Shahid : moins d'écriture, plus d'avatars,
   plus d'illustrations, parcours structuré et compréhensible.
   Captures réelles des applications refondues (données
   d'exemple étiquetées dans l'application), avatars SVG dans
   l'identité DigiFind (forêt / émeraude / cuivre / ivoire).
   ============================================================ */

export type AvatarVariant = "dirigeant" | "dirigeante" | "technicien" | "technicienne" | "agent" | "agente" | "chef" | "cliente";

const skins: Record<AvatarVariant, string> = {
  dirigeant: "#6B4232",
  dirigeante: "#8A5A3B",
  technicien: "#4E3226",
  technicienne: "#7A4B2E",
  agent: "#5C3A28",
  agente: "#96613E",
  chef: "#3F2A20",
  cliente: "#7A4B2E",
};

const clothes: Record<AvatarVariant, string> = {
  dirigeant: "#092F29",
  dirigeante: "#116B53",
  technicien: "#116B53",
  technicienne: "#C78C5B",
  agent: "#116B53",
  agente: "#0D5744",
  chef: "#C78C5B",
  cliente: "#E9EFEA",
};

const backs: Record<AvatarVariant, string> = {
  dirigeant: "#E9EFEA",
  dirigeante: "#F6EBDD",
  technicien: "#F6EBDD",
  technicienne: "#E9EFEA",
  agent: "#F6EBDD",
  agente: "#E9EFEA",
  chef: "#E9EFEA",
  cliente: "#F6EBDD",
};

const femme = new Set<AvatarVariant>(["dirigeante", "technicienne", "agente", "cliente"]);

/* Avatar SVG plat, buste, accessoire selon le métier. */
export function Avatar({ variant, className = "h-16 w-16" }: { variant: AvatarVariant; className?: string }) {
  const skin = skins[variant];
  const cloth = clothes[variant];
  const isFemme = femme.has(variant);
  return (
    <svg viewBox="0 0 96 96" className={className} role="img" aria-hidden="true">
      <circle cx="48" cy="48" r="46" fill={backs[variant]} />
      <circle cx="48" cy="48" r="46" fill="none" stroke="#092F29" strokeOpacity="0.08" strokeWidth="2" />
      {/* épaules / vêtement */}
      <path d="M14 92c3-16 16-24 34-24s31 8 34 24z" fill={cloth} />
      <path d="M40 70h16l-8 12z" fill="#F8F8F5" opacity="0.92" />
      {/* cou + tête */}
      <rect x="42" y="56" width="12" height="14" rx="5" fill={skin} />
      <ellipse cx="48" cy="42" rx="17" ry="19" fill={skin} />
      {/* cheveux */}
      {isFemme ? (
        <>
          <path d="M30 44c-2-16 6-26 18-26s20 10 18 26c-1 8-4 14-7 18l-4-16c1-8-2-14-7-14s-8 6-7 14l-4 16c-3-4-6-10-7-18z" fill="#221812" />
          <circle cx="48" cy="17" r="6" fill="#221812" />
        </>
      ) : (
        <path d="M31 40c0-13 7-21 17-21s17 8 17 21c0 2-1 3-2 3-1-7-6-11-15-11s-14 4-15 11c-1 0-2-1-2-3z" fill="#221812" />
      )}
      {/* visage */}
      <circle cx="42" cy="44" r="1.8" fill="#221812" />
      <circle cx="54" cy="44" r="1.8" fill="#221812" />
      <path d="M43 52c3 3 7 3 10 0" fill="none" stroke="#221812" strokeWidth="2" strokeLinecap="round" />
      {/* accessoires métier */}
      {(variant === "technicien" || variant === "technicienne") && (
        <>
          <path d="M30 40a18 18 0 0 1 36 0" fill="none" stroke="#092F29" strokeWidth="4" strokeLinecap="round" />
          <rect x="26" y="38" width="8" height="13" rx="4" fill="#092F29" />
          <rect x="62" y="38" width="8" height="13" rx="4" fill="#092F29" />
          <path d="M66 51c0 6-5 9-11 9" fill="none" stroke="#092F29" strokeWidth="3" strokeLinecap="round" />
          <circle cx="53" cy="60" r="3" fill="#C78C5B" />
        </>
      )}
      {(variant === "agent" || variant === "agente") && (
        <>
          <path d="M31 34a17 15 0 0 1 34 0z" fill="#092F29" />
          <rect x="28" y="33" width="40" height="5" rx="2.5" fill="#C78C5B" />
        </>
      )}
      {(variant === "dirigeant" || variant === "dirigeante") && (
        <>
          <circle cx="42" cy="44" r="6" fill="none" stroke="#092F29" strokeWidth="2" />
          <circle cx="54" cy="44" r="6" fill="none" stroke="#092F29" strokeWidth="2" />
          <path d="M48 44h0" stroke="#092F29" strokeWidth="2" />
        </>
      )}
      {variant === "chef" && (
        <>
          <rect x="63" y="66" width="18" height="23" rx="3" fill="#F8F8F5" stroke="#092F29" strokeOpacity="0.25" />
          <path d="M67 74l3 3 5-6M67 83h10" stroke="#116B53" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {variant === "cliente" && <circle cx="48" cy="74" r="4" fill="#C78C5B" />}
    </svg>
  );
}

export function AvatarRow({ variants, className = "" }: { variants: AvatarVariant[]; className?: string }) {
  return (
    <div className={`flex -space-x-3 ${className}`} aria-hidden="true">
      {variants.map((v, i) => (
        <span key={v + i} className="rounded-full ring-4 ring-[#F8F8F5]">
          <Avatar variant={v} className="h-12 w-12 sm:h-14 sm:w-14" />
        </span>
      ))}
    </div>
  );
}

/* Capture réelle dans un cadre navigateur / téléphone.
   Étiquette honnête : capture de l'application, données d'exemple. */
export function Shot({
  src,
  alt,
  caption,
  width,
  height,
  eager = false,
  phone = false,
  className = "",
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  eager?: boolean;
  phone?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div
        className={
          phone
            ? "mx-auto w-full max-w-[260px] overflow-hidden rounded-[2rem] border-[6px] border-[#092F29] bg-white shadow-[0_36px_80px_-28px_rgba(9,47,41,.5)]"
            : "overflow-hidden rounded-[1.75rem] border border-[#092F29]/10 bg-white shadow-[0_36px_80px_-28px_rgba(9,47,41,.45)]"
        }
      >
        {!phone && (
          <div className="flex items-center gap-2 border-b border-[#092F29]/8 bg-[#F8F8F5] px-5 py-3" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C78C5B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#116B53]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#092F29]/25" />
            <span className="coord ml-3 text-[#4A5750]">Capture réelle · données d&apos;exemple</span>
          </div>
        )}
        <img
          src={src}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          alt={alt}
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="photo-caption mt-4 text-center">{caption}</figcaption>
    </figure>
  );
}

/* Pour qui : avatars + rôle + une ligne. */
export function Audience({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: React.ReactNode;
  items: { avatar: AvatarVariant; role: string; desc: string }[];
}) {
  return (
    <section className="py-20 sm:py-24" aria-label={eyebrow}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow text-center">{eyebrow}</p>
          <h2 className="mx-auto mt-5 max-w-2xl text-center text-3xl sm:text-4xl">{title}</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.role} delay={i * 110} className="h-full">
              <article className="card card-hover flex h-full flex-col items-center p-8 text-center">
                <Avatar variant={item.avatar} className="h-24 w-24" />
                <h3 className="mt-5 text-xl">{item.role}</h3>
                <p className="mt-2 leading-7 text-[#37443C]">{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Modules en visuel : tuiles icône + nom + quelques mots. */
export function ModuleTiles({
  eyebrow,
  title,
  items,
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  items: { icon: LucideIcon; name: string; desc: string }[];
  dark?: boolean;
}) {
  return (
    <section className={dark ? "bg-[#092F29] py-20 sm:py-24" : "border-y border-[#092F29]/10 bg-[#E9EFEA] py-20 sm:py-24"} aria-label={eyebrow}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className={`eyebrow text-center ${dark ? "eyebrow-on-dark" : ""}`}>{eyebrow}</p>
          <h2 className={`mx-auto mt-5 max-w-2xl text-center text-3xl sm:text-4xl ${dark ? "!text-[#F8F8F5]" : ""}`}>{title}</h2>
        </Reveal>
        <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5">
          {items.map((item, i) => (
            <Reveal key={item.name} delay={(i % 5) * 70} className="h-full">
              <li
                className={`flex h-full flex-col items-center rounded-[1.75rem] p-6 text-center transition-transform duration-300 hover:-translate-y-1.5 ${
                  dark ? "bg-[#F8F8F5]/8 ring-1 ring-[#F8F8F5]/15" : "bg-white shadow-[0_24px_60px_-24px_rgba(9,47,41,.35)]"
                }`}
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-[1.4rem] ${
                    i % 3 === 1 ? "bg-[#F6EBDD] text-[#9A6A3F]" : "bg-[#E9EFEA] text-[#116B53]"
                  }`}
                  aria-hidden="true"
                >
                  <item.icon className="h-8 w-8" strokeWidth={1.7} />
                </span>
                <h3 className={`mt-4 text-base sm:text-lg ${dark ? "!text-[#F8F8F5]" : ""}`}>{item.name}</h3>
                <p className={`mt-1 text-sm leading-6 ${dark ? "text-[#C9D8CE]" : "text-[#4A5750]"}`}>{item.desc}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Parcours structuré : étapes illustrées reliées par un fil. */
export function Journey({
  eyebrow,
  title,
  steps,
}: {
  eyebrow: string;
  title: React.ReactNode;
  steps: { icon: LucideIcon; avatar?: AvatarVariant; title: string; desc: string }[];
}) {
  return (
    <section className="py-20 sm:py-24" aria-label={eyebrow}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow text-center">{eyebrow}</p>
          <h2 className="mx-auto mt-5 max-w-2xl text-center text-3xl sm:text-4xl">{title}</h2>
        </Reveal>
        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          <span
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-10 hidden border-t-2 border-dashed border-[#C78C5B]/60 lg:block"
          />
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 110} className="h-full">
              <li className="relative flex h-full flex-col items-center text-center">
                <span className="relative">
                  {step.avatar ? (
                    <Avatar variant={step.avatar} className="h-20 w-20" />
                  ) : (
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E9EFEA] text-[#116B53] ring-1 ring-[#092F29]/8" aria-hidden="true">
                      <step.icon className="h-9 w-9" strokeWidth={1.7} />
                    </span>
                  )}
                  <span
                    className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#C78C5B] font-bold text-[#092F29] shadow"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 text-lg">{step.title}</h3>
                <p className="mt-1 max-w-[15rem] text-sm leading-6 text-[#4A5750]">{step.desc}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Bandeau pilote : statut honnête, demande vers l'application. */
export function PilotCta({
  productName,
  appUrl,
  whatsappHref,
  avatars,
  question,
}: {
  productName: string;
  appUrl: string;
  whatsappHref: string;
  avatars: AvatarVariant[];
  question: string;
}) {
  return (
    <section className="bg-[#092F29] py-20 sm:py-24" aria-label={`Pilote ${productName}`}>
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Reveal>
          <div className="flex justify-center">
            <AvatarRow variants={avatars} />
          </div>
          <div className="mt-8 flex justify-center">
            <PilotBadge />
          </div>
          <h2 className="mx-auto mt-6 max-w-2xl text-3xl !text-[#F8F8F5] sm:text-4xl">{question}</h2>
          <p className="mx-auto mt-4 max-w-xl leading-8 text-[#D9A97E]">
            Déposez votre demande dans l&apos;application. DigiFind valide chaque entreprise avant l&apos;accès.
            Les conditions du pilote vous sont présentées avant toute candidature.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a href={appUrl} target="_blank" rel="noreferrer" className="btn-on-dark">
              Demander l&apos;accès pilote
            </a>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-secondary">
              WhatsApp +224 610 00 75 61
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
