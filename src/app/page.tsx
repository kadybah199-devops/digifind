import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Reveal } from "@/components/interactive/reveal";
import { PilotBadge, ProductMockup, StatusBadge, pilotContactHref, products } from "@/components/products";
import { blogPosts } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "Transformation numérique des entreprises en Guinée",
  description:
    "DigiFind transforme vos défis métiers en solutions numériques concrètes : conseil, digitalisation, automatisation, IA et logiciels métier, en Guinée et en Afrique de l'Ouest.",
  alternates: { canonical: "/" },
};

/* Proposition C — Éditorial clair ivoire (16 décembre 2026).
   Magazine premium sur fond ivoire : grands titres serif anthracite,
   accents cuivre en italique, grille éditoriale visible (filets fins,
   colonnes repérées), annotations monospace, grandes zones de vide.
   Une seule section sombre forêt : le manifeste. */

const domaines = [
  { num: "01", title: "Conseil & stratégie", desc: "Diagnostic, audit, feuille de route. Avant tout outil.", href: "/expertises", tag: "Disponible" },
  { num: "02", title: "Digitalisation & intégration", desc: "Processus, documents, outils connectés à votre réalité.", href: "/solutions-sur-mesure", tag: "Disponible" },
  { num: "03", title: "Automatisation & IA", desc: "Les tâches répétitives disparaissent. Vos équipes respirent.", href: "/expertises", tag: "Disponible" },
  { num: "04", title: "Formation & accompagnement", desc: "Vos équipes maîtrisent. Vous devenez autonomes.", href: "/expertises", tag: "Academy — ouverture à venir" },
];

const methode = [
  { num: "01", step: "Comprendre", desc: "Votre métier, vos contraintes, le terrain." },
  { num: "02", step: "Concevoir", desc: "La solution juste, au juste coût." },
  { num: "03", step: "Transformer", desc: "Déployer, intégrer, faire adopter." },
  { num: "04", step: "Accompagner", desc: "Mesurer. Ajuster. Durcir dans le temps." },
];

