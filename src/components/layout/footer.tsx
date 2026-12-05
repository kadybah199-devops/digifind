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

export function Footer() {
  return (
    <footer className="bg-[#07182E] text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#07182E] text-sm font-bold text-white">
              D
            </div>
            <div>
              <div className="text-lg font-bold text-white">Digifind</div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
                Transformation numérique
              </div>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-300">
            Digifind accompagne les PME, ONG et administrations africaines avec la bonne technologie au bon coût : méthodologie claire, déploiement progressif et formation des équipes.
          </p>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white">Réseaux sociaux</h3>
            <div className="flex flex-wrap gap-2">
              <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" aria-label="WhatsApp Digifind" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00A6FB]"><WhatsAppIcon />WhatsApp</a>
              <a href="https://www.facebook.com/profile.php?id=61560355477728" target="_blank" rel="noreferrer" aria-label="Facebook Digifind" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00A6FB]"><FacebookIcon />Facebook</a>
              <a href="https://www.linkedin.com/company/digifind-africa/" target="_blank" rel="noreferrer" aria-label="LinkedIn Digifind" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00A6FB]"><LinkedInIcon />LinkedIn</a>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">Navigation</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><Link href="/a-propos" className="hover:text-white">À propos</Link></li>
            <li><Link href="/expertises" className="hover:text-white">Expertises</Link></li>
            <li><Link href="/solutions" className="hover:text-white">Solutions</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">Services</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li>Diagnostic numérique</li>
            <li>Automatisation PME</li>
            <li>Documents & processus</li>
            <li>Tableaux de bord</li>
            <li>IA utile et formation</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">Contact</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><a className="hover:text-white" href="https://wa.me/224610007561">WhatsApp : +224 610 00 75 61</a></li>
            <li>Conakry, Guinée</li>
            <li>Du lundi au vendredi</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-700">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Digifind. Tous droits réservés.</p>
          <div className="flex gap-5">
            <Link href="/contact" className="hover:text-white">Nous écrire</Link>
            <Link href="/devis" className="hover:text-white">Demander un devis</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
