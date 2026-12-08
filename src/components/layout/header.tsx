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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-[#0F172A]/10 bg-white/90 px-4 py-3 shadow-[0_18px_50px_rgba(15, 23, 42,0.12)] backdrop-blur-xl sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Digifind Accueil">
          <img src="/digifind-d-seul-emeraude.svg" alt="Digifind" className="h-11 w-auto" />
          <span className="hidden whitespace-nowrap text-[10px] uppercase tracking-[0.18em] text-slate-500 2xl:block">La bonne technologie au bon coût</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}
              className={"whitespace-nowrap text-sm font-medium transition hover:text-[#EA580C] " + (pathname === item.href ? "text-[#0F172A]" : "text-slate-700")}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/devis" className="inline-flex rounded-lg bg-[#EA580C] px-5 py-2.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(234, 88, 12,0.35)] transition hover:-translate-y-0.5 hover:bg-[#C2410C]">
            Demander un devis
          </Link>
          <Link href="/rendez-vous" className="whitespace-nowrap rounded-lg border border-[#0F172A]/25 px-4 py-2 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9]">
            Prendre rendez-vous
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/devis" className="inline-flex rounded-lg bg-[#EA580C] px-4 py-2 text-sm font-bold text-white shadow-[0_10px_24px_rgba(234, 88, 12,0.30)]">
            Devis
          </Link>
          <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0F172A]/20 text-[#0F172A]"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}>
          <span aria-hidden="true" className="text-xl leading-none">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav id="mobile-navigation" aria-label="Navigation mobile" className="border-t border-[#0F172A]/10 bg-[#F8FAFC] px-4 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className="rounded-xl px-4 py-3 text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9]">
                {item.label}
              </Link>
            ))}
            <Link href="/rendez-vous" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-[#0F172A] hover:bg-[#F1F5F9]">Prendre rendez-vous</Link>
            <Link href="/devis" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#EA580C] px-4 py-3 text-sm font-semibold text-white">Demander un devis</Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
