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

const domaines = [
  {
    num: "01",
    title: "Conseil & stratégie",
    desc: "Diagnostic, audit, feuille de route. Avant tout outil.",
    href: "/expertises",
    tag: "Disponible",
  },
  {
    num: "02",
    title: "Digitalisation & intégration",
    desc: "Processus, documents, outils connectés à votre réalité.",
    href: "/solutions-sur-mesure",
    tag: "Disponible",
  },
  {
    num: "03",
    title: "Automatisation & IA",
    desc: "Les tâches répétitives disparaissent. Vos équipes respirent.",
    href: "/expertises",
    tag: "Disponible",
  },
  {
    num: "04",
    title: "Formation & accompagnement",
    desc: "Vos équipes maîtrisent. Vous devenez autonomes.",
    href: "/expertises",
    tag: "Academy — ouverture à venir",
  },
];

const methode = [
  { num: "01", step: "Comprendre", desc: "Votre métier, vos contraintes, le terrain." },
  { num: "02", step: "Concevoir", desc: "La solution juste, au juste coût." },
  { num: "03", step: "Transformer", desc: "Déployer, intégrer, faire adopter." },
  { num: "04", step: "Accompagner", desc: "Mesurer. Ajuster. Durcir dans le temps." },
];

const ticker = [
  "Conseil", "Diagnostic", "GED", "Automatisation", "Intelligence artificielle",
  "Logiciels métier", "Intégration", "Formation", "Open source", "Guinée",
];

/* Cartographie propriétaire : flux, nœuds et tracés techniques.
   Aucune illustration générique, aucun robot. */
