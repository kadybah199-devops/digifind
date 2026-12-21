import Link from "next/link";

export type ProductStatus = "disponible" | "pilote" | "developpement" | "prochainement";

const statusLabels: Record<ProductStatus, string> = {
  disponible: "Disponible",
  pilote: "Pilote",
  developpement: "En développement",
  prochainement: "Prochainement",
};

export function StatusBadge({ status, label }: { status: ProductStatus; label?: string }) {
  return (
    <span className={`status-badge status-${status}`}>
      <span className="dot" aria-hidden="true" />
      {label ?? statusLabels[status]}
    </span>
  );
}

export function PilotBadge() {
  return <StatusBadge status="developpement" label="En développement · Programme pilote ouvert" />;
}

export function PilotOpenBadge() {
  return (
    <span className="pilot-open-badge">
      <span className="dot" aria-hidden="true" />
      Programme pilote ouvert
    </span>
  );
}

export type Product = {
  slug: string;
  name: string;
  sector: string;
  problem: string;
  promise: string;
  summary: string;
  status: ProductStatus;
  pilotCta: string;
  contactSubject: string;
  whatsappText: string;
};

export const products: Product[] = [
  {
    slug: "msp",
    name: "DigiFind MSP",
    sector: "Prestataires informatiques",
    problem:
      "Contrats de maintenance, parc matériel, heures incluses ou facturables : le suivi manuel masque la rentabilité réelle de chaque client.",
    promise:
      "Contrats, interventions, équipements : ce qui est rentable, en un coup d’œil.",
    summary:
      "La plateforme de gestion commerciale et opérationnelle des prestataires informatiques : contrats, parc client, demandes d'assistance, maintenance préventive et pilotage par client.",
    status: "developpement",
    pilotCta: "Rejoindre le pilote MSP →",
    contactSubject: "Candidature au programme pilote DigiFind MSP",
    whatsappText:
      "Bonjour DigiFind, je souhaite rejoindre le programme pilote DigiFind MSP. Voici mon activité et mon besoin : ",
  },
  {
    slug: "siteops",
    name: "DigiFind SiteOps",
    sector: "Services multisites",
    problem:
      "Équipes dispersées sur plusieurs sites, rondes ou contrôles non tracés : difficile de vérifier qui a fait quoi et quand.",
    promise:
      "L'exécution terrain, site par site, avec preuves.",
    summary:
      "La gestion des équipes, des sites et des prestations réalisées sur le terrain : planning, checklists, preuves d'exécution et rapports pour vos clients.",
    status: "developpement",
    pilotCta: "Rejoindre le pilote SiteOps →",
    contactSubject: "Candidature au programme pilote DigiFind SiteOps",
    whatsappText:
      "Bonjour DigiFind, je souhaite rejoindre le programme pilote DigiFind SiteOps. Voici mon activité et mon besoin : ",
  },
  {
    slug: "yaaden",
    name: "Yaaden",
    sector: "Covoiturage en Guinée",
    problem:
      "Aux heures de pointe à Conakry, trouver une voiture relève de la course : longues attentes au bord de la route, trajets incertains et conducteurs inconnus.",
    promise:
      "Votre place réservée. Conducteur vérifié, plaque affichée.",
    summary:
      "Le service de covoiturage de DigiFind en Guinée : réservation de places à Conakry et entre les villes, conducteurs vérifiés avant publication, paiement en espèces ou Orange Money. L'application fonctionne, les premiers conducteurs sont en recrutement.",
    status: "pilote",
    pilotCta: "Devenir conducteur pilote →",
    contactSubject: "Devenir conducteur pilote Yaaden",
    whatsappText:
      "Bonjour, je souhaite devenir conducteur pilote Yaaden. Voici mon trajet habituel : ",
  },
];

export function pilotContactHref(product: Product) {
  return `/contact?objet=${encodeURIComponent(product.contactSubject)}&service=${encodeURIComponent("Programme pilote")}`;
}

