import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";

export const metadata: Metadata = {
  title: "Développement d’application sur mesure à Conakry",
  description:
    "Développement d’application sur mesure à Conakry : DigiFind crée et intègre des outils adaptés à votre métier, à votre budget et à vos équipes en Guinée.",
};

const offres = [
  {
    numero: "01",
    titre: "Applications spécifiques",
    texte:
      "Quand aucun logiciel du marché ne correspond à votre façon de travailler, nous concevons une application autour de vos opérations réelles : vos formulaires, vos validations, vos rapports, vos rôles. Pas de fonctions superflues, pas de parcours imposé par un outil générique.",
    points: [
      "Gestion d'activité, suivi de dossiers, planning d'équipes",
      "Interfaces en français, pensées pour le terrain",
      "Montants et documents adaptés à votre contexte",
    ],
  },
  {
    numero: "02",
    titre: "Intégration de solutions existantes",
    texte:
      "Vos outils actuels ont souvent de la valeur. Nous les connectons entre eux pour supprimer les ressaisies : les informations circulent d'un système à l'autre au lieu d'être recopiées à la main, avec les erreurs que cela entraîne.",
    points: [
      "Connexion entre vos applications et vos fichiers de travail",
      "Échanges automatisés là où ils font gagner du temps",
      "Reprise et nettoyage de vos données existantes",
    ],
  },
  {
    numero: "03",
    titre: "Déploiement et accompagnement",
    texte:
      "Un outil livré n'est pas un outil adopté. Nous préparons le déploiement avec vos équipes : paramétrage, formation des utilisateurs, ajustements après les premiers usages réels, puis suivi dans la durée.",
    points: [
      "Mise en service progressive, service par service",
      "Formation pratique des utilisateurs",
      "Ajustements fondés sur l'usage réel, pas sur des suppositions",
    ],
  },
];

const methode = [
  {
    numero: "01",
    titre: "Le besoin métier d'abord",
    texte:
      "Nous commençons par votre activité, pas par la technologie. Comment le travail se fait-il aujourd'hui ? Où se perdent le temps, l'information et l'argent ? C'est ce diagnostic qui définit l'outil à construire.",
  },
  {
    numero: "02",
    titre: "Une technologie adaptée au budget",
    texte:
      "Nous choisissons la solution la plus simple qui répond au besoin : produit existant, intégration ou développement spécifique. Le périmètre est découpé en étapes, pour que chaque investissement produise un résultat visible avant le suivant.",
  },
  {
    numero: "03",
    titre: "Conception avec vos équipes",
    texte:
      "Les écrans et les parcours sont validés avec les personnes qui les utiliseront chaque jour. Un outil compris par ses utilisateurs est un outil qui sera réellement utilisé.",
  },
  {
    numero: "04",
    titre: "Mise en service progressive",
    texte:
      "Le déploiement se fait par étapes : un premier périmètre utile, des utilisateurs formés, des retours du terrain, puis l'extension. On ne remplace pas tout d'un coup.",
  },
  {
    numero: "05",
    titre: "Des résultats mesurés",
    texte:
      "Avant le projet, nous définissons ensemble ce qui doit s'améliorer et comment le constater : délais, erreurs, dossiers en attente, temps de traitement. Après la mise en service, nous comparons. Si un ajustement est nécessaire, il est fondé sur ces mesures.",
  },
];

const surMesurePertinent = [
  "Votre activité suit des règles propres qu'aucun logiciel standard ne connaît.",
  "Vos équipes ressaisissent les mêmes informations dans plusieurs outils.",
  "Le suivi repose sur des cahiers, des messages et des fichiers éparpillés, sans vision d'ensemble.",
  "Vous devez prouver ce qui a été fait, par qui et quand, auprès de vos clients ou de votre direction.",
];

const produitExistantMieux = [
  "Votre besoin est standard : comptabilité, paie, messagerie, bureautique. Des produits éprouvés existent, les adopter coûte moins cher que les réinventer.",
  "Un logiciel du marché couvre déjà l'essentiel de votre besoin : nous vous aidons à le choisir et à l'intégrer plutôt qu'à développer un équivalent.",
  "Votre budget ne permet pas encore un développement : mieux vaut un premier pas simple et mesurable qu'un grand projet qui n'aboutit pas.",
];

