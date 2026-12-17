import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { FormStatus } from "@/components/forms/form-status";

export const metadata: Metadata = {
  title: "Demande de devis logiciel à Conakry",
  description:
    "Demandez un devis à DigiFind à Conakry pour un logiciel métier, une application sur mesure, une intégration ou un conseil en digitalisation en Guinée.",
};

const etapes = [
  {
    numero: "01",
    titre: "Vous décrivez le besoin",
    texte:
      "Votre activité, ce qui bloque aujourd'hui, le résultat attendu. Pas besoin d'un cahier des charges technique.",
  },
  {
    numero: "02",
    titre: "Nous revenons avec une proposition",
    texte:
      "Une première étape concrète, son périmètre et son budget — et, si un produit existant suffit, nous vous le disons.",
  },
  {
    numero: "03",
    titre: "Vous décidez en connaissance de cause",
    texte:
      "Le projet avance par étapes mesurables : chaque investissement produit un résultat visible avant le suivant.",
  },
];

export default function QuotePage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Demande de devis"
          title="Décrivez le besoin,"
          accent="on propose le premier pas."
          text="Dites ce que votre activité doit mieux gérer. On propose une première étape adaptée à votre budget."
          image="/photos/prop-b-documents-1200.svg"
          imageAlt="Professionnelle numérisant des dossiers dans un bureau"
          caption="Un premier pas simple et mesurable."
        />

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Formulaire */}
              <Reveal>
                <FormStatus kind="quote" className="card p-7 sm:p-9">
                  <h2>Votre demande</h2>
                  <p className="mt-3 leading-7 text-[#37443C]">
                    Les champs marqués par le formulaire sont les seuls
                    indispensables ; le reste nous aide à vous répondre plus
                    justement.
                  </p>

                  <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="devis-name" className="field-label">
                        Nom complet
                      </label>
                      <input
                        id="devis-name"
                        name="name"
                        required
                        minLength={2}
                        maxLength={120}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="devis-company" className="field-label">
                        Organisation
                      </label>
                      <input
                        id="devis-company"
                        name="company"
                        maxLength={160}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="devis-sector" className="field-label">
                        Secteur d'activité
                      </label>
                      <input
                        id="devis-sector"
                        name="sector"
                        maxLength={120}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="devis-service" className="field-label">
                        Service recherché
                      </label>
                      <select
                        id="devis-service"
                        name="service"
                        required
                        defaultValue=""
                        className="field"
                      >
                        <option value="" disabled>
                          Choisir un service
                        </option>
                        <option value="Logiciel DigiFind">Logiciel DigiFind (MSP / SiteOps)</option>
                        <option value="Solution sur mesure">Solution sur mesure</option>
                        <option value="Conseil et diagnostic">Conseil et diagnostic</option>
                        <option value="Intégration">Intégration d'outils existants</option>
                        <option value="Autre besoin">Autre besoin</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="devis-email" className="field-label">
                        Email
                      </label>
                      <input
                        id="devis-email"
                        name="email"
                        type="email"
                        required
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="devis-phone" className="field-label">
                        Téléphone
                      </label>
                      <input
                        id="devis-phone"
                        name="phone"
                        type="tel"
                        required
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="devis-budget" className="field-label">
                        Budget estimatif
                      </label>
                      <input
                        id="devis-budget"
                        name="budget"
                        type="number"
                        min="0"
                        step="1"
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="devis-deadline" className="field-label">
                        Délai souhaité
                      </label>
                      <input
                        id="devis-deadline"
                        name="deadline"
                        maxLength={120}
                        className="field"
                      />
                    </div>
                  </div>
                  <div className="mt-5">
                    <label htmlFor="devis-message" className="field-label">
                      Description du besoin
                    </label>
                    <textarea
                      id="devis-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={5000}
                      className="field min-h-36"
                      placeholder="Votre activité, ce qui bloque aujourd'hui, le résultat que vous attendez…"
                    />
                  </div>
                </FormStatus>
              </Reveal>

              {/* Comment ça se passe */}
              <Reveal delay={120}>
                <aside className="space-y-6">
                  <div className="rounded-2xl border border-[#092F29]/40 bg-[#F8F8F5] p-7 sm:p-8">
                    <p className="eyebrow">Comment ça se passe</p>
                    <ol className="mt-6 space-y-6">
                      {etapes.map((etape) => (
                        <li key={etape.numero} className="flex gap-4">
                          <span className="num-copper shrink-0 text-3xl" aria-hidden="true">
                            {etape.numero}
                          </span>
                          <div>
                            <h3>{etape.titre}</h3>
                            <p className="mt-1 leading-7 text-[#37443C]">
                              {etape.texte}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-2xl bg-[#092F29] p-7 sm:p-8">
                    <h3 className="!text-[#F8F8F5]">Vous préférez en parler ?</h3>
                    <p className="mt-3 leading-7 text-[#F8F8F5]/85">
                      Écrivez-nous sur WhatsApp, du lundi au vendredi, depuis
                      Conakry.
                    </p>
                    <a
                      href="https://wa.me/224610007561"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary mt-5"
                    >
                      +224 610 00 75 61
                    </a>
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
