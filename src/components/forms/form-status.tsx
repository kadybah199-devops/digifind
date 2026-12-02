"use client";

import { useState } from "react";

type Props = { kind: "contact" | "quote" | "appointment"; children: React.ReactNode; className?: string };

export function FormStatus({ kind, children, className }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    setWhatsappUrl("");
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const values = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, kind }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Une erreur est survenue.");
      formElement.reset();
      setState("sent");
      setMessage("Merci, votre demande a bien été envoyée. Notre équipe vous répondra rapidement.");
    } catch (error) {
      const lines = [
        "Bonjour Digifind, je vous écris depuis le site.",
        values.name ? `Nom : ${values.name}` : "",
        values.company ? `Organisation : ${values.company}` : "",
        values.service ? `Service : ${values.service}` : "",
        values.subject ? `Objet : ${values.subject}` : "",
        values.date ? `Date souhaitée : ${values.date}${values.time ? ` à ${values.time}` : ""}` : "",
        values.message ? `Message : ${values.message}` : "",
      ].filter(Boolean);
      setWhatsappUrl(`https://wa.me/224610007561?text=${encodeURIComponent(lines.join("\n"))}`);
      setState("error");
      setMessage(error instanceof Error ? `${error.message} Vous pouvez envoyer la même demande sur WhatsApp, le message est déjà préparé.` : "Une erreur est survenue. Vous pouvez envoyer la même demande sur WhatsApp, le message est déjà préparé.");
    }
  }

  return (
    <form onSubmit={submit} className={className}>
      {children}
      <button disabled={state === "sending"} type="submit" className="mt-6 inline-flex rounded-full bg-[#00A6FB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0077B6] disabled:cursor-wait disabled:opacity-60">
        {state === "sending" ? "Envoi en cours…" : kind === "contact" ? "Envoyer le message" : kind === "quote" ? "Envoyer la demande" : "Demander un rendez-vous"}
      </button>
      {message && <p role="status" aria-live="polite" className={`mt-4 text-sm ${state === "error" ? "text-red-700" : "text-emerald-800"}`}>{message}</p>}
      {whatsappUrl && (
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full bg-[#07182E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0077B6]">
          Envoyer sur WhatsApp
        </a>
      )}
    </form>
  );
}
