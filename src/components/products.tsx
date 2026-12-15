import Link from "next/link";

export type ProductStatus = "disponible" | "pilote" | "developpement" | "prochainement";

const statusLabels: Record<ProductStatus, string> = {
  disponible: "Disponible",
  pilote: "Pilote",
  developpement: "En développement",
  prochainement: "Prochainement",
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span className={`status-badge status-${status}`}>
      <span className="dot" aria-hidden="true" />
      {statusLabels[status]}
    </span>
  );
}

export type Product = {
  slug: string;
  name: string;
  sector: string;
  problem: string;
  summary: string;
  status: ProductStatus;
};

export const products: Product[] = [
  {
    slug: "msp",
    name: "DigiFind MSP",
    sector: "Prestataires informatiques",
    problem:
      "Contrats clients, équipements couverts, interventions incluses ou facturables, maintenance préventive : tout est suivi à la main, et la rentabilité de chaque contrat reste invisible.",
    summary:
      "La plateforme de gestion commerciale et opérationnelle des prestataires informatiques : contrats, parc client, demandes d'assistance, maintenance préventive et pilotage par client.",
    status: "developpement",
  },
  {
    slug: "siteops",
    name: "DigiFind SiteOps",
    sector: "Services multisites",
    problem:
      "Équipes réparties sur plusieurs sites, prestations à prouver, contrôles oubliés : le dirigeant ne sait pas ce qui a réellement été fait, par qui, ni quand.",
    summary:
      "La gestion des équipes, des sites et des prestations réalisées sur le terrain : planning, checklists, preuves d'exécution et rapports pour vos clients.",
    status: "developpement",
  },
];

export function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article className="card card-hover flex h-full flex-col p-7 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className="num-copper text-3xl" aria-hidden="true">
          0{index + 1}
        </span>
        <StatusBadge status={product.status} />
      </div>
      <p className="eyebrow mt-6">{product.sector}</p>
      <h3 className="mt-2 text-2xl">{product.name}</h3>
      <p className="mt-3 leading-7 text-[#4C5A54]">{product.problem}</p>
      <div className="mt-auto pt-7">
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
