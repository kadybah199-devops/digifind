import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Reveal } from "@/components/interactive/reveal";
import { ProductCard, StatusBadge, products } from "@/components/products";
import { blogPosts } from "@/lib/blog-content";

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

const poles = [
  {
    name: "DigiFind Products",
    text: "Nos logiciels propriétaires, commercialisés par abonnement, avec démonstrations et accompagnement au déploiement.",
    status: "developpement" as const,
    note: "Deux produits en développement",
  },
  {
    name: "DigiFind Solutions",
    text: "Développement d'applications spécifiques et intégration de solutions existantes lorsqu'elles sont plus pertinentes.",
    status: null,
    note: "Sur demande",
  },
  {
    name: "DigiFind Consulting",
    text: "Diagnostic, organisation et choix technologiques : commencer par le besoin métier, choisir une technologie adaptée au budget, mesurer les résultats.",
    status: null,
    note: "Sur demande",
  },
  {
    name: "DigiFind Academy",
    text: "Formation à l'utilisation des logiciels et aux compétences numériques. Ce pôle est en préparation : nous ne prétendons pas qu'il est déjà ouvert.",
    status: "developpement" as const,
    note: "En préparation",
  },
];

const services = [
  { title: "Conseil", text: "Diagnostic et choix d'outils avant tout investissement.", href: "/conseil" },
  { title: "Intégration", text: "Connecter vos outils existants pour éviter les doubles saisies.", href: "/solutions-sur-mesure" },
  { title: "Développement sur mesure", text: "Une application spécifique lorsque aucun produit ne couvre votre besoin.", href: "/solutions-sur-mesure" },
  { title: "Formation", text: "Prise en main pratique de vos équipes lors de chaque déploiement.", href: "/conseil" },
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
              <p className="eyebrow">Logiciels • Solutions • Conseil</p>
              <h1 className="mt-6">
                Solutions numériques métier.
                <span className="signature mt-3 block text-[#087F68]">Votre métier mérite des outils conçus pour lui.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#4C5A54]">
                Des applications professionnelles pour mieux gérer vos opérations, vos équipes et vos activités — conçues à partir du travail réel, pas d&apos;une mode technologique.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/logiciels" className="btn-primary">Découvrir nos solutions</Link>
                <Link href="/contact" className="btn-secondary">Demander une démonstration</Link>
              </div>
              <p className="signature mt-10 text-lg text-[#9A5A36]">« La technologie au service de votre métier. »</p>
            </div>

            <div className="animate-digifind-rise relative [animation-delay:120ms]">
              <div className="overflow-hidden rounded-[1.5rem] border border-[#E0D8C4] shadow-[0_28px_70px_-24px_rgba(7,63,53,0.35)]">
                <img
                  src="/photos/hero-equipe.webp"
                  alt="Professionnels africains travaillant ensemble dans un bureau"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="card absolute -bottom-8 left-4 right-4 flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:left-8 sm:right-auto">
                <div>
                  <p className="font-ui text-sm font-bold text-[#073F35]">DigiFind MSP · DigiFind SiteOps</p>
                  <p className="text-sm text-[#4C5A54]">Nos deux premiers logiciels, en toute transparence.</p>
                </div>
                <StatusBadge status="developpement" />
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
                <h2 className="mt-5">Des produits pensés autour de votre activité</h2>
                <p className="mt-4 leading-7 text-[#4C5A54]">
                  Chaque logiciel répond à un problème métier précis, et son statut réel est affiché : nous ne présentons jamais un produit en développement comme s&apos;il était déjà disponible.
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

        {/* 4 — Quatre pôles */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Notre organisation</p>
              </div>
              <h2 className="mt-5">Quatre pôles, un même objectif</h2>
              <p className="mt-4 leading-7 text-[#4C5A54]">
                DigiFind s&apos;organise en quatre pôles complémentaires. Tous ne sont pas au même stade : nous l&apos;indiquons clairement plutôt que de donner l&apos;impression d&apos;une offre complète déjà en place.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {poles.map((pole, index) => (
              <Reveal key={pole.name} delay={index * 90}>
                <article className="card flex h-full flex-col p-6">
                  <span className="num-copper text-2xl" aria-hidden="true">0{index + 1}</span>
                  <h3 className="mt-3">{pole.name}</h3>
                  <p className="mt-2 flex-1 leading-7 text-[#4C5A54]">{pole.text}</p>
                  <div className="mt-5">
                    {pole.status ? (
                      <StatusBadge status={pole.status} />
                    ) : (
                      <span className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-[#087F68]">{pole.note}</span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5 — Services complémentaires */}
        <section className="border-y border-[#E0D8C4] bg-[#FBF9F3]">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <div className="flex items-center gap-4">
                  <span className="rule-copper" aria-hidden="true" />
                  <p className="eyebrow">Services complémentaires</p>
                </div>
                <h2 className="mt-5">Au-delà du logiciel, l&apos;accompagnement</h2>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {services.map((service, index) => (
                <Reveal key={service.title} delay={index * 90}>
                  <Link href={service.href} className="card card-hover block h-full p-6">
                    <h3>{service.title}</h3>
                    <p className="mt-2 leading-7 text-[#4C5A54]">{service.text}</p>
                    <span className="btn-tertiary mt-4">
                      En savoir plus <span className="btn-arrow" aria-hidden="true">→</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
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
                Vous recherchez un outil adapté à votre activité ? Parlons de votre besoin.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#F4F1E9]/80">
                Décrivez votre problème métier : nous vous dirons honnêtement si l&apos;un de nos logiciels y répond, si une solution existante convient mieux, ou si un développement sur mesure s&apos;impose.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link href="/contact" className="btn-primary">Demander une démonstration</Link>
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
