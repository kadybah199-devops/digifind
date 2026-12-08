import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { FormStatus } from "@/components/forms/form-status";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero eyebrow="Contact" title="Parlez-nous" accent="du blocage réel." text="Paiement en retard, dossier introuvable, validation qui traîne : dites-nous ce qui bloque, nous répondons sur WhatsApp." />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="mt-2 space-y-5 text-slate-700">
              <p><strong>WhatsApp :</strong> <a className="font-semibold text-[#0F172A] hover:text-[#EA580C]" href="https://wa.me/224610007561">+224 610 00 75 61</a></p>
              <p><strong>Réponse :</strong> sur WhatsApp, du lundi au vendredi</p>
              <p><strong>Localisation :</strong> Conakry, Guinée</p>
            </div>
          </div>

          <FormStatus kind="contact" className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Nom complet</label>
                <input name="name" required minLength={2} maxLength={120} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0 focus:border-[#0F172A]" placeholder="Votre nom" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
                <input name="email" type="email" required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#0F172A]" placeholder="vous@email.com" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Téléphone</label>
                <input name="phone" type="tel" required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#0F172A]" placeholder="+224 ..." />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Objet</label>
                <input name="subject" required maxLength={160} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#0F172A]" placeholder="Demande de devis" />
              </div>
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-slate-700">Message</label>
              <textarea name="message" required minLength={10} maxLength={5000} className="min-h-36 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#0F172A]" placeholder="Expliquez votre besoin..." />
            </div>
            <input type="hidden" name="service" value="Contact" />
          </FormStatus>
        </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