function CartoFlux() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path className="draw-path" d="M-40 720 L320 720 L320 480 L700 480 L700 260 L1080 260 L1080 120 L1500 120"
        fill="none" stroke="#C78C5B" strokeWidth="2" />
      <path className="draw-path" style={{ animationDelay: ".5s" }}
        d="M-40 180 L240 180 L240 560 L620 560 L620 780 L1020 780 L1020 420 L1500 420"
        fill="none" stroke="rgba(233,239,234,.35)" strokeWidth="1.5" strokeDasharray="6 8" />
      <path className="draw-path" style={{ animationDelay: "1s" }}
        d="M180 940 L180 640 L520 640 L520 340 L900 340 L900 640 L1260 640 L1260 940"
        fill="none" stroke="rgba(17,107,83,.8)" strokeWidth="1.5" />
      {[
        { x: 320, y: 480, label: "PROCESSUS" },
        { x: 700, y: 260, label: "DONNÉES" },
        { x: 1080, y: 120, label: "ÉQUIPES" },
        { x: 620, y: 780, label: "DOCUMENTS" },
        { x: 1020, y: 420, label: "CLIENTS" },
      ].map((n, i) => (
        <g key={n.label}>
          <rect x={n.x - 7} y={n.y - 7} width="14" height="14" fill="#092F29" stroke="#C78C5B" strokeWidth="2" />
          <circle className="route-dot" cx={n.x} cy={n.y} r="3" fill="#C78C5B" style={{ animationDelay: `${i * 0.6}s` }} />
          <text x={n.x + 18} y={n.y + 4} fill="rgba(233,239,234,.75)" fontSize="13" letterSpacing="3"
            style={{ fontFamily: "var(--font-mono)" }}>
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function HomePage() {
  const msp = products.find((p) => p.slug === "msp")!;
  const siteops = products.find((p) => p.slug === "siteops")!;
  const yaaden = products.find((p) => p.slug === "yaaden")!;

  return (
    <>
      <Header />
      <main>
        {/* ── HERO : typographie monumentale sur cartographie ── */}
        <section className="carto-grid-dark relative overflow-hidden bg-[#092F29] text-[#F8F8F5]">
          <CartoFlux />
          <div className="relative mx-auto max-w-[1400px] px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-10 lg:pb-24">
            <div className="coord flex flex-wrap justify-between gap-3 text-[#C9D8CE]">
              <span>Cabinet d’ingénierie numérique</span>
              <span className="hidden sm:block">Conakry — 9.6412° N / 13.5784° O</span>
              <span className="text-[#C78C5B]">Est. Guinée</span>
            </div>

            <h1 className="mt-14 uppercase leading-[0.92] text-[#F8F8F5] sm:mt-20"
              style={{ fontSize: "clamp(3.2rem, 11.5vw, 10.5rem)" }}>
              <span className="hero-line"><span>Vos</span></span>
              <span className="hero-line"><span style={{ animationDelay: ".12s" }}>opérations</span></span>
              <span className="hero-line">
                <span style={{ animationDelay: ".24s" }}>
                  méritent <span className="outline-copper">mieux.</span>
                </span>
              </span>
            </h1>

            <div className="mt-12 flex flex-col gap-10 border-t border-[#F8F8F5]/25 pt-8 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-xl text-xl leading-8 text-[#D7E3DA]">
                Nous transformons vos défis métiers en solutions numériques concrètes.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/expertises" className="btn-on-dark">
                  Explorer nos expertises <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn-hero-ghost">Parlons de votre projet</Link>
              </div>
            </div>
          </div>

          <div className="relative border-t-2 border-[#C78C5B] bg-[#C78C5B] py-2.5 text-[#092F29]" aria-hidden="true">
            <div className="marquee">
              <div className="marquee-track">
                {[0, 1].map((copy) => (
                  <span key={copy} className="coord flex shrink-0 items-center font-semibold">
                    {ticker.map((word) => (
                      <span key={word} className="flex items-center">
                        <span className="px-5">{word}</span>
                        <span aria-hidden="true">◆</span>
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── APPROCHE : index éditorial, pas de cartes ── */}
        <section className="carto-grid-light bg-[#F8F8F5]" aria-labelledby="approche">
          <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="eyebrow">01 — Notre approche</p>
                <p className="coord text-[#4A5750]">Quatre domaines / une exigence</p>
              </div>
              <h2 id="approche" className="mt-6 max-w-3xl uppercase">
                Ce que nous <span className="outline-forest">transformons</span>
              </h2>
            </Reveal>

            <div className="mt-14">
              {domaines.map((d, i) => (
                <Reveal key={d.num} delay={i * 70}>
                  <Link href={d.href} className="index-row group grid-cols-[auto_1fr_auto] sm:grid-cols-[90px_1fr_auto_40px]">
                    <span className="index-num text-lg">{d.num}</span>
                    <span className="min-w-0">
                      <span className="index-title block break-words text-[1.6rem] uppercase sm:text-5xl">{d.title}</span>
                      <span className="index-desc mt-2 block max-w-xl text-[15px]">{d.desc}</span>
                    </span>
                    <span className="coord index-desc hidden self-center sm:block">{d.tag}</span>
                    <ArrowUpRight aria-hidden="true" className="index-arrow h-7 w-7 self-center text-[#092F29]" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── MÉTHODE : parcours en escalier sur tracé ── */}
        <section className="bg-[#E9EFEA]" aria-labelledby="methode">
          <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <Reveal>
              <p className="eyebrow">02 — Notre méthode</p>
              <h2 id="methode" className="mt-6 max-w-3xl uppercase">
                Un parcours, <span className="outline-forest">pas un catalogue</span>
              </h2>
            </Reveal>

            <div className="relative mt-16">
              <svg className="pointer-events-none absolute inset-x-0 top-6 hidden h-40 w-full lg:block"
                viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 140 L300 140 L300 95 L600 95 L600 50 L900 50 L900 8 L1200 8"
                  fill="none" stroke="#C78C5B" strokeWidth="2.5" />
              </svg>
              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {methode.map((m, i) => (
                  <Reveal key={m.num} delay={i * 110} className={["", "lg:mt-12", "lg:mt-24", "lg:mt-36"][i]}>
                    <div className="border-l-2 border-[#092F29] pl-5">
                      <span className="ghost-num block text-7xl" aria-hidden="true">{m.num}</span>
                      <h3 className="mt-3 text-2xl uppercase">{m.step}</h3>
                      <p className="mt-2 max-w-[240px] text-[15px] text-[#4A5750]">{m.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SOLUTIONS : studio, compositions décalées ── */}
        <section className="carto-grid-light bg-[#F8F8F5]" aria-labelledby="solutions">
          <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="eyebrow">03 — Nos solutions</p>
                <p className="coord text-[#4A5750]">Statuts réels, rien d’inventé</p>
              </div>
              <h2 id="solutions" className="mt-6 uppercase">
                Logiciels <span className="outline-forest">métier</span>
              </h2>
            </Reveal>

            <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-8">
              <Reveal className="lg:col-span-7">
                <article>
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="text-4xl uppercase sm:text-5xl">{msp.name}</h3>
                    <PilotBadge />
                  </div>
                  <p className="coord mt-3 text-[#C78C5B]">{msp.sector}</p>
                  <p className="mt-4 max-w-lg text-lg leading-8 text-[#4A5750]">{msp.promise}</p>
                  <div className="mt-8 shadow-[10px_10px_0_#092F29]">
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

              <Reveal className="lg:col-span-5 lg:mt-32" delay={120}>
                <article>
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="text-4xl uppercase sm:text-5xl">{siteops.name}</h3>
                    <PilotBadge />
                  </div>
                  <p className="coord mt-3 text-[#C78C5B]">{siteops.sector}</p>
                  <p className="mt-4 max-w-lg text-lg leading-8 text-[#4A5750]">{siteops.promise}</p>
                  <div className="mt-8 shadow-[10px_10px_0_#C78C5B]">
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
            </div>

            <Reveal>
              <Link href="/produits/yaaden"
                className="group mt-20 flex flex-col gap-4 border-2 border-[#092F29] bg-[#092F29] p-7 text-[#F8F8F5] transition-colors hover:bg-[#116B53] sm:flex-row sm:items-center sm:justify-between sm:p-9">
                <span>
                  <span className="flex flex-wrap items-center gap-4">
                    {/* Pas .index-title ici : sa couleur forêt rendait le titre
                        invisible sur ce bloc sombre. */}
                    <span className="font-display text-3xl font-bold uppercase tracking-tight text-[#F8F8F5] sm:text-4xl">Yaaden</span>
                    <StatusBadge status="pilote" label="Pilote · Premiers conducteurs en recrutement" />
                  </span>
                  <span className="mt-2 block max-w-xl text-[15px] text-[#C9D8CE]">{yaaden.promise}</span>
                </span>
                <ArrowUpRight aria-hidden="true" className="h-10 w-10 shrink-0 text-[#C78C5B] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── MANIFESTE ── */}
        <section className="bg-[#116B53] text-[#F8F8F5]" aria-labelledby="manifeste">
          <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">04 — Notre principe</p>
              <h2 id="manifeste" className="mt-8 max-w-5xl uppercase leading-[1.02] text-[#F8F8F5]"
                style={{ fontSize: "clamp(2rem, 5vw, 4.3rem)" }}>
                La bonne technologie, au bon coût, pour un{" "}
                <span className="outline-ivory">vrai problème</span> métier.
              </h2>
            </Reveal>
            <div className="coord mt-14 grid gap-6 border-t border-[#F8F8F5]/30 pt-8 text-[#E9EFEA] sm:grid-cols-3">
              <p><span className="text-[#C78C5B]">A —</span> Jamais l’outil à la mode. Le besoin d’abord.</p>
              <p><span className="text-[#C78C5B]">B —</span> Open source et interopérabilité quand c’est pertinent.</p>
              <p><span className="text-[#C78C5B]">C —</span> Des résultats mesurés, définis dès le départ.</p>
            </div>
          </div>
        </section>

        {/* ── RESSOURCES : index ── */}
        <section className="bg-[#F8F8F5]" aria-labelledby="ressources">
          <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="eyebrow">05 — Ressources</p>
                <Link href="/ressources" className="btn-tertiary">
                  Tout lire <span className="btn-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
              <h2 id="ressources" className="mt-6 uppercase">
                Comprendre <span className="outline-forest">avant d’investir</span>
              </h2>
            </Reveal>
            <div className="mt-12">
              {blogPosts.map((post, i) => (
                <Reveal key={post.slug} delay={i * 70}>
                  <Link href={`/ressources/${post.slug}`}
                    className="index-row grid-cols-[auto_1fr_auto] sm:grid-cols-[90px_1fr_auto_40px]">
                    <span className="index-num text-lg">0{i + 1}</span>
                    <span className="min-w-0">
                      <span className="index-title block break-words text-2xl sm:text-3xl">{post.title}</span>
                      <span className="index-desc coord mt-2 block">{post.category} — {post.readingTime} min</span>
                    </span>
                    <span className="coord index-desc hidden self-center sm:block">{post.publishedAt}</span>
                    <ArrowUpRight aria-hidden="true" className="index-arrow h-7 w-7 self-center text-[#092F29]" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONCLUSION ── */}
        <section className="carto-grid-dark relative overflow-hidden bg-[#092F29] text-[#F8F8F5]" aria-labelledby="conclusion">
          <div className="relative mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">06 — À vous</p>
              <h2 id="conclusion" className="mt-8 uppercase leading-[0.95] text-[#F8F8F5]"
                style={{ fontSize: "clamp(2.6rem, 8vw, 7rem)" }}>
                Simplifions votre<br />
                manière de <span className="outline-copper">travailler.</span>
              </h2>
              <div className="mt-12 flex flex-wrap items-center gap-5">
                <Link href="/contact" className="btn-on-dark">
                  Démarrer une conversation <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
                </Link>
                <a href="https://wa.me/224610007561" target="_blank" rel="noopener noreferrer" className="btn-hero-ghost">
                  WhatsApp +224 610 00 75 61
                </a>
              </div>
              <p className="coord mt-12 text-[#C9D8CE]">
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
