"use client";

/* Motion design v3 (21 décembre 2026, demande de Shahid).
   CSS/JS léger, sans Framer Motion ni Lottie : aucune dépendance
   ajoutée, budget animation très inférieur à 200 Ko.
   On n'anime que transform et opacity. prefers-reduced-motion
   désactive tout (voir globals.css, section motion-v3). */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Hero : titre mot par mot, espaces préservés ────────────────
   Le texte complet reste lisible par les lecteurs d'écran via
   aria-label ; chaque mot monte en cascade. L'espace entre les
   mots est un vrai caractère espace, jamais collé. */
export function HeroTitleWords() {
  const words: { text: string; accent?: boolean; lineBreakAfter?: boolean }[] = [
    { text: "Vos" },
    { text: "opérations", lineBreakAfter: true },
    { text: "méritent" },
    { text: "mieux.", accent: true },
  ];
  return (
    <h1
      className="hero-text-shadow mt-7 leading-[0.98] text-[#F8F8F5]"
      style={{ fontSize: "clamp(3rem, 10.5vw, 9.5rem)" }}
      aria-label="Vos opérations méritent mieux."
    >
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={w.text}>
            <span className="hero-word-mask">
              <span
                className={"hero-word" + (w.accent ? " accent-italic-light" : "")}
                style={{ animationDelay: `${0.08 + i * 0.16}s` }}
              >
                {w.text}
              </span>
            </span>
            {w.lineBreakAfter ? <br /> : " "}
          </span>
        ))}
      </span>
    </h1>
  );
}

/* ── Coordonnées GPS qui défilent comme un compteur ─────────────
   9.6412° N / 13.5784° O (Conakry) : les décimales comptent
   jusqu'à la valeur réelle, puis se figent. */
export function GpsCounter() {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (reducedMotion()) {
      setT(1);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1800);
      setT(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const lat = (9.6412 * t).toFixed(4);
  const lon = (13.5784 * t).toFixed(4);
  return (
    <span className="hidden tabular-nums sm:block" aria-label="Conakry, 9.6412 degrés nord, 13.5784 degrés ouest">
      <span aria-hidden="true">{lat}° N / {lon}° O</span>
    </span>
  );
}

/* ── Parcours : ligne qui se dessine au scroll ──────────────────
   La ligne cuivre progresse (scaleX/scaleY) pendant que la
   section traverse l'écran ; chaque étape s'allume à son tour. */
export function Parcours({
  steps,
}: {
  steps: { num: string; step: string; desc: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reducedMotion()) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const update = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - rect.top) / (rect.height + vh * 0.35);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="parcours relative mt-12">
      {/* Ligne horizontale (bureau/tablette) */}
      <div className="parcours-line-h" aria-hidden="true">
        <div
          className="parcours-line-fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      {/* Ligne verticale (mobile) */}
      <div className="parcours-line-v" aria-hidden="true">
        <div
          className="parcours-line-fill-v"
          style={{ transform: `scaleY(${progress})` }}
        />
      </div>
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((m, i) => {
          const lit = progress >= (i + 0.5) / steps.length;
          return (
            <li
              key={m.num}
              className={"parcours-step" + (lit ? " is-lit" : "")}
              aria-current={lit && progress < 1 ? "step" : undefined}
            >
              <span className="parcours-dot" aria-hidden="true" />
              <span className="ghost-num block text-6xl" aria-hidden="true">{m.num}</span>
              <h3 className="mt-3 text-2xl">{m.step}</h3>
              <p className="mt-2 max-w-[260px] text-[15px] text-[#37443C]">{m.desc}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ── Démos animées MSP / SiteOps ────────────────────────────────
   Petites scènes en boucle, étiquetées MAQUETTE. Toutes les
   valeurs sont des exemples illustratifs, annoncés comme tels :
   aucune donnée réelle, aucun client, aucun résultat. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => setInView(e.isIntersecting)),
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, inView };
}

function DemoShell({
  title,
  running,
  children,
  caption,
}: {
  title: string;
  running: boolean;
  children: React.ReactNode;
  caption: string;
}) {
  return (
    <figure
      className={"card demo-anim overflow-hidden" + (running ? " is-running" : "")}
      aria-label={`Maquette animée ${title} — valeurs d'exemple`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#DCE5DE] bg-[#F8F8F5] px-5 py-3">
        <span className="font-ui text-sm font-bold text-[#092F29]">{title}</span>
        <span className="maquette-tag">Maquette · Exemple</span>
      </div>
      <div className="space-y-3 px-5 py-5" aria-hidden="true">{children}</div>
      <figcaption className="border-t border-[#DCE5DE] px-5 py-3 text-sm italic text-[#4A5750]">
        {caption}
      </figcaption>
    </figure>
  );
}

function DemoRow({
  label,
  state,
  delay,
  check,
}: {
  label: string;
  state: string;
  delay: number;
  check?: boolean;
}) {
  return (
    <div
      className="demo-row flex items-center justify-between gap-4 rounded-lg border border-[#DCE5DE] bg-white px-4 py-3"
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="font-ui flex items-center gap-2.5 text-sm font-medium text-[#202A26]">
        {check ? (
          <span className="demo-check" style={{ animationDelay: `${delay + 0.7}s` }}>
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
              <path
                className="demo-check-path"
                d="M2.5 8.5 L6 12 L13.5 4"
                fill="none"
                stroke="#F8F8F5"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animationDelay: `${delay + 0.85}s` }}
              />
            </svg>
          </span>
        ) : null}
        {label}
      </span>
      <span className="font-ui shrink-0 text-xs font-bold uppercase tracking-wide text-[#116B53]">
        {state}
      </span>
    </div>
  );
}

function CountUp({ to, running, suffix = "" }: { to: number; running: boolean; suffix?: string }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!running) return;
    if (reducedMotion()) {
      setValue(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1600);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, to]);
  return (
    <span className="tabular-nums">
      {value.toLocaleString("fr-FR")}{suffix}
    </span>
  );
}