export function pilotWhatsappHref(product: Product) {
  return `https://wa.me/224610007561?text=${encodeURIComponent(product.whatsappText)}`;
}

export function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article className="card card-hover flex h-full flex-col p-7 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className="num-copper text-3xl" aria-hidden="true">
          0{index + 1}
        </span>
        {product.status === "developpement" ? (
          <PilotBadge />
        ) : (
          <StatusBadge status={product.status} label="Pilote · Premiers conducteurs en recrutement" />
        )}
      </div>
      <p className="eyebrow mt-6">{product.sector}</p>
      <h3 className="mt-2 text-2xl">{product.name}</h3>
      <p className="mt-3 leading-7 text-[#4A5750]">
        <strong className="text-[#092F29]">Problème :</strong> {product.problem}
      </p>
      <p className="mt-3 leading-7 text-[#4A5750]">
        <strong className="text-[#092F29]">Promesse :</strong> {product.promise}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
        <Link href={pilotContactHref(product)} className="btn-tertiary">
          {product.pilotCta}
        </Link>
        <Link href={`/produits/${product.slug}`} className="btn-tertiary">
          Découvrir le produit <span className="btn-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

/* Schéma d'interface sobre, explicitement étiqueté MAQUETTE :
   ce n'est pas une capture du produit, qui est en développement. */
export function ProductMockup({ title, rows }: { title: string; rows: { label: string; state: string }[] }) {
  return (
    <figure className="card overflow-hidden" aria-label={`Maquette d'interface ${title}`}>
      <div className="flex items-center justify-between gap-3 border-b border-[#DCE5DE] bg-[#F8F8F5] px-5 py-3">
        <span className="font-ui text-sm font-bold text-[#092F29]">{title}</span>
        <span className="maquette-tag">Maquette</span>
      </div>
      <div className="space-y-3 px-5 py-5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 rounded-lg border border-[#DCE5DE] bg-white px-4 py-3">
            <span className="font-ui text-sm font-medium text-[#202A26]">{row.label}</span>
            <span className="font-ui shrink-0 text-xs font-bold uppercase tracking-wide text-[#116B53]">{row.state}</span>
          </div>
        ))}
      </div>
      <figcaption className="border-t border-[#DCE5DE] px-5 py-3 text-sm italic text-[#4A5750]">
        Maquette de conception — le produit est en développement, ceci n&apos;est pas une capture d&apos;écran.
      </figcaption>
    </figure>
  );
}

/* Ce que reçoit une organisation qui rejoint un pilote.
   Volontairement sans promesse de gratuité, de durée ni
   d'engagement : ces conditions sont présentées avant candidature. */
export function PilotInfo({ productName }: { productName: string }) {
  return (
    <section className="bg-[#E9EFEA] py-20" aria-labelledby="pilote-info">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow">Programme pilote</p>
        <h2 id="pilote-info" className="mt-5 max-w-2xl text-3xl sm:text-4xl">
          Ce que reçoit une organisation qui rejoint le pilote {productName}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Accès en avant-première",
              text: "Vous utilisez le logiciel pendant sa conception, sur vos cas réels, avant son ouverture commerciale.",
            },
            {
              title: "Accompagnement direct",
              text: "L'équipe DigiFind vous accompagne directement : paramétrage, prise en main, ajustements à votre métier.",
            },
            {
              title: "Votre retour façonne le produit",
              text: "Vos retours d'expérience sont recueillis et orientent les priorités de développement.",
            },
          ].map((item) => (
            <article key={item.title} className="card service-card h-full p-7">
              <h3 className="text-xl">{item.title}</h3>
              <p className="mt-3 leading-7 text-[#37443C]">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl leading-8 text-[#37443C]">
          Les conditions du pilote — durée, éventuelle participation, engagement — vous sont
          présentées en toute transparence avant toute candidature. Aucun engagement caché.
        </p>
      </div>
    </section>
  );
}
