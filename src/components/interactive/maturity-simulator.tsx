"use client";

import { useMemo, useState } from "react";

const questions = [
  {
    key: "paiements",
    label: "Paiements",
    question: "Vos relances de paiement sont…",
    options: [
      { label: "Suivies", score: 0 },
      { label: "Parfois oubliées", score: 1 },
      { label: "Souvent en retard", score: 2 },
    ],
    recommendation: {
      title: "Votre priorité : automatiser le suivi des impayés",
      preview: "Liste claire des retards, relances prêtes à envoyer et reçus retrouvables — sans courir après les paiements.",
      solution: "Suivi des paiements",
    },
  },
  {
    key: "documents",
    label: "Documents",
    question: "Retrouver un document prend…",
    options: [
      { label: "Quelques secondes", score: 0 },
      { label: "Quelques minutes", score: 1 },
      { label: "Des heures, parfois des jours", score: 2 },
    ],
    recommendation: {
      title: "Votre priorité : classer et retrouver vos documents",
      preview: "Dossiers classés par client, élève ou projet, retrouvables en quelques secondes sur tablette ou téléphone.",
      solution: "Gestion des documents",
    },
  },
  {
    key: "reponses",
    label: "Réponses clients",
    question: "Vos clients attendent une réponse…",
    options: [
      { label: "Moins d'une heure", score: 0 },
      { label: "Une journée", score: 1 },
      { label: "Plusieurs jours", score: 2 },
    ],
    recommendation: {
      title: "Votre priorité : répondre aux clients sans attendre",
      preview: "Réponses préparées pour les questions fréquentes, étiquettes par client et relances suivies sur WhatsApp.",
      solution: "Réponses clients WhatsApp",
    },
  },
  {
    key: "suivi",
    label: "Suivi des tâches",
    question: "Vos tâches et validations sont…",
    options: [
      { label: "Visibles par tous", score: 0 },
      { label: "Dans la tête de chacun", score: 1 },
      { label: "Souvent perdues", score: 2 },
    ],
    recommendation: {
      title: "Votre priorité : rendre vos tâches visibles",
      preview: "Un tableau simple — À faire, En cours, Terminé — pour que chacun sache où en est chaque dossier.",
      solution: "Suivi des tâches",
    },
  },
] as const;

type QuestionKey = (typeof questions)[number]["key"];

export function MaturitySimulator() {
  const [answers, setAnswers] = useState<Partial<Record<QuestionKey, number>>>({});
  const answeredCount = Object.keys(answers).length;
  const done = answeredCount === questions.length;

  const result = useMemo(() => {
    if (!done) return null;
    let worst: (typeof questions)[number] = questions[0];
    let worstScore = -1;
    let total = 0;
    for (const question of questions) {
      const score = answers[question.key] ?? 0;
      total += score;
      if (score > worstScore) {
        worstScore = score;
        worst = question;
      }
    }
    const summary =
      total <= 1
        ? "Bonne base : vos réflexes sont déjà en place. Un seul chantier peut encore vous faire gagner du temps."
        : total <= 4
          ? "Un chantier prioritaire se dégage. Commencez par lui, faites-le bien, puis passez au suivant."
          : "Plusieurs chantiers se cumulent. Commencez par le plus douloureux : le gain sera visible dès la première semaine.";
    return { worst, total, summary };
  }, [answers, done]);

  const whatsappText = result
    ? encodeURIComponent(
        `Bonjour Digifind, je viens de faire le diagnostic express sur le site. Ma priorité : ${result.worst.recommendation.title}. Je souhaite un diagnostic.`,
      )
    : "";

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-[#19B89A] px-4 py-2 text-sm font-bold text-white">
          {done ? "Diagnostic terminé" : `Question ${Math.min(answeredCount + 1, 4)} / 4`}
        </span>
        <div className="flex gap-1.5" aria-hidden="true">
          {questions.map((question) => (
            <span
              key={question.key}
              className={`h-2.5 w-10 rounded-full ${answers[question.key] !== undefined ? "bg-[#19B89A]" : "bg-white/20"}`}
            />
          ))}
        </div>
        <span className="text-sm text-white/55">{answeredCount} / 4 réponses — 4 clics suffisent.</span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {questions.map((question) => {
          const selected = answers[question.key];
          return (
            <div key={question.key} className="rounded-[1.5rem] border border-white/12 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8B48C]">{question.label}</p>
              <h3 className="mt-2 text-lg font-black leading-snug text-white">{question.question}</h3>
              <div className="mt-4 space-y-2">
                {question.options.map((option, index) => {
                  const isSelected = selected === index;
                  return (
                    <button
                      key={option.label}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setAnswers((current) => ({ ...current, [question.key]: index }))}
                      className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${
                        isSelected
                          ? "border-[#19B89A] bg-[#19B89A] text-white shadow-lg shadow-[#19B89A]/30"
                          : "border-white/15 bg-white/[0.04] text-white/80 hover:border-[#19B89A]/60 hover:text-white"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {done && result && (
        <div className="animate-digifind-rise mt-8 rounded-[2rem] bg-white p-7 text-[#123B35] shadow-2xl sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C47B3A]">Votre recommandation</p>
          <h3 className="mt-3 text-2xl font-black leading-tight sm:text-3xl">{result.worst.recommendation.title}</h3>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">{result.summary}</p>
          <div className="mt-6 rounded-2xl bg-[#F7F9F7] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#19B89A]">Aperçu de la solution adaptée</p>
            <p className="mt-2 leading-7 text-slate-700">{result.worst.recommendation.preview}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/224610007561?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full bg-[#19B89A] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#123B35]"
            >
              Envoyer ma priorité sur WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex rounded-full border border-[#123B35]/20 bg-white px-7 py-4 text-sm font-bold text-[#123B35] transition hover:-translate-y-1 hover:bg-[#F7F9F7]"
            >
              Refaire le diagnostic
            </button>
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-500">
            Recommandation indicative, calculée à partir de vos 4 réponses. Le diagnostic terrain confirme la priorité avant toute mise en place.
          </p>
        </div>
      )}
    </div>
  );
}
