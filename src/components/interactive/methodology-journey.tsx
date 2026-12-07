"use client";

import { useState } from "react";

const steps = [
  {
    id: "decouverte",
    number: "01",
    title: "Découverte",
    short: "Écouter les blocages réels.",
    detail:
      "On commence par vos cahiers, vos fichiers et vos messages WhatsApp : le paiement qui traîne, le dossier introuvable, la validation bloquée. Aucun outil n'est proposé avant d'avoir vu le travail réel.",
    signal: "Ce qu'on regarde : retards, dossiers, messages.",
  },
  {
    id: "diagnostic",
    number: "02",
    title: "Diagnostic",
    short: "Mesurer retards, pertes et attentes.",
    detail:
      "On mesure avant d'agir : temps passé à chercher un document, délais de relance, réponses en attente. Le diagnostic donne une base de comparaison, pas une promesse.",
    signal: "Ce qu'on mesure : temps, délais, attentes.",
  },
  {
    id: "priorisation",
    number: "03",
    title: "Priorisation",
    short: "Choisir le premier gain visible.",
    detail:
      "Une seule automatisation d'abord : celle qui fait gagner le plus de temps et d'argent. Paiements, documents ou réponses clients — on choisit ensemble, avec un critère clair.",
    signal: "Ce qu'on choisit : un seul chantier, le plus utile.",
  },
  {
    id: "deploiement",
    number: "04",
    title: "Déploiement",
    short: "Mettre en place, former, comparer.",
    detail:
      "Mise en place sur vos vrais cas, formation courte de l'équipe, puis comparaison avec la mesure de départ. Si le gain n'est pas visible, on ajuste.",
    signal: "Ce qu'on compare : avant et après, chiffres à l'appui.",
  },
];

export function MethodologyJourney() {
  const [activeId, setActiveId] = useState(steps[0].id);
  const active = steps.find((step) => step.id === activeId) ?? steps[0];

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Étapes de la méthodologie DTF">
        {steps.map((step) => {
          const isActive = step.id === activeId;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(step.id)}
              className={`rounded-[1.6rem] border p-6 text-left transition duration-300 hover:-translate-y-1 ${
                isActive
                  ? "border-[#C47B3A] bg-[#123B35] text-white shadow-2xl shadow-[#123B35]/30"
                  : "border-white/15 bg-white/[0.06] text-white hover:border-[#E8B48C]/60"
              }`}
            >
              <span className={`text-3xl font-black ${isActive ? "text-[#E8B48C]" : "text-[#19B89A]"}`}>{step.number}</span>
              <span className="mt-3 block text-lg font-black leading-tight">{step.title}</span>
              <span className={`mt-2 block text-sm leading-6 ${isActive ? "text-white/70" : "text-white/55"}`}>{step.short}</span>
            </button>
          );
        })}
      </div>

      <div key={active.id} className="animate-digifind-rise mt-6 rounded-[1.8rem] border border-white/12 bg-white/[0.06] p-7 backdrop-blur sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#E8B48C]">
          Étape {active.number} — {active.title}
        </p>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">{active.detail}</p>
        <p className="mt-5 inline-flex rounded-full border border-[#19B89A]/40 bg-[#19B89A]/15 px-4 py-2 text-sm font-bold text-[#D5E8DF]">{active.signal}</p>
      </div>
    </div>
  );
}
