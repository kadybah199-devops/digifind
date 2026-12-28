import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, FolderSync, GraduationCap, Workflow } from "lucide-react";
import { GpsCounter, HeroTitleWords, Parcours } from "@/components/interactive/motion-v3";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { HeroBackground } from "@/components/interactive/hero-media";
import { Reveal } from "@/components/interactive/reveal";
import { PilotBadge, StatusBadge, products } from "@/components/products";
import { AvatarRow } from "@/components/product-space";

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
  { num: "01", icon: Compass, title: "Conseil & stratégie", desc: "Diagnostic. Audit. Feuille de route.", href: "/expertises", tag: "Disponible" },
  { num: "02", icon: FolderSync, title: "Digitalisation & intégration", desc: "Processus et documents connectés.", href: "/expertises", tag: "Disponible" },
  { num: "03", icon: Workflow, title: "Automatisation & IA", desc: "Les tâches répétitives disparaissent.", href: "/expertises", tag: "Disponible" },
  { num: "04", icon: GraduationCap, title: "Formation & accompagnement", desc: "Vos équipes deviennent autonomes.", href: "/expertises", tag: "Academy — ouverture à venir" },
];

const methode = [
  { num: "01", step: "Comprendre", desc: "Votre métier, le terrain." },
  { num: "02", step: "Concevoir", desc: "La solution juste, au juste coût." },
  { num: "03", step: "Transformer", desc: "Déployer. Faire adopter." },
  { num: "04", step: "Accompagner", desc: "Mesurer. Ajuster." },
];

