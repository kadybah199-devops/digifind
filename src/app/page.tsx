import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChartColumn,
  CodeXml,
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
  Target,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Reveal } from "@/components/interactive/reveal";
import { HeroMedia } from "@/components/interactive/hero-media";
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
      <Header />
      <main>
        {/* 1 — Hero : le programme pilote devient l’action principale */}
        <section className="relative overflow-hidden border-b border-[#E0D8C4]">
          <div className="pointer-events-none absolute -right-20 top-10 hero-modules hidden grid-cols-2 gap-3 opacity-25 lg:grid" aria-hidden="true">
            <span className="h-16 w-16 rounded-2xl border-2 border-[#087F68]" />
            <span className="h-16 w-16 rounded-2xl bg-[#D6A783]" />
            <span className="h-16 w-16 rounded-2xl bg-[#073F35]" />
            <span className="h-16 w-16 rounded-2xl border-2 border-[#B8734D]" />
          </div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-[1.22fr_0.98fr] lg:px-8 lg:pb-24 lg:pt-20">
            <div className="hero-stagger">
              <p className="eyebrow">Logiciels métier · Conakry</p>
              <h1 className="mt-6 max-w-3xl lg:text-[56px] lg:leading-[1.08]">
                Pilotez vos opérations avec des outils taillés pour votre métier.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#4C5A54]">
                Applications pensées pour le terrain : gestion en GNF, connexions irrégulières et suivi clair.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <Link href={pilotHref} className="btn-primary">
                  Rejoindre le programme pilote
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link href="/logiciels" className="btn-secondary">
                  Découvrir nos logiciels
                </Link>
              </div>
            </div>

            <div className="animate-digifind-rise relative pb-24 [animation-delay:120ms] sm:pb-20">
              <div className="overflow-hidden rounded-[1.5rem] border border-[#E0D8C4] shadow-[0_28px_70px_-24px_rgba(7,63,53,0.35)]">
                <HeroMedia />
              </div>
              <div className="card hero-float-card absolute bottom-0 left-4 right-4 px-6 py-6 shadow-[0_24px_55px_-24px_rgba(7,63,53,0.45)] sm:left-8 sm:right-8 lg:-left-8">
                <p className="font-ui text-base font-bold text-[#073F35]">DigiFind MSP · DigiFind SiteOps</p>
                <div className="mt-4">
                  <PilotOpenBadge />
                </div>
                <p className="mt-4 text-[15px] leading-6 text-[#4C5A54]">Nos deux premiers logiciels, en test terrain.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2 — Nos logiciels */}
        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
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

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {homeProducts.map(({ product, icon: Icon, image, imageAlt, problem, promise }, index) => (
              <Reveal key={product.slug} delay={index * 100} className="h-full">
                <article className="card card-hover flex h-full flex-col overflow-hidden">
                  <div className="card-media">
                    <img src={image} alt={imageAlt} width="960" height="640" loading="lazy" decoding="async" className="aspect-[16/8] w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-8 sm:p-10">
                  <div className="flex flex-wrap items-start justify-between gap-5">
                    <span className="icon-anchor" aria-hidden="true">
                      <Icon className="h-7 w-7" strokeWidth={1.7} />
                    </span>
                    <PilotOpenBadge />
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
              </Reveal>
            ))}
          </div>
        </section>

        {/* 3 — Pourquoi DigiFind */}
        <section className="bg-[#073F35] text-[#F4F1E9]">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
            <Reveal>
              <SectionHeading
                eyebrow="Pourquoi DigiFind"
                title="Un éditeur, pas un catalogue de promesses"
                intro="Nous construisons des logiciels utiles, puis nous accompagnons leur usage sur le terrain."
                dark
              />
            </Reveal>
            <div className="mt-16 grid gap-x-12 gap-y-14 sm:grid-cols-2">
              {pourquoi.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={index * 90}>
                    <div className="border-t border-[#F4F1E9]/20 pt-7">
                      <div className="flex items-center justify-between gap-5">
                        <span className="icon-anchor icon-anchor-dark" aria-hidden="true">
                          <Icon className="h-7 w-7" strokeWidth={1.7} />
                        </span>
                        <span className="num-copper text-3xl !text-[#D6A783]" aria-hidden="true">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="mt-6 !text-[#F4F1E9]">{item.title}</h3>
                      <p className="mt-2 max-w-md leading-7 text-[#F4F1E9]/80">{item.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4 — Organisation et services */}
        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <Reveal>
            <SectionHeading
              eyebrow="Organisation & services"
              title="Distinguer l’immédiat du futur"
              intro="Ce que vous pouvez mobiliser maintenant, et ce que nous préparons pour la suite."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
            <Reveal className="h-full">
              <article className="flex h-full flex-col rounded-[1.25rem] border border-[#087F68]/35 bg-[#FBF9F3] p-8 sm:p-10">
                <p className="eyebrow">Disponible maintenant</p>
                <h3 className="mt-3 text-2xl">Conseil, intégration &amp; sur mesure</h3>
                <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
                  {disponibleMaintenant.map((service) => {
                    const Icon = service.icon;
                    return (
                      <Link key={service.title} href={service.href} className="group flex gap-4 border-t border-[#E0D8C4] pt-6">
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
            </Reveal>

            <Reveal delay={120} className="h-full">
              <article className="flex h-full flex-col rounded-[1.25rem] bg-[#073F35] p-8 text-[#F4F1E9] sm:p-10">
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
                  <Link href={pilotHref} className="btn-primary">
                    Rejoindre le programme pilote
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* 5 — Ressources */}
        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Ressources" title="Comprendre avant d’investir" />
              <Link href="/ressources" className="btn-tertiary">
                Toutes les ressources <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {blogPosts.map((post, index) => {
              const visual = resourceVisuals[post.category] ?? resourceVisuals.Transformation;
              const Icon = visual.icon;
              return (
                <Reveal key={post.slug} delay={index * 90} className="h-full">
                  <Link href={`/ressources/${post.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                    <div className={`relative flex h-36 items-end justify-between overflow-hidden p-6 text-[#F4F1E9] ${visual.className}`}>
                      <div className="pointer-events-none absolute -right-5 -top-5 grid grid-cols-2 gap-2 opacity-35" aria-hidden="true">
                        <span className="h-12 w-12 rounded-xl border-2 border-[#F4F1E9]" />
                        <span className="h-12 w-12 rounded-xl bg-[#D6A783]" />
                        <span className="h-12 w-12 rounded-xl bg-[#F4F1E9]" />
                        <span className="h-12 w-12 rounded-xl border-2 border-[#D6A783]" />
                      </div>
                      <span className="font-ui relative text-xs font-bold uppercase tracking-[0.22em]">{post.category}</span>
                      <Icon className="relative h-11 w-11" strokeWidth={1.5} aria-hidden="true" />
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
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 6 — Appel final */}
        <section className="px-4 pb-28 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.5rem] bg-[#073F35] px-6 py-20 text-center sm:px-10 lg:py-24">
              <div className="pointer-events-none absolute -left-10 -top-10 grid grid-cols-2 gap-3 opacity-20" aria-hidden="true">
                <span className="h-20 w-20 rounded-3xl border-2 border-[#F4F1E9]" />
                <span className="h-20 w-20 rounded-3xl bg-[#D6A783]" />
                <span className="h-20 w-20 rounded-3xl bg-[#087F68]" />
                <span className="h-20 w-20 rounded-3xl border-2 border-[#D6A783]" />
              </div>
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
                  <Link href="/rendez-vous" className="btn-primary">
                    Prendre rendez-vous
                  </Link>
                  <Link href="/devis" className="btn-secondary btn-on-dark">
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
