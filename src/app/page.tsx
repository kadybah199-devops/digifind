import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChartColumn,
  ChevronDown,
  CodeXml,
  Coins,
  Compass,
  Database,
  FileCheck,
  GraduationCap,
  LayoutDashboard,
  MapPin,
  MapPinned,
  MessageCircle,
  PlugZap,
  RefreshCw,
  Rocket,
  Target,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Reveal } from "@/components/interactive/reveal";
import { HeroBackground } from "@/components/interactive/hero-media";
import { ScrollFx, Tilt } from "@/components/interactive/motion-fx";
import { ScrollProgress } from "@/components/interactive/scroll-progress";
import { PilotOpenBadge, pilotContactHref, products } from "@/components/products";
import { blogPosts } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: { absolute: "Éditeur de logiciel Conakry | DigiFind" },
  description:
    "DigiFind, éditeur de logiciel à Conakry, conçoit des applications métier pour piloter opérations et équipes en Guinée : gestion en GNF, connexions irrégulières et suivi clair.",
};

const pilotHref =
  "/contact?objet=Candidature%20au%20programme%20pilote%20DigiFind&service=Programme%20pilote";

const homeProducts = [
  {
    product: products.find((product) => product.slug === "msp")!,
    icon: FileCheck,
    image: "/motion/msp-terrain.svg",
    imageAlt: "Technicien informatique en intervention sur un parc d’ordinateurs",
    problem: "Contrats, parc et heures facturables : la rentabilité client reste masquée.",
    promise: "Centralisez contrats, interventions et équipements pour voir ce qui est rentable.",
  },
  {
    product: products.find((product) => product.slug === "siteops")!,
    icon: MapPinned,
    image: "/motion/siteops-terrain.svg",
    imageAlt: "Superviseure coordonnant une équipe de services sur le terrain",
    problem: "Équipes dispersées et contrôles non tracés : qui a fait quoi, et quand ?",
    promise: "Suivez chaque site avec des preuves d’intervention claires, même en mobilité.",
  },
];

const pourquoi: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Des logiciels spécialisés",
    text: "Chaque logiciel part d’un métier et de ses contraintes réelles.",
    icon: Target,
  },
  {
    title: "Un accompagnement local",
    text: "Conçu à Conakry pour le GNF, le terrain et les connexions irrégulières.",
    icon: MapPin,
  },
  {
    title: "La simplicité d’utilisation",
    text: "Des interfaces comprises vite par les dirigeants et les équipes.",
    icon: LayoutDashboard,
  },
  {
    title: "Évolution et intégration",
    text: "Des produits qui progressent et s’intègrent à vos outils.",
    icon: RefreshCw,
  },
];

const disponibleMaintenant: { title: string; text: string; href: string; icon: LucideIcon }[] = [
  {
    title: "Conseil",
    text: "Choisir la bonne technologie avant d’investir.",
    href: "/conseil",
    icon: Compass,
  },
  {
    title: "Intégration",
    text: "Connecter vos outils et supprimer les doubles saisies.",
    href: "/solutions-sur-mesure",
    icon: PlugZap,
  },
  {
    title: "Développement sur mesure",
    text: "Créer l’application qu’aucun logiciel standard ne couvre.",
    href: "/solutions-sur-mesure",
    icon: CodeXml,
  },
  {
    title: "Formation",
    text: "Faire adopter les outils par vos équipes.",
    href: "/conseil",
    icon: GraduationCap,
  },
];

const resourceVisuals: Record<string, { icon: LucideIcon; className: string }> = {
  Transformation: { icon: Workflow, className: "bg-[#073F35]" },
  Performance: { icon: ChartColumn, className: "bg-[#087F68]" },
  Data: { icon: Database, className: "bg-[#9A5A36]" },
};

const marqueeWords = [
  "Contrats de maintenance",
  "Interventions tracées",
  "Parc client",
  "Équipes terrain",
  "Preuves d’exécution",
  "Rentabilité par client",
  "Gestion en GNF",
  "Conakry · Guinée",
];

const heroTitleWords = ["Pilotez", "vos", "opérations", "avec", "des", "outils", "taillés", "pour"];

