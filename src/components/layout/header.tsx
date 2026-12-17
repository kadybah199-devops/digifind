"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Accueil", href: "/" },
  { label: "Expertises", href: "/expertises" },
  { label: "Logiciels", href: "/logiciels" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Ressources", href: "/ressources" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#092F29] bg-[#F8F8F5]">
      <div className="mx-auto flex max-w-[1400px] items-stretch justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3 py-3" aria-label="DigiFind — Accueil">
          <img src="/digifind-logo.svg" alt="DigiFind" className="h-10 w-10" />
          {/* Coordonnées masquées en xl : la navigation complète + CTA
              débordaient horizontalement entre 1280 et 1508 px. */}
          <span className="coord hidden text-[#4A5750] md:block xl:hidden">
            Conakry
            <br />
            9.6412° N — 13.5784° O
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-stretch xl:flex">
          {navItems.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                "coord flex items-center gap-1.5 whitespace-nowrap border-l border-[#092F29]/15 px-3 transition-colors hover:bg-[#092F29] hover:text-[#F8F8F5] " +
                (isActive(item.href) ? "bg-[#E9EFEA] font-semibold text-[#092F29]" : "text-[#202A26]")
              }
            >
              <span className="text-[#C78C5B]" aria-hidden="true">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="coord flex items-center whitespace-nowrap bg-[#C78C5B] px-4 font-semibold text-[#092F29] transition-colors hover:bg-[#092F29] hover:text-[#F8F8F5]"
          >
            Discutons de votre projet
          </Link>
        </nav>

        <div className="flex items-center gap-3 py-3 xl:hidden">
          <Link href="/contact" className="coord bg-[#C78C5B] px-3 py-2.5 font-semibold text-[#092F29] sm:px-4">
            Votre projet
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border-2 border-[#092F29] text-[#092F29]"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav id="mobile-navigation" aria-label="Navigation mobile" className="border-t-2 border-[#092F29] bg-[#F8F8F5] xl:hidden">
          {navItems.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                "flex items-baseline gap-3 border-b border-[#092F29]/15 px-5 py-4 " +
                (isActive(item.href) ? "bg-[#E9EFEA]" : "")
              }
            >
              <span className="coord text-[#C78C5B]" aria-hidden="true">0{i + 1}</span>
              <span className="index-title text-2xl">{item.label}</span>
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="coord block bg-[#C78C5B] px-5 py-4 text-center font-semibold text-[#092F29]"
          >
            Discutons de votre projet
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
