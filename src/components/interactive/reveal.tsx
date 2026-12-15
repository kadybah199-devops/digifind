"use client";

import { useEffect, useRef } from "react";

type RevealVariant = "up" | "left" | "right" | "zoom";

export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // Déjà au-dessus de l'écran (saut d'ancre, restauration de position) :
    // afficher immédiatement, jamais de bloc invisible.
    if (node.getBoundingClientRect().bottom < 0) {
      node.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            node.classList.add("is-visible");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const variantClass = variant === "up" ? "" : ` reveal-${variant}`;
  return (
    <div ref={ref} className={`reveal${variantClass} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
