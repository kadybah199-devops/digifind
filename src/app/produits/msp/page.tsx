import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  FileText,
  Headphones,
  KeyRound,
  Monitor,
  Receipt,
  Send,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/interactive/reveal";
import { PilotBadge, pilotWhatsappHref, products } from "@/components/products";
import { Audience, AvatarRow, Journey, ModuleTiles, PilotCta, Shot } from "@/components/product-space";

export const metadata = {
  title: "DigiFind MSP — Contrats et interventions des prestataires informatiques",
  description:
    "DigiFind MSP, en pilote sur invitation : contrats clients, parc, interventions, maintenance et rentabilité par client, en GNF. Captures réelles de l'application.",
};

const product = products[0];
const appUrl = "https://digifind-msp.vercel.app";

export default function MspPage() {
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
                  <p className="eyebrow">Prestataires informatiques</p>
                </div>
                <h1 className="page-hero-title mt-6">
                  DigiFind MSP <span className="signature text-[#116B53]">— vos contrats, sous contrôle.</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-[#37443C]">
                  Contrats, parc, interventions, rentabilité. En GNF, en un coup d&apos;œil.
                </p>
                <AvatarRow variants={["dirigeant", "technicienne", "technicien", "cliente"]} className="mt-8" />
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
                  src="/produits/msp-tableau-de-bord.svg"
                  width={1100}
                  height={764}
                  eager
                  alt="Capture réelle de DigiFind MSP : vue d'ensemble avec contrats actifs, interventions ouvertes, maintenances dues et montants en GNF (données d'exemple)"
                  caption="L'application réelle — vue d'ensemble. Données d'exemple."
                />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Pour qui ── */}
        <Audience
          eyebrow="Pour qui"
          title={<>Trois métiers, <span className="signature text-[#116B53]">un seul écran.</span></>}
          items={[
            { avatar: "dirigeant", role: "Le dirigeant", desc: "Quels contrats gagnent, lesquels perdent." },
            { avatar: "technicien", role: "Le technicien", desc: "Ses interventions, incluses ou facturables." },
            { avatar: "cliente", role: "Le client", desc: "Un rapport clair, prêt à lire." },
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

            <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
              <Reveal>
                <Shot
                  src="/produits/msp-interventions.svg"
                  width={1100}
                  height={764}
                  alt="Capture réelle de DigiFind MSP : liste des interventions, incluses ou facturables, avec statuts (données d'exemple)"
                  caption="Interventions — incluse ou facturable, tranché."
                />
              </Reveal>
              <Reveal delay={120}>
                <Shot
                  src="/produits/msp-rentabilite.svg"
                  width={1100}
                  height={764}
                  alt="Capture réelle de DigiFind MSP : rentabilité par client, contrats, facturable, temps et marge estimée en GNF (données d'exemple)"
                  caption="Rentabilité — client par client, en GNF."
                />
              </Reveal>
            </div>

            <div className="mt-20 grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
              <Reveal>
                <Shot
                  src="/produits/msp-accueil.svg"
                  width={1100}
                  height={764}
                  alt="Capture réelle de la page d'accueil de DigiFind MSP : pilote sur invitation, demande d'accès et connexion"
                  caption="L'entrée du pilote — demande d'accès, puis validation."
                />
              </Reveal>
              <Reveal delay={120}>
                <Shot
                  phone
                  src="/produits/msp-mobile.svg"
                  width={390}
                  height={844}
                  alt="Capture réelle de DigiFind MSP sur mobile : vue d'ensemble, contrats actifs et interventions ouvertes (données d'exemple)"
                  caption="Sur le téléphone du technicien, aussi."
                />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Modules en visuel ── */}
        <ModuleTiles
          eyebrow="Les modules"
          title={<>Tout le métier, <span className="signature text-[#116B53]">en tuiles.</span></>}
          items={[
            { icon: Building2, name: "Clients", desc: "Chaque entreprise, son dossier." },
            { icon: FileText, name: "Contrats", desc: "Actifs, échéances, engagements." },
            { icon: Monitor, name: "Parc", desc: "Équipements couverts, par client." },
            { icon: Headphones, name: "Interventions", desc: "Incluses ou facturables." },
            { icon: Wrench, name: "Maintenance", desc: "Préventive, jamais oubliée." },
            { icon: Receipt, name: "Devis & factures", desc: "Ce qui sort du contrat, chiffré." },
            { icon: TrendingUp, name: "Rentabilité", desc: "La marge, client par client." },
            { icon: CalendarCheck, name: "Rapports", desc: "Prêts à envoyer au client." },
            { icon: Users, name: "Équipe", desc: "Techniciens et affectations." },
            { icon: BadgeCheck, name: "Pilotage", desc: "Renouvellements à venir, vus." },
          ]}
        />

        {/* ── Parcours pilote ── */}
        <Journey
          eyebrow="Le parcours"
          title={<>Cinq pas, <span className="signature text-[#116B53]">dans l&apos;ordre.</span></>}
          steps={[
            { icon: Send, avatar: "dirigeant", title: "Demande pilote", desc: "Dans l'application, en quelques lignes." },
            { icon: BadgeCheck, title: "Validation", desc: "DigiFind valide votre entreprise." },
            { icon: KeyRound, title: "Code d'accès", desc: "Un code, votre compte entreprise." },
            { icon: Headphones, avatar: "technicienne", title: "Travail quotidien", desc: "Contrats et interventions, chaque jour." },
            { icon: TrendingUp, title: "Rapports", desc: "Rentabilité et rapports clients." },
          ]}
        />

        <PilotCta
          productName="DigiFind MSP"
          appUrl={appUrl}
          whatsappHref={pilotWhatsappHref(product)}
          avatars={["dirigeant", "technicienne", "technicien", "cliente"]}
          question="Vous gérez des contrats de maintenance ?"
        />

        <section className="py-14" aria-label="Autres produits">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 text-center sm:px-6">
            <Link href="/produits/siteops" className="btn-tertiary">
              Découvrir DigiFind SiteOps <span className="btn-arrow" aria-hidden="true">→</span>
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
