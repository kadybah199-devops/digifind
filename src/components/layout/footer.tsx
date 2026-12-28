import Link from "next/link";

const columns = [
  {
    title: "Navigation",
    links: [
      { label: "Accueil", href: "/" },
      { label: "Nos réalisations", href: "/realisations" },
      { label: "À propos", href: "/a-propos" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Expertises",
    links: [
      { label: "Conseil en transformation", href: "/expertises" },
      { label: "Diagnostic et audit", href: "/expertises" },
      { label: "Automatisation et IA", href: "/expertises" },
      { label: "Formation", href: "/expertises" },
    ],
  },
  {
    title: "Logiciels",
    links: [
      { label: "DigiFind MSP", href: "/produits/msp" },
      { label: "DigiFind SiteOps", href: "/produits/siteops" },
      { label: "Schoolia", href: "/produits/schoolia" },
      { label: "Yaaden", href: "/produits/yaaden" },
      { label: "Tous nos logiciels", href: "/logiciels" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Parlons de votre projet", href: "/contact" },
      { label: "Demander un devis", href: "/contact?objet=Demande%20de%20devis" },
      { label: "Prendre rendez-vous", href: "/contact?objet=Prise%20de%20rendez-vous" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="carto-grid-dark bg-[#092F29] text-[#E9EFEA]">
      <div className="mx-auto max-w-[1400px] px-4 pt-16 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-start justify-between gap-8 border-b border-[#F8F8F5]/20 pb-12">
          <img src="/digifind-logo-ivoire.svg" alt="DigiFind" className="h-16 w-16" />
          <p className="signature max-w-xl text-3xl leading-tight text-[#F8F8F5] sm:text-4xl">
            « La technologie au service de <span className="text-[#C78C5B]">votre métier</span>. »
          </p>
          <p className="coord text-[#C9D8CE]">
            Conakry, Guinée
            <br />
            9.6412° N — 13.5784° O
          </p>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#C9D8CE]">
              Conseil et ingénierie numérique, en Guinée et en Afrique de l’Ouest.
            </p>
            <p className="coord mt-6">
              WhatsApp{" "}
              <a className="font-semibold text-white hover:text-[#C78C5B]" href="https://wa.me/224610007561" target="_blank" rel="noopener noreferrer">
                +224 610 00 75 61
              </a>
            </p>
            <p className="coord mt-3">
              <a className="hover:text-[#C78C5B]" href="https://www.linkedin.com/company/digifind-africa/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              {"  /  "}
              <a className="hover:text-[#C78C5B]" href="https://www.facebook.com/profile.php?id=61560355477728" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </p>
          </div>

          {columns.map((col, i) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="coord font-semibold text-[#C78C5B]">
                <span aria-hidden="true">0{i + 1} — </span>
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label + link.href}>
                    <Link href={link.href} className="text-[15px] text-[#E9EFEA] transition hover:text-white hover:underline hover:decoration-[#C78C5B] hover:decoration-2 hover:underline-offset-4">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="coord flex flex-col gap-3 border-t border-[#F8F8F5]/20 py-6 text-[#C9D8CE] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 DigiFind — Conakry, Guinée</p>
          <p className="flex gap-6">
            <Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-white">Confidentialité</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
