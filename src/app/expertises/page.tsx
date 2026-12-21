import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, Bot, Compass, FolderSync, GraduationCap, Plug, SearchCheck, Workflow,
} from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";

export const metadata: Metadata = {
  title: "Nos expertises en transformation numérique",
  description:
    "Conseil en transformation numérique, diagnostic et audit, digitalisation des processus, automatisation, intelligence artificielle, intégration de solutions et formation, pour les organisations en Guinée.",
  alternates: { canonical: "/expertises" },
};

const expertises = [
  {
    icon: Compass,
    title: "Conseil en transformation numérique",
    text: "Une stratégie claire avant les outils : où en est votre organisation, où veut-elle aller, et dans quel ordre avancer sans gaspiller le budget.",
    points: ["Feuille de route priorisée", "Arbitrages budgétaires éclairés", "Gouvernance du projet"],
  },
  {
    icon: SearchCheck,
    title: "Diagnostic et audit numérique",
    text: "Un état des lieux factuel de vos processus, de vos outils et de vos données, avec des recommandations classées par impact et par coût.",
    points: ["Cartographie des processus", "Audit des outils existants", "Plan d'action chiffré"],
  },
  {
    icon: FolderSync,
    title: "Digitalisation des processus",
    text: "Documents, validations, suivis : nous remplaçons les circuits papier et les ressaisies par des flux numériques traçables, GED incluse.",
    points: ["Gestion électronique des documents", "Circuits de validation", "Traçabilité complète"],
  },
  {
    icon: Workflow,
    title: "Automatisation",
    text: "Relances, rapports, synchronisations entre outils : les tâches répétitives sont automatisées, vos équipes gardent la main sur l'essentiel.",
    points: ["Relances et notifications", "Rapports automatiques", "Connexions entre outils"],
  },
  {
    icon: Bot,
    title: "Intelligence artificielle",
    text: "Des usages concrets et mesurés de l'IA appliquée à vos métiers : classement de documents, assistance à la rédaction, analyse de vos données internes.",
    points: ["Cas d'usage définis avec vous", "Validation humaine intégrée", "Résultats mesurés"],
  },
  {
    icon: Plug,
    title: "Intégration de solutions",
    text: "Choix, paramétrage et déploiement de solutions adaptées, open source lorsque c'est pertinent, interopérables avec votre existant.",
    points: ["Sélection indépendante", "Paramétrage métier", "Reprise de vos données"],
  },
  {
    icon: GraduationCap,
    title: "Formation et accompagnement",
    text: "Vos équipes prennent en main les nouveaux outils : formation pratique, documentation en français et accompagnement jusqu'à l'autonomie.",
    points: ["Formation par la pratique", "Guides en français", "Suivi après déploiement"],
  },
];

export default function ExpertisesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Nos expertises"
          title="Des expertises au service de votre transformation,"
          accent="pas l'inverse."
          text="Chaque mission commence par votre métier. Elle se termine par des résultats mesurés."
          image="/photos/prop-b-formation-1200.svg"
          imageAlt="Professionnels africains en session de formation numérique devant un écran de bord"
          caption="Former. Digitaliser. Automatiser."
        />
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-label="Liste des expertises">
          <div className="grid gap-5 md:grid-cols-2">
            {expertises.map((e, i) => (
              <Reveal key={e.title} delay={(i % 2) * 80}>
                <article className="card card-hover service-card h-full p-7">
                  <span className="icon-anchor service-icon"><e.icon aria-hidden="true" className="h-6 w-6" /></span>
                  <h2 className="mt-5 text-xl">{e.title}</h2>
                  <p className="mt-2.5 leading-7 text-[#37443C]">{e.text}</p>
                  <ul className="mt-4 space-y-1.5">
                    {e.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5 text-[15px] text-[#202A26]">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C78C5B]" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-14 rounded-2xl bg-[#092F29] p-8 text-center text-white sm:p-12">
              <h2 className="text-white">Par où commencer ?</h2>
              <p className="mx-auto mt-3 max-w-2xl leading-7 text-[#D7E3DA]">
                Par un diagnostic. Nous regardons vos processus réels, puis nous vous
                recommandons uniquement ce qui sert votre métier, au bon coût.
                Le devis est gratuit, le prix est annoncé avant de commencer,
                et le délai est écrit dans le devis.
              </p>
              <Link href="/contact?objet=Diagnostic%20num%C3%A9rique" className="btn-on-dark mt-7">
                Demander un diagnostic <ArrowRight aria-hidden="true" className="btn-arrow h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </section>

        <section className="bg-[#E9EFEA]" aria-label="Illustration">
          <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
            <figure>
              <div className="photo-frame photo-shadow-forest aspect-[21/9] w-full">
                <img src="/photos/prop-b-documents-1200.svg" width="1024" height="683" loading="lazy" decoding="async" alt="Professionnelle numérisant des dossiers dans un bureau" />
              </div>
              <figcaption className="photo-caption mt-4">Documents. Processus. Automatisation.</figcaption>
            </figure>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
