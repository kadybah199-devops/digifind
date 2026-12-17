import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { FormStatus } from "@/components/forms/form-status";

export const metadata: Metadata = {
  title: "Contact à Conakry",
  description:
    "Contactez DigiFind, cabinet de conseil et d'intégration à Conakry : diagnostic numérique, conseil, automatisation, intelligence artificielle, développement logiciel et formation pour les organisations en Guinée.",
};

type ContactSearchParams = {
  objet?: string | string[];
  service?: string | string[];
};

function firstValue(value: string | string[] | undefined, maxLength: number) {
  const text = Array.isArray(value) ? value[0] : value;
  return text?.trim().slice(0, maxLength) ?? "";
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<ContactSearchParams>;
}) {
  return (
    <Suspense
      fallback={
        <>
          <Header />
          <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <p className="eyebrow">Contact</p>
            <h1 className="mt-5">Parlons de votre métier.</h1>
          </main>
          <Footer />
        </>
      }
    >
      <ContactContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ContactContent({
  searchParams,
}: {
  searchParams: Promise<ContactSearchParams>;
}) {
  const params = await searchParams;
  const subject = firstValue(params.objet, 160);
  const service = firstValue(params.service, 80) || "Contact";
  const isPilot = service === "Programme pilote";
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Parlons de"
          accent="votre métier."
          text="Décrivez votre activité et votre besoin. Réponse sur WhatsApp, du lundi au vendredi."
          image="/photos/prop-b-contact-1200.svg"
          imageAlt="Entrepreneur africain au travail, concentré sur son activité"
          caption="Écrivez. On répond sur WhatsApp."
        />

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              {/* Coordonnées */}
              <Reveal>
                <div className="space-y-6">
                  <div className="rounded-2xl bg-[#092F29] p-7 sm:p-8">
                    <p className="eyebrow eyebrow-on-dark">Le plus direct</p>
                    <h2 className="mt-4 !text-[#F8F8F5]">WhatsApp</h2>
                    <p className="mt-3 leading-7 text-[#F8F8F5]/85">
                      Écrivez-nous directement, ou envoyez le formulaire
                      ci-contre : dans les deux cas, la conversation continue
                      sur WhatsApp.
                    </p>
                    <a
                      href="https://wa.me/224610007561"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary mt-6"
                    >
                      +224 610 00 75 61
                    </a>
                  </div>

                  <dl className="card space-y-5 p-7 sm:p-8">
                    <div>
                      <dt className="eyebrow">Localisation</dt>
                      <dd className="mt-2 text-lg text-[#202A26]">
                        Conakry, Guinée
                      </dd>
                    </div>
                    <div className="border-t border-[#092F29]/40 pt-5">
                      <dt className="eyebrow">Disponibilité</dt>
                      <dd className="mt-2 text-lg text-[#202A26]">
                        Du lundi au vendredi, sur WhatsApp
                      </dd>
                    </div>
                    <div className="border-t border-[#092F29]/40 pt-5">
                      <dt className="eyebrow">Sujets</dt>
                      <dd className="mt-2 leading-7 text-[#37443C]">
                        Diagnostic numérique, conseil, automatisation, intelligence
                        artificielle, développement logiciel, formation, partenariat.
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>

              {/* Formulaire */}
              <Reveal delay={120}>
                <FormStatus kind="contact" className="card p-7 sm:p-9">
                  <h2>Écrivez-nous</h2>
                  <p className="mt-3 leading-7 text-[#37443C]">
                    {isPilot
                      ? "Présentez votre activité, vos sites ou contrats actuels et ce que vous souhaitez tester pendant le programme pilote."
                      : "Quelques lignes sur votre activité et ce que vous cherchez à améliorer suffisent pour commencer."}
                  </p>

                  <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="field-label">
                        Nom complet
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        required
                        minLength={2}
                        maxLength={120}
                        className="field"
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="field-label">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        className="field"
                        placeholder="vous@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="field-label">
                        Téléphone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        className="field"
                        placeholder="+224 ..."
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="field-label">
                        Objet
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        required
                        maxLength={160}
                        className="field"
                        placeholder="Par exemple : un outil pour suivre nos interventions"
                        defaultValue={subject}
                      />
                    </div>
                  </div>
                  <div className="mt-5">
                    <label htmlFor="contact-message" className="field-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={5000}
                      className="field min-h-36"
                      placeholder="Décrivez votre activité, votre besoin et ce qui bloque aujourd'hui…"
                    />
                  </div>
                  <div className="mt-5">
                    <label htmlFor="contact-service" className="field-label">
                      Motif de contact
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      className="field"
                      defaultValue={service}
                    >
                      {[
                        "Diagnostic numérique",
                        "Conseil",
                        "Automatisation",
                        "Intelligence artificielle",
                        "Développement logiciel",
                        "Formation",
                        "Partenariat",
                        "Programme pilote",
                        "Autre demande",
                        "Contact",
                      ].map((motif) => (
                        <option key={motif} value={motif}>
                          {motif === "Contact" ? "Autre demande" : motif}
                        </option>
                      ))}
                    </select>
                  </div>
                </FormStatus>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
