"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fond de bannière du hero : la vidéo générée couvre toute la bannière,
 * le texte stylé est posé par-dessus (voir page.tsx).
 * Photo immédiate d'abord, puis vidéo chargée en différé — jamais si
 * l'utilisateur préfère réduire les animations, active l'économiseur
 * de données ou est sur une connexion très lente : dans ce cas la photo
 * reste le fond, avec le même texte par-dessus.
 * La vidéo est stockée en base64 texte car le dépôt GitHub ne reçoit que
 * des fichiers UTF-8 ; elle est convertie en Blob côté navigateur.
 */
export function HeroBackground() {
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

    let objectUrl: string | null = null;
    let cancelled = false;
    let idle = 0;

    if (!reduced && !slow) {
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
      idle =
        typeof window.requestIdleCallback === "function"
          ? window.requestIdleCallback(load, { timeout: 2500 })
          : window.setTimeout(load, 600);
    }

    // Parallaxe du fond : la vidéo glisse plus lentement que le texte.
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrapRef.current;
        if (!el || reduced) return;
        const rect = el.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
        el.style.setProperty("--hero-parallax", `${(progress * 110).toFixed(1)}px`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Pause de la vidéo quand la bannière sort de l'écran.
    const observer = new IntersectionObserver(
      (entries) => {
        const video = videoRef.current;
        if (!video || !video.src) return;
        if (entries[0].isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.05 },
    );
    if (wrapRef.current) observer.observe(wrapRef.current);

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      observer.disconnect();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <div ref={wrapRef} className="hero-bg" aria-hidden="true">
      <div className="hero-bg-parallax">
        <img
          src="/photos/hero-equipe-1280.svg"
          srcSet="/photos/hero-equipe-640.svg 640w, /photos/hero-equipe-960.svg 960w, /photos/hero-equipe-1280.svg 1280w"
          sizes="100vw"
          width="1280"
          height="853"
          fetchPriority="high"
          decoding="async"
          alt=""
          className="hero-bg-media hero-kenburns"
        />
        <video
          ref={videoRef}
          className={`hero-bg-media hero-bg-video ${videoReady ? "is-ready" : ""}`}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          onCanPlay={() => setVideoReady(true)}
        />
      </div>
      {/* Voile émeraude uniforme pour la lisibilité du texte sur la vidéo */}
      <div className="hero-veil" />
      <div className="hero-veil-bottom" />
      {/* Cadre cuivre fin, signature de la bannière */}
      <div className="hero-frame" />
    </div>
  );
}
