import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/interactive/reveal";
import { StatusBadge, pilotContactHref, products } from "@/components/products";

export const metadata = {
  title: "Yaaden — Covoiturage en Guinée, un service DigiFind",
  description:
    "Yaaden, le service de covoiturage de DigiFind en Guinée : réservez votre place à Conakry et entre les villes, conducteurs vérifiés, plaque affichée, paiement en espèces ou Orange Money. Pilote en cours, premiers conducteurs en recrutement.",
};

const product = products.find((item) => item.slug === "yaaden") ?? products[0];

const corridors = [
  { name: "Kipé → Kaloum", text: "Le matin, vers le centre-ville, là où l'attente est la plus longue." },
  { name: "Bambéto → Matoto", text: "La transversale la plus demandée aux heures de pointe." },
  { name: "Conakry → Kindia", text: "Le premier axe entre villes, pour partir sans courir après un taxi." },
];

const principes = [
  {
    title: "Conducteurs vérifiés",
    text: "Un conducteur ne peut publier un trajet qu'après vérification de sa pièce d'identité et de son selfie par notre équipe à Conakry. Son badge « Vérifié » et la plaque de sa voiture sont affichés avant la réservation.",
  },
  {
    title: "Réservation avant de partir",
    text: "Le passager choisit son trajet et réserve sa place à l'avance. Le conducteur le prévient quand il approche : fini l'attente incertaine au bord de la route.",
  },
  {
    title: "Paiement simple",
    text: "Espèces ou Orange Money, directement avec le conducteur, sans intermédiaire. Le prix du trajet est affiché avant la réservation.",
  },
];

export default function YaadenPage() {
  return (
    <>
      <Header />
      <main>
        <section className="border-b border-[#092F29]/40 bg-[#F8F8F5]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="animate-digifind-rise">
              <div className="flex flex-wrap items-center gap-4">
                <StatusBadge status="pilote" label="Pilote · Premiers conducteurs en recrutement" />
                <p className="eyebrow">Covoiturage en Guinée</p>
              </div>
              <h1 className="page-hero-title mt-6 uppercase">
                Yaaden <span className="signature text-[#116B53]">— arrête de courir, réserve ta place.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#37443C]">
                À Conakry et entre les villes : une place réservée, un conducteur vérifié, sa plaque affichée.
              </p>
              <p className="mt-4 max-w-2xl leading-8 text-[#37443C]">
                <strong className="text-[#092F29]">Pilote en cours.</strong> Application en ligne, premiers conducteurs en recrutement. Pas encore sur l&apos;App Store ni Google Play.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="https://yaaden.vercel.app/presentation.html" target="_blank" rel="noreferrer" className="btn-primary">
                  Découvrir Yaaden
                </a>
                <a href="https://yaaden.vercel.app" target="_blank" rel="noreferrer" className="btn-secondary">
                  Ouvrir l&apos;application
                </a>
              </div>
            </div>
            <figure className="mt-12">
              <div className="photo-frame photo-shadow-forest aspect-[21/9] w-full">
                <img src="/photos/prop-b-yaaden-1200.svg" width="1024" height="683" loading="eager" decoding="async" alt="Conducteur accueillant deux passagères à Conakry, collines et ville en arrière-plan" />
              </div>
              <figcaption className="photo-caption mt-4">Conakry — le point de rendez-vous, sans courir.</figcaption>
            </figure>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Le problème</p>
              </div>
              <h2 className="mt-5 max-w-2xl text-3xl sm:text-4xl">
                Aux heures de pointe, se déplacer devient une course
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#37443C]">
                Certaines routes ont très peu de taxis, et tout le monde part dans la même direction au même moment.
                Yaaden met en relation ces passagers avec les voitures qui font déjà le trajet.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {principes.map((principe, index) => (
                <Reveal key={principe.title} delay={index * 80} className="h-full">
                  <article className="card card-hover flex h-full flex-col p-7">
                    <span className="num-copper text-2xl" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 text-xl">{principe.title}</h3>
                    <p className="mt-3 leading-7 text-[#37443C]">{principe.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[#092F29]/40 bg-[#F8F8F5] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Corridors de départ</p>
              </div>
              <h2 className="mt-5 max-w-2xl text-3xl sm:text-4xl">Là où l&apos;attente est la plus longue</h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {corridors.map((corridor, index) => (
                <Reveal key={corridor.name} delay={index * 80} className="h-full">
                  <article className="card flex h-full flex-col p-7">
                    <h3 className="text-xl">{corridor.name}</h3>
                    <p className="mt-3 leading-7 text-[#37443C]">{corridor.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#092F29] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-wrap items-center gap-4">
                <StatusBadge status="pilote" label="Pilote · Premiers conducteurs en recrutement" />
                <p className="eyebrow-on-dark">Conducteurs</p>
              </div>
              <h2 className="mt-5 max-w-2xl text-3xl !text-[#F8F8F5] sm:text-4xl">
                Vous faites déjà le trajet ? Partagez vos frais.
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#D9A97E]">
                Les premiers conducteurs pilotes sont en recrutement. Vérification d&apos;identité sur WhatsApp, puis
                publication de vos trajets et réservations de passagers sur votre route.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="https://yaaden.vercel.app/presentation.html" target="_blank" rel="noreferrer" className="btn-on-dark">
                  Découvrir Yaaden
                </a>
                <Link href={pilotContactHref(product)} className="btn-secondary">
                  Devenir conducteur pilote
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