export function DemoMsp() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <DemoShell
        title="DigiFind MSP"
        running={inView}
        caption="Maquette animée, valeurs d'exemple — le produit est en développement, ceci n'est pas une capture d'écran."
      >
        <DemoRow label="Contrat de maintenance — Client A (exemple)" state="Actif" delay={0.1} check />
        <DemoRow label="Intervention : incluse ou facturable ?" state="Qualifiée" delay={1.4} check />
        <div
          className="demo-row flex items-center justify-between gap-4 rounded-lg border border-[#C78C5B]/60 bg-[#F6EBDD] px-4 py-3"
          style={{ animationDelay: "2.7s" }}
        >
          <span className="font-ui text-sm font-medium text-[#202A26]">
            Rentabilité du contrat (exemple)
          </span>
          <span className="font-ui shrink-0 text-sm font-bold text-[#116B53]">
            +<CountUp to={18} running={inView} suffix=" %" />
          </span>
        </div>
        <div
          className="demo-row flex items-center gap-3 px-1 pt-1"
          style={{ animationDelay: "3.9s" }}
        >
          <span className="demo-report-bar" aria-hidden="true">
            <span className="demo-report-fill" />
          </span>
          <span className="font-ui text-xs font-bold uppercase tracking-wide text-[#116B53]">
            Rapport client généré
          </span>
        </div>
      </DemoShell>
    </div>
  );
}

export function DemoSiteOps() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <DemoShell
        title="DigiFind SiteOps"
        running={inView}
        caption="Maquette animée, valeurs d'exemple — le produit est en développement, ceci n'est pas une capture d'écran."
      >
        <DemoRow label="Site de Kaloum — équipe du matin (exemple)" state="En cours" delay={0.1} />
        <div
          className="demo-row flex items-center gap-3 rounded-lg border border-[#DCE5DE] bg-white px-4 py-3"
          style={{ animationDelay: "1.3s" }}
        >
          <span className="demo-photo" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#116B53" strokeWidth="1.8">
              <rect x="3" y="7" width="18" height="13" rx="2" />
              <circle cx="12" cy="13.5" r="3.2" />
              <path d="M8.5 7 L10 4.5 h4 L15.5 7" />
            </svg>
          </span>
          <span className="font-ui flex-1 text-sm font-medium text-[#202A26]">
            Preuve d&apos;exécution photo
          </span>
          <span className="font-ui shrink-0 text-xs font-bold uppercase tracking-wide text-[#116B53]">
            Reçue
          </span>
        </div>
        <DemoRow label="Checklist qualité du site" state="Validée" delay={2.6} check />
        <div
          className="demo-row flex items-center gap-3 px-1 pt-1"
          style={{ animationDelay: "3.9s" }}
        >
          <span className="demo-report-bar" aria-hidden="true">
            <span className="demo-report-fill" />
          </span>
          <span className="font-ui text-xs font-bold uppercase tracking-wide text-[#116B53]">
            Rapport hebdomadaire prêt · <CountUp to={6} running={inView} /> sites (exemple)
          </span>
        </div>
      </DemoShell>
    </div>
  );
}

/* ── Bouton magnétique (bureau, pointeur fin uniquement) ────────
   Le bouton suit légèrement le curseur, puis revient en place.
   Aucun effet sur tactile ni sous prefers-reduced-motion. */
export function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      reducedMotion() ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const onMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      node.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`;
    };
    const onLeave = () => {
      node.style.transform = "";
    };
    node.addEventListener("mousemove", onMove);
    node.addEventListener("mouseleave", onLeave);
    return () => {
      node.removeEventListener("mousemove", onMove);
      node.removeEventListener("mouseleave", onLeave);
    };
  }, []);
  return (
    <span ref={ref} className="magnetic inline-block">
      {children}
    </span>
  );
}

/* ── WhatsApp flottant discret (bas gauche ; l'assistant occupe
   déjà le bas droit) ─────────────────────────────────────────── */
export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/224610007561"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à DigiFind sur WhatsApp, +224 610 00 75 61"
      className="whatsapp-float"
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 27l5.6-1.4c1.7 1 3.7 1.5 5.8 1.5 6.6 0 12-5.3 12-11.9C28 8.3 22.6 3 16 3zm0 21.7c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.3.8.9-3.2-.2-.4c-1.1-1.7-1.7-3.6-1.7-5.6C6 9.6 10.5 5.2 16 5.2s10 4.4 10 9.7-4.5 9.8-10 9.8zm5.5-7.3c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-1-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.3 5.3 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4z" />
      </svg>
      <span className="whatsapp-float-label">WhatsApp</span>
    </a>
  );
}

/* Lien contact magnétique réutilisable dans le header */
export function MagneticContactLink({ className }: { className: string }) {
  return (
    <Magnetic>
      <Link href="/contact" className={className}>
        Parlons de votre projet
      </Link>
    </Magnetic>
  );
}
