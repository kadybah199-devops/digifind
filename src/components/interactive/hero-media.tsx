"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Média du hero : photo immédiate, puis vidéo d'ambiance générée chargée
 * en différé (jamais si l'utilisateur préfère réduire les animations,
 * active l'économiseur de données ou est sur une connexion très lente).
 * La vidéo est stockée en base64 texte car le dépôt GitHub ne reçoit que
 * des fichiers UTF-8 ; elle est convertie en Blob côté navigateur.
 */
export function HeroMedia() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    const slow =
      nav.connection?.saveData === true ||
      nav.connection?.effectiveType === "slow-2g" ||
      nav.connection?.effectiveType === "2g";
    if (reduced || slow) return;

    let objectUrl: string | null = null;
    let cancelled = false;
    const load = () => {
      fetch("/motion/hero-video.b64.txt")
        .then((res) => (res.ok ? res.text() : Promise.reject(new Error("video"))))
        .then((b64) => {
          if (cancelled) return;
          const binary = atob(b64.trim());
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
          objectUrl = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
          const video = videoRef.current;
          if (video) {
            video.src = objectUrl;
            video.play().catch(() => undefined);
          }
        })
        .catch(() => undefined);
    };
    const idle: number =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(load, { timeout: 2500 })
        : window.setTimeout(load, 600);

    // Parallaxe douce au scroll, désactivée si reduced-motion.
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrapRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
        el.style.setProperty("--parallax", `${(progress * 14).toFixed(1)}px`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <div ref={wrapRef} className="hero-media">
      <img
        src="/photos/hero-equipe-960.svg"
        srcSet="/photos/hero-equipe-640.svg 640w, /photos/hero-equipe-960.svg 960w, /photos/hero-equipe-1280.svg 1280w"
        sizes="(max-width: 1023px) calc(100vw - 2rem), 42vw"
        width="1280"
        height="853"
        fetchPriority="high"
        decoding="async"
        alt="Professionnels africains travaillant ensemble dans un bureau"
        className="aspect-[4/3] w-full object-cover"
      />
      <video
        ref={videoRef}
        className={`hero-video ${videoReady ? "is-ready" : ""}`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onCanPlay={() => setVideoReady(true)}
      />
    </div>
  );
}
