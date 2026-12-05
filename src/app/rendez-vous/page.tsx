import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { FormStatus } from "@/components/forms/form-status";

export default function AppointmentPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero eyebrow="Rendez-vous" title="Planifiez un échange" accent="sur votre blocage." text="Choisissez un moment pour montrer vos cahiers, messages ou dossiers actuels et repartir avec un premier cap clair." />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
<FormStatus kind="appointment" className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Nom complet</label>
              <input name="name" required minLength={2} maxLength={120} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#07182E]" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Entreprise</label>
              <input name="company" maxLength={160} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#07182E]" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
              <input name="email" type="email" required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#07182E]" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Téléphone</label>
              <input name="phone" type="tel" required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#07182E]" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Objet du rendez-vous</label>
              <input name="subject" required maxLength={120} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#07182E]" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Type de prestation</label>
              <select name="service" required defaultValue="" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#07182E]">
                <option value="" disabled>Choisir un service</option>
                <option value="Audit">Audit</option>
                <option value="Digitalisation">Digitalisation</option>
                <option value="Automatisation">Automatisation</option>
                <option value="IA">IA</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Date souhaitée</label>
              <input name="date" type="date" required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#07182E]" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Heure souhaitée</label>
              <input name="time" type="time" required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#07182E]" />
            </div>
          </div>
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium text-slate-700">Message complémentaire</label>
            <textarea name="message" required minLength={10} maxLength={5000} className="min-h-32 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#07182E]" />
          </div>
          <div className="mt-5 max-w-md">
            <label className="mb-2 block text-sm font-medium text-slate-700">Mode de rencontre</label>
            <select name="mode" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#07182E]">
              <option value="visio">Visioconférence</option>
              <option value="presentiel">Présentiel</option>
            </select>
          </div>
        </FormStatus>
        </div>
      </main>
      <Footer />
    </>
  );
}
