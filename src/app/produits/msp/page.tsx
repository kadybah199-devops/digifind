import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/interactive/reveal";
import { ProductMockup, StatusBadge } from "@/components/products";

export const metadata = {
  title: "DigiFind MSP — Gestion des prestataires informatiques | DigiFind",
  description:
    "DigiFind MSP, en développement : la plateforme de gestion commerciale et opérationnelle des prestataires informatiques — contrats, équipements couverts, interventions incluses ou facturables, maintenance préventive et rentabilité par client.",
};

const problems = [
  {
    title: "Quels contrats sont actifs ?",
    text: "Contrats de maintenance, d'infogérance ou de dépannage : leurs dates, leurs engagements et leurs échéances vivent souvent dans des fichiers éparpillés. Un contrat qui expire sans être vu, c'est un client qui part sans bruit.",
  },
  {
    title: "Quels équipements sont couverts ?",
    text: "Postes, serveurs, imprimantes, équipements réseau : sans parc client à jour, impossible de savoir ce qui entre dans le contrat et ce qui n'y entre pas — et chaque intervention devient une négociation.",
  },
  {
    title: "Cette intervention est-elle incluse ou facturable ?",
    text: "C'est la question qui coûte cher. Si la réponse dépend de la mémoire du technicien, des prestations facturables sont offertes, et des prestations incluses sont parfois facturées à tort.",
  },
  {
    title: "La maintenance préventive est-elle due ?",
    text: "Visites planifiées, mises à jour, contrôles périodiques : quand rien ne les déclenche, elles glissent. Le client paie pour une prévention qu'il ne voit jamais arriver.",
  },
  {
    title: "Ce client est-il rentable ?",
    text: "Temps passé, déplacements, pièces, prestations supplémentaires : sans consolidation par client, le dirigeant ne sait pas quels contrats gagnent de l'argent et lesquels en perdent.",
  },
];

const modules = [
  { name: "Entreprises clientes", text: "Le dossier complet de chaque entreprise cliente : contacts, sites et historique de la relation de service." },
  { name: "Contrats de services", text: "Contrats actifs, engagements, équipements couverts et dates d'expiration, suivis sans tableur parallèle." },
  { name: "Parc informatique client", text: "L'inventaire des équipements de chaque client, rattaché au contrat qui les couvre." },
  { name: "Demandes d'assistance", text: "Les demandes des clients reçues, qualifiées et suivies jusqu'à leur résolution." },
  { name: "Maintenance préventive", text: "Les visites et contrôles périodiques planifiés, déclenchés à échéance plutôt qu'oubliés." },
  { name: "Techniciens", text: "L'affectation des interventions et le suivi de l'activité de chaque technicien, y compris sur le terrain." },
  { name: "Rapports clients", text: "Des rapports d'intervention standardisés, lisibles par des dirigeants non techniciens." },
  { name: "Devis et prestations supplémentaires", text: "Tout ce qui sort du contrat est devisé proprement, au lieu d'être offert par défaut." },
  { name: "Facturation et paiements", text: "Les montants dus, facturés et encaissés, rattachés au contrat et au client concernés." },
  { name: "Pilotage commercial", text: "La rentabilité par client et par contrat, les renouvellements à venir, les engagements non respectés." },
];

const differentiation = [
  "Un parcours métier préconfiguré pour les prestataires informatiques, plutôt qu'un outil généraliste à paramétrer soi-même.",
  "Des contrats compréhensibles par des dirigeants non techniciens, côté prestataire comme côté client.",
  "Un historique consolidé par client, par site et par équipement.",
  "Une expérience mobile pensée pour les techniciens sur le terrain.",
  "Des rapports d'intervention standardisés, prêts à envoyer au client.",
  "La rentabilité de chaque contrat, visible en continu.",
  "Une interface en français, des montants en GNF et un fonctionnement adapté aux connexions irrégulières.",
];

