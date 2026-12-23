"use client";

import { useState } from "react";

type Message = { from: "assistant" | "user"; text: string };

const quickQuestions = [
  "Quels logiciels proposez-vous ?",
  "Je veux une démonstration",
  "Comment demander un devis ?",
  "Je veux parler sur WhatsApp",
];

function answerFor(text: string) {
  const value = text.toLowerCase();
  if (value.includes("whatsapp") || value.includes("parler")) {
    return "Vous pouvez écrire à DigiFind sur WhatsApp au +224 610 00 75 61. Le bouton ci-dessous ouvre la conversation.";
  }
  if (value.includes("démonstration") || value.includes("demonstration") || value.includes("démo") || value.includes("demo")) {
    return "Nos deux logiciels, DigiFind MSP et DigiFind SiteOps, sont en pilote sur invitation. Leurs pages montrent les captures réelles des applications ; la demande d'accès se dépose dans chaque application, ou écrivez-nous sur WhatsApp.";
  }
  if (value.includes("devis") || value.includes("prix") || value.includes("tarif")) {
    return "Le devis se prépare après une courte découverte : votre activité, le problème à résoudre et vos délais. Vous pouvez envoyer la demande depuis la page Devis ou sur WhatsApp.";
  }
  if (value.includes("logiciel") || value.includes("produit") || value.includes("msp") || value.includes("siteops")) {
    return "DigiFind propose deux logiciels métier en pilote sur invitation : DigiFind MSP pour les prestataires informatiques et DigiFind SiteOps pour les services multisites. Leurs pages montrent les captures réelles, les modules et le parcours pilote.";
  }
  if (value.includes("conseil") || value.includes("diagnostic")) {
    return "Notre pôle Consulting vous aide à choisir les bons outils et à organiser vos processus avant d'investir. Décrivez votre besoin via la page Contact ou sur WhatsApp.";
  }
  if (value.includes("formation")) {
    return "DigiFind Academy, notre pôle formation, est en développement. En attendant, nous accompagnons vos équipes lors du déploiement de chaque solution.";
  }
  return "Je peux vous orienter vers nos logiciels, une démonstration, un devis ou WhatsApp. Choisissez une question rapide ou écrivez votre besoin en quelques mots.";
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 fill-current">
      <path d="M12 2.1a9.9 9.9 0 0 0-8.5 15L2.2 21.9l4.9-1.3A9.9 9.9 0 1 0 12 2.1Zm5.5 13.7c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.1.2-3.5-.7-3-1.2-4.9-4.2-5-4.4-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.1.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l1-1.2c.2-.3.4-.2.7-.1l2 .9c.3.2.5.3.6.4 0 .2 0 .7-.2 1.3Z" />
    </svg>
  );
}

export function DigifindAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { from: "assistant", text: "Bonjour, je suis l'assistant DigiFind. Je peux vous orienter vers nos logiciels, nos services ou préparer votre demande." },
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
        <section aria-label="Assistant DigiFind" className="animate-digifind-rise w-[min(92vw,380px)] overflow-hidden rounded-2xl border border-[#DCE5DE] bg-white shadow-2xl">
          <div className="flex items-center gap-3 bg-[#092F29] px-5 py-4 text-[#F8F8F5]">
            <img src="/digifind-logo-ivoire.svg" alt="" className="h-9 w-9" />
            <div>
              <p className="font-ui text-sm font-bold">Assistant DigiFind</p>
              <p className="signature text-sm text-[#D9A97E]">La technologie au service de votre métier.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fermer l'assistant" className="font-ui ml-auto rounded-full border border-[#F8F8F5]/30 px-3 py-1 text-sm hover:bg-white/10">
              ×
            </button>
          </div>

          <div className="max-h-80 space-y-3 overflow-y-auto px-5 py-4">
            {messages.map((message, index) => (
              <p key={index} className={message.from === "assistant" ? "rounded-2xl bg-[#F8F8F5] px-4 py-3 text-[15px] leading-6 text-[#202A26]" : "ml-10 rounded-2xl bg-[#092F29] px-4 py-3 text-[15px] leading-6 text-[#F8F8F5]"}>
                {message.text}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 px-5 pb-3">
            {quickQuestions.map((question) => (
              <button key={question} type="button" onClick={() => ask(question)} className="font-ui rounded-full border border-[#C78C5B]/50 bg-white px-3 py-1.5 text-xs font-bold text-[#092F29] transition hover:bg-[#F8F8F5]">
                {question}
              </button>
            ))}
          </div>

          <form
            className="flex gap-2 border-t border-[#DCE5DE] px-5 py-4"
            onSubmit={(event) => {
              event.preventDefault();
              ask(input);
            }}
          >
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Votre question…" className="font-ui min-w-0 flex-1 rounded-full border border-[#DCE5DE] bg-[#F8F8F5] px-4 py-2.5 text-sm outline-none focus:border-[#116B53]" />
            <button type="submit" className="font-ui rounded-lg bg-[#116B53] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#092F29]">
              Envoyer
            </button>
          </form>

          <div className="flex gap-2 px-5 pb-5">
            <a href="https://wa.me/224610007561" target="_blank" rel="noreferrer" className="font-ui flex-1 rounded-lg bg-[#092F29] px-4 py-2.5 text-center text-sm font-bold text-[#F8F8F5] hover:bg-[#116B53]">
              WhatsApp
            </a>
            <a href="/contact" className="font-ui flex-1 rounded-lg border border-[#092F29]/30 px-4 py-2.5 text-center text-sm font-bold text-[#092F29] hover:bg-[#F8F8F5]">
              Démonstration
            </a>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Fermer l'assistant DigiFind" : "Ouvrir l'assistant DigiFind"}
        aria-expanded={open}
        className="animate-digifind-pulse flex h-16 w-16 items-center justify-center rounded-full bg-[#116B53] text-white shadow-[0_16px_40px_rgba(7,63,53,0.35)] transition hover:-translate-y-0.5 hover:bg-[#092F29]"
      >
        <WhatsAppIcon />
      </button>
    </div>
  );
}