/* Cartographie de flux en tracé fin émeraude / cuivre sur fond clair. */
function CartoClaire() {
  const nodes = [
    { x: 210, y: 250, label: "PROCESSUS", anchor: "start" as const },
    { x: 470, y: 130, label: "DONNÉES", anchor: "start" as const },
    { x: 730, y: 250, label: "DOCUMENTS", anchor: "start" as const },
    { x: 990, y: 130, label: "ÉQUIPES", anchor: "start" as const },
    { x: 1210, y: 250, label: "CLIENTS", anchor: "end" as const },
  ];
  return (
    <svg className="block h-auto w-full" viewBox="0 0 1440 360" role="img"
      aria-label="Cartographie des flux DigiFind : processus, données, documents, équipes et clients reliés par un tracé unique.">
      {[180, 360, 540, 720, 900, 1080, 1260].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="360" stroke="rgba(32,42,38,.08)" strokeWidth="1" />
      ))}
      <path className="draw-path" d="M0 300 L210 300 L210 250 L470 250 L470 130 L730 130 L730 250 L990 250 L990 130 L1210 130 L1210 250 L1440 250"
        fill="none" stroke="#116B53" strokeWidth="1.6" />
      <path className="draw-path" style={{ animationDelay: ".6s" }}
        d="M0 90 L330 90 L330 310 L600 310 L600 60 L870 60 L870 310 L1120 310 L1120 90 L1440 90"
        fill="none" stroke="#C78C5B" strokeWidth="1.2" strokeDasharray="5 7" />
      {nodes.map((n, i) => (
        <g key={n.label}>
          <rect x={n.x - 6} y={n.y - 6} width="12" height="12" fill="#F8F8F5" stroke="#C78C5B" strokeWidth="1.6" />
          <circle className="route-dot" cx={n.x} cy={n.y} r="2.6" fill="#116B53" style={{ animationDelay: `${i * 0.6}s` }} />
          <text x={n.anchor === "end" ? n.x - 16 : n.x + 16} y={n.y + 4} textAnchor={n.anchor}
            fill="#4A5750" fontSize="13" letterSpacing="3" style={{ fontFamily: "var(--font-mono)" }}>
            {n.label}
          </text>
          <text x={n.anchor === "end" ? n.x - 16 : n.x + 16} y={n.y - 16} textAnchor={n.anchor}
            fill="#C78C5B" fontSize="12" style={{ fontFamily: "var(--font-mono)" }}>
            {`0${i + 1}`}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SectionHead({ num, label, note }: { num: string; label: string; note?: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-[#202A26]/70 pt-4">
      <p className="coord text-[#202A26]">
        <span className="text-[#C78C5B]">{num}</span>
        <span className="mx-3 text-[#202A26]/40">/</span>
        {label}
      </p>
      {note ? <p className="coord text-[#4A5750]">{note}</p> : null}
    </div>
  );
}

export default function HomePage() {
  const msp = products.find((p) => p.slug === "msp")!;
  const siteops = products.find((p) => p.slug === "siteops")!;
  const yaaden = products.find((p) => p.slug === "yaaden")!;

  return (
    <>
      <Header />
      <main className="bg-[#F8F8F5] text-[#202A26]">
        {/* ── HERO éditorial clair, asymétrique ── */}
        <section className="propc-columns relative overflow-hidden" aria-labelledby="hero-titre">
          <div className="relative mx-auto max-w-[1400px] px-4 pb-14 pt-10 sm:px-6 lg:px-10 lg:pb-20 lg:pt-14">
            <div className="coord flex flex-wrap justify-between gap-3 border-b border-[#202A26]/25 pb-4 text-[#4A5750]">
              <span>Cabinet d’ingénierie numérique</span>
              <span className="hidden md:block">N° 01 — Édition Guinée</span>
              <span>Conakry — 9.6412° N / 13.5784° O</span>
            </div>

            <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
              <h1 id="hero-titre" className="propc-serif lg:col-span-9"
                style={{ fontSize: "clamp(3rem, 8.6vw, 8.2rem)", lineHeight: 0.98 }}>
                <span className="hero-line"><span>Vos opérations</span></span>
                <span className="hero-line">
                  <span style={{ animationDelay: ".14s" }}>
                    méritent <em className="propc-italic-copper">mieux.</em>
                  </span>
                </span>
              </h1>
              <div className="flex flex-col justify-end lg:col-span-3 lg:border-l lg:border-[#202A26]/25 lg:pl-8">
                <p className="coord text-[#C78C5B]">§ 00 — Le propos</p>
                <p className="mt-4 text-lg leading-8 text-[#4A5750]">
                  Nous transformons vos défis métiers en solutions numériques concrètes.
                </p>
                <div className="mt-8 flex flex-col items-start gap-4">
                  <Link href="/expertises" className="propc-btn">
                    Explorer nos expertises <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
                  </Link>
                  <Link href="/contact" className="btn-tertiary">
                    Parlons de votre projet <span className="btn-arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>

            <figure className="mt-16 border-y border-[#202A26]/25 py-6 lg:mt-24">
              <CartoClaire />
              <figcaption className="coord mt-4 flex flex-wrap justify-between gap-2 text-[#4A5750]">
                <span>Fig. 01 — Cartographie des flux</span>
                <span className="hidden sm:block">Un tracé, cinq nœuds, zéro angle mort</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── EXPERTISES : index éditorial clair ── */}
        <section className="propc-columns" aria-labelledby="expertises">
          <div className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-32">
            <Reveal>
              <SectionHead num="01" label="Nos expertises" note="Quatre domaines / une exigence" />
              <h2 id="expertises" className="propc-serif mt-10 max-w-3xl"
                style={{ fontSize: "clamp(2.4rem, 5vw, 4.6rem)", lineHeight: 1.02 }}>
                Ce que nous <em className="propc-italic-copper">transformons</em>
              </h2>
            </Reveal>
            <div className="mt-16">
              {domaines.map((d, i) => (
                <Reveal key={d.num} delay={i * 70}>
                  <Link href={d.href} className="propc-index group">
                    <span className="propc-index-num" aria-hidden="true">{d.num}</span>
                    <span className="min-w-0">
                      <span className="propc-serif block break-words text-3xl sm:text-5xl">{d.title}</span>
                      <span className="mt-2 block max-w-xl text-[15px] text-[#4A5750]">{d.desc}</span>
                    </span>
                    <span className="coord hidden self-center text-[#4A5750] md:block">{d.tag}</span>
                    <ArrowUpRight aria-hidden="true" className="h-7 w-7 self-center text-[#116B53] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── MÉTHODE : parcours vertical finement tracé ── */}
        <section className="bg-[#E9EFEA]" aria-labelledby="methode">
          <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-32">
            <Reveal>
              <SectionHead num="02" label="Notre méthode" note="Quatre temps" />
              <h2 id="methode" className="propc-serif mt-10 max-w-3xl"
                style={{ fontSize: "clamp(2.4rem, 5vw, 4.6rem)", lineHeight: 1.02 }}>
                Un parcours, <em className="propc-italic-copper">pas un catalogue</em>
              </h2>
            </Reveal>
            <ol className="relative mt-20 space-y-14 border-l border-[#116B53]/50 pl-8 sm:pl-14 lg:ml-[16.666%]">
              {methode.map((m, i) => (
                <Reveal key={m.num} delay={i * 100}>
                  <li className="relative">
                    <span className="absolute -left-8 top-3 h-px w-6 bg-[#C78C5B] sm:-left-14 sm:w-11" aria-hidden="true" />
                    <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rotate-45 border border-[#C78C5B] bg-[#E9EFEA] sm:-left-[61px]" aria-hidden="true" />
                    <div className="grid items-baseline gap-2 sm:grid-cols-[110px_1fr] lg:grid-cols-[160px_420px_1fr]">
                      <span className="propc-serif text-5xl text-[#C78C5B]" aria-hidden="true">{m.num}</span>
                      <h3 className="propc-serif text-3xl sm:text-4xl">{m.step}</h3>
                      <p className="max-w-sm text-[15px] leading-7 text-[#4A5750]">{m.desc}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ── PRODUITS : pleines pages éditoriales décalées ── */}
        <section className="propc-columns" aria-labelledby="produits">
          <div className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-32">
            <Reveal>
              <SectionHead num="03" label="Nos logiciels métier" note="Statuts réels, rien d’inventé" />
              <h2 id="produits" className="propc-serif mt-10"
                style={{ fontSize: "clamp(2.4rem, 5vw, 4.6rem)", lineHeight: 1.02 }}>
                Des produits, <em className="propc-italic-copper">en toute honnêteté</em>
              </h2>
            </Reveal>

            <Reveal className="mt-20 lg:w-8/12">
              <article>
                <p className="coord text-[#4A5750]">Planche A — {msp.sector}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <h3 className="propc-serif text-5xl sm:text-6xl">{msp.name}</h3>
                  <PilotBadge />
                </div>
                <p className="mt-5 max-w-lg text-lg leading-8 text-[#4A5750]">{msp.promise}</p>
                <div className="mt-10">
                  <ProductMockup title={msp.name} rows={[
                    { label: "Contrat de maintenance — Client A", state: "Actif" },
                    { label: "Intervention incluse ou facturable", state: "À qualifier" },
                    { label: "Rentabilité par client", state: "Suivie" },
                  ]} />
                </div>
                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                  <Link href={pilotContactHref(msp)} className="btn-tertiary">{msp.pilotCta}</Link>
                  <Link href="/produits/msp" className="btn-tertiary">Le produit <span className="btn-arrow" aria-hidden="true">→</span></Link>
                </div>
              </article>
            </Reveal>

            <Reveal className="mt-28 lg:ml-auto lg:w-8/12" delay={100}>
              <article>
                <p className="coord text-[#4A5750]">Planche B — {siteops.sector}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <h3 className="propc-serif text-5xl sm:text-6xl">{siteops.name}</h3>
                  <PilotBadge />
                </div>
                <p className="mt-5 max-w-lg text-lg leading-8 text-[#4A5750]">{siteops.promise}</p>
                <div className="mt-10">
                  <ProductMockup title={siteops.name} rows={[
                    { label: "Site de Kaloum — équipe du matin", state: "En cours" },
                    { label: "Preuve d'exécution photo", state: "Reçue" },
                    { label: "Rapport client hebdomadaire", state: "Prêt" },
                  ]} />
                </div>
                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                  <Link href={pilotContactHref(siteops)} className="btn-tertiary">{siteops.pilotCta}</Link>
                  <Link href="/produits/siteops" className="btn-tertiary">Le produit <span className="btn-arrow" aria-hidden="true">→</span></Link>
                </div>
              </article>
            </Reveal>

            <Reveal>
              <Link href="/produits/yaaden" className="propc-index group mt-28">
                <span className="propc-index-num" aria-hidden="true">C</span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span className="propc-serif text-4xl sm:text-5xl">Yaaden</span>
                    <StatusBadge status="pilote" label="Pilote · Premiers conducteurs en recrutement" />
                  </span>
                  <span className="mt-2 block max-w-xl text-[15px] text-[#4A5750]">{yaaden.promise}</span>
                </span>
                <span className="coord hidden self-center text-[#4A5750] md:block">{yaaden.sector}</span>
                <ArrowUpRight aria-hidden="true" className="h-7 w-7 self-center text-[#116B53] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── MANIFESTE : unique section sombre forêt ── */}
        <section className="bg-[#092F29] text-[#F8F8F5]" aria-labelledby="manifeste">
          <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-[#F8F8F5]/40 pt-4">
                <p className="coord"><span className="text-[#C78C5B]">04</span><span className="mx-3 text-[#F8F8F5]/40">/</span>Notre principe</p>
                <p className="coord text-[#C9D8CE]">Manifeste</p>
              </div>
              <h2 id="manifeste" className="propc-serif mt-14 max-w-5xl text-[#F8F8F5]"
                style={{ fontSize: "clamp(2.2rem, 5.2vw, 4.8rem)", lineHeight: 1.08 }}>
                La bonne technologie, au bon coût, pour un{" "}
                <em className="propc-italic-copper">vrai problème</em> métier.
              </h2>
            </Reveal>
            <div className="mt-16 grid gap-8 border-t border-[#F8F8F5]/25 pt-10 sm:grid-cols-3">
              {[
                ["A", "Jamais l’outil à la mode. Le besoin d’abord."],
                ["B", "Open source et interopérabilité quand c’est pertinent."],
                ["C", "Des résultats mesurés, définis dès le départ."],
              ].map(([letter, text]) => (
                <p key={letter} className="text-[15px] leading-7 text-[#E9EFEA]">
                  <span className="propc-serif mr-3 text-2xl text-[#C78C5B]">{letter}.</span>
                  {text}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* ── RESSOURCES : sommaire ── */}
        <section className="propc-columns" aria-labelledby="ressources">
          <div className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <Reveal>
              <SectionHead num="05" label="Ressources" note="Sommaire" />
              <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
                <h2 id="ressources" className="propc-serif max-w-2xl"
                  style={{ fontSize: "clamp(2.4rem, 5vw, 4.6rem)", lineHeight: 1.02 }}>
                  Comprendre <em className="propc-italic-copper">avant d’investir</em>
                </h2>
                <Link href="/ressources" className="btn-tertiary">
                  Tout lire <span className="btn-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>
            <div className="mt-14">
              {blogPosts.map((post, i) => (
                <Reveal key={post.slug} delay={i * 70}>
                  <Link href={`/ressources/${post.slug}`} className="propc-index group">
                    <span className="propc-index-num" aria-hidden="true">0{i + 1}</span>
                    <span className="min-w-0">
                      <span className="propc-serif block break-words text-2xl sm:text-4xl">{post.title}</span>
                      <span className="coord mt-2 block text-[#4A5750]">{post.category} — {post.readingTime} min</span>
                    </span>
                    <span className="coord hidden self-center text-[#4A5750] md:block">{post.publishedAt}</span>
                    <ArrowUpRight aria-hidden="true" className="h-7 w-7 self-center text-[#116B53] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONCLUSION claire, forte ── */}
        <section className="propc-columns border-t border-[#202A26]/25" aria-labelledby="conclusion">
          <div className="relative mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36">
            <Reveal>
              <SectionHead num="06" label="À vous" note="Fin de l’édition — début de la conversation" />
              <h2 id="conclusion" className="propc-serif mt-14 max-w-5xl"
                style={{ fontSize: "clamp(2.8rem, 7.5vw, 6.8rem)", lineHeight: 1.0 }}>
                Simplifions votre manière de <em className="propc-italic-copper">travailler.</em>
              </h2>
              <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-5">
                <Link href="/contact" className="propc-btn">
                  Démarrer une conversation <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
                </Link>
                <a href="https://wa.me/224610007561" target="_blank" rel="noopener noreferrer" className="btn-tertiary">
                  WhatsApp +224 610 00 75 61
                </a>
              </div>
              <p className="coord mt-16 border-t border-[#202A26]/25 pt-5 text-[#4A5750]">
                Diagnostic d’abord — technologie ensuite.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
