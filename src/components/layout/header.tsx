"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Expertises", href: "/expertises" },
  { label: "Solutions", href: "/solutions" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-[#07182E]/10 bg-white/90 px-4 py-3 shadow-[0_18px_50px_rgba(10,37,64,0.12)] backdrop-blur-xl sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Digifind Accueil">
          <img src="/digifind-mark.svg" alt="Digifind" className="h-11 w-16 rounded-xl bg-white object-contain shadow-sm" />
          <span>
            <span className="block text-lg font-bold tracking-tight text-[#07182E]">Digifind</span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-500">La bonne technologie au bon coût</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}
              className={"text-sm font-medium transition hover:text-[#00A6FB] " + (pathname === item.href ? "text-[#07182E]" : "text-slate-700")}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/devis" className="inline-flex rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#00A6FB] px-5 py-2.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(255,107,74,0.35)] transition hover:-translate-y-0.5">
            Demander un devis
          </Link>
          <Link href="/rendez-vous" className="rounded-full border border-[#07182E]/25 px-4 py-2 text-sm font-medium text-[#07182E] transition hover:bg-[#EAF7FF]">
            Prendre rendez-vous
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/devis" className="inline-flex rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#00A6FB] px-4 py-2 text-sm font-bold text-white shadow-[0_10px_24px_rgba(255,107,74,0.30)]">
            Devis
          </Link>
          <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#07182E]/20 text-[#07182E]"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}>
          <span aria-hidden="true" className="text-xl leading-none">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav id="mobile-navigation" aria-label="Navigation mobile" className="border-t border-[#07182E]/10 bg-[#FFFEFC] px-4 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className="rounded-xl px-4 py-3 text-sm font-medium text-[#07182E] hover:bg-[#EAF7FF]">
                {item.label}
              </Link>
            ))}
            <Link href="/rendez-vous" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-[#07182E] hover:bg-[#EAF7FF]">Prendre rendez-vous</Link>
            <Link href="/devis" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#00A6FB] px-4 py-3 text-sm font-semibold text-white">Demander un devis</Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