export default function SolutionsSurMesurePage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="DigiFind Solutions"
          title="Un outil construit autour de"
          accent="votre métier."
          text="Applications spécifiques, intégration de vos outils, déploiement accompagné. Le point de départ : votre activité."
          image="/photos/prop-b-documents-1200.svg"
          imageAlt="Professionnelle numérisant des dossiers dans un bureau"
          caption="Construit autour de vos processus."
        />

        {/* Trois façons de travailler */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Ce que nous faisons</p>
              </div>
              <h2 className="mt-6 max-w-2xl">
                Trois façons de répondre à un besoin métier
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#37443C]">
                Selon votre situation, la bonne réponse n'est pas toujours un
                développement. Parfois, connecter ce que vous avez déjà suffit.
                Parfois, il faut construire. Nous vous disons laquelle, et
                pourquoi.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {offres.map((offre, index) => (
                <Reveal key={offre.numero} delay={index * 120} className="h-full">
                  <article className="card card-hover flex h-full flex-col p-7 sm:p-8">
                    <span className="num-copper text-3xl" aria-hidden="true">
                      {offre.numero}
                    </span>
                    <h3 className="mt-5">{offre.titre}</h3>
                    <p className="mt-3 leading-7 text-[#37443C]">{offre.texte}</p>
                    <ul className="mt-5 space-y-2 border-t border-[#092F29]/40 pt-5">
                      {offre.points.map((point) => (
                        <li
                          key={point}
                          className="font-ui flex gap-2 text-sm leading-6 text-[#202A26]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C78C5B]" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Méthode */}
        <section className="border-y border-[#092F29]/40 bg-[#F8F8F5] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <div className="flex items-center gap-4">
                    <span className="rule-copper" aria-hidden="true" />
                    <p className="eyebrow">Notre méthode</p>
                  </div>
                  <h2 className="mt-6">
                    Commencer par le métier, finir par la mesure
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-[#37443C]">
                    Trois principes guident chaque projet : partir du besoin
                    métier, choisir une technologie adaptée au budget, mesurer
                    les résultats. La méthode ci-contre les met en pratique,
                    étape par étape.
                  </p>
                  <p className="signature mt-8 text-xl text-[#116B53]">
                    « La technologie au service de votre métier. »
                  </p>
                </div>
              </Reveal>

              <ol className="space-y-0">
                {methode.map((etape, index) => (
                  <Reveal key={etape.numero} delay={index * 80}>
                    <li className="flex gap-6 border-b border-[#092F29]/40 py-7 first:pt-0 last:border-b-0 last:pb-0">
                      <span className="num-copper shrink-0 text-4xl" aria-hidden="true">
                        {etape.numero}
                      </span>
                      <div>
                        <h3>{etape.titre}</h3>
                        <p className="mt-2 leading-7 text-[#37443C]">{etape.texte}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Honnêteté : sur mesure ou produit existant */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">En toute honnêteté</p>
              </div>
              <h2 className="mt-6 max-w-2xl">
                Le sur-mesure n'est pas toujours la bonne réponse
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#37443C]">
                Développer coûte plus cher qu'adopter. Voici comment nous
                tranchons, avec vous, avant tout engagement.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Reveal className="h-full">
                <article className="card h-full p-7 sm:p-9">
                  <h3>Le sur-mesure est pertinent quand…</h3>
                  <ul className="mt-6 space-y-4">
                    {surMesurePertinent.map((item) => (
                      <li key={item} className="flex gap-3 leading-7 text-[#37443C]">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#116B53]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>

              <Reveal delay={120} className="h-full">
                <article className="h-full rounded-2xl bg-[#092F29] p-7 sm:p-9">
                  <h3 className="!text-[#F8F8F5]">
                    Un produit existant vaut mieux quand…
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {produitExistantMieux.map((item) => (
                      <li key={item} className="flex gap-3 leading-7 text-[#F8F8F5]/85">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A97E]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-[#F8F8F5]/20 pt-5 leading-7 text-[#F8F8F5]/85">
                    Dans ce cas, notre travail consiste à vous aider à choisir,
                    intégrer et déployer le bon produit — pas à vous vendre un
                    développement inutile.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Appel à l'action */}
        <section className="pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="rounded-2xl bg-[#092F29] px-6 py-12 sm:px-12">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-2xl">
                    <h2 className="!text-[#F8F8F5]">
                      Vous recherchez un outil adapté à votre activité ?
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-[#F8F8F5]/85">
                      Décrivez votre besoin : nous revenons avec une première
                      étape simple, adaptée à votre budget, et nous vous
                      disons franchement si le sur-mesure est justifié.
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                    <Link href="/devis" className="btn-primary">
                      Demander un devis
                    </Link>
                    <Link href="/contact" className="btn-secondary btn-on-dark">
                      Nous contacter
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
