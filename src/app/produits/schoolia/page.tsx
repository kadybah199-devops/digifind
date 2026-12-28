import Link from "next/link";
import {
  BadgeCheck,
  Bell,
  BookOpen,
  FileText,
  GraduationCap,
  KeyRound,
  MessageCircle,
  Monitor,
  QrCode,
  Receipt,
  School,
  Send,
  Smartphone,
  Tablet,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/interactive/reveal";
import { StatusBadge, pilotWhatsappHref, products } from "@/components/products";
import { Audience, AvatarRow, Journey, ModuleTiles, Shot } from "@/components/product-space";

export const metadata = {
  title: "Schoolia — Gestion d’école et espace parents",
  description:
    "Schoolia, disponible maintenant : élèves, classes, frais et encaissements, reçus avec QR de vérification, bulletins, espace parents et messagerie avec les professeurs. Sur ordinateur, tablette et téléphone. Essai gratuit 7 jours, sans engagement. Ensuite 30 000 GNF par mois.",
};

const product = products.find((p) => p.slug === "schoolia")!;
const appUrl = "https://schoolia-two.vercel.app";

export default function SchooliaPage() {
  return (
    <>
      <Header />
      <main>
        {/* ── Hero : l'application réelle, en grand ── */}
        <section className="overflow-hidden border-b border-[#092F29]/10 bg-[#F8F8F5]">
          <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.25fr]">
              <div className="animate-digifind-rise">
                <div className="flex flex-wrap items-center gap-4">
                  <StatusBadge status="disponible" label="Disponible maintenant" />
                  <p className="eyebrow">Écoles privées</p>
                </div>
                <h1 className="page-hero-title mt-6">
                  Schoolia <span className="signature text-[#116B53]">— l’école connectée à ses familles.</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-[#37443C]">
                  Frais, reçus vérifiables, bulletins, parents connectés. En un coup d&apos;œil, sur ordinateur, tablette et téléphone.
                </p>
                <AvatarRow variants={["dirigeante", "cliente", "chef", "dirigeant"]} className="mt-8" />
                <div className="mt-9 flex flex-wrap gap-4">
                  <a href={appUrl} target="_blank" rel="noreferrer" className="btn-primary">
                    Demander votre accès
                  </a>
                  <a href={pilotWhatsappHref(product)} target="_blank" rel="noreferrer" className="btn-secondary">
                    WhatsApp +224 610 00 75 61
                  </a>
                </div>
                <p className="mt-6 max-w-xl rounded-2xl border border-[#116B53]/25 bg-white px-5 py-4 text-base font-semibold leading-7 text-[#092F29]">
                  Essai gratuit 7 jours, sans engagement. Ensuite 30&nbsp;000 GNF par mois.
                </p>
              </div>
              <Reveal delay={150}>
                <Shot
                  src="/produits/schoolia-apercu.svg"
                  width={1100}
                  height={764}
                  eager
                  alt="Captures réelles de Schoolia : tableau de bord de l’école, reçu avec QR de vérification et espace parents (données d'exemple)"
                  caption="L'application réelle — école, reçu QR, parents. Données d'exemple."
                />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Pour qui ── */}
        <Audience
          eyebrow="Pour qui"
          title={<>Trois regards, <span className="signature text-[#116B53]">une seule école.</span></>}
          items={[
            { avatar: "dirigeante", role: "La direction", desc: "Attendu, encaissé, reste : les frais sous contrôle." },
            { avatar: "cliente", role: "Les parents", desc: "Leur enfant, ses frais, son bulletin, en direct." },
            { avatar: "chef", role: "Les professeurs", desc: "Notes, bulletins et messages aux familles." },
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

            <div className="mt-16 grid items-start gap-12 sm:grid-cols-2 lg:grid-cols-4">
              <Reveal>
                <Shot
                  phone
                  src="/produits/schoolia-ecole.svg"
                  width={390}
                  height={844}
                  alt="Capture réelle de Schoolia côté école : frais attendus, encaissés et reste, retards par classe (données d'exemple)"
                  caption="Côté école — qui doit encore payer, vu."
                />
              </Reveal>
              <Reveal delay={100}>
                <Shot
                  phone
                  src="/produits/schoolia-recu-qr.svg"
                  width={390}
                  height={844}
                  alt="Capture réelle de Schoolia : reçu numéroté avec code QR de vérification (données d'exemple)"
                  caption="Chaque reçu porte son QR de vérité."
                />
              </Reveal>
              <Reveal delay={200}>
                <Shot
                  phone
                  src="/produits/schoolia-bulletin-parent.svg"
                  width={390}
                  height={844}
                  alt="Capture réelle de Schoolia côté parent : bulletin de l’enfant avec notes et moyenne (données d'exemple)"
                  caption="Le bulletin, chez le parent concerné."
                />
              </Reveal>
              <Reveal delay={300}>
                <Shot
                  phone
                  src="/produits/schoolia-parent-professeur.svg"
                  width={390}
                  height={844}
                  alt="Capture réelle de Schoolia : discussion entre un parent et le professeur de son enfant (données d'exemple)"
                  caption="Parent ↔ professeur, sans passer par la cour."
                />
              </Reveal>
            </div>

            <div className="mt-20 grid items-start gap-12 sm:grid-cols-2">
              <Reveal>
                <Shot
                  phone
                  src="/produits/schoolia-parent-enfants.svg"
                  width={390}
                  height={844}
                  alt="Capture réelle de Schoolia : espace parents, uniquement leurs enfants, frais payés et reste (données d'exemple)"
                  caption="Chaque parent ne voit que ses enfants."
                />
              </Reveal>
              <Reveal delay={120}>
                <Shot
                  phone
                  src="/produits/schoolia-verification.svg"
                  width={390}
                  height={844}
                  alt="Capture réelle de Schoolia : page de vérification d’un reçu scanné, reçu authentique confirmé (données d'exemple)"
                  caption="QR scanné : reçu authentique, ou rejeté."
                />
              </Reveal>
            </div>
          </div>
        </section>


        {/* ── Multi-appareils : vraies captures ordinateur / tablette / téléphone ── */}
        <section className="py-20 sm:py-24" aria-label="Sur ordinateur, tablette et téléphone">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="eyebrow text-center">Tous vos écrans</p>
              <h2 className="mx-auto mt-5 max-w-3xl text-center text-3xl sm:text-4xl">
                Sur ordinateur, tablette et téléphone.{" "}
                <span className="signature text-[#116B53]">Pas seulement sur le téléphone.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-center leading-8 text-[#37443C]">
                La direction au bureau, le secrétariat sur tablette, les parents sur leur téléphone :
                la même école, les mêmes chiffres, partout.
              </p>
            </Reveal>
            <div className="mt-16 grid items-end gap-12 lg:grid-cols-[1.7fr_1fr_0.72fr]">
              <Reveal>
                <figure>
                  <div className="overflow-hidden rounded-[1.75rem] border border-[#092F29]/10 bg-white shadow-[0_36px_80px_-28px_rgba(9,47,41,.45)]">
                    <div className="flex items-center gap-2 border-b border-[#092F29]/8 bg-[#F8F8F5] px-5 py-3" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#C78C5B]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#116B53]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#092F29]/25" />
                      <span className="coord ml-3 text-[#4A5750]">Capture réelle · données d&apos;exemple</span>
                    </div>
                    <img src="/produits/schoolia-ordinateur.svg" width={1200} height={750} loading="lazy" decoding="async"
                      alt="Capture réelle de Schoolia sur ordinateur : tableau de bord de l’école en grand écran, essai gratuit affiché (données d'exemple)"
                      className="block h-auto w-full" />
                  </div>
                  <figcaption className="photo-caption mt-4 flex items-center justify-center gap-2 text-center">
                    <Monitor className="h-4 w-4 text-[#116B53]" aria-hidden="true" /> Ordinateur — la direction voit tout, en grand.
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={120}>
                <figure>
                  <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-[2rem] border-[10px] border-[#092F29] bg-white shadow-[0_36px_80px_-28px_rgba(9,47,41,.5)]">
                    <img src="/produits/schoolia-tablette.svg" width={700} height={933} loading="lazy" decoding="async"
                      alt="Capture réelle de Schoolia sur tablette : frais encaissés, retards par classe en deux colonnes (données d'exemple)"
                      className="block h-auto w-full" />
                  </div>
                  <figcaption className="photo-caption mt-4 flex items-center justify-center gap-2 text-center">
                    <Tablet className="h-4 w-4 text-[#116B53]" aria-hidden="true" /> Tablette — au secrétariat, à l&apos;aise.
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={240}>
                <figure>
                  <div className="mx-auto w-full max-w-[230px] overflow-hidden rounded-[2rem] border-[6px] border-[#092F29] bg-white shadow-[0_36px_80px_-28px_rgba(9,47,41,.5)]">
                    <img src="/produits/schoolia-telephone.svg" width={520} height={1125} loading="lazy" decoding="async"
                      alt="Capture réelle de Schoolia sur téléphone : tableau de bord mobile de l’école (données d'exemple)"
                      className="block h-auto w-full" />
                  </div>
                  <figcaption className="photo-caption mt-4 flex items-center justify-center gap-2 text-center">
                    <Smartphone className="h-4 w-4 text-[#116B53]" aria-hidden="true" /> Téléphone — dans la poche, partout.
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Modules en visuel ── */}
        <ModuleTiles
          eyebrow="Les modules"
          title={<>Toute l’école, <span className="signature text-[#116B53]">en tuiles.</span></>}
          items={[
            { icon: Users, name: "Élèves", desc: "Chaque élève, sa classe, son parent." },
            { icon: School, name: "Classes & frais", desc: "Frais par classe, tranches datées." },
            { icon: Wallet, name: "Encaissements", desc: "Partiels acceptés, reste toujours juste." },
            { icon: QrCode, name: "Reçus QR", desc: "Numérotés, vérifiables, infalsifiables." },
            { icon: Bell, name: "Retards & relances", desc: "Par classe, relance WhatsApp préparée." },
            { icon: GraduationCap, name: "Bulletins", desc: "Notes, moyenne, au parent concerné." },
            { icon: BookOpen, name: "Espace parents", desc: "Frais, évolution, annonces, en direct." },
            { icon: MessageCircle, name: "Messagerie", desc: "Parents, école et professeurs." },
            { icon: Send, name: "Annonces", desc: "L’école parle à toutes les familles." },
            { icon: FileText, name: "Dépenses & exports", desc: "Caisse du jour, CSV, sauvegarde." },
          ]}
        />

        {/* ── Parcours d'accès ── */}
        <Journey
          eyebrow="Le parcours"
          title={<>Cinq pas, <span className="signature text-[#116B53]">dans l&apos;ordre.</span></>}
          steps={[
            { icon: Send, avatar: "dirigeante", title: "Essai gratuit 7 jours", desc: "Sans engagement, accès complet." },
            { icon: KeyRound, title: "Votre école créée", desc: "Téléphone et code secret, c'est parti." },
            { icon: School, title: "Classes et élèves", desc: "Frais par classe, parents rattachés." },
            { icon: Receipt, title: "Encaissements", desc: "Reçus QR, retards et relances." },
            { icon: TrendingUp, avatar: "cliente", title: "Parents connectés", desc: "Bulletins, messages, annonces." },
          ]}
        />

        {/* ── Bandeau accès ── */}
        <section className="bg-[#092F29] py-20 sm:py-24" aria-label="Accès Schoolia">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <Reveal>
              <div className="flex justify-center">
                <AvatarRow variants={["dirigeante", "cliente", "chef", "dirigeant"]} />
              </div>
              <div className="mt-8 flex justify-center">
                <StatusBadge status="disponible" label="Disponible maintenant" />
              </div>
              <h2 className="mx-auto mt-6 max-w-2xl text-3xl !text-[#F8F8F5] sm:text-4xl">
                Vous dirigez une école privée ?
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-8 text-[#D9A97E]">
                Essai gratuit 7 jours, sans engagement. Ensuite 30&nbsp;000 GNF par mois.
                Ouvrez Schoolia, créez votre école et voyez vos frais, vos reçus et vos parents au même endroit,
                sur ordinateur, tablette et téléphone.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a href={appUrl} target="_blank" rel="noreferrer" className="btn-on-dark">
                  Demander votre accès
                </a>
                <a href={pilotWhatsappHref(product)} target="_blank" rel="noreferrer" className="btn-secondary">
                  WhatsApp +224 610 00 75 61
                </a>
              </div>
              <p className="mt-6 flex items-center justify-center gap-2 text-sm text-[#C9D8CE]">
                <BadgeCheck className="h-4 w-4 text-[#C78C5B]" aria-hidden="true" />
                Application réelle, captures réelles — données d&apos;exemple étiquetées.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="py-14" aria-label="Autres produits">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 text-center sm:px-6">
            <Link href="/produits/msp" className="btn-tertiary">
              Découvrir DigiFind MSP <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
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
