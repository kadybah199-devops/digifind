"use client";

import { useState } from "react";

type Props = { kind: "contact" | "quote" | "appointment"; children: React.ReactNode; className?: string };

export function FormStatus({ kind, children, className }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "ready" | "error">("idle");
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
    const lines = [
      kind === "quote" ? "Bonjour Digifind, je demande un devis depuis le site." : kind === "appointment" ? "Bonjour Digifind, je demande un rendez-vous depuis le site." : "Bonjour Digifind, je vous écris depuis le site.",
      values.name ? `Nom : ${values.name}` : "",
      values.company ? `Organisation : ${values.company}` : "",
      values.sector ? `Secteur : ${values.sector}` : "",
      values.email ? `Email : ${values.email}` : "",
      values.phone ? `Téléphone : ${values.phone}` : "",
      values.service ? `Service : ${values.service}` : "",
      values.subject ? `Objet : ${values.subject}` : "",
      values.budget ? `Budget estimatif : ${values.budget}` : "",
      values.deadline ? `Délai souhaité : ${values.deadline}` : "",
      values.date ? `Date souhaitée : ${values.date}${values.time ? ` à ${values.time}` : ""}` : "",
      values.mode ? `Mode : ${values.mode === "visio" ? "Visio" : "Présentiel"}` : "",
      values.message ? `Message : ${values.message}` : "",
    ].filter(Boolean);
    const readyWhatsappUrl = `https://wa.me/224610007561?text=${encodeURIComponent(lines.join("\n"))}`;
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, kind }),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (response.ok) {
        formElement.reset();
        setState("sent");
        setMessage("Merci, votre demande a bien été envoyée. Notre équipe vous répondra rapidement.");
        return;
      }
      if (response.status === 400) {
        setState("error");
        setMessage(result.error || "Vérifiez les champs du formulaire.");
        return;
      }
      setWhatsappUrl(readyWhatsappUrl);
      setState("ready");
      setMessage("Votre demande est prête. Touchez le bouton WhatsApp pour l’envoyer à Digifind.");
    } catch {
      setWhatsappUrl(readyWhatsappUrl);
      setState("ready");
      setMessage("Votre demande est prête. Touchez le bouton WhatsApp pour l’envoyer à Digifind.");
    }
  }

  return (
    <form onSubmit={submit} className={className}>
      {children}
      <button disabled={state === "sending"} type="submit" className="mt-6 inline-flex rounded-full bg-[#00A6FB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0077B6] disabled:cursor-wait disabled:opacity-60">
        {state === "sending" ? "Envoi en cours…" : kind === "contact" ? "Envoyer le message" : kind === "quote" ? "Envoyer la demande" : "Demander un rendez-vous"}
      </button>
      {message && <p role="status" aria-live="polite" className={`mt-4 text-sm font-medium ${state === "error" ? "text-red-700" : "text-emerald-800"}`}>{message}</p>}
      {whatsappUrl && (
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-[#07182E] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1EBE5D]">
          Envoyer sur WhatsApp
        </a>
      )}
    </form>
  );
}
