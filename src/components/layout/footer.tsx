import Link from "next/link";

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M12 2.1a9.9 9.9 0 0 0-8.5 15L2.2 21.9l4.9-1.3A9.9 9.9 0 1 0 12 2.1Zm5.5 13.7c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.1.2-3.5-.7-3-1.2-4.9-4.2-5-4.4-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.1.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l1-1.2c.2-.3.4-.2.7-.1l2 .9c.3.2.5.3.6.4 0 .2 0 .7-.2 1.3Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M13.4 21.9v-7.8h2.6l.4-3h-3V9.2c0-.9.3-1.5 1.6-1.5h1.5V5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.6v7.8h3.1Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.22 8.09h4.56V23H.22V8.09ZM8.34 8.09h4.37v2.04h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v8.24h-4.55v-7.3c0-1.74-.03-3.99-2.43-3.99-2.44 0-2.81 1.9-2.81 3.86V23H8.34V8.09Z" />
    </svg>
  );
}

const poles = [
  { name: "DigiFind Products", text: "Nos logiciels propriétaires" },
  { name: "DigiFind Solutions", text: "Développement et intégration" },
  { name: "DigiFind Consulting", text: "Conseil et accompagnement" },
  { name: "DigiFind Academy", text: "Formation — en développement" },
];

export function Footer() {
  return (
    <footer className="bg-[#073F35] text-[#F4F1E9]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-8">
        <div className="space-y-5">
          <img src="/digifind-logo-ivoire.svg" alt="DigiFind" className="h-14 w-14" />
          <p className="max-w-sm leading-7 text-[#F4F1E9]/85">
            DigiFind est un éditeur de solutions numériques métier : des logiciels spécialisés pour simplifier et piloter les activités des organisations.
          </p>
          <p className="signature text-lg text-[#D6A783]">« La technologie au service de votre métier. »</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" aria-label="WhatsApp DigiFind" className="font-ui inline-flex items-center gap-2 rounded-lg border border-[#F4F1E9]/30 px-4 py-2 text-sm font-bold text-[#F4F1E9] transition hover:bg-[#087F68]"><WhatsAppIcon />WhatsApp</a>
            <a href="https://www.facebook.com/profile.php?id=61560355477728" target="_blank" rel="noreferrer" aria-label="Facebook DigiFind" className="font-ui inline-flex items-center gap-2 rounded-lg border border-[#F4F1E9]/30 px-4 py-2 text-sm font-bold text-[#F4F1E9] transition hover:bg-[#087F68]"><FacebookIcon />Facebook</a>
            <a href="https://www.linkedin.com/company/digifind-africa/" target="_blank" rel="noreferrer" aria-label="LinkedIn DigiFind" className="font-ui inline-flex items-center gap-2 rounded-lg border border-[#F4F1E9]/30 px-4 py-2 text-sm font-bold text-[#F4F1E9] transition hover:bg-[#087F68]"><LinkedInIcon />LinkedIn</a>
          </div>
        </div>

        <nav aria-label="Navigation du pied de page">
          <h3 className="font-ui mb-4 text-sm font-bold uppercase tracking-[0.18em] !text-[#D6A783]">Navigation</h3>
          <ul className="space-y-3 text-[15px] text-[#F4F1E9]/85">
            <li><Link href="/logiciels" className="hover:text-white">Nos logiciels</Link></li>
            <li><Link href="/solutions-sur-mesure" className="hover:text-white">Solutions sur mesure</Link></li>
            <li><Link href="/conseil" className="hover:text-white">Conseil</Link></li>
            <li><Link href="/a-propos" className="hover:text-white">À propos</Link></li>
            <li><Link href="/ressources" className="hover:text-white">Ressources</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </nav>

        <div>
          <h3 className="font-ui mb-4 text-sm font-bold uppercase tracking-[0.18em] !text-[#D6A783]">Nos logiciels</h3>
          <ul className="space-y-3 text-[15px] text-[#F4F1E9]/85">
            <li><Link href="/produits/msp" className="hover:text-white">DigiFind MSP</Link></li>
            <li><Link href="/produits/siteops" className="hover:text-white">DigiFind SiteOps</Link></li>
            <li className="text-[#F4F1E9]/60">Statut actuel : en développement</li>
          </ul>
          <h3 className="font-ui mb-4 mt-8 text-sm font-bold uppercase tracking-[0.18em] !text-[#D6A783]">Nos pôles</h3>
          <ul className="space-y-2 text-[15px] text-[#F4F1E9]/85">
            {poles.map((pole) => (
              <li key={pole.name}><span className="font-bold text-[#F4F1E9]">{pole.name}</span> — {pole.text}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-ui mb-4 text-sm font-bold uppercase tracking-[0.18em] !text-[#D6A783]">Contact</h3>
          <ul className="space-y-3 text-[15px] text-[#F4F1E9]/85">
            <li><a className="hover:text-white" href="https://wa.me/224610007561">WhatsApp : +224 610 00 75 61</a></li>
            <li>Conakry, Guinée</li>
            <li>Du lundi au vendredi</li>
            <li><Link href="/contact" className="hover:text-white">Demander une démonstration</Link></li>
            <li><Link href="/devis" className="hover:text-white">Demander un devis</Link></li>
            <li><Link href="/rendez-vous" className="hover:text-white">Prendre rendez-vous</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#F4F1E9]/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-[#F4F1E9]/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 DigiFind. Tous droits réservés.</p>
          <p className="signature">La technologie au service de votre métier.</p>
        </div>
      </div>
    </footer>
  );
}
