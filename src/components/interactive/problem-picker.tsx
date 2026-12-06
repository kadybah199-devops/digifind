"use client";

import { useState } from "react";

const problems = [
  {
    id: "paiements",
    label: "Paiements en retard",
    title: "Savoir qui doit encore payer.",
    text: "Liste claire des retards, messages de relance prêts et reçus retrouvables quand le client paie.",
    message: "Bonjour Digifind, je veux améliorer le suivi de mes paiements et relances.",
  },
  {
    id: "papier",
    label: "Trop de papier",
    title: "Retrouver le dossier en quelques secondes.",
    text: "Classement simple par client, élève, projet ou service, avec accès contrôlé pour les bonnes personnes.",
    message: "Bonjour Digifind, je veux réduire le papier et mieux retrouver nos documents.",
  },
  {
    id: "whatsapp",
    label: "Ventes WhatsApp",
    title: "Commandes et dettes sans cahier illisible.",
    text: "Chaque commande, avance et reste à payer reste visible, même quand les messages WhatsApp s’accumulent.",
    message: "Bonjour Digifind, je veux mieux suivre mes ventes et commandes WhatsApp.",
  },
  {
    id: "equipe",
    label: "Équipe à former",
    title: "Former sur vos vrais dossiers.",
    text: "Sessions courtes sur vos cas réels : relances, documents, tableaux de suivi et IA utile, sans théorie inutile.",
    message: "Bonjour Digifind, je veux former mon équipe aux outils digitaux et à l’IA utile.",
  },
];

export function ProblemPicker() {
  const [selected, setSelected] = useState(problems[0]);

  return (
    <section className="digifind-shell digifind-future-bg relative my-6 overflow-hidden py-20 text-[#123B35]">
      <div aria-hidden="true" className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#C47B3A]/20 blur-3xl" />
      <div aria-hidden="true" className="digifind-gradient-line absolute left-6 right-6 top-6 opacity-80" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#19B89A]">Blocages fréquents à Conakry</p>
          <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#123B35] sm:text-4xl">Qu’est-ce qui bloque <span className="serif-accent text-[#19B89A]">chez vous ?</span></h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <div className="grid gap-3 sm:grid-cols-2">
            {problems.map((problem) => {
              const active = selected.id === problem.id;
              return (
                <button
                  key={problem.id}
                  type="button"
                  onClick={() => setSelected(problem)}
                  aria-pressed={active}
                  className={`min-h-28 rounded-[1.6rem] border p-5 text-left transition duration-300 hover:-translate-y-1 ${active ? "digifind-coral-glow border-[#C47B3A] bg-gradient-to-br from-[#123B35] via-[#19B89A] to-[#C47B3A] text-white" : "border-slate-200 bg-white/80 text-[#123B35] hover:border-[#C47B3A]/70"}`}
                >
                  <span className={`text-xs font-bold uppercase tracking-[0.18em] ${active ? "text-[#E8B48C]" : "text-[#19B89A]"}`}>Problème</span>
                  <span className="mt-3 block text-xl font-black leading-tight">{problem.label}</span>
                </button>
              );
            })}
          </div>

          <article key={selected.id} className="animate-digifind-rise relative overflow-hidden rounded-[2rem] bg-[#123B35] p-7 text-white shadow-2xl sm:p-9">
            <div aria-hidden="true" className="digifind-grid-bg absolute inset-0 opacity-70" />
            <div aria-hidden="true" className="animate-digifind-drift absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#19B89A]/35 blur-3xl" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#E8B48C]">Réponse Digifind</p>
              <h3 className="mt-4 text-3xl font-black leading-[1.08]">{selected.title}</h3>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/72">{selected.text}</p>
              <a
                href={`https://wa.me/224610007561?text=${encodeURIComponent(selected.message)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex rounded-full bg-[#19B89A] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#19B89A]/30 transition hover:-translate-y-1 hover:bg-[#123B35]"
              >
                En parler sur WhatsApp
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
