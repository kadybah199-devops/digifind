"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Accueil", href: "/" },
  { label: "Nos expertises", href: "/expertises" },
  { label: "Nos logiciels", href: "/logiciels" },
  { label: "Nos réalisations", href: "/realisations" },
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
    <header className="sticky top-0 z-50 border-b border-[#DCE5DE] bg-[#F8F8F5]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="DigiFind — Accueil">
          <img src="/digifind-logo.svg" alt="DigiFind" className="h-11 w-11" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-5 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                "font-ui whitespace-nowrap text-[15px] transition hover:text-[#116B53] " +
                (isActive(item.href)
                  ? "font-semibold text-[#092F29] underline decoration-[#C78C5B] decoration-2 underline-offset-8"
                  : "font-medium text-[#202A26]")
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 xl:block">
          <Link href="/contact" className="btn-primary">
            Discutons de votre projet
          </Link>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <Link href="/contact" className="btn-primary !min-h-[42px] whitespace-nowrap !px-3 !py-2 text-sm sm:!px-4">
            Discutons de votre projet
          </Link>
          <button
            type="button"
            className="font-ui inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#092F29]/30 text-[#092F29]"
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
        <nav id="mobile-navigation" aria-label="Navigation mobile" className="border-t border-[#DCE5DE] bg-[#F8F8F5] px-4 py-4 xl:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={
                  "font-ui rounded-lg px-4 py-3 text-[15px] hover:bg-white " +
                  (isActive(item.href) ? "font-semibold text-[#092F29]" : "font-medium text-[#202A26]")
                }
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="btn-primary mt-2 sm:col-span-2">
              Discutons de votre projet
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
