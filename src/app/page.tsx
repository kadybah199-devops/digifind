import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Reveal } from "@/components/interactive/reveal";
import { PilotBadge, ProductCard, products } from "@/components/products";
import { blogPosts } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: { absolute: "Éditeur de logiciel Conakry | DigiFind" },
  description:
    "DigiFind, éditeur de logiciel à Conakry, conçoit des applications métier pour piloter opérations et équipes en Guinée : gestion en GNF, connexions irrégulières et suivi clair.",
};

const pourquoi = [
  {
    title: "Des logiciels spécialisés",
    text: "Nous ne vendons pas un outil générique de plus : chaque application part d'un métier précis, de ses contrats, de ses équipes et de ses contraintes réelles.",
  },
  {
    title: "Un accompagnement local",
    text: "Basés à Conakry, nous concevons pour les réalités des entreprises guinéennes et africaines : montants en GNF, connexions irrégulières, équipes de terrain.",
  },
  {
    title: "La simplicité d'utilisation",
    text: "Un logiciel métier ne sert à rien si personne ne l'utilise. Nos interfaces sont pensées pour être comprises vite, par les dirigeants comme par les équipes.",
  },
  {
    title: "Évolution et intégration",
    text: "Nos produits évoluent avec vos retours, et lorsque l'outil adapté existe déjà, nous l'intégrons plutôt que de le réinventer.",
  },
];

const disponibleMaintenant = [
  {
    title: "Conseil",
    text: "Audit de vos processus et choix technologique aligné sur votre budget avant d'investir.",
    href: "/conseil",
  },
  {
    title: "Intégration",
    text: "Connexion de vos outils actuels pour éliminer les doubles saisies.",
    href: "/solutions-sur-mesure",
  },
  {
    title: "Développement sur mesure",
    text: "Création d'une application dédiée lorsqu'aucun logiciel standard ne convient.",
    href: "/solutions-sur-mesure",
  },
  {
    title: "Formation",
    text: "Prise en main pratique de vos équipes lors du déploiement.",
    href: "/conseil",
  },
];

