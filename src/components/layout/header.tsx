"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Expertises", href: "/expertises" },
  { label: "Solutions", href: "/solutions" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-[#0A2540]/10 bg-white/90 px-4 py-3 shadow-[0_18px_50px_rgba(10,37,64,0.12)] backdrop-blur-xl sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Digifind Accueil">
          <img src="/digifind-mark.svg" alt="Digifind" className="h-11 w-16 rounded-xl bg-white object-contain shadow-sm" />
          <span>
            <span className="block text-lg font-bold tracking-tight text-[#0A2540]">Digifind</span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-500">La bonne technologie au bon coût</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}
              className={"text-sm font-medium transition hover:text-[#0B84D8] " + (pathname === item.href ? "text-[#0A2540]" : "text-slate-700")}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/rendez-vous" className="rounded-full border border-[#0A2540]/25 px-4 py-2 text-sm font-medium text-[#0A2540] transition hover:bg-[#EAF4FB]">
            Prendre rendez-vous
          </Link>
          <Link href="/devis" className="inline-flex rounded-full bg-[#0B84D8] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#075E9E]">
            Demander un devis
          </Link>
        </div>

        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0A2540]/20 text-[#0A2540] lg:hidden"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}>
          <span aria-hidden="true" className="text-xl leading-none">{menuOpen ? "×" : "☰"}</span>
        </button>
      </div>

      {menuOpen ? (
        <nav id="mobile-navigation" aria-label="Navigation mobile" className="border-t border-[#0A2540]/10 bg-[#FFFEFC] px-4 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className="rounded-xl px-4 py-3 text-sm font-medium text-[#0A2540] hover:bg-[#EAF4FB]">
                {item.label}
              </Link>
            ))}
            <Link href="/rendez-vous" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-[#0A2540] hover:bg-[#EAF4FB]">Prendre rendez-vous</Link>
            <Link href="/devis" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#0B84D8] px-4 py-3 text-sm font-semibold text-white">Demander un devis</Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
