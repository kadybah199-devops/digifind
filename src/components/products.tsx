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
      "Centralisez vos contrats, interventions et équipements pour savoir exactement ce qui est rentable.",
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
      "Suivez l'exécution terrain site par site avec des preuves d'intervention claires, même en mobilité.",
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
      "Réservez votre place avant de partir, avec un conducteur vérifié et sa plaque affichée.",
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
      <p className="mt-3 leading-7 text-[#4C5A54]">
        <strong className="text-[#073F35]">Problème :</strong> {product.problem}
      </p>
      <p className="mt-3 leading-7 text-[#4C5A54]">
        <strong className="text-[#073F35]">Promesse :</strong> {product.promise}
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
      <div className="flex items-center justify-between gap-3 border-b border-[#E0D8C4] bg-[#FBF9F3] px-5 py-3">
        <span className="font-ui text-sm font-bold text-[#073F35]">{title}</span>
        <span className="maquette-tag">Maquette</span>
      </div>
      <div className="space-y-3 px-5 py-5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 rounded-lg border border-[#E0D8C4] bg-white px-4 py-3">
            <span className="font-ui text-sm font-medium text-[#202C29]">{row.label}</span>
            <span className="font-ui shrink-0 text-xs font-bold uppercase tracking-wide text-[#087F68]">{row.state}</span>
          </div>
        ))}
      </div>
      <figcaption className="border-t border-[#E0D8C4] px-5 py-3 text-sm italic text-[#4C5A54]">
        Maquette de conception — le produit est en développement, ceci n&apos;est pas une capture d&apos;écran.
      </figcaption>
    </figure>
  );
}