export default function MspPage() {
  return (
    <>
      <Header />
      <main>
        <section className="border-b border-[#E0D8C4] bg-[#F4F1E9]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="animate-digifind-rise">
                <div className="flex flex-wrap items-center gap-4">
                  <StatusBadge status="developpement" />
                  <p className="eyebrow">Prestataires informatiques</p>
                </div>
                <h1 className="mt-6">
                  DigiFind MSP <span className="signature text-[#087F68]">— vos contrats clients, enfin pilotés.</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-[#4C5A54]">
                  La plateforme de gestion commerciale et opérationnelle des petites sociétés informatiques :
                  maintenance, infogérance, dépannage. Elle gère la relation de service entre le prestataire et ses
                  entreprises clientes — contrats actifs, équipements couverts, interventions incluses ou facturables,
                  maintenance préventive due et rentabilité par client.
                </p>
                <p className="mt-4 max-w-xl leading-8 text-[#4C5A54]">
                  <strong className="text-[#073F35]">DigiFind MSP est en développement</strong> : il n&apos;est pas
                  encore commercialisé et aucun tarif n&apos;est annoncé. Cette page présente le problème étudié et la
                  conception en cours.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/contact" className="btn-primary">
                    Demander une démonstration
                  </Link>
                  <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="btn-secondary">
                    Écrire sur WhatsApp
                  </a>
                </div>
              </div>
              <Reveal delay={150}>
                <ProductMockup
                  title="DigiFind MSP — Contrats clients"
                  rows={[
                    { label: "Contrats actifs et dates d'expiration", state: "Suivi" },
                    { label: "Équipements couverts par contrat", state: "Parc client" },
                    { label: "Intervention incluse ou facturable", state: "Qualifiée" },
                    { label: "Maintenance préventive due", state: "Planifiée" },
                    { label: "Rentabilité par client", state: "Pilotage" },
                  ]}
                />
              </Reveal>
            </div>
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
                Cinq questions auxquelles un prestataire doit pouvoir répondre
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#4C5A54]">
                Les tickets et les interventions ne sont qu&apos;une partie du métier. Le cœur commercial d&apos;un
                prestataire informatique, ce sont ses contrats — et les réponses à ces cinq questions conditionnent sa
                rentabilité.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {problems.map((problem, index) => (
                <Reveal key={problem.title} delay={index * 80} className="h-full">
                  <article className="card card-hover flex h-full flex-col p-7">
                    <span className="num-copper text-2xl" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 text-xl">{problem.title}</h3>
                    <p className="mt-3 leading-7 text-[#4C5A54]">{problem.text}</p>
                  </article>
                </Reveal>
              ))}
              <Reveal delay={400} className="h-full">
                <article className="flex h-full flex-col justify-center rounded-[1rem] bg-[#073F35] p-7">
                  <p className="eyebrow-on-dark">Notre point de départ</p>
                  <p className="mt-4 leading-8 text-[#F4F1E9]">
                    DigiFind MSP est conçu pour que ces cinq réponses soient visibles en un coup d&apos;œil, client
                    par client — pas reconstituées de mémoire à la fin du mois.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-y border-[#E0D8C4] bg-[#FBF9F3] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="rule-copper" aria-hidden="true" />
                <p className="eyebrow">Conception en cours</p>
              </div>
              <h2 className="mt-5 max-w-2xl text-3xl sm:text-4xl">Les dix modules prévus</h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#4C5A54]">
                Voici le périmètre fonctionnel sur lequel nous travaillons. Il évoluera avec les retours des
                prestataires que nous rencontrons pendant la phase de validation.
              </p>
            </Reveal>

            <ol className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
              {modules.map((module, index) => (
                <Reveal key={module.name} delay={(index % 2) * 100}>
                  <li className="flex gap-5 border-t border-[#E0D8C4] pt-6">
                    <span className="num-copper shrink-0 text-2xl" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg">{module.name}</h3>
                      <p className="mt-1 leading-7 text-[#4C5A54]">{module.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="rule-copper" aria-hidden="true" />
                  <p className="eyebrow">En toute honnêteté</p>
                </div>
                <h2 className="mt-5 text-3xl sm:text-4xl">Et face à GLPI ou Odoo Field Service ?</h2>
                <div className="mt-5 space-y-4 leading-8 text-[#4C5A54]">
                  <p>
                    Disons-le clairement : des outils établis comme <strong className="text-[#073F35]">GLPI</strong>{" "}
                    (inventaire, tickets, planification, contrats, engagements de service, rapports) et{" "}
                    <strong className="text-[#073F35]">Odoo Field Service</strong> (interventions, temps, matériaux,
                    fiches de travail, signatures) couvrent déjà la gestion des tickets et des interventions. Un
                    simple outil de tickets supplémentaire n&apos;aurait aucun intérêt.
                  </p>
                  <p>
                    La différenciation de DigiFind MSP est donc <strong className="text-[#073F35]">à prouver</strong> :
                    elle est en cours de validation auprès de prestataires informatiques. Nous ne lancerons le produit
                    que si ces professionnels confirment que leur problème principal est bien la gestion commerciale
                    des contrats clients et des opérations de maintenance — plutôt que la simple gestion des tickets.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={150}>
                <div className="card p-7 sm:p-8">
                  <h3 className="text-xl">La différenciation que nous cherchons à valider</h3>
                  <ul className="mt-5 space-y-4">
                    {differentiation.map((item) => (
                      <li key={item} className="flex gap-3 leading-7 text-[#4C5A54]">
                        <span className="mt-1 shrink-0 font-bold text-[#B8734D]" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-[#E0D8C4] pt-5 text-sm italic leading-7 text-[#4C5A54]">
                    Statut de cette liste : hypothèses de conception en cours de validation, pas des fonctionnalités
                    disponibles.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-[#073F35] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-wrap items-center gap-4">
                <StatusBadge status="developpement" />
                <p className="eyebrow-on-dark">Prestataires informatiques</p>
              </div>
              <h2 className="mt-5 max-w-2xl text-3xl !text-[#F4F1E9] sm:text-4xl">
                Votre problème principal, ce sont les contrats ou les tickets ?
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#D6A783]">
                Votre réponse décide de la suite du produit. Demandez une démonstration de la conception en cours, ou
                écrivez-nous directement : nous cherchons des prestataires prêts à confronter le concept à leur
                réalité.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-on-dark">
                  Demander une démonstration
                </Link>
                <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="btn-secondary">
                  Écrire sur WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
