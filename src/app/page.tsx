import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, Check, Compass, FolderOpen, Gauge, GraduationCap,
  Layers, Plug, Repeat, SearchCheck, Wrench,
} from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Reveal } from "@/components/interactive/reveal";
import { PilotBadge, ProductMockup, StatusBadge, pilotContactHref, products } from "@/components/products";
import { blogPosts } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "Transformation numérique des entreprises en Guinée",
  description:
    "DigiFind accompagne les organisations en Guinée dans leur transformation numérique : conseil, diagnostic, automatisation, logiciels métier et intelligence artificielle. La technologie au service de votre métier.",
  alternates: { canonical: "/" },
};

const problems = [
  {
    icon: FolderOpen,
    title: "Gestion désorganisée des documents",
    text: "Contrats, factures et dossiers éparpillés entre papier, WhatsApp et disques durs : retrouver une pièce prend des heures, et certaines se perdent.",
  },
  {
    icon: Repeat,
    title: "Tâches répétitives et processus manuels",
    text: "Ressaisies, relances à la main, tableaux recopiés chaque semaine : vos équipes passent leur temps à déplacer l'information au lieu de l'utiliser.",
  },
  {
    icon: Gauge,
    title: "Manque de visibilité sur les performances",
    text: "Sans indicateurs fiables et à jour, les décisions se prennent à l'aveugle : délais, coûts et qualité ne se pilotent pas.",
  },
  {
    icon: Wrench,
    title: "Outils numériques mal adaptés",
    text: "Des logiciels pensés pour d'autres contextes, trop chers ou trop complexes, abandonnés après quelques mois faute d'accompagnement.",
  },
];

const poles = [
  {
    icon: Compass, name: "DigiFind Consulting", status: "Disponible",
    text: "Conseil, diagnostic, audit et stratégie de transformation numérique, avant tout choix d'outil.",
    href: "/expertises",
  },
  {
    icon: Plug, name: "DigiFind Solutions", status: "Disponible",
    text: "Digitalisation des processus, intégration de solutions, automatisation et intelligence artificielle appliquée à vos métiers.",
    href: "/solutions-sur-mesure",
  },
  {
    icon: Layers, name: "DigiFind Products", status: "En développement",
    text: "Logiciels métiers et applications propriétaires, conçus à partir des problèmes réels des organisations guinéennes.",
    href: "/logiciels",
  },
  {
    icon: GraduationCap, name: "DigiFind Academy", status: "Ouverture à venir",
    text: "Formation, accompagnement et développement des compétences numériques de vos équipes.",
    href: "/expertises",
  },
];

const approach = [
  { step: "Comprendre", text: "Analyser vos besoins, vos processus et vos contraintes réelles, sur le terrain." },
  { step: "Recommander", text: "Identifier les solutions adaptées à votre budget, sans technologie imposée." },
  { step: "Déployer", text: "Intégrer les technologies choisies et accompagner vos équipes dans l'adoption." },
  { step: "Mesurer", text: "Évaluer les résultats obtenus et améliorer continuellement ce qui compte." },
];

const principles = [
  "Approche centrée sur les besoins métier, jamais sur l'outil à la mode.",
  "Solutions adaptées aux budgets des organisations guinéennes.",
  "Indépendance technologique : aucun fournisseur ne vous enferme.",
  "Interopérabilité et open source privilégiés lorsque c'est pertinent.",
  "Accompagnement des utilisateurs, du déploiement à l'autonomie.",
  "Mesure des résultats, avec des indicateurs définis dès le départ.",
];

const demos = [
  {
    tag: "Démonstration",
    title: "Devis WhatsApp perdus : la relance structurée",
    problem: "Des demandes de devis reçues sur WhatsApp, sans suivi, qui se perdent entre les conversations.",
    approach: "Un registre unique des demandes, des statuts simples et des relances préparées à envoyer en un geste.",
    href: "/realisations",
  },
  {
    tag: "Démonstration",
    title: "Documents d'entreprise : la GED en pratique",
    problem: "Des pièces dispersées, introuvables au moment où un client ou un auditeur les demande.",
    approach: "Classement par dossier, recherche plein texte et droits d'accès par rôle, sur une solution open source.",
    href: "/realisations",
  },
];

