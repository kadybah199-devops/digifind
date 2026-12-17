import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { StatusBadge } from "@/components/products";

export const metadata: Metadata = {
  title: "À propos de DigiFind, cabinet de conseil en transformation numérique",
  description:
    "DigiFind est un cabinet de conseil et d'intégration basé à Conakry : transformation numérique, automatisation, logiciels métier et intelligence artificielle pour les entreprises et organisations en Guinée.",
};

const poles = [
  {
    nom: "DigiFind Products",
    role: "Logiciels propriétaires",
    texte:
      "Des applications spécialisées, conçues par DigiFind pour des métiers précis. Deux produits sont en développement : DigiFind MSP, pour les prestataires informatiques (contrats clients, équipements couverts, maintenance), et DigiFind SiteOps, pour les prestataires multisites (équipes, planning, preuves d'exécution). Ils ne sont pas encore disponibles : nous les présentons pour ce qu'ils sont, des produits en construction.",
    badge: <StatusBadge status="developpement" />,
  },
  {
    nom: "DigiFind Solutions",
    role: "Développement et intégration",
    texte:
      "Des applications spécifiques, la connexion de vos outils existants et l'accompagnement du déploiement. C'est l'activité par laquelle nous répondons dès aujourd'hui aux besoins qui ne trouvent pas de produit adapté sur le marché.",
    badge: (
      <span className="font-ui inline-flex items-center gap-2 rounded-full border border-[#116B53]/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#116B53]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#116B53]" aria-hidden="true" />
        Activité en cours
      </span>
    ),
  },
  {
    nom: "DigiFind Consulting",
    role: "Conseil et accompagnement",
    texte:
      "Diagnostic, organisation, choix technologiques. Le conseil aide à décider juste avant d'investir : comprendre le travail réel, comparer les options, et ne développer que lorsque c'est la bonne réponse.",
    badge: (
      <span className="font-ui inline-flex items-center gap-2 rounded-full border border-[#116B53]/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#116B53]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#116B53]" aria-hidden="true" />
        Activité en cours
      </span>
    ),
  },
  {
    nom: "DigiFind Academy",
    role: "Formation",
    texte:
      "Le pôle formation de DigiFind, en préparation. Aucun programme n'est encore ouvert : à terme, il formera les équipes aux outils de leur métier, à partir de situations réelles. En attendant, la formation des utilisateurs fait partie de nos déploiements.",
    badge: <StatusBadge status="developpement" />,
  },
];

const principes = [
  {
    numero: "01",
    titre: "Le besoin métier d'abord",
    texte:
      "Nous commençons par l'activité, pas par la technologie. Un outil n'a de valeur que s'il répond à un problème réel du quotidien : un suivi qui se perd, une validation qui traîne, une preuve qui manque.",
  },
  {
    numero: "02",
    titre: "Une technologie adaptée au budget",
    texte:
      "Produit existant, intégration ou développement spécifique : nous choisissons la réponse la plus simple qui tient dans votre budget, découpée en étapes dont chacune produit un résultat visible.",
  },
  {
    numero: "03",
    titre: "Des résultats mesurés",
    texte:
      "Avant un projet, nous définissons ensemble ce qui doit s'améliorer et comment le constater. Après, nous comparons. Pas de promesses générales : des effets vérifiables, ou des ajustements assumés.",
  },
];