/* Modules décoratifs flottants, de part et d'autre des sections.
   Le wrapper porte la parallaxe au scroll, l'intérieur dérive en douceur. */
function DecoModules({
  className = "",
  speed = "0.1",
  tone = "light",
  slow = false,
}: {
  className?: string;
  speed?: string;
  tone?: "light" | "dark";
  slow?: boolean;
}) {
  const outline = tone === "dark" ? "border-[#F4F1E9]/50" : "border-[#087F68]/60";
  const outlineCopper = tone === "dark" ? "border-[#D6A783]/70" : "border-[#B8734D]/70";
  const solid = tone === "dark" ? "bg-[#087F68]" : "bg-[#073F35]";
  return (
    <div data-parallax={speed} className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <div className={`${slow ? "float-slower" : "float-slow"} grid grid-cols-2 gap-3`}>
        <span className={`h-14 w-14 rounded-2xl border-2 ${outline} sm:h-20 sm:w-20`} />
        <span className="h-14 w-14 rounded-2xl bg-[#D6A783] sm:h-20 sm:w-20" />
        <span className={`h-14 w-14 rounded-2xl ${solid} sm:h-20 sm:w-20`} />
        <span className={`h-14 w-14 rounded-2xl border-2 ${outlineCopper} sm:h-20 sm:w-20`} />
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-4">
        <span className="rule-copper" aria-hidden="true" />
        <p className={`eyebrow ${dark ? "eyebrow-on-dark" : ""}`}>{eyebrow}</p>
      </div>
      <h2 className={`mt-5 ${dark ? "!text-[#F4F1E9]" : ""}`}>{title}</h2>
      {intro ? (
        <p className={`mt-4 max-w-xl leading-7 ${dark ? "text-[#F4F1E9]/80" : "text-[#4C5A54]"}`}>{intro}</p>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <ScrollFx />
      <Header />
      <main className="overflow-x-clip">
        {/* 1 — Bannière plein écran : la vidéo est le fond, le texte est posé dessus */}
        <section className="relative flex min-h-[92svh] items-center overflow-hidden bg-[#073F35]">
          <HeroBackground />
          <DecoModules className="-right-8 top-16 hidden opacity-60 lg:block" speed="0.16" tone="dark" />
          <DecoModules className="-left-14 bottom-40 hidden opacity-40 xl:block" speed="0.22" tone="dark" slow />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-44 pt-20 sm:px-6 lg:px-8 lg:pb-52 lg:pt-24">
            <div className="max-w-3xl">
              <div className="animate-digifind-rise flex flex-wrap items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow eyebrow-on-dark hero-on-video">Logiciels métier · Conakry</p>
                <span className="hero-badge-pulse inline-flex">
                  <PilotOpenBadge />
                </span>
              </div>

              <h1 className="hero-title mt-8 !text-[#F4F1E9] lg:text-[68px] lg:leading-[1.06]">
                {heroTitleWords.map((word, index) => (
                  <span key={word + index}>
                    <span className="word" style={{ animationDelay: `${150 + index * 80}ms` }}>
                      {word}
                    </span>{" "}
                  </span>
                ))}
                <span className="word italic text-[#D6A783]" style={{ animationDelay: `${150 + heroTitleWords.length * 80}ms` }}>
                  votre métier.
                </span>
              </h1>

              <p
                className="hero-on-video animate-digifind-rise mt-7 max-w-xl text-lg leading-8 text-[#F4F1E9]/90 [animation-delay:850ms]"
              >
                Applications pensées pour le terrain : gestion en GNF, connexions irrégulières et suivi clair.
              </p>

              <div className="animate-digifind-rise mt-10 flex flex-col gap-4 [animation-delay:1000ms] sm:flex-row sm:flex-wrap sm:items-center">
                <Link href={pilotHref} className="btn-hero-primary">
                  Rejoindre le programme pilote
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link href="/logiciels" className="btn-hero-ghost">
                  Découvrir nos logiciels
                </Link>
              </div>

              <div className="animate-digifind-rise mt-9 flex flex-wrap gap-3 [animation-delay:1150ms]">
                <span className="glass-chip">
                  <MapPin className="h-4 w-4 text-[#D6A783]" aria-hidden="true" /> Conakry, Guinée
                </span>
                <span className="glass-chip">
                  <Coins className="h-4 w-4 text-[#D6A783]" aria-hidden="true" /> Gestion en GNF
                </span>
                <span className="glass-chip">
                  <MapPinned className="h-4 w-4 text-[#D6A783]" aria-hidden="true" /> Terrain &amp; mobilité
                </span>
              </div>
            </div>
          </div>

          {/* Carte verre flottante sur la vidéo, à droite */}
          <div data-parallax="0.14" className="absolute bottom-44 right-10 z-10 hidden w-80 xl:block">
            <div className="glass-dark float-slow rounded-3xl p-7">
              <p className="font-ui text-base font-bold text-[#F4F1E9]">DigiFind MSP · DigiFind SiteOps</p>
              <div className="mt-4">
                <PilotOpenBadge />
              </div>
              <p className="mt-4 text-[15px] leading-6 text-[#F4F1E9]/85">
                Nos deux premiers logiciels, en développement et en test terrain avec les premiers pilotes.
              </p>
            </div>
          </div>

          <div className="absolute bottom-28 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[#F4F1E9]/85 md:flex" aria-hidden="true">
            <span className="font-ui text-[11px] font-bold uppercase tracking-[0.28em]">Découvrir</span>
            <ChevronDown className="scroll-cue h-6 w-6 text-[#D6A783]" />
          </div>
        </section>

        {/* Blocs qui décollent par-dessus le bas de la bannière */}
        <section className="relative z-20 mx-auto -mt-24 max-w-7xl px-4 sm:px-6 lg:-mt-28 lg:px-8" aria-label="DigiFind en bref">
          <div className="grid gap-5 sm:grid-cols-3">
            <Reveal variant="left">
              <Tilt className="h-full">
                <article className="card card-accent h-full overflow-hidden p-7">
                  <span className="icon-anchor" aria-hidden="true">
                    <LayoutDashboard className="h-7 w-7" strokeWidth={1.7} />
                  </span>
                  <p className="mt-5 font-[Georgia,serif] text-5xl font-bold leading-none text-[#073F35]">
                    <span data-count="2">2</span>
                  </p>
                  <h2 className="mt-2 text-xl">logiciels en préparation</h2>
                  <p className="mt-2 leading-6 text-[#4C5A54]">DigiFind MSP et DigiFind SiteOps, en test terrain.</p>
                </article>
              </Tilt>
            </Reveal>
            <Reveal variant="zoom" delay={120}>
              <Tilt className="h-full">
                <article className="card card-accent h-full overflow-hidden p-7">
                  <span className="icon-anchor" aria-hidden="true">
                    <Compass className="h-7 w-7" strokeWidth={1.7} />
                  </span>
                  <p className="mt-5 font-[Georgia,serif] text-5xl font-bold leading-none text-[#073F35]">
                    <span data-count="4">4</span>
                  </p>
                  <h2 className="mt-2 text-xl">services dès maintenant</h2>
                  <p className="mt-2 leading-6 text-[#4C5A54]">Conseil, intégration, sur mesure et formation.</p>
                </article>
              </Tilt>
            </Reveal>
            <Reveal variant="right" delay={240}>
              <Tilt className="h-full">
                <article className="card-accent h-full overflow-hidden rounded-2xl bg-[#073F35] p-7 text-[#F4F1E9] shadow-[0_34px_70px_-24px_rgba(7,63,53,0.65)]">
                  <span className="icon-anchor icon-anchor-dark" aria-hidden="true">
                    <Rocket className="h-7 w-7" strokeWidth={1.7} />
                  </span>
                  <p className="mt-5 font-[Georgia,serif] text-[34px] font-bold leading-tight text-[#D6A783]">Pilote ouvert</p>
                  <p className="mt-2 leading-6 text-[#F4F1E9]/85">
                    Testez les produits sur vos cas réels et orientez leurs évolutions.
                  </p>
                  <Link href={pilotHref} className="btn-tertiary mt-4 !text-[#F4F1E9]">
                    Candidater <span className="btn-arrow" aria-hidden="true">→</span>
                  </Link>
                </article>
              </Tilt>
            </Reveal>
          </div>
        </section>

        {/* Bandeau défilant des mots-clés métier */}
        <div className="mt-20 overflow-hidden py-3" aria-hidden="true">
          <div className="marquee -rotate-1 scale-[1.02] bg-[#073F35] py-4 shadow-[0_24px_50px_-24px_rgba(7,63,53,0.7)]">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center">
                  {marqueeWords.map((word) => (
                    <span key={copy + word} className="flex items-center whitespace-nowrap">
                      <span className="font-[Georgia,serif] text-lg italic text-[#F4F1E9]">{word}</span>
                      <span className="mx-7 inline-block h-2.5 w-2.5 rotate-45 bg-[#B8734D]" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2 — Nos logiciels */}
        <section className="relative">
          <DecoModules className="-left-16 top-28 hidden opacity-35 lg:block" speed="0.12" />
          <DecoModules className="-right-20 bottom-16 hidden opacity-30 lg:block" speed="0.18" slow />
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <SectionHeading
                  eyebrow="Nos logiciels"
                  title="Deux logiciels en préparation"
                  intro="Testez nos outils sur des cas réels et orientez leurs prochaines évolutions."
                />
                <Link href="/logiciels" className="btn-tertiary">
                  Voir le catalogue <span className="btn-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {homeProducts.map(({ product, icon: Icon, image, imageAlt, problem, promise }, index) => (
                <Reveal key={product.slug} delay={index * 140} variant={index === 0 ? "left" : "right"} className="h-full">
                  <Tilt className="h-full" max={3.5}>
                    <article className="card card-accent flex h-full flex-col overflow-hidden">
                      <div className="card-media relative">
                        <img src={image} alt={imageAlt} width="960" height="640" loading="lazy" decoding="async" className="aspect-[16/8] w-full object-cover" />
                        <span className="absolute bottom-4 left-4">
                          <PilotOpenBadge />
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-8 sm:p-10">
                        <div className="flex flex-wrap items-start justify-between gap-5">
                          <span className="icon-anchor" aria-hidden="true">
                            <Icon className="h-7 w-7" strokeWidth={1.7} />
                          </span>
                          <span className="num-copper text-4xl" aria-hidden="true">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="eyebrow mt-8">{product.sector}</p>
                        <h3 className="mt-3 text-3xl">{product.name}</h3>
                        <p className="mt-5 leading-7 text-[#4C5A54]">
                          <strong className="text-[#073F35]">Problème :</strong> {problem}
                        </p>
                        <p className="mt-3 leading-7 text-[#4C5A54]">
                          <strong className="text-[#073F35]">Promesse :</strong> {promise}
                        </p>
                        <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-3 pt-9">
                          <Link href={pilotContactHref(product)} className="btn-tertiary !text-[#087F68]">
                            {product.pilotCta}
                          </Link>
                          <Link href={`/produits/${product.slug}`} className="btn-tertiary">
                            Découvrir le produit <span className="btn-arrow" aria-hidden="true">→</span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3 — Pourquoi DigiFind */}
        <section className="relative overflow-hidden bg-[#073F35] text-[#F4F1E9]">
          <DecoModules className="-left-12 top-16 hidden opacity-30 lg:block" speed="0.14" tone="dark" />
          <DecoModules className="-right-16 bottom-20 hidden opacity-25 lg:block" speed="0.2" tone="dark" slow />
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
            <Reveal>
              <SectionHeading
                eyebrow="Pourquoi DigiFind"
                title="Un éditeur, pas un catalogue de promesses"
                intro="Nous construisons des logiciels utiles, puis nous accompagnons leur usage sur le terrain."
                dark
              />
            </Reveal>
            <div className="mt-16 grid gap-6 sm:grid-cols-2">
              {pourquoi.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={(index % 2) * 140} variant={index % 2 === 0 ? "left" : "right"} className="h-full">
                    <Tilt className="h-full" max={3.5}>
                      <div className="why-card h-full p-8 sm:p-9">
                        <span className="ghost-num" aria-hidden="true">
                          0{index + 1}
                        </span>
                        <span className="icon-anchor icon-anchor-dark relative" aria-hidden="true">
                          <Icon className="h-7 w-7" strokeWidth={1.7} />
                        </span>
                        <h3 className="relative mt-7 !text-[#F4F1E9]">{item.title}</h3>
                        <p className="relative mt-2 max-w-md leading-7 text-[#F4F1E9]/80">{item.text}</p>
                      </div>
                    </Tilt>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4 — Organisation et services */}
        <section className="relative">
          <DecoModules className="-right-16 top-24 hidden opacity-30 lg:block" speed="0.12" slow />
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
            <Reveal>
              <SectionHeading
                eyebrow="Organisation & services"
                title="Distinguer l’immédiat du futur"
                intro="Ce que vous pouvez mobiliser maintenant, et ce que nous préparons pour la suite."
              />
            </Reveal>

            <div className="mt-14 grid gap-8 lg:grid-cols-[1.35fr_0.85fr]">
              <Reveal variant="left" className="h-full">
                <Tilt className="h-full" max={2.5}>
                  <article className="card-accent flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-[#087F68]/35 bg-[#FBF9F3] p-8 shadow-[0_34px_70px_-28px_rgba(7,63,53,0.45)] sm:p-10">
                    <p className="eyebrow">Disponible maintenant</p>
                    <h3 className="mt-3 text-2xl">Conseil, intégration &amp; sur mesure</h3>
                    <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
                      {disponibleMaintenant.map((service) => {
                        const Icon = service.icon;
                        return (
                          <Link key={service.title} href={service.href} className="service-item group flex gap-4 border-t border-[#E0D8C4] pt-6">
                            <span className="icon-anchor icon-anchor-small" aria-hidden="true">
                              <Icon className="h-5 w-5" strokeWidth={1.8} />
                            </span>
                            <span>
                              <span className="block text-lg font-bold text-[#073F35] group-hover:underline group-hover:decoration-[#B8734D] group-hover:underline-offset-4">
                                {service.title}
                              </span>
                              <span className="mt-1 block leading-6 text-[#4C5A54]">{service.text}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="mt-auto pt-10">
                      <Link href="/solutions-sur-mesure" className="btn-tertiary">
                        Découvrir nos services <span className="btn-arrow" aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                </Tilt>
              </Reveal>

              <Reveal delay={140} variant="right" className="h-full lg:mt-14">
                <Tilt className="h-full" max={3}>
                  <article className="card-accent flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-[#073F35] p-8 text-[#F4F1E9] shadow-[0_40px_80px_-28px_rgba(7,63,53,0.75)] sm:p-10">
                    <p className="eyebrow eyebrow-on-dark">En préparation</p>
                    <h3 className="mt-3 text-2xl !text-[#F4F1E9]">Produits &amp; académie</h3>
                    <div className="mt-10 space-y-8">
                      <div className="border-t border-[#F4F1E9]/20 pt-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <h4 className="text-lg font-bold !text-[#F4F1E9]">DigiFind Products (MSP &amp; SiteOps)</h4>
                          <span className="status-badge status-developpement">
                            <span className="dot" aria-hidden="true" />
                            En finalisation
                          </span>
                        </div>
                        <p className="mt-2 leading-6 text-[#F4F1E9]/80">Logiciels par abonnement en cours de finalisation.</p>
                      </div>
                      <div className="border-t border-[#F4F1E9]/20 pt-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <h4 className="text-lg font-bold !text-[#F4F1E9]">DigiFind Academy</h4>
                          <span className="status-badge status-prochainement">
                            <span className="dot" aria-hidden="true" />
                            Ouverture à venir
                          </span>
                        </div>
                        <p className="mt-2 leading-6 text-[#F4F1E9]/80">Formation aux outils et compétences numériques.</p>
                      </div>
                    </div>
                    <div className="mt-auto pt-10">
                      <Link href={pilotHref} className="btn-hero-primary">
                        Rejoindre le programme pilote
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Tilt>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 5 — Ressources */}
        <section className="relative">
          <DecoModules className="-left-20 bottom-24 hidden opacity-30 lg:block" speed="0.16" />
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <SectionHeading eyebrow="Ressources" title="Comprendre avant d’investir" />
                <Link href="/ressources" className="btn-tertiary">
                  Toutes les ressources <span className="btn-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>
            <div className="mt-14 grid gap-8 lg:grid-cols-3">
              {blogPosts.map((post, index) => {
                const visual = resourceVisuals[post.category] ?? resourceVisuals.Transformation;
                const Icon = visual.icon;
                return (
                  <Reveal key={post.slug} delay={index * 130} variant={index === 1 ? "zoom" : index === 0 ? "left" : "right"} className="h-full">
                    <Tilt className="h-full" max={4}>
                      <Link href={`/ressources/${post.slug}`} className="card card-accent group flex h-full flex-col overflow-hidden">
                        <div className={`relative flex h-40 items-end justify-between overflow-hidden p-6 text-[#F4F1E9] ${visual.className}`}>
                          <div className="resource-deco pointer-events-none absolute -right-5 -top-5 grid grid-cols-2 gap-2 opacity-40" aria-hidden="true">
                            <span className="h-14 w-14 rounded-xl border-2 border-[#F4F1E9]" />
                            <span className="h-14 w-14 rounded-xl bg-[#D6A783]" />
                            <span className="h-14 w-14 rounded-xl bg-[#F4F1E9]" />
                            <span className="h-14 w-14 rounded-xl border-2 border-[#D6A783]" />
                          </div>
                          <span className="font-ui relative text-xs font-bold uppercase tracking-[0.22em]">{post.category}</span>
                          <Icon className="relative h-12 w-12 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" strokeWidth={1.5} aria-hidden="true" />
                        </div>
                        <div className="flex flex-1 flex-col p-7">
                          <h3>{post.title}</h3>
                          <p className="mt-3 leading-7 text-[#4C5A54]">{post.excerpt}</p>
                          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
                            <p className="font-ui text-sm font-medium text-[#4C5A54]">
                              {post.publishedAt} · {post.readingTime} min de lecture
                            </p>
                            <span className="btn-tertiary">
                              Lire <span className="btn-arrow" aria-hidden="true">→</span>
                            </span>
                          </div>
                        </div>
                      </Link>
                    </Tilt>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6 — Appel final */}
        <section className="px-4 pb-28 sm:px-6 lg:px-8">
          <Reveal variant="zoom">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.5rem] bg-[#073F35] px-6 py-20 text-center shadow-[0_44px_90px_-32px_rgba(7,63,53,0.8)] sm:px-10 lg:py-24">
              <DecoModules className="-left-10 -top-8 opacity-25" speed="0.12" tone="dark" />
              <DecoModules className="-bottom-10 -right-10 opacity-20" speed="0.18" tone="dark" slow />
              <div className="relative">
                <div className="modules-assemble mx-auto grid h-14 w-14 grid-cols-2 gap-1.5" aria-hidden="true">
                  <span className="rounded-md bg-[#F4F1E9]" />
                  <span className="rounded-md bg-[#D6A783]" />
                  <span className="rounded-md bg-[#087F68]" />
                  <span className="rounded-md border-2 border-[#D6A783]" />
                </div>
                <h2 className="mx-auto mt-8 max-w-3xl !text-[#F4F1E9]">Pas sûr de l’outil qu’il vous faut ?</h2>
                <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#F4F1E9]/80">
                  Décrivez votre besoin : nous vous orienterons vers la voie la plus pertinente, sans promesse inutile.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
                  <Link href="/rendez-vous" className="btn-hero-primary">
                    Prendre rendez-vous
                  </Link>
                  <Link href="/devis" className="btn-hero-ghost">
                    Demander un devis
                  </Link>
                  <a
                    href="https://wa.me/224610007561"
                    target="_blank"
                    rel="noreferrer"
                    className="font-ui inline-flex min-h-[48px] items-center gap-2 px-2 font-bold text-[#F4F1E9] underline decoration-[#D6A783] decoration-2 underline-offset-8 transition hover:text-[#D6A783]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    WhatsApp +224 610 00 75 61
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
