import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { StatusBadge } from "@/components/products";

export const metadata: Metadata = {
  title: "Conseil en digitalisation d’entreprise en Guinée",
  description:
    "Conseil en digitalisation d’entreprise en Guinée : diagnostic, organisation et choix technologiques alignés sur vos besoins métier et votre budget, avant d’investir.",
};

const domaines = [
  {
    numero: "01",
    titre: "Diagnostic",
    texte:
      "Avant de choisir un outil, comprendre le travail réel. Nous observons comment vos équipes fonctionnent aujourd'hui, où l'information se perd, où les délais s'accumulent, et ce qui relève de l'organisation plutôt que de la technologie.",
    exemples: "Cartographie des processus, points de blocage, priorités",
  },
  {
    numero: "02",
    titre: "Organisation",
    texte:
      "Un logiciel ne corrige pas une organisation floue : il l'amplifie. Nous aidons à clarifier les rôles, les validations et les circuits d'information, pour que l'outil — existant ou à construire — s'appuie sur des règles simples et partagées.",
    exemples: "Rôles et responsabilités, circuits de validation, règles de suivi",
  },
  {
    numero: "03",
    titre: "Choix technologiques",
    texte:
      "Produit du marché, intégration ou développement spécifique : chaque option a un coût, des limites et des conséquences. Nous comparons les possibilités au regard de votre besoin et de votre budget, y compris l'option de ne rien acheter pour l'instant.",
    exemples: "Comparaison de solutions, budget par étape, risques et limites",
  },
];

const diagnosticComprend = [
  "Un échange sur votre activité, vos équipes et vos contraintes",
  "L'examen de vos outils et documents actuels : cahiers, fichiers, messages, logiciels",
  "L'identification des points où le temps et l'information se perdent",
  "La distinction entre ce qui relève de l'organisation et ce qui relève de l'outil",
];

const diagnosticProduit = [
  "Une lecture claire de votre situation, en langage métier",
  "Des priorités ordonnées : par quoi commencer, et pourquoi",
  "Les options possibles pour chaque priorité, avec leurs limites",
  "Une première étape concrète, adaptée à votre budget, et la façon de mesurer son effet",
];

export default function ConseilPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="DigiFind Consulting"
          title="Décider juste avant"
          accent="d'investir."
          text="Éviter les outils qui ne correspondent pas au travail réel. Votre métier et votre budget d'abord."
          image="/photos/prop-b-diagnostic-1200.svg"
          imageAlt="Consultant et dirigeant observant un atelier de production"
          caption="Diagnostic avant tout achat d'outil."
        />

        {/* Trois domaines, en lignes éditoriales */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Nos domaines de conseil</p>
              </div>
              <h2 className="mt-6 max-w-2xl">
                Trois questions, dans le bon ordre
              </h2>
            </Reveal>

            <div className="mt-12">
              {domaines.map((domaine, index) => (
                <Reveal key={domaine.numero} delay={index * 80}>
                  <article className="grid gap-4 border-t border-[#092F29]/40 py-9 last:border-b md:grid-cols-[120px_1fr_1.4fr] md:gap-8">
                    <span className="num-copper text-5xl" aria-hidden="true">
                      {domaine.numero}
                    </span>
                    <div>
                      <h3>{domaine.titre}</h3>
                      <p className="font-ui mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#9A6A3F]">
                        {domaine.exemples}
                      </p>
                    </div>
                    <p className="leading-8 text-[#37443C]">{domaine.texte}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Le diagnostic en détail */}
        <section className="border-y border-[#092F29]/40 bg-[#F8F8F5] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <div className="flex items-center gap-4">
                  <span className="rule-copper" aria-hidden="true" />
                  <p className="eyebrow">Le diagnostic</p>
                </div>
                <h2 className="mt-6">Ce que comprend un diagnostic DigiFind</h2>
                <p className="mt-5 text-lg leading-8 text-[#37443C]">
                  Le diagnostic est le point de départ de tout le reste. Il ne
                  débouche pas automatiquement sur un développement : il
                  débouche sur une décision éclairée, qui peut être d'adopter
                  un produit existant, de réorganiser d'abord, ou de construire
                  sur mesure.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Reveal className="h-full">
                <article className="card h-full p-7 sm:p-9">
                  <h3>Ce que nous examinons ensemble</h3>
                  <ul className="mt-6 space-y-4">
                    {diagnosticComprend.map((item) => (
                      <li key={item} className="flex gap-3 leading-7 text-[#37443C]">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C78C5B]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>

              <Reveal delay={120} className="h-full">
                <article className="card h-full p-7 sm:p-9">
                  <h3>Ce que vous en retirez</h3>
                  <ul className="mt-6 space-y-4">
                    {diagnosticProduit.map((item) => (
                      <li key={item} className="flex gap-3 leading-7 text-[#37443C]">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#116B53]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </div>

            <Reveal>
              <p className="mt-10 max-w-3xl leading-8 text-[#37443C]">
                Notre engagement dans ce travail : dire aussi ce qu'il ne faut
                pas faire. Si un produit du marché suffit, nous le disons. Si
                le problème est d'abord organisationnel, nous le disons. Le
                conseil n'a de valeur que s'il est indépendant de la vente
                d'un développement.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Academy, honnêtement en développement */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid gap-8 rounded-2xl border border-[#092F29]/40 bg-[#F8F8F5] p-7 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-4">
                    <p className="eyebrow">DigiFind Academy</p>
                    <StatusBadge status="developpement" />
                  </div>
                  <h2 className="mt-5">La formation, en préparation</h2>
                  <p className="mt-4 max-w-2xl leading-8 text-[#37443C]">
                    DigiFind Academy est le pôle formation de DigiFind. Il est
                    en développement : aucun programme n'est encore ouvert aux
                    inscriptions, et nous préférons le dire clairement plutôt
                    que d'annoncer des sessions qui n'existent pas. L'objectif,
                    à terme : former vos équipes aux outils qu'elles utilisent
                    chaque jour, à partir de situations réelles de leur métier.
                  </p>
                  <p className="mt-4 max-w-2xl leading-8 text-[#37443C]">
                    En attendant, la formation des utilisateurs fait partie de
                    nos déploiements : quand nous mettons un outil en service,
                    vos équipes apprennent à s'en servir sur leurs cas réels.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#092F29] p-7 sm:p-8">
                  <p className="signature text-2xl leading-snug text-[#F8F8F5]">
                    « Un outil ne vaut que par l'usage qu'on en fait. »
                  </p>
                  <p className="mt-4 leading-7 text-[#F8F8F5]/85">
                    C'est pour cela que l'adoption par les équipes compte autant
                    que la technique, dans chacun de nos projets.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Appel à l'action */}
        <section className="pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-8 border-t border-[#092F29]/40 pt-14 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <h2>Commencez par un échange sur votre situation</h2>
                  <p className="mt-4 text-lg leading-8 text-[#37443C]">
                    Montrez-nous vos cahiers, vos fichiers et vos outils
                    actuels : nous repartons de là pour vous proposer un
                    premier cap clair.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                  <Link href="/rendez-vous" className="btn-primary">
                    Prendre rendez-vous
                  </Link>
                  <Link href="/contact" className="btn-secondary">
                    Nous contacter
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
                <img src="/photos/prop-b-analyse-1200.svg" width="1024" height="683" loading="lazy" decoding="async" alt="Professionnels africains étudiant des graphiques ensemble" />
              </div>
              <figcaption className="photo-caption mt-4">Mesurer avant de décider.</figcaption>
            </figure>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
