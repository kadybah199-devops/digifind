import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { HeroBackground } from "@/components/interactive/hero-media";
import { Reveal } from "@/components/interactive/reveal";
import { PilotBadge, ProductMockup, StatusBadge, pilotContactHref, products } from "@/components/products";
import { blogPosts } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "Transformation numérique des entreprises en Guinée",
  description:
    "DigiFind transforme vos défis métiers en solutions numériques concrètes : conseil, digitalisation, automatisation, IA et logiciels métier, en Guinée et en Afrique de l'Ouest.",
  alternates: { canonical: "/" },
};

/* Proposition B — Photo et vidéo immersives.
   Hero plein écran sur la vidéo générée (professionnels africains au
   travail), voile émeraude uniforme, typographie monumentale posée
   dessus, badge pilote animé, deux actions maximum. Blocs éditoriaux
   en chevauchement sur le bas du hero, puis sections claires
   dominantes à grandes photographies. Seule la page d'accueil change :
   les pages internes restent celles de la branche refonte-radicale. */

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

export default function HomePage() {
  const msp = products.find((p) => p.slug === "msp")!;
  const siteops = products.find((p) => p.slug === "siteops")!;
  const yaaden = products.find((p) => p.slug === "yaaden")!;

  return (
    <>
      <Header />
      <main>
        {/* ── HERO IMMERSIF : vidéo plein écran, texte posé dessus ── */}
        <section className="relative flex min-h-[calc(100svh-66px)] flex-col overflow-hidden bg-[#092F29] text-[#F8F8F5]">
          <HeroBackground />
          <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-4 pb-28 pt-16 sm:px-6 lg:px-10 lg:pb-36">
            <div className="coord flex flex-wrap items-center justify-between gap-3 text-[#E9EFEA]">
              <span>Cabinet d’ingénierie numérique — Guinée</span>
              <span className="hidden sm:block">9.6412° N / 13.5784° O</span>
            </div>

            <div className="mt-10">
              <span className="pilot-live-badge">
                <span className="dot" aria-hidden="true" />
                Programme pilote ouvert
              </span>
            </div>

            <h1 className="mt-7 uppercase leading-[0.92] text-[#F8F8F5]"
              style={{ fontSize: "clamp(3rem, 10.5vw, 9.5rem)" }}>
              <span className="hero-line"><span>Vos opérations</span></span>
              <span className="hero-line">
                <span style={{ animationDelay: ".14s" }}>
                  méritent <span className="outline-copper">mieux.</span>
                </span>
              </span>
            </h1>

            <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-xl text-xl leading-8 text-[#F8F8F5]">
                Nous transformons vos défis métiers en solutions numériques concrètes.
                La technologie au service de votre métier.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/expertises" className="btn-on-dark">
                  Explorer nos expertises <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
                </Link>
                <Link href="/logiciels" className="btn-hero-ghost">Découvrir les pilotes</Link>
              </div>
            </div>

            <p className="coord mt-12 flex items-center gap-2 text-[#E9EFEA]/85" aria-hidden="true">
              <ArrowDown className="scroll-cue h-4 w-4 text-[#C78C5B]" />
              Faites défiler
            </p>
          </div>
        </section>

        {/* ── BLOCS ÉDITORIAUX EN CHEVAUCHEMENT SUR LE HERO ── */}
        <div className="overlap-strip mx-auto -mt-16 max-w-[1400px] px-4 sm:px-6 lg:-mt-20 lg:px-10">
          <div className="grid gap-5 md:grid-cols-3">
            <Reveal>
              <Link href="/expertises" className="overlap-block block h-full bg-[#F8F8F5]">
                <p className="coord text-[#9A6A3F]">Disponible dès maintenant</p>
                <p className="index-title mt-3 text-3xl uppercase">Expertises</p>
                <p className="mt-2 text-[15px] text-[#4A5750]">
                  Conseil, digitalisation, automatisation et IA pour vos opérations.
                </p>
                <span className="btn-tertiary mt-5">Voir les expertises <span className="btn-arrow" aria-hidden="true">→</span></span>
              </Link>
            </Reveal>
            <Reveal delay={110}>
              <Link href="/logiciels" className="overlap-block block h-full bg-[#092F29] text-[#F8F8F5]">
                <p className="coord text-[#C78C5B]">En développement · Pilote ouvert</p>
                <p className="index-title mt-3 text-3xl uppercase text-[#F8F8F5]">Logiciels métier</p>
                <p className="mt-2 text-[15px] text-[#C9D8CE]">
                  DigiFind MSP et DigiFind SiteOps cherchent leurs premiers utilisateurs pilotes.
                </p>
                <span className="btn-tertiary mt-5 !text-[#C78C5B]">Rejoindre un pilote <span className="btn-arrow" aria-hidden="true">→</span></span>
              </Link>
            </Reveal>
            <Reveal delay={220}>
              <Link href="/produits/yaaden" className="overlap-block block h-full bg-[#E9EFEA]">
                <p className="coord text-[#9A6A3F]">Pilote · Conducteurs en recrutement</p>
                <p className="index-title mt-3 text-3xl uppercase">Yaaden</p>
                <p className="mt-2 text-[15px] text-[#4A5750]">
                  Le covoiturage en Guinée : réservez votre place avant de partir.
                </p>
                <span className="btn-tertiary mt-5">Découvrir Yaaden <span className="btn-arrow" aria-hidden="true">→</span></span>
              </Link>
            </Reveal>
          </div>
        </div>

        {/* ── EXPERTISES : grande photo + index éditorial ── */}
        <section className="bg-[#F8F8F5]" aria-labelledby="approche">
          <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <Reveal>
              <p className="eyebrow">01 — Notre approche</p>
              <h2 id="approche" className="mt-6 max-w-3xl uppercase">
                Ce que nous <span className="outline-forest">transformons</span>
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-5">
                <figure>
                  <div className="photo-frame photo-shadow-copper aspect-[4/5] max-h-[640px] w-full">
                    <img src="/photos/prop-b-pme-1200.svg" width="1200" height="800" loading="lazy" decoding="async"
                      alt="Professionnels africains au travail dans un bureau, devant leurs écrans" />
                  </div>
                  <figcaption className="photo-caption mt-5">
                    Des équipes, des processus, des outils — dans cet ordre.
                  </figcaption>
                </figure>
              </Reveal>

              <div className="lg:col-span-7 lg:pt-10">
                {domaines.map((d, i) => (
                  <Reveal key={d.num} delay={i * 70}>
                    <Link href={d.href} className="index-row grid-cols-[auto_1fr_auto] sm:grid-cols-[70px_1fr_auto_36px]">
                      <span className="index-num text-lg">{d.num}</span>
                      <span className="min-w-0">
                        <span className="index-title block break-words text-[1.45rem] uppercase leading-[1.05] sm:text-[2.05rem]">{d.title}</span>
                        <span className="index-desc mt-2 block max-w-xl text-[15px]">{d.desc}</span>
                      </span>
                      <span className="coord index-desc hidden self-center sm:block">{d.tag}</span>
                      <ArrowUpRight aria-hidden="true" className="index-arrow h-7 w-7 self-center text-[#092F29]" />
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── PRODUITS : grandes compositions décalées, statuts honnêtes ── */}
        <section className="bg-[#E9EFEA]" aria-labelledby="solutions">
          <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="eyebrow">02 — Nos logiciels</p>
                <p className="coord text-[#4A5750]">Statuts réels, rien d’inventé</p>
              </div>
              <h2 id="solutions" className="mt-6 uppercase">
                Logiciels <span className="outline-forest">métier</span>
              </h2>
            </Reveal>

            {/* MSP : image terrain large, maquette en chevauchement */}
            <div className="mt-16 grid items-start gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <figure className="relative">
                  <div className="photo-frame photo-shadow-forest aspect-[16/10] w-full">
                    <img src="/motion/msp-terrain.svg" loading="lazy" decoding="async"
                      alt="Technicien informatique en intervention chez un client" />
                  </div>
                  <figcaption className="photo-caption mt-5">Illustration du terrain MSP — pas une capture produit.</figcaption>
                </figure>
              </Reveal>
              <Reveal className="lg:col-span-5 lg:-ml-16 lg:mt-24" delay={120}>
                <article className="relative z-10 border-2 border-[#092F29] bg-[#F8F8F5] p-7 shadow-[10px_10px_0_#C78C5B] sm:p-9">
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="text-4xl uppercase">{msp.name}</h3>
                    <PilotBadge />
                  </div>
                  <p className="coord mt-3 text-[#9A6A3F]">{msp.sector}</p>
                  <p className="mt-4 text-lg leading-8 text-[#4A5750]">{msp.promise}</p>
                  <div className="mt-7">
                    <ProductMockup title={msp.name} rows={[
                      { label: "Contrat de maintenance — Client A", state: "Actif" },
                      { label: "Intervention incluse ou facturable", state: "À qualifier" },
                      { label: "Rentabilité par client", state: "Suivie" },
                    ]} />
                  </div>
                  <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                    <Link href={pilotContactHref(msp)} className="btn-tertiary">{msp.pilotCta}</Link>
                    <Link href="/produits/msp" className="btn-tertiary">Le produit <span className="btn-arrow" aria-hidden="true">→</span></Link>
                  </div>
                </article>
              </Reveal>
            </div>

            {/* SiteOps : composition inversée, décalée vers le bas */}
            <div className="mt-24 grid items-start gap-10 lg:grid-cols-12">
              <Reveal className="order-2 lg:order-1 lg:col-span-5 lg:-mr-16 lg:mt-24">
                <article className="relative z-10 border-2 border-[#092F29] bg-[#F8F8F5] p-7 shadow-[10px_10px_0_#092F29] sm:p-9">
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="text-4xl uppercase">{siteops.name}</h3>
                    <PilotBadge />
                  </div>
                  <p className="coord mt-3 text-[#9A6A3F]">{siteops.sector}</p>
                  <p className="mt-4 text-lg leading-8 text-[#4A5750]">{siteops.promise}</p>
                  <div className="mt-7">
                    <ProductMockup title={siteops.name} rows={[
                      { label: "Site de Kaloum — équipe du matin", state: "En cours" },
                      { label: "Preuve d'exécution photo", state: "Reçue" },
                      { label: "Rapport client hebdomadaire", state: "Prêt" },
                    ]} />
                  </div>
                  <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                    <Link href={pilotContactHref(siteops)} className="btn-tertiary">{siteops.pilotCta}</Link>
                    <Link href="/produits/siteops" className="btn-tertiary">Le produit <span className="btn-arrow" aria-hidden="true">→</span></Link>
                  </div>
                </article>
              </Reveal>
              <Reveal className="order-1 lg:order-2 lg:col-span-7" delay={120}>
                <figure>
                  <div className="photo-frame photo-shadow-copper aspect-[16/10] w-full">
                    <img src="/motion/siteops-terrain.svg" loading="lazy" decoding="async"
                      alt="Équipe de terrain en ronde sur un site, preuve d'exécution à la main" />
                  </div>
                  <figcaption className="photo-caption mt-5 lg:ml-28">Illustration du terrain SiteOps — pas une capture produit.</figcaption>
                </figure>
              </Reveal>
            </div>

            <Reveal>
              <Link href="/produits/yaaden"
                className="group mt-24 flex flex-col gap-4 border-2 border-[#092F29] bg-[#092F29] p-7 text-[#F8F8F5] transition-colors hover:bg-[#116B53] sm:flex-row sm:items-center sm:justify-between sm:p-9">
                <span>
                  <span className="flex flex-wrap items-center gap-4">
                    <span className="index-title text-3xl uppercase !text-[#F8F8F5] sm:text-4xl">Yaaden</span>
                    <StatusBadge status="pilote" label="Pilote · Premiers conducteurs en recrutement" />
                  </span>
                  <span className="mt-2 block max-w-xl text-[15px] text-[#C9D8CE]">{yaaden.promise}</span>
                </span>
                <ArrowUpRight aria-hidden="true" className="h-10 w-10 shrink-0 text-[#C78C5B] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── MÉTHODE : photo décalée + parcours éditorial ── */}
        <section className="bg-[#F8F8F5]" aria-labelledby="methode">
          <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <Reveal>
                  <p className="eyebrow">03 — Notre méthode</p>
                  <h2 id="methode" className="mt-6 max-w-2xl uppercase">
                    Un parcours, <span className="outline-forest">pas un catalogue</span>
                  </h2>
                </Reveal>
                <div className="mt-12 grid gap-10 sm:grid-cols-2">
                  {methode.map((m, i) => (
                    <Reveal key={m.num} delay={i * 90} className={i % 2 === 1 ? "sm:mt-10" : ""}>
                      <div className="border-l-2 border-[#092F29] pl-5">
                        <span className="ghost-num block text-6xl" aria-hidden="true">{m.num}</span>
                        <h3 className="mt-3 text-2xl uppercase">{m.step}</h3>
                        <p className="mt-2 max-w-[260px] text-[15px] text-[#4A5750]">{m.desc}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
              <Reveal className="lg:col-span-5 lg:mt-32" delay={140}>
                <figure>
                  <div className="photo-frame photo-shadow-forest aspect-[4/5] max-h-[600px] w-full">
                    <img src="/photos/prop-b-contact-1200.svg" width="1200" height="800" loading="lazy" decoding="async"
                      alt="Entrepreneur africain au travail, concentré sur son activité" />
                  </div>
                  <figcaption className="photo-caption mt-5">Diagnostic d’abord — technologie ensuite.</figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── MANIFESTE : photo pleine largeur, principe monumental ── */}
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
            <Reveal delay={120}>
              <figure className="mt-14">
                <div className="photo-frame aspect-[21/9] w-full !border-[#F8F8F5]">
                  <img src="/photos/prop-b-ong-1200.svg" width="1200" height="800" loading="lazy" decoding="async"
                    alt="Professionnels africains collaborant autour d'une table de travail" />
                </div>
              </figure>
            </Reveal>
            <div className="coord mt-12 grid gap-6 border-t border-[#F8F8F5]/30 pt-8 text-[#E9EFEA] sm:grid-cols-3">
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

        {/* ── CONCLUSION FORTE ── */}
        <section className="relative overflow-hidden bg-[#092F29] text-[#F8F8F5]" aria-labelledby="conclusion">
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
