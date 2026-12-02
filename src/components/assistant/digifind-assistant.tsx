"use client";

import { useState } from "react";

type Message = { from: "assistant" | "user"; text: string };

const quickQuestions = [
  "Je veux un diagnostic",
  "Quels services proposez-vous ?",
  "Comment demander un devis ?",
  "Je veux parler sur WhatsApp",
];

function answerFor(text: string) {
  const value = text.toLowerCase();
  if (value.includes("whatsapp") || value.includes("parler")) {
    return "Vous pouvez écrire à Digifind sur WhatsApp au +224 610 00 75 61. Le bouton ci-dessous ouvre la conversation.";
  }
  if (value.includes("devis") || value.includes("prix") || value.includes("tarif")) {
    return "Le devis se prépare après une courte découverte : taille de l’organisation, processus à améliorer et niveau d’urgence. Vous pouvez envoyer la demande depuis la page Devis ou sur WhatsApp.";
  }
  if (value.includes("diagnostic")) {
    return "Le diagnostic mesure votre maturité numérique : documents, processus, données, sécurité, outils et compétences. Il sert à prioriser les gains rapides avant tout investissement.";
  }
  if (value.includes("formation")) {
    return "Digifind forme les équipes aux outils et à l’IA de façon pratique, pour qu’elles deviennent autonomes après le déploiement.";
  }
  if (value.includes("service") || value.includes("solution")) {
    return "Nos services : diagnostic, GED et archivage, automatisation, tableaux de bord, IA utile aux métiers, formation et accompagnement. Le bon niveau dépend de votre maturité et de votre budget.";
  }
  return "Je peux vous orienter vers le diagnostic, les services, le devis ou WhatsApp. Choisissez une question rapide ou écrivez votre besoin en quelques mots.";
}

export function DigifindAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { from: "assistant", text: "Bonjour, je suis l’assistant Digifind. Je peux vous orienter vers le bon service ou préparer votre demande." },
  ]);

  function ask(text: string) {
    const clean = text.trim();
    if (!clean) return;
    setMessages((current) => [...current, { from: "user", text: clean }, { from: "assistant", text: answerFor(clean) }]);
    setInput("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <section aria-label="Assistant Digifind" className="animate-digifind-rise w-[min(92vw,380px)] overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center gap-3 bg-[#0A2540] px-5 py-4 text-white">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1">
              <img src="/digifind-mark.svg" alt="" className="h-full w-full object-contain" />
            </span>
            <div>
              <p className="font-bold">Assistant Digifind</p>
              <p className="text-xs text-white/65">Orientation rapide, réponse humaine sur WhatsApp</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fermer l’assistant" className="ml-auto rounded-full border border-white/20 px-3 py-1 text-sm hover:bg-white/10">
              ×
            </button>
          </div>

          <div className="max-h-80 space-y-3 overflow-y-auto px-5 py-4">
            {messages.map((message, index) => (
              <p key={index} className={message.from === "assistant" ? "rounded-2xl bg-[#EAF4FB] px-4 py-3 text-sm leading-6 text-[#0A2540]" : "ml-10 rounded-2xl bg-[#0A2540] px-4 py-3 text-sm leading-6 text-white"}>
                {message.text}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 px-5 pb-3">
            {quickQuestions.map((question) => (
              <button key={question} type="button" onClick={() => ask(question)} className="rounded-full border border-[#0B84D8]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#0A2540] transition hover:bg-[#EAF4FB]">
                {question}
              </button>
            ))}
          </div>

          <form
            className="flex gap-2 border-t border-slate-100 px-5 py-4"
            onSubmit={(event) => {
              event.preventDefault();
              ask(input);
            }}
          >
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Votre question…" className="min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#0B84D8]" />
            <button type="submit" className="rounded-full bg-[#0B84D8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#075E9E]">
              Envoyer
            </button>
          </form>

          <div className="flex gap-2 px-5 pb-5">
            <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="flex-1 rounded-full bg-[#0A2540] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#075E9E]">
              WhatsApp
            </a>
            <a href="/devis" className="flex-1 rounded-full border border-[#0A2540]/20 px-4 py-2.5 text-center text-sm font-semibold text-[#0A2540] hover:bg-[#EAF4FB]">
              Devis
            </a>
          </div>
        </section>
      )}

      <button type="button" onClick={() => setOpen((value) => !value)} aria-label="Ouvrir l’assistant Digifind" className="animate-digifind-pulse flex items-center gap-3 rounded-full bg-[#0A2540] py-2 pl-2 pr-5 text-white shadow-2xl transition hover:-translate-y-0.5 hover:bg-[#075E9E]">
        <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white p-1">
          <img src="/digifind-mark.svg" alt="" className="h-full w-full object-contain" />
        </span>
        <span className="text-left">
          <span className="block text-sm font-bold">Besoin d’aide ?</span>
          <span className="block text-xs text-white/65">Assistant Digifind</span>
        </span>
      </button>
    </div>
  );
}