const enPreparation = [
  {
    title: "DigiFind Products (MSP & SiteOps)",
    text: "Logiciels par abonnement en cours de finalisation.",
    href: "/logiciels",
  },
  {
    title: "DigiFind Academy",
    text: "Formation aux outils et compétences numériques (ouverture à venir).",
    href: "/a-propos",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1 — Hero */}
        <section className="overflow-hidden border-b border-[#E0D8C4]">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-28 lg:pt-24">
            <div className="animate-digifind-rise">
              <p className="eyebrow">LOGICIELS MÉTIER • SOLUTIONS SUR MESURE • CONSEIL — CONAKRY</p>
              <h1 className="mt-6">
                Pilotez vos opérations et vos équipes avec des outils taillés pour votre métier.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#4C5A54]">
                Des applications pensées pour le terrain — gestion en GNF, connexions irrégulières et suivi clair — afin de remplacer les fichiers éparpillés et les contrôles à l&apos;aveugle.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="btn-primary">Demander une démonstration</Link>
                <Link href="/logiciels" className="btn-secondary">Découvrir nos logiciels</Link>
              </div>
            </div>

            <div className="animate-digifind-rise relative [animation-delay:120ms]">
              <div className="overflow-hidden rounded-[1.5rem] border border-[#E0D8C4] shadow-[0_28px_70px_-24px_rgba(7,63,53,0.35)]">
                <img
                  src="/photos/hero-equipe-960.svg"
                  srcSet="/photos/hero-equipe-640.svg 640w, /photos/hero-equipe-960.svg 960w, /photos/hero-equipe-1280.svg 1280w"
                  sizes="(max-width: 1023px) calc(100vw - 2rem), 46vw"
                  width="1280"
                  height="853"
                  fetchPriority="high"
                  decoding="async"
                  alt="Professionnels africains travaillant ensemble dans un bureau"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="card absolute -bottom-8 left-4 right-4 flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:left-8 sm:right-auto">
                <div>
                  <p className="font-ui text-sm font-bold text-[#073F35]">DigiFind MSP · DigiFind SiteOps</p>
                  <p className="text-sm text-[#4C5A54]">Nos deux premiers logiciels, en toute transparence.</p>
                </div>
                <PilotBadge />
              </div>
            </div>
          </div>
        </section>

        {/* 2 — Nos solutions */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4">
                  <span className="rule-copper" aria-hidden="true" />
                  <p className="eyebrow">Nos logiciels</p>
                </div>
                <h2 className="mt-5">Deux logiciels en préparation, construits avec des métiers exigeants</h2>
                <p className="mt-4 leading-7 text-[#4C5A54]">
                  Nous affichons notre avancement en toute transparence. Rejoignez le programme pilote pour tester nos outils sur des cas réels et orienter leurs prochaines évolutions.
                </p>
              </div>
              <Link href="/logiciels" className="btn-tertiary">
                Voir le catalogue <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={index * 100}>
                <ProductCard product={product} index={index} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* 3 — Pourquoi DigiFind */}
        <section className="bg-[#073F35] text-[#F4F1E9]">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
            <Reveal>
              <div className="max-w-2xl">
                <div className="flex items-center gap-4">
                  <span className="rule-copper" aria-hidden="true" />
                  <p className="eyebrow eyebrow-on-dark">Pourquoi DigiFind</p>
                </div>
                <h2 className="mt-5 !text-[#F4F1E9]">Un éditeur, pas un catalogue de promesses</h2>
                <p className="mt-4 leading-7 text-[#F4F1E9]/80">
                  Nous concevons nos propres logiciels, nous les commercialisons par abonnement et nous accompagnons leur déploiement. L&apos;intelligence artificielle et l&apos;automatisation sont des technologies que nous utilisons — pas le produit que nous vendons.
                </p>
              </div>
            </Reveal>
            <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
              {pourquoi.map((item, index) => (
                <Reveal key={item.title} delay={index * 90}>
                  <div className="border-t border-[#F4F1E9]/20 pt-6">
                    <span className="num-copper text-3xl !text-[#D6A783]" aria-hidden="true">0{index + 1}</span>
                    <h3 className="mt-3 !text-[#F4F1E9]">{item.title}</h3>
                    <p className="mt-2 max-w-md leading-7 text-[#F4F1E9]/80">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4 — Organisation et services */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Organisation &amp; services</p>
              </div>
              <h2 className="mt-5">Distinguer l&apos;immédiat du futur</h2>
              <p className="mt-4 leading-7 text-[#4C5A54]">
                Certains services sont disponibles dès maintenant. Nos logiciels propriétaires et DigiFind Academy
                sont encore en préparation : nous affichons cette différence clairement.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
            <Reveal>
              <article className="h-full rounded-[1.25rem] border border-[#087F68]/35 bg-[#FBF9F3] p-7 sm:p-9">
                <p className="eyebrow">Disponible dès maintenant</p>
                <h3 className="mt-3 text-2xl">Conseil, intégration &amp; sur mesure</h3>
                <div className="mt-8 grid gap-7 sm:grid-cols-2">
                  {disponibleMaintenant.map((service, index) => (
                    <Link key={service.title} href={service.href} className="group border-t border-[#E0D8C4] pt-5">
                      <span className="num-copper text-xl" aria-hidden="true">0{index + 1}</span>
                      <h4 className="mt-2 text-lg font-bold text-[#073F35] group-hover:underline group-hover:decoration-[#B8734D] group-hover:underline-offset-4">
                        {service.title}
                      </h4>
                      <p className="mt-2 leading-7 text-[#4C5A54]">{service.text}</p>
                    </Link>
                  ))}
                </div>
              </article>
            </Reveal>

            <Reveal delay={120}>
              <article className="h-full rounded-[1.25rem] bg-[#073F35] p-7 text-[#F4F1E9] sm:p-9">
                <p className="eyebrow eyebrow-on-dark">En préparation</p>
                <h3 className="mt-3 text-2xl !text-[#F4F1E9]">Produits &amp; académie</h3>
                <div className="mt-8 space-y-7">
                  {enPreparation.map((item, index) => (
                    <Link key={item.title} href={item.href} className="group block border-t border-[#F4F1E9]/20 pt-5">
                      <span className="num-copper text-xl !text-[#D6A783]" aria-hidden="true">0{index + 1}</span>
                      <h4 className="mt-2 text-lg font-bold !text-[#F4F1E9] group-hover:underline group-hover:decoration-[#D6A783] group-hover:underline-offset-4">
                        {item.title}
                      </h4>
                      <p className="mt-2 leading-7 text-[#F4F1E9]/80">{item.text}</p>
                    </Link>
                  ))}
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* 6 — Ressources */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4">
                  <span className="rule-copper" aria-hidden="true" />
                  <p className="eyebrow">Ressources</p>
                </div>
                <h2 className="mt-5">Comprendre avant d&apos;investir</h2>
                <p className="mt-4 leading-7 text-[#4C5A54]">
                  Analyses et repères pratiques pour choisir vos outils avec discernement.
                </p>
              </div>
              <Link href="/ressources" className="btn-tertiary">
                Toutes les ressources <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 90}>
                <Link href={`/ressources/${post.slug}`} className="card card-hover block h-full p-7">
                  <p className="eyebrow">{post.category}</p>
                  <h3 className="mt-3">{post.title}</h3>
                  <p className="mt-3 leading-7 text-[#4C5A54]">{post.excerpt}</p>
                  <p className="font-ui mt-5 text-sm font-medium text-[#4C5A54]">
                    {post.publishedAt} · {post.readingTime} min de lecture
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 7 — Appel final */}
        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-7xl rounded-[1.5rem] bg-[#073F35] px-6 py-16 text-center sm:px-10 lg:py-20">
              <img src="/digifind-logo-ivoire.svg" alt="" className="mx-auto h-14 w-14" />
              <h2 className="mx-auto mt-8 max-w-3xl !text-[#F4F1E9]">
                Pas sûr de l&apos;outil qu&apos;il vous faut ? Parlons de votre besoin réel.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#F4F1E9]/80">
                Décrivez votre organisation et vos contraintes actuelles : nous vous recommandons honnêtement la voie la plus pertinente — un de nos logiciels en préparation, une solution existante bien intégrée, ou un développement spécifique.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link href="/rendez-vous" className="btn-primary">Prendre rendez-vous</Link>
                <Link href="/devis" className="btn-secondary btn-on-dark">Demander un devis</Link>
                <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="btn-secondary btn-on-dark">
                  WhatsApp : +224 610 00 75 61
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
