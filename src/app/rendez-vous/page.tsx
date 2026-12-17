import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { FormStatus } from "@/components/forms/form-status";

export const metadata: Metadata = {
  title: "Rendez-vous avec DigiFind à Conakry",
  description:
    "Planifiez un échange avec DigiFind à Conakry : programme pilote, logiciel métier, développement d’application sur mesure ou conseil en digitalisation.",
};

const preparations = [
  "Vos outils actuels : cahiers, fichiers, messages, logiciels utilisés",
  "Un exemple concret de ce qui bloque ou prend trop de temps",
  "Les personnes concernées : qui fait quoi, qui valide quoi",
  "Votre horizon : ce que vous aimeriez avoir amélioré en premier",
];

export default function AppointmentPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Rendez-vous"
          title="Planifiez un échange"
          accent="sur votre activité."
          text="Vos cahiers, vos fichiers, vos outils. Vous repartez avec un cap clair, sans engagement."
          image="/photos/prop-b-ong-1200.svg"
          imageAlt="Professionnels africains collaborant autour d'une table"
          caption="Montrez-nous votre travail réel."
        />

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              {/* Préparer l'échange */}
              <Reveal>
                <aside className="space-y-6">
                  <div className="card p-7 sm:p-8">
                    <p className="eyebrow">Préparer l'échange</p>
                    <h2 className="mt-4">Ce qui rend la discussion utile</h2>
                    <ul className="mt-6 space-y-4">
                      {preparations.map((item) => (
                        <li key={item} className="flex gap-3 leading-7 text-[#37443C]">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C78C5B]" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 border-t border-[#092F29]/40 pt-5 leading-7 text-[#37443C]">
                      Rien de tout cela n'est obligatoire : si vous ne savez pas
                      par où commencer, c'est précisément le rôle du diagnostic.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#092F29] p-7 sm:p-8">
                    <p className="signature text-2xl leading-snug text-[#F8F8F5]">
                      « La technologie au service de votre métier. »
                    </p>
                    <p className="mt-4 leading-7 text-[#F8F8F5]/85">
                      Basés à Conakry, nous répondons sur WhatsApp du lundi au
                      vendredi :{" "}
                      <a
                        href="https://wa.me/224610007561"
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-[#D9A97E] underline decoration-[#C78C5B] underline-offset-4 hover:text-[#F8F8F5]"
                      >
                        +224 610 00 75 61
                      </a>
                      .
                    </p>
                  </div>
                </aside>
              </Reveal>

              {/* Formulaire */}
              <Reveal delay={120}>
                <FormStatus kind="appointment" className="card p-7 sm:p-9">
                  <h2>Votre demande de rendez-vous</h2>
                  <p className="mt-3 leading-7 text-[#37443C]">
                    Indiquez le moment qui vous convient : nous confirmons sur
                    WhatsApp.
                  </p>

                  <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="rdv-name" className="field-label">
                        Nom complet
                      </label>
                      <input
                        id="rdv-name"
                        name="name"
                        required
                        minLength={2}
                        maxLength={120}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="rdv-company" className="field-label">
                        Entreprise
                      </label>
                      <input
                        id="rdv-company"
                        name="company"
                        maxLength={160}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="rdv-email" className="field-label">
                        Email
                      </label>
                      <input
                        id="rdv-email"
                        name="email"
                        type="email"
                        required
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="rdv-phone" className="field-label">
                        Téléphone
                      </label>
                      <input
                        id="rdv-phone"
                        name="phone"
                        type="tel"
                        required
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="rdv-subject" className="field-label">
                        Objet du rendez-vous
                      </label>
                      <input
                        id="rdv-subject"
                        name="subject"
                        required
                        maxLength={120}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="rdv-service" className="field-label">
                        Type de prestation
                      </label>
                      <select
                        id="rdv-service"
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
                      <label htmlFor="rdv-date" className="field-label">
                        Date souhaitée
                      </label>
                      <input
                        id="rdv-date"
                        name="date"
                        type="date"
                        required
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="rdv-time" className="field-label">
                        Heure souhaitée
                      </label>
                      <input
                        id="rdv-time"
                        name="time"
                        type="time"
                        required
                        className="field"
                      />
                    </div>
                  </div>
                  <div className="mt-5">
                    <label htmlFor="rdv-message" className="field-label">
                      Message complémentaire
                    </label>
                    <textarea
                      id="rdv-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={5000}
                      className="field min-h-32"
                      placeholder="Votre activité et le sujet que vous souhaitez aborder…"
                    />
                  </div>
                  <div className="mt-5 max-w-md">
                    <label htmlFor="rdv-mode" className="field-label">
                      Mode de rencontre
                    </label>
                    <select id="rdv-mode" name="mode" className="field">
                      <option value="visio">Visioconférence</option>
                      <option value="presentiel">Présentiel</option>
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
