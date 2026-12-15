"use client";

import { useEffect, useRef } from "react";

/**
 * Relief 3D au survol : la carte s'incline doucement en suivant la souris
 * et décolle du fond. Bureau uniquement (hover réel), jamais sur mobile
 * ni sous prefers-reduced-motion.
 */
export function Tilt({
  children,
  className = "",
  max = 4.5,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (event: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = outer.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        inner.style.transform = `perspective(1100px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-8px)`;
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      inner.style.transform = "";
    };
    outer.addEventListener("mousemove", onMove);
    outer.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      outer.removeEventListener("mousemove", onMove);
      outer.removeEventListener("mouseleave", onLeave);
    };
  }, [max]);

  return (
    <div ref={outerRef} className={`tilt-wrap ${className}`}>
      <div ref={innerRef} className="tilt-inner h-full">
        {children}
      </div>
    </div>
  );
}

/**
 * Effets au scroll de la page d'accueil :
 * - parallaxe douce des éléments décoratifs [data-parallax="vitesse"]
 * - compteurs animés [data-count] quand ils entrent à l'écran
 * Tout est inactif sous prefers-reduced-motion (les compteurs affichent
 * alors directement leur valeur finale, déjà présente dans le HTML).
 */
export function ScrollFx() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        for (const el of layers) {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) continue;
          const speed = parseFloat(el.dataset.parallax || "0.1");
          const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
          const clamped = Math.max(-70, Math.min(70, offset));
          el.style.transform = `translateY(${clamped.toFixed(1)}px)`;
        }
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const counterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          counterObserver.unobserve(el);
          const target = parseInt(el.dataset.count || "0", 10);
          const start = performance.now();
          const duration = 1100;
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 },
    );
    counters.forEach((el) => counterObserver.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      counterObserver.disconnect();
    };
  }, []);

  return null;
}