export default function AProposPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="À propos"
          title="DigiFind, partenaire de votre"
          accent="transformation."
          text="Basés à Conakry. Des solutions concrètes, pensées autour de votre activité."
          image="/photos/prop-b-pme-1200.svg"
          imageAlt="Professionnels africains au travail dans un bureau"
          caption="Conakry. Votre métier. Nos logiciels."
        />

        {/* Mission, vision, promesse */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-3">
              <Reveal className="h-full">
                <article className="h-full border-t-2 border-[#C78C5B] pt-7">
                  <p className="eyebrow">Notre mission</p>
                  <p className="mt-4 text-lg leading-8 text-[#202A26]">
                    Concevoir, développer et commercialiser des applications
                    professionnelles qui répondent aux besoins opérationnels
                    des entreprises et des organisations.
                  </p>
                </article>
              </Reveal>
              <Reveal delay={120} className="h-full">
                <article className="h-full border-t-2 border-[#116B53] pt-7">
                  <p className="eyebrow">Notre vision</p>
                  <p className="mt-4 text-lg leading-8 text-[#202A26]">
                    Devenir un éditeur de référence de solutions numériques
                    métier en Guinée, puis en Afrique francophone — en
                    commençant par des produits utiles, construits avec les
                    métiers qu'ils servent.
                  </p>
                </article>
              </Reveal>
              <Reveal delay={240} className="h-full">
                <article className="h-full border-t-2 border-[#092F29] pt-7">
                  <p className="eyebrow">Notre promesse</p>
                  <p className="mt-4 text-lg leading-8 text-[#202A26]">
                    Des solutions concrètes, pensées autour de votre activité.
                    Pas des outils génériques à adapter à vos frais : des
                    logiciels qui partent de votre façon de travailler.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Signature */}
        <section className="bg-[#092F29] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <span className="rule-copper mx-auto block" aria-hidden="true" />
                <p className="signature mt-8 text-3xl leading-snug text-[#F8F8F5] sm:text-4xl">
                  « La technologie au service de votre métier. »
                </p>
                <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#F8F8F5]/85">
                  L'intelligence artificielle, l'automatisation et les logiciels
                  libres sont des technologies que nous utilisons quand elles
                  servent le besoin. Elles ne sont pas le produit : le produit,
                  c'est le problème concret résolu dans votre activité.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Les quatre pôles et leur stade réel */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Quatre pôles, un même métier</p>
              </div>
              <h2 className="mt-6 max-w-2xl">
                Où en est chaque pôle, sans enjoliver
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#37443C]">
                DigiFind se construit par étapes. Voici l'état réel de chaque
                pôle aujourd'hui : ce qui est en cours, et ce qui est encore en
                développement.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {poles.map((pole, index) => (
                <Reveal key={pole.nom} delay={(index % 2) * 120} className="h-full">
                  <article className="card card-hover flex h-full flex-col p-7 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3>{pole.nom}</h3>
                        <p className="font-ui mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-[#9A6A3F]">
                          {pole.role}
                        </p>
                      </div>
                      {pole.badge}
                    </div>
                    <p className="mt-4 leading-7 text-[#37443C]">{pole.texte}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Principes */}
        <section className="border-y border-[#092F29]/40 bg-[#F8F8F5] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Nos principes</p>
              </div>
              <h2 className="mt-6 max-w-2xl">
                Trois principes, depuis le premier jour
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {principes.map((principe, index) => (
                <Reveal key={principe.numero} delay={index * 120}>
                  <article>
                    <span className="num-copper text-5xl" aria-hidden="true">
                      {principe.numero}
                    </span>
                    <h3 className="mt-5">{principe.titre}</h3>
                    <p className="mt-3 leading-7 text-[#37443C]">{principe.texte}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Appel à l'action */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <h2>Parlons de votre besoin</h2>
                <p className="mt-4 text-lg leading-8 text-[#37443C]">
                  Que vous cherchiez un logiciel adapté à votre métier, un
                  développement spécifique ou un avis avant d'investir, la
                  première étape est la même : décrire votre activité.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/contact" className="btn-primary">
                    Nous contacter
                  </Link>
                  <Link href="/solutions-sur-mesure" className="btn-secondary">
                    Découvrir nos solutions
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#E9EFEA]" aria-label="Illustration">
          <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
            <figure>
              <div className="photo-frame photo-shadow-forest aspect-[21/9] w-full">
                <img src="/photos/prop-b-ong-1200.svg" width="1024" height="683" loading="lazy" decoding="async" alt="Professionnels africains collaborant autour d'une table" />
              </div>
              <figcaption className="photo-caption mt-4">Travailler avec les équipes, pas à leur place.</figcaption>
            </figure>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
