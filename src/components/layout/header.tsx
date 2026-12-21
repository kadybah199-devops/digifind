"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Magnetic } from "@/components/interactive/motion-v3";

/* Menu intégré à la bannière : sur l'accueil, il flotte en transparence
   par-dessus la vidéo plein écran, puis se pose en barre ivoire arrondie
   au scroll. Sur les pages internes, la barre flottante est visible
   d'emblée. Arborescence réduite : pages nécessaires seulement. */
const navItems = [
  { label: "Expertises", href: "/expertises" },
  { label: "Logiciels", href: "/logiciels" },
  { label: "Réalisations", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  const solid = !isHome || scrolled || menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={
          "mx-auto flex max-w-[1320px] items-center justify-between gap-3 rounded-full py-2 pl-4 pr-2 transition-all duration-500 sm:pl-5 " +
          (solid
            ? "bg-[#F8F8F5]/92 shadow-[0_18px_50px_-18px_rgba(9,47,41,.45)] ring-1 ring-[#092F29]/10 backdrop-blur-md"
            : "bg-transparent ring-1 ring-transparent")
        }
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="DigiFind — Accueil"
        >
          <img
            src={solid ? "/digifind-logo.svg" : "/digifind-logo-ivoire.svg"}
            alt="DigiFind"
            className="h-10 w-10 transition-opacity duration-300"
          />
          <span
            className={
              "hidden text-[15px] font-semibold tracking-wide sm:block " +
              (solid ? "text-[#092F29]" : "text-[#F8F8F5] hero-text-shadow")
            }
          >
            DigiFind
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                "rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors " +
                (solid
                  ? isActive(item.href)
                    ? "bg-[#E9EFEA] text-[#092F29]"
                    : "text-[#37443C] hover:bg-[#E9EFEA] hover:text-[#092F29]"
                  : "text-[#F8F8F5] hero-text-shadow hover:bg-white/15")
              }
            >
              {item.label}
            </Link>
          ))}
          <Magnetic>
            <Link
              href="/contact"
              className="ml-2 inline-flex items-center gap-2 rounded-full bg-[#C78C5B] px-5 py-3 text-[15px] font-semibold text-[#092F29] shadow-[0_12px_30px_-10px_rgba(199,140,91,.9)] transition hover:bg-[#D9A97E]"
            >
              Parlons de votre projet
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Magnetic>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/contact"
            className="rounded-full bg-[#C78C5B] px-4 py-2.5 text-sm font-semibold text-[#092F29]"
          >
            Votre projet
          </Link>
          <button
            type="button"
            className={
              "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors " +
              (solid
                ? "bg-[#E9EFEA] text-[#092F29]"
                : "bg-white/15 text-[#F8F8F5] backdrop-blur-sm")
            }
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="mx-auto mt-2 max-w-[1320px] rounded-[1.75rem] bg-[#F8F8F5]/97 p-3 shadow-[0_24px_60px_-20px_rgba(9,47,41,.5)] ring-1 ring-[#092F29]/10 backdrop-blur-md lg:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                "block rounded-2xl px-5 py-4 text-xl font-medium text-[#092F29] transition-colors " +
                (isActive(item.href) ? "bg-[#E9EFEA]" : "hover:bg-[#E9EFEA]")
              }
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#C78C5B] px-5 py-4 font-semibold text-[#092F29]"
          >
            Parlons de votre projet
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
