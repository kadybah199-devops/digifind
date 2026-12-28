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
  return <StatusBadge status="pilote" label="Pilote sur invitation" />;
}

export function PilotOpenBadge() {
  return (
    <span className="pilot-open-badge">
      <span className="dot" aria-hidden="true" />
      Pilote sur invitation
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
  appUrl?: string;
  shot?: string;
  shotAlt?: string;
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
    status: "pilote",
    pilotCta: "Demander l'accès pilote →",
    appUrl: "https://digifind-msp.vercel.app",
    shot: "/produits/msp-tableau-de-bord.svg",
    shotAlt: "Capture réelle de DigiFind MSP : vue d'ensemble, contrats, interventions, rentabilité (données d'exemple)",
    contactSubject: "Demande d'accès pilote DigiFind MSP",
    whatsappText:
      "Bonjour DigiFind, je souhaite demander l'accès pilote à DigiFind MSP. Voici mon activité et mon besoin : ",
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
    status: "pilote",
    pilotCta: "Demander l'accès pilote →",
    appUrl: "https://digifind-siteops.vercel.app",
    shot: "/produits/siteops-tableau-de-bord.svg",
    shotAlt: "Capture réelle de DigiFind SiteOps : prestations du jour, sites actifs, alertes qualité (données d'exemple)",
    contactSubject: "Demande d'accès pilote DigiFind SiteOps",
    whatsappText:
      "Bonjour DigiFind, je souhaite demander l'accès pilote à DigiFind SiteOps. Voici mon activité et mon besoin : ",
  },
  {
    slug: "schoolia",
    name: "Schoolia",
    sector: "Écoles privées",
    problem:
      "Frais suivis au cahier, retards découverts trop tard, reçus contestés et parents qui appellent pour savoir où en est leur enfant.",
    promise:
      "L’école gérée, les parents connectés : frais, reçus vérifiables, bulletins et messages.",
    summary:
      "La gestion complète de l’école privée : élèves, classes, frais et encaissements, reçus avec QR de vérification, bulletins, espace parents et messagerie avec les professeurs.",
    status: "disponible",
    pilotCta: "Demander votre accès →",
    appUrl: "https://schoolia-two.vercel.app",
    shot: "/produits/schoolia-apercu.svg",
    shotAlt: "Captures réelles de Schoolia : tableau de bord de l’école, reçu avec QR et espace parents (données d'exemple)",
    contactSubject: "Demande d'accès Schoolia",
    whatsappText:
      "Bonjour DigiFind, je souhaite demander l'accès à Schoolia pour mon école. Voici mon établissement et mon besoin : ",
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
        {product.status === "disponible" ? (
          <StatusBadge status="disponible" label="Disponible maintenant" />
        ) : product.appUrl ? (
          <PilotBadge />
        ) : (
          <StatusBadge status={product.status} label="Pilote · Premiers conducteurs en recrutement" />
        )}
      </div>
      {product.shot && (
        <figure className="mt-6 overflow-hidden rounded-[1.4rem] border border-[#092F29]/10">
          <img src={product.shot} width="1100" height="688" loading="lazy" decoding="async" alt={product.shotAlt ?? ""} className="block h-auto w-full" />
        </figure>
      )}
      <p className="eyebrow mt-6">{product.sector}</p>
      <h3 className="mt-2 text-2xl">{product.name}</h3>
      <p className="mt-3 leading-7 text-[#4A5750]">
        <strong className="text-[#092F29]">Problème :</strong> {product.problem}
      </p>
      <p className="mt-3 leading-7 text-[#4A5750]">
        <strong className="text-[#092F29]">Promesse :</strong> {product.promise}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
        {product.appUrl ? (
          <a href={product.appUrl} target="_blank" rel="noreferrer" className="btn-tertiary">
            {product.pilotCta}
          </a>
        ) : (
          <Link href={pilotContactHref(product)} className="btn-tertiary">
            {product.pilotCta}
          </Link>
        )}
        <Link href={`/produits/${product.slug}`} className="btn-tertiary">
          Découvrir le produit <span className="btn-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

/* Schéma d'interface sobre, explicitement étiqueté MAQUETTE :
   démonstration de méthode, pas une capture d'écran. */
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
        Maquette de démonstration — ceci n&apos;est pas une capture d&apos;écran.
      </figcaption>
    </figure>
  );
}
