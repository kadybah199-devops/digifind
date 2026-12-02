import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0A2540] text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A2540] text-sm font-bold text-white">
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
              <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0B84D8]">WhatsApp</a>
              <a href="https://www.facebook.com/profile.php?id=61560355477728" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0B84D8]">Facebook</a>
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
            <li>GED & archivage</li>
            <li>Automatisation</li>
            <li>IA utile et formation</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">Contact</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><a className="hover:text-white" href="https://wa.me/224610007561">WhatsApp : +224 610 00 75 61</a></li>
            <li>contact@digifind.com</li>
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