export default function HomePage() {
  const msp = products.find((p) => p.slug === "msp")!;
  const siteops = products.find((p) => p.slug === "siteops")!;
  const schoolia = products.find((p) => p.slug === "schoolia")!;
  const yaaden = products.find((p) => p.slug === "yaaden")!;

  return (
    <>
      <Header />
      <main>
        {/* ── HERO IMMERSIF : vidéo plein écran, texte posé dessus ── */}
        <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#092F29] text-[#F8F8F5]">
          <HeroBackground />
          <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-4 pb-32 pt-36 sm:px-6 lg:px-10 lg:pb-40">
            <div className="coord flex flex-wrap items-center justify-between gap-3 text-[#E9EFEA]">
              <span className="hero-text-shadow">Ingénierie numérique — Guinée</span>
              <GpsCounter />
            </div>

            <div className="mt-10">
              <span className="pilot-live-badge">
                <span className="dot" aria-hidden="true" />
                Pilotes sur invitation
              </span>
            </div>

            <HeroTitleWords />

            <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <p className="hero-text-shadow max-w-xl text-xl leading-8 text-[#F8F8F5]">
                Vos défis métiers, transformés en solutions concrètes.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/expertises" className="btn-on-dark">
                  Explorer nos expertises <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
                </Link>
                <Link href="/logiciels" className="btn-hero-ghost">Découvrir les logiciels</Link>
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
                <p className="index-title mt-3 text-3xl">Expertises</p>
                <p className="mt-2 text-[15px] text-[#37443C]">
                  Conseil, digitalisation, IA.
                </p>
                <span className="btn-tertiary mt-5">Voir les expertises <span className="btn-arrow" aria-hidden="true">→</span></span>
              </Link>
            </Reveal>
            <Reveal delay={110}>
              <Link href="/logiciels" className="overlap-block block h-full bg-[#092F29] text-[#F8F8F5]">
                <p className="coord text-[#C78C5B]">Pilote sur invitation</p>
                <p className="index-title mt-3 text-3xl text-[#F8F8F5]">Logiciels métier</p>
                <p className="mt-2 text-[15px] text-[#C9D8CE]">
                  MSP et SiteOps, en images réelles.
                </p>
                <span className="btn-tertiary mt-5 !text-[#C78C5B]">Voir les logiciels <span className="btn-arrow" aria-hidden="true">→</span></span>
              </Link>
            </Reveal>
            <Reveal delay={220}>
              <Link href="/produits/yaaden" className="overlap-block block h-full bg-[#E9EFEA]">
                <p className="coord text-[#9A6A3F]">Pilote · Conducteurs en recrutement</p>
                <p className="index-title mt-3 text-3xl">Yaaden</p>
                <p className="mt-2 text-[15px] text-[#37443C]">
                  Votre place, réservée avant le départ.
                </p>
                <span className="btn-tertiary mt-5">Découvrir Yaaden <span className="btn-arrow" aria-hidden="true">→</span></span>
              </Link>
            </Reveal>
          </div>
        </div>

        {/* ── EXPERTISES : grande photo + index éditorial ── */}
        <section className="bg-[#F8F8F5]" aria-labelledby="approche">
          <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36">
            <Reveal>
              <p className="eyebrow">01 — Notre approche</p>
              <h2 id="approche" className="mt-6 max-w-3xl">
                Ce que nous <em className="accent-italic">transformons</em>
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
                    Vos équipes, vos processus, vos outils.
                  </figcaption>
                </figure>
              </Reveal>

              <div className="lg:col-span-7 lg:pt-10">
                {domaines.map((d, i) => (
                  <Reveal key={d.num} delay={i * 70}>
                    <Link href={d.href} className="index-row grid-cols-[auto_1fr_auto] sm:grid-cols-[70px_1fr_auto_36px]">
                      <span className="index-num flex items-center gap-3 text-lg">{d.num}<span className="icon-anchor-small service-icon" aria-hidden="true"><d.icon className="h-5 w-5" /></span></span>
                      <span className="min-w-0">
                        <span className="index-title block break-words text-[1.6rem] leading-[1.1] sm:text-[2.05rem]">{d.title}</span>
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
          <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="eyebrow">02 — Nos logiciels</p>
                <p className="coord text-[#37443C]">Statuts réels</p>
              </div>
              <h2 id="solutions" className="mt-6">
                Des logiciels <em className="accent-italic">métier</em>
              </h2>
            </Reveal>

            {/* MSP : capture réelle large, carte en chevauchement */}
            <div className="mt-16 grid items-start gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <figure className="relative">
                  <div className="photo-frame photo-shadow-forest w-full">
                    <img src="/produits/msp-tableau-de-bord.svg" width="1100" height="764" loading="lazy" decoding="async"
                      alt="Capture réelle de DigiFind MSP : vue d'ensemble, contrats, interventions et rentabilité (données d'exemple)" />
                  </div>
                  <figcaption className="photo-caption mt-5">Capture réelle de l&apos;application — données d&apos;exemple.</figcaption>
                </figure>
              </Reveal>
              <Reveal className="lg:col-span-5 lg:-ml-16 lg:mt-24" delay={120}>
                <article className="relative z-10 float-card bg-[#F8F8F5] p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="text-4xl">{msp.name}</h3>
                    <PilotBadge />
                  </div>
                  <p className="coord mt-3 text-[#9A6A3F]">{msp.sector}</p>
                  <p className="mt-4 text-lg leading-8 text-[#37443C]">{msp.promise}</p>
                  <AvatarRow variants={["dirigeant", "technicienne", "technicien"]} className="mt-7" />
                  <p className="coord mt-4 text-[#4A5750]">Contrats · Parc · Interventions · Rentabilité</p>
                  <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                    <a href={msp.appUrl} target="_blank" rel="noreferrer" className="btn-tertiary">{msp.pilotCta}</a>
                    <Link href="/produits/msp" className="btn-tertiary">Le produit <span className="btn-arrow" aria-hidden="true">→</span></Link>
                  </div>
                </article>
              </Reveal>
            </div>

            {/* SiteOps : composition inversée, décalée vers le bas */}
            <div className="mt-24 grid items-start gap-10 lg:grid-cols-12">
              <Reveal className="order-2 lg:order-1 lg:col-span-5 lg:-mr-16 lg:mt-24">
                <article className="relative z-10 float-card bg-[#F8F8F5] p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="text-4xl">{siteops.name}</h3>
                    <PilotBadge />
                  </div>
                  <p className="coord mt-3 text-[#9A6A3F]">{siteops.sector}</p>
                  <p className="mt-4 text-lg leading-8 text-[#37443C]">{siteops.promise}</p>
                  <AvatarRow variants={["dirigeante", "chef", "agente"]} className="mt-7" />
                  <p className="coord mt-4 text-[#4A5750]">Planning · Pointage · Checklist · Photo</p>
                  <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                    <a href={siteops.appUrl} target="_blank" rel="noreferrer" className="btn-tertiary">{siteops.pilotCta}</a>
                    <Link href="/produits/siteops" className="btn-tertiary">Le produit <span className="btn-arrow" aria-hidden="true">→</span></Link>
                  </div>
                </article>
              </Reveal>
              <Reveal className="order-1 lg:order-2 lg:col-span-7" delay={120}>
                <figure>
                  <div className="photo-frame photo-shadow-copper w-full">
                    <img src="/produits/siteops-tableau-de-bord.svg" width="1100" height="688" loading="lazy" decoding="async"
                      alt="Capture réelle de DigiFind SiteOps : prestations du jour, sites actifs et alertes qualité (données d'exemple)" />
                  </div>
                  <figcaption className="photo-caption mt-5 lg:ml-28">Capture réelle de l&apos;application — données d&apos;exemple.</figcaption>
                </figure>
              </Reveal>
            </div>

            {/* Schoolia : disponible, composition comme MSP */}
            <div className="mt-24 grid items-start gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <figure className="relative">
                  <div className="photo-frame photo-shadow-forest w-full">
                    <img src="/produits/schoolia-apercu.svg" width="1100" height="764" loading="lazy" decoding="async"
                      alt="Captures réelles de Schoolia : tableau de bord de l’école, reçu avec QR et espace parents (données d'exemple)" />
                  </div>
                  <figcaption className="photo-caption mt-5">Captures réelles de l&apos;application — données d&apos;exemple.</figcaption>
                </figure>
              </Reveal>
              <Reveal className="lg:col-span-5 lg:-ml-16 lg:mt-24" delay={120}>
                <article className="relative z-10 float-card bg-[#F8F8F5] p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="text-4xl">{schoolia.name}</h3>
                    <StatusBadge status="disponible" label="Disponible maintenant" />
                  </div>
                  <p className="coord mt-3 text-[#9A6A3F]">{schoolia.sector}</p>
                  <p className="mt-4 text-lg leading-8 text-[#37443C]">{schoolia.promise}</p>
                  <AvatarRow variants={["dirigeante", "cliente", "chef"]} className="mt-7" />
                  <p className="coord mt-4 text-[#4A5750]">Frais · Reçus QR · Bulletins · Parents</p>
                  <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                    <a href={schoolia.appUrl} target="_blank" rel="noreferrer" className="btn-tertiary">{schoolia.pilotCta}</a>
                    <Link href="/produits/schoolia" className="btn-tertiary">Le produit <span className="btn-arrow" aria-hidden="true">→</span></Link>
                  </div>
                </article>
              </Reveal>
            </div>

            <Reveal>
              <Link href="/produits/yaaden"
                className="group mt-24 flex flex-col gap-4 float-card-dark bg-[#092F29] p-7 text-[#F8F8F5] transition-colors hover:bg-[#116B53] sm:flex-row sm:items-center sm:justify-between sm:p-9">
                <span>
                  <span className="flex flex-wrap items-center gap-4">
                    <span className="index-title text-3xl !text-[#F8F8F5] sm:text-4xl">Yaaden</span>
                    <StatusBadge status="pilote" label="Pilote · Premiers conducteurs en recrutement" />
                  </span>
                  <span className="mt-2 block max-w-xl text-[15px] text-[#C9D8CE]">
                    Yaaden est l&apos;application de covoiturage développée par DigiFind pour la Guinée :
                    réservez votre place, conducteur vérifié, plaque affichée. Elle est en pilote,
                    premiers conducteurs en recrutement.
                  </span>
                </span>
                <ArrowUpRight aria-hidden="true" className="h-10 w-10 shrink-0 text-[#C78C5B] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── MÉTHODE : photo décalée + parcours éditorial ── */}
        <section className="bg-[#F8F8F5]" aria-labelledby="methode">
          <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <Reveal>
                  <p className="eyebrow">03 — Notre méthode</p>
                  <h2 id="methode" className="mt-6 max-w-2xl">
                    Un parcours, <em className="accent-italic">pas un catalogue</em>
                  </h2>
                </Reveal>
                <Parcours steps={methode} />
              </div>
              <Reveal className="lg:col-span-5 lg:mt-32" delay={140}>
                <figure>
                  <div className="photo-frame photo-shadow-forest aspect-[4/5] max-h-[600px] w-full">
                    <img src="/photos/prop-b-formation-1200.svg" width="1200" height="800" loading="lazy" decoding="async"
                      alt="Professionnels africains en session de formation numérique" />
                  </div>
                  <figcaption className="photo-caption mt-5">Le diagnostic, d’abord.</figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── MANIFESTE : photo pleine largeur, principe monumental ── */}
        <section className="bg-[#116B53] text-[#F8F8F5]" aria-labelledby="manifeste">
          <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36">
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">04 — Notre principe</p>
              <h2 id="manifeste" className="mt-8 max-w-5xl leading-[1.08] text-[#F8F8F5]"
                style={{ fontSize: "clamp(2rem, 5vw, 4.3rem)" }}>
                La bonne technologie, au bon coût, pour un <em className="accent-italic-light">vrai problème</em> métier.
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
              <p><span className="text-[#C78C5B]">A —</span> Le besoin d’abord.</p>
              <p><span className="text-[#C78C5B]">B —</span> Open source quand c’est pertinent.</p>
              <p><span className="text-[#C78C5B]">C —</span> Résultats mesurés.</p>
            </div>
          </div>
        </section>

        {/* ── PILOTE ET PRIX, EN TOUTE CLARTÉ ── */}
        <section className="bg-[#F8F8F5]" aria-labelledby="pilote-prix">
          <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <Reveal>
              <p className="eyebrow">05 — Pilote et prix</p>
              <h2 id="pilote-prix" className="mt-6 max-w-3xl">
                Le pilote sur invitation, <em className="accent-italic">en toute clarté</em>
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              <Reveal className="h-full">
                <article className="card service-card h-full p-8">
                  <h3 className="text-2xl">Ce que reçoit une organisation pilote</h3>
                  <ul className="mt-5 space-y-3 leading-7 text-[#37443C]">
                    <li><strong className="text-[#092F29]">Accès sur invitation</strong> : demande dans l&apos;application, validation par DigiFind.</li>
                    <li><strong className="text-[#092F29]">Accompagnement direct</strong> de l&apos;équipe DigiFind, sur vos cas réels.</li>
                    <li><strong className="text-[#092F29]">Votre retour d&apos;expérience</strong> façonne le produit final.</li>
                  </ul>
                  <p className="mt-5 leading-7 text-[#37443C]">
                    Les conditions du pilote vous sont présentées avant toute candidature,
                    sans engagement caché.
                  </p>
                  <Link href="/logiciels" className="btn-tertiary mt-6">
                    Voir les logiciels <span className="btn-arrow" aria-hidden="true">→</span>
                  </Link>
                </article>
              </Reveal>
              <Reveal delay={120} className="h-full">
                <article className="card service-card h-full p-8">
                  <h3 className="text-2xl">Des prix annoncés, pas de surprise</h3>
                  <p className="mt-5 leading-7 text-[#37443C]">
                    PaySuivi, notre suivi des paiements pour écoles, vendeurs WhatsApp et PME,
                    est disponible en lancement : <strong className="text-[#092F29]">Vendeur 45 000 GNF</strong>,{" "}
                    <strong className="text-[#092F29]">PME 125 000 GNF</strong>,{" "}
                    <strong className="text-[#092F29]">École 175 000 GNF</strong>.
                  </p>
                  <p className="mt-4 leading-7 text-[#37443C]">
                    Pour les services : devis gratuit, prix annoncé avant de commencer,
                    délai écrit dans le devis.
                  </p>
                  <Link href="/contact" className="btn-tertiary mt-6">
                    Demander un devis gratuit <span className="btn-arrow" aria-hidden="true">→</span>
                  </Link>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── CONCLUSION FORTE ── */}
        <section className="relative overflow-hidden bg-[#092F29] text-[#F8F8F5]" aria-labelledby="conclusion">
          <div className="relative mx-auto max-w-[1400px] px-4 py-28 sm:px-6 lg:px-10 lg:py-40">
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">06 — À vous</p>
              <h2 id="conclusion" className="mt-8 leading-[1.0] text-[#F8F8F5]"
                style={{ fontSize: "clamp(2.6rem, 8vw, 7rem)" }}>
                Simplifions votre<br />manière de <em className="accent-italic-light">travailler.</em>
              </h2>
              <div className="mt-12 flex flex-wrap items-center gap-5">
                <Link href="/contact" className="btn-on-dark">
                  Démarrer une conversation <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
                </Link>
                <a href="https://wa.me/224610007561" target="_blank" rel="noopener noreferrer" className="btn-hero-ghost">
                  WhatsApp +224 610 00 75 61
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
