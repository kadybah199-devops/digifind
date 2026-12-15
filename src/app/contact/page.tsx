import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { FormStatus } from "@/components/forms/form-status";

export const metadata: Metadata = {
  title: "Contact — DigiFind",
  description:
    "Contactez DigiFind, éditeur de solutions numériques métier à Conakry : logiciels, solutions sur mesure et conseil. Réponse sur WhatsApp du lundi au vendredi.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Parlons de"
          accent="votre métier."
          text="Un logiciel à construire, un outil à intégrer, un choix technologique à trancher : décrivez votre activité et votre besoin. Nous répondons sur WhatsApp, du lundi au vendredi."
        />

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              {/* Coordonnées */}
              <Reveal>
                <div className="space-y-6">
                  <div className="rounded-2xl bg-[#073F35] p-7 sm:p-8">
                    <p className="eyebrow eyebrow-on-dark">Le plus direct</p>
                    <h2 className="mt-4 !text-[#F4F1E9]">WhatsApp</h2>
                    <p className="mt-3 leading-7 text-[#F4F1E9]/85">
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
                      <dd className="mt-2 text-lg text-[#202C29]">
                        Conakry, Guinée
                      </dd>
                    </div>
                    <div className="border-t border-[#E0D8C4] pt-5">
                      <dt className="eyebrow">Disponibilité</dt>
                      <dd className="mt-2 text-lg text-[#202C29]">
                        Du lundi au vendredi, sur WhatsApp
                      </dd>
                    </div>
                    <div className="border-t border-[#E0D8C4] pt-5">
                      <dt className="eyebrow">Sujets</dt>
                      <dd className="mt-2 leading-7 text-[#4C5A54]">
                        Logiciels métier DigiFind, développement sur mesure,
                        intégration, diagnostic et conseil.
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>

              {/* Formulaire */}
              <Reveal delay={120}>
                <FormStatus kind="contact" className="card p-7 sm:p-9">
                  <h2>Écrivez-nous</h2>
                  <p className="mt-3 leading-7 text-[#4C5A54]">
                    Quelques lignes sur votre activité et ce que vous cherchez
                    à améliorer suffisent pour commencer.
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
                  <input type="hidden" name="service" value="Contact" />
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
