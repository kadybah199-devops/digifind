import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  Camera,
  ClipboardCheck,
  FileText,
  KeyRound,
  ListChecks,
  MapPin,
  Send,
  Star,
  Users,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/interactive/reveal";
import { PilotBadge, pilotWhatsappHref, products } from "@/components/products";
import { Audience, AvatarRow, Journey, ModuleTiles, PilotCta, Shot } from "@/components/product-space";

export const metadata = {
  title: "DigiFind SiteOps — Ce qui a été fait, sur chaque site",
  description:
    "DigiFind SiteOps, en pilote sur invitation : planning, pointage, checklists, photos de preuve et rapports pour les entreprises de nettoyage, d'entretien et multisites. Captures réelles de l'application.",
};

const product = products[1];
const appUrl = "https://digifind-siteops.vercel.app";

export default function SiteOpsPage() {
  return (
    <>
      <Header />
      <main>
        {/* ── Hero : l'application réelle, en grand ── */}
        <section className="overflow-hidden border-b border-[#092F29]/10 bg-[#F8F8F5]">
          <div className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.25fr]">
              <div className="animate-digifind-rise">
                <div className="flex flex-wrap items-center gap-4">
                  <PilotBadge />
                  <p className="eyebrow">Nettoyage · Entretien · Multisites</p>
                </div>
                <h1 className="page-hero-title mt-6">
                  DigiFind SiteOps <span className="signature text-[#116B53]">— ce qui a été fait, partout.</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-[#37443C]">
                  Planning, pointage, checklist, photo. La preuve, site par site.
                </p>
                <AvatarRow variants={["dirigeante", "chef", "agente", "agent"]} className="mt-8" />
                <div className="mt-9 flex flex-wrap gap-4">
                  <a href={appUrl} target="_blank" rel="noreferrer" className="btn-primary">
                    Demander l&apos;accès pilote
                  </a>
                  <a href={pilotWhatsappHref(product)} target="_blank" rel="noreferrer" className="btn-secondary">
                    WhatsApp +224 610 00 75 61
                  </a>
                </div>
              </div>
              <Reveal delay={150}>
                <Shot
                  src="/produits/siteops-tableau-de-bord.svg"
                  width={1100}
                  height={688}
                  eager
                  alt="Capture réelle de DigiFind SiteOps : prestations du jour, terminées, en retard, sites actifs et alertes qualité (données d'exemple)"
                  caption="L'application réelle — la journée, en un coup d'œil. Données d'exemple."
                />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Pour qui ── */}
        <Audience
          eyebrow="Pour qui"
          title={<>Trois rôles, <span className="signature text-[#116B53]">une preuve.</span></>}
          items={[
            { avatar: "dirigeante", role: "La dirigeante", desc: "Tous ses sites, sans courir après l'info." },
            { avatar: "chef", role: "Le chef d'équipe", desc: "Planning, qualité, écarts vus à temps." },
            { avatar: "agente", role: "L'agente terrain", desc: "Pointage, tâches cochées, photo envoyée." },
          ]}
        />

        {/* ── Ce qu'elle fait, en captures ── */}
        <section className="border-y border-[#092F29]/10 bg-[#F8F8F5] py-20 sm:py-24" aria-label="En images">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="eyebrow text-center">En images</p>
              <h2 className="mx-auto mt-5 max-w-2xl text-center text-3xl sm:text-4xl">
                Regardez, <span className="signature text-[#116B53]">c&apos;est l&apos;application.</span>
              </h2>
            </Reveal>

            <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
              <Reveal>
                <Shot
                  src="/produits/siteops-planning.svg"
                  width={1100}
                  height={688}
                  alt="Capture réelle de DigiFind SiteOps : planning des prestations par site et par équipe, avec statuts (données d'exemple)"
                  caption="Planning — qui va où, quand, pour quoi."
                />
                <div className="mt-14">
                  <Shot
                    src="/produits/siteops-accueil.svg"
                    width={1100}
                    height={688}
                    alt="Capture réelle de la page d'accueil de DigiFind SiteOps : pilote sur invitation, demande d'accès et connexion"
                    caption="L'entrée du pilote — demande d'accès, puis validation."
                  />
                </div>
              </Reveal>
              <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-1">
                <Reveal delay={120}>
                  <Shot
                    phone
                    src="/produits/siteops-agent-mobile.svg"
                    width={420}
                    height={909}
                    alt="Capture réelle de DigiFind SiteOps sur le téléphone d'un agent : prestations du jour, horaires et avancement (données d'exemple)"
                    caption="L'agent voit sa journée."
                  />
                </Reveal>
                <Reveal delay={200}>
                  <Shot
                    phone
                    src="/produits/siteops-agent-prestation.svg"
                    width={420}
                    height={909}
                    alt="Capture réelle de DigiFind SiteOps sur mobile : pointage d'arrivée et checklist des tâches cochées une à une (données d'exemple)"
                    caption="Pointage, puis tâches cochées."
                  />
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ── Modules en visuel ── */}
        <ModuleTiles
          eyebrow="Les modules"
          title={<>Tout le terrain, <span className="signature text-[#116B53]">en tuiles.</span></>}
          items={[
            { icon: Building2, name: "Clients & contrats", desc: "Prestations promises, en GNF." },
            { icon: MapPin, name: "Sites", desc: "Chaque lieu, ses consignes." },
            { icon: Users, name: "Équipes", desc: "Agents et affectations." },
            { icon: CalendarCheck, name: "Planning", desc: "Les passages, avant le jour J." },
            { icon: ClipboardCheck, name: "Pointage", desc: "Arrivée et départ, horodatés." },
            { icon: ListChecks, name: "Checklists", desc: "Tâche par tâche, cochées." },
            { icon: Camera, name: "Photo de preuve", desc: "Compressée, même en connexion lente." },
            { icon: Star, name: "Qualité", desc: "Notée prestation par prestation." },
            { icon: FileText, name: "Rapports", desc: "Par site ou par client." },
            { icon: BadgeCheck, name: "Pilotage", desc: "Retards et alertes, vus." },
          ]}
        />

        {/* ── Parcours terrain ── */}
        <Journey
          eyebrow="Le parcours terrain"
          title={<>Cinq gestes, <span className="signature text-[#116B53]">dans l&apos;ordre.</span></>}
          steps={[
            { icon: CalendarCheck, avatar: "chef", title: "Planning", desc: "La prestation est assignée." },
            { icon: MapPin, avatar: "agente", title: "Pointage", desc: "L'agent arrive, il pointe." },
            { icon: ListChecks, title: "Checklist", desc: "Chaque tâche est cochée." },
            { icon: Camera, title: "Photo", desc: "La preuve, horodatée." },
            { icon: FileText, avatar: "dirigeante", title: "Rapport", desc: "Prêt pour le client." },
          ]}
        />

        {/* ── Parcours pilote, en bandeau court ── */}
        <section className="border-t border-[#092F29]/10 bg-[#E9EFEA] py-16" aria-label="Entrer dans le pilote">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal>
              <p className="eyebrow text-center">Entrer dans le pilote</p>
              <ol className="mt-10 grid gap-8 text-center sm:grid-cols-3">
                {[
                  { icon: Send, title: "1 · Demande", desc: "Dans l'application." },
                  { icon: BadgeCheck, title: "2 · Validation", desc: "DigiFind valide votre entreprise." },
                  { icon: KeyRound, title: "3 · Code d'accès", desc: "Votre compte entreprise s'ouvre." },
                ].map((s) => (
                  <li key={s.title} className="flex flex-col items-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#116B53] shadow-[0_24px_60px_-24px_rgba(9,47,41,.35)]" aria-hidden="true">
                      <s.icon className="h-8 w-8" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-4 text-lg">{s.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#4A5750]">{s.desc}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <PilotCta
          productName="DigiFind SiteOps"
          appUrl={appUrl}
          whatsappHref={pilotWhatsappHref(product)}
          avatars={["dirigeante", "chef", "agente", "agent"]}
          question="Vous gérez des équipes sur plusieurs sites ?"
        />

        <section className="py-14" aria-label="Autres produits">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 text-center sm:px-6">
            <Link href="/produits/msp" className="btn-tertiary">
              Découvrir DigiFind MSP <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/logiciels" className="btn-tertiary">
              Tous nos logiciels <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