function HeroNetwork() {
  /* Illustration originale : processus, données, personnes et technologie
     reliés autour du métier. Aucun robot, aucun cerveau IA. */
  const nodes = [
    { x: 90, y: 80, label: "Processus" },
    { x: 330, y: 60, label: "Données" },
    { x: 420, y: 210, label: "Équipes" },
    { x: 300, y: 340, label: "Clients" },
    { x: 80, y: 320, label: "Documents" },
    { x: 40, y: 200, label: "Outils" },
  ];
  const cx = 230, cy = 200;
  return (
    <svg className="hero-network h-auto w-full" viewBox="0 0 480 400" role="img"
      aria-label="Schéma : vos processus, vos données, vos équipes et vos clients reliés par la technologie">
      {nodes.map((n) => (
        <line key={n.label} x1={cx} y1={cy} x2={n.x} y2={n.y} />
      ))}
      <circle className="node-core" cx={cx} cy={cy} r="46" />
      <text x={cx} y={cy - 4} textAnchor="middle" fontWeight="600">Votre</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fontWeight="600">métier</text>
      {nodes.map((n, i) => (
        <g key={n.label}>
          <circle className="node" cx={n.x} cy={n.y} r="34" />
          <circle className="pulse-dot" cx={n.x} cy={n.y - 34} r="4" style={{ animationDelay: `${i * 0.5}s` }} />
          <text x={n.x} y={n.y + 4} textAnchor="middle">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function HomePage() {
  const msp = products.find((p) => p.slug === "msp")!;
  const siteops = products.find((p) => p.slug === "siteops")!;

  return (
    <>
      <Header />
      <main>
        {/* 1 — Hero */}
        <section className="bg-[#092F29] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:px-8 lg:py-24">
            <div className="animate-digifind-rise">
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow eyebrow-on-dark">Conseil et intégration · Guinée</p>
              </div>
              <h1 className="mt-6 text-white">
                Votre entreprise mérite mieux que des processus compliqués.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#D7E3DA]">
                Nous accompagnons les organisations dans leur transformation numérique
                grâce au conseil, à l’automatisation, aux solutions intelligentes et à
                l’intelligence artificielle.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-on-dark">
                  Parlons de votre projet <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
                </Link>
                <Link href="/expertises" className="btn-hero-ghost">Découvrir nos expertises</Link>
              </div>
              <p className="signature mt-10 text-[#C78C5B]">
                « La bonne technologie, au bon coût, pour résoudre un véritable problème métier. »
              </p>
            </div>
            <div className="mx-auto w-full max-w-md lg:max-w-none" aria-hidden="false">
              <HeroNetwork />
            </div>
          </div>
        </section>

        {/* 2 — Problèmes */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="problemes">
          <Reveal>
            <p className="eyebrow">Le point de départ</p>
            <h2 id="problemes" className="mt-4 max-w-2xl">Les difficultés opérationnelles freinent votre croissance.</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <article className="card card-hover h-full p-6">
                  <span className="icon-anchor"><p.icon aria-hidden="true" className="h-6 w-6" /></span>
                  <h3 className="mt-5">{p.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-7 text-[#4A5750]">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 3 — Expertises, 4 pôles */}
        <section className="bg-[#E9EFEA]" aria-labelledby="expertises">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <Reveal>
              <p className="eyebrow">Nos expertises</p>
              <h2 id="expertises" className="mt-4 max-w-2xl">Quatre pôles, une même exigence : l’utilité réelle.</h2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {poles.map((pole, i) => (
                <Reveal key={pole.name} delay={i * 80}>
                  <article className="card card-hover flex h-full flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span className="icon-anchor"><pole.icon aria-hidden="true" className="h-6 w-6" /></span>
                      <span className="maquette-tag">{pole.status}</span>
                    </div>
                    <h3 className="mt-5">{pole.name}</h3>
                    <p className="mt-2.5 flex-1 text-[15px] leading-7 text-[#4A5750]">{pole.text}</p>
                    <Link href={pole.href} className="btn-tertiary mt-5">
                      En savoir plus <span className="btn-arrow" aria-hidden="true">→</span>
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4 — Approche */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="approche">
          <Reveal>
            <p className="eyebrow">Notre approche</p>
            <h2 id="approche" className="mt-4 max-w-3xl">
              La transformation numérique commence par la compréhension de votre métier.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal key={a.step} delay={i * 90}>
                <article className="relative border-t-2 border-[#DCE5DE] pt-6">
                  <span className="num-copper absolute -top-4 left-0 bg-[#F8F8F5] pr-3 text-2xl" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2">{a.step}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-[#4A5750]">{a.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5 — Logiciels */}
        <section className="bg-white" aria-labelledby="logiciels">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <Reveal>
              <p className="eyebrow">Nos solutions et logiciels</p>
              <h2 id="logiciels" className="mt-4 max-w-2xl">Des logiciels pensés pour vos opérations, présentés en toute transparence.</h2>
              <p className="mt-4 max-w-2xl leading-7 text-[#4A5750]">
                Nos deux premiers logiciels sont en développement, avec un programme pilote
                ouvert aux organisations qui veulent les construire avec nous. Yaaden,
                notre service de covoiturage, est en phase pilote.
              </p>
            </Reveal>

            <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">
              {[
                { product: msp, rows: [
                  { label: "Contrat de maintenance — Client A", state: "Actif" },
                  { label: "Intervention incluse ou facturable", state: "À qualifier" },
                  { label: "Maintenance préventive du parc", state: "Planifiée" },
                  { label: "Rentabilité par client", state: "Suivie" },
                ]},
                { product: siteops, rows: [
                  { label: "Site de Kaloum — équipe du matin", state: "En cours" },
                  { label: "Checklist de contrôle qualité", state: "Complétée" },
                  { label: "Preuve d'exécution photo", state: "Reçue" },
                  { label: "Rapport client hebdomadaire", state: "Prêt" },
                ]},
              ].map(({ product, rows }) => (
                <Reveal key={product.slug}>
                  <article>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl">{product.name}</h3>
                      <PilotBadge />
                    </div>
                    <p className="eyebrow mt-3">{product.sector}</p>
                    <p className="mt-3 leading-7 text-[#4A5750]">{product.summary}</p>
                    <div className="mt-6">
                      <ProductMockup title={product.name} rows={rows} />
                    </div>
                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                      <Link href={pilotContactHref(product)} className="btn-tertiary">{product.pilotCta}</Link>
                      <Link href={`/produits/${product.slug}`} className="btn-tertiary">
                        Découvrir le produit <span className="btn-arrow" aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="card mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl">Yaaden — covoiturage en Guinée</h3>
                    <StatusBadge status="pilote" label="Pilote · Premiers conducteurs en recrutement" />
                  </div>
                  <p className="mt-2 max-w-2xl text-[15px] leading-7 text-[#4A5750]">
                    Réservez votre place avant de partir, avec un conducteur vérifié et sa
                    plaque affichée, à Conakry et entre les villes.
                  </p>
                </div>
                <Link href="/produits/yaaden" className="btn-secondary shrink-0">Découvrir Yaaden</Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6 — Réalisations / démonstrations */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="realisations">
          <Reveal>
            <p className="eyebrow">Nos réalisations</p>
            <h2 id="realisations" className="mt-4 max-w-2xl">Des démonstrations concrètes, sans résultats inventés.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#4A5750]">
              Nous présentons ici des démonstrations de méthode, clairement identifiées
              comme telles. Les études de cas clients paraîtront avec l’accord des
              organisations concernées et leurs résultats mesurés.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {demos.map((d, i) => (
              <Reveal key={d.title} delay={i * 80}>
                <article className="card card-hover card-accent h-full p-7">
                  <span className="maquette-tag">{d.tag}</span>
                  <h3 className="mt-4 text-xl">{d.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-[#4A5750]">
                    <strong className="text-[#092F29]">Problème :</strong> {d.problem}
                  </p>
                  <p className="mt-2 text-[15px] leading-7 text-[#4A5750]">
                    <strong className="text-[#092F29]">Approche :</strong> {d.approach}
                  </p>
                  <Link href={d.href} className="btn-tertiary mt-5">
                    Voir la démonstration <span className="btn-arrow" aria-hidden="true">→</span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 7 — Pourquoi DigiFind */}
        <section className="bg-[#092F29] text-white" aria-labelledby="pourquoi">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:px-8">
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">Pourquoi DigiFind</p>
              <h2 id="pourquoi" className="mt-4 text-white">Un partenaire, pas un installateur de logiciels.</h2>
              <p className="mt-4 max-w-md leading-7 text-[#D7E3DA]">
                Nous partons toujours de vos besoins métier. Nous ne recommandons jamais
                une technologie parce qu’elle est populaire, mais parce qu’elle résout
                un problème réel, à un coût soutenable.
              </p>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {principles.map((principle, i) => (
                <Reveal key={principle} delay={i * 60}>
                  <div className="flex h-full gap-3 rounded-2xl border border-white/15 bg-white/5 p-5">
                    <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#C78C5B]" />
                    <span className="text-[15px] leading-7 text-[#E9EFEA]">{principle}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 8 — Ressources */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="ressources">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Ressources</p>
                <h2 id="ressources" className="mt-4">Comprendre avant d’investir.</h2>
              </div>
              <Link href="/ressources" className="btn-tertiary">
                Toutes les ressources <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 80}>
                <article className="card card-hover flex h-full flex-col p-6">
                  <p className="eyebrow">{post.category}</p>
                  <h3 className="mt-3 text-lg leading-snug">
                    <Link href={`/ressources/${post.slug}`} className="hover:text-[#116B53]">{post.title}</Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-7 text-[#4A5750]">{post.excerpt}</p>
                  <p className="font-ui mt-5 text-sm text-[#4A5750]">
                    {post.publishedAt} · {post.readingTime} min de lecture
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 9 — CTA final */}
        <section className="bg-[#E9EFEA]" aria-labelledby="cta-final">
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
            <Reveal>
              <Compass aria-hidden="true" className="mx-auto h-8 w-8 text-[#116B53]" />
              <h2 id="cta-final" className="mt-5">Et si nous simplifiions votre manière de travailler ?</h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#4A5750]">
                Échangeons sur vos enjeux et identifions ensemble les solutions
                numériques adaptées à votre organisation.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="btn-primary">
                  Démarrer une conversation <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
                </Link>
                <a href="https://wa.me/224610007561" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  WhatsApp +224 610 00 75 61
                </a>
              </div>
              <p className="mt-6 flex items-center justify-center gap-2 text-sm text-[#4A5750]">
                <SearchCheck aria-hidden="true" className="h-4 w-4 text-[#116B53]" />
                Diagnostic d’abord, technologie ensuite : c’est notre méthode.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
