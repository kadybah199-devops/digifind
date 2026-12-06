"use client";

import { useMemo, useState } from "react";

const dimensions = [
  { key: "documents", label: "Documents", hint: "Dossiers retrouvables ?" },
  { key: "processus", label: "Processus", hint: "Tâches suivies ?" },
  { key: "donnees", label: "Données", hint: "Chiffres visibles ?" },
  { key: "equipes", label: "Équipes", hint: "Équipes à l’aise ?" },
] as const;

type DimensionKey = (typeof dimensions)[number]["key"];

export function MaturitySimulator() {
  const [values, setValues] = useState<Record<DimensionKey, number>>({ documents: 1, processus: 1, donnees: 1, equipes: 1 });
  const score = useMemo(() => Object.values(values).reduce((sum, value) => sum + value, 0), [values]);
  const percent = Math.round((score / 12) * 100);
  const weakest = dimensions.reduce((min, dimension) => (values[dimension.key] < values[min.key] ? dimension : min), dimensions[0]);
  const recommendation =
    score <= 4
      ? "Diagnostic court, gain rapide."
      : score <= 8
        ? "Automatiser un processus clé."
        : "Données et IA, en cadre clair.";
  const whatsappText = encodeURIComponent(
    `Bonjour Digifind, je viens de faire le simulateur de maturité sur le site. Score : ${score}/12. Point faible : ${weakest.label}. Je souhaite un diagnostic.`,
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-5">
        {dimensions.map((dimension) => (
          <div key={dimension.key} className="rounded-[1.5rem] border border-white/12 bg-white/[0.06] p-5 backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-white">{dimension.label}</h3>
                <p className="mt-1 text-sm text-white/60">{dimension.hint}</p>
              </div>
              <span className="rounded-full bg-[#19B89A] px-3 py-1 text-sm font-bold text-white">{values[dimension.key]}/3</span>
            </div>
            <input
              aria-label={dimension.label}
              type="range"
              min={0}
              max={3}
              step={1}
              value={values[dimension.key]}
              onChange={(event) => setValues((current) => ({ ...current, [dimension.key]: Number(event.target.value) }))}
              className="digifind-range mt-5 w-full"
            />
            <div className="mt-2 flex justify-between text-[11px] uppercase tracking-[0.14em] text-white/45">
              <span>Manuel</span>
              <span>Partiel</span>
              <span>Structuré</span>
              <span>Piloté</span>
            </div>
          </div>
        ))}
      </div>

      <div className="digifind-glass-dark rounded-[2rem] p-7 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E8B48C]">Votre maturité estimée</p>
        <div className="mt-6 flex items-end gap-3">
          <span className="text-6xl font-black leading-none">{score}</span>
          <span className="pb-2 text-white/55">/ 12</span>
        </div>
        <div className="mt-6 h-4 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-[#19B89A] to-[#E8B48C] transition-all duration-700" style={{ width: `${percent}%` }} />
        </div>
        <p className="mt-6 leading-7 text-white/75">{recommendation}</p>
        <div className="mt-6 rounded-2xl bg-white/[0.06] p-4">
          <p className="text-sm text-white/55">Premier chantier conseillé</p>
          <p className="mt-1 text-base font-bold">{weakest.label}</p>
        </div>
        <a href={`https://wa.me/224610007561?text=${whatsappText}`} target="_blank" rel="noreferrer" className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-[#19B89A] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#123B35]">
          Envoyer mon résultat sur WhatsApp
        </a>
        <p className="mt-3 text-center text-xs text-white/45">Confirmé par le diagnostic terrain.</p>
      </div>
    </div>
  );
}
