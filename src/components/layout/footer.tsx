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
      { label: "Yaaden", href: "/produits/yaaden" },
      { label: "Tous nos logiciels", href: "/logiciels" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { label: "Guides et articles", href: "/ressources" },
      { label: "Demander un devis", href: "/devis" },
      { label: "Prendre rendez-vous", href: "/rendez-vous" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#092F29] text-[#E9EFEA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <img src="/digifind-logo-ivoire.svg" alt="DigiFind" className="h-12 w-12" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#C9D8CE]">
              Cabinet de conseil et d’intégration spécialisé dans la transformation
              numérique des entreprises et des organisations, en Guinée et en
              Afrique de l’Ouest.
            </p>
            <p className="signature mt-4 text-[#C78C5B]">« La technologie au service de votre métier. »</p>
            <div className="mt-6 space-y-1.5 text-[15px]">
              <p>
                WhatsApp :{" "}
                <a className="font-semibold text-white hover:text-[#C78C5B]" href="https://wa.me/224610007561" target="_blank" rel="noopener noreferrer">
                  +224 610 00 75 61
                </a>
              </p>
              <p>
                <a className="hover:text-[#C78C5B]" href="https://www.linkedin.com/company/digifind-africa/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                {" · "}
                <a className="hover:text-[#C78C5B]" href="https://www.facebook.com/profile.php?id=61560355477728" target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </p>
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-ui text-sm font-semibold uppercase tracking-wider text-[#C78C5B]">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label + link.href}>
                    <Link href={link.href} className="text-[15px] text-[#E9EFEA] transition hover:text-white hover:underline hover:decoration-[#C78C5B] hover:underline-offset-4">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-[#C9D8CE] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 DigiFind — Conakry, Guinée.</p>
          <p className="flex gap-5">
            <Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-white">Politique de confidentialité</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
