export function AiBeforeAfter() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
      <article className="digifind-section-shadow rounded-[1.8rem] border border-slate-200 bg-white p-6 sm:p-7">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Entrée — avant</p>
        <h3 className="mt-3 text-xl font-black leading-tight text-[#0F172A]">Un message désordonné, une facture papier</h3>
        <div className="mt-5 rounded-2xl bg-[#F8FAFC] p-5">
          <p className="text-sm leading-7 text-slate-600">
            « slt c pour la facture du mois dernier je sais plus combien je doit et kan je doit payer merci »
          </p>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Message client reçu — exemple</p>
        </div>
        <div className="mt-4 rounded-2xl border border-dashed border-[#0F172A]/25 bg-[#F8FAFC] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Facture fournisseur — photo</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Facture n° 042 — Papeterie du Centre
            <br />
            Montant : 485 000 GNF — Échéance : 20 déc. 2026
          </p>
        </div>
      </article>

      <div className="flex items-center justify-center" aria-hidden="true">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EA580C] text-xl font-black text-white shadow-xl lg:rotate-0">→</span>
      </div>

      <article className="digifind-section-shadow rounded-[1.8rem] border-2 border-[#EA580C] bg-[#0F172A] p-6 text-white sm:p-7">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#FFEDD5]">Sortie IA — encadrée</p>
        <h3 className="mt-3 text-xl font-black leading-tight">L’IA extrait, vous validez</h3>
        <div className="mt-5 space-y-2">
          {[
            ["Montant", "485 000 GNF"],
            ["Date d’échéance", "20 décembre 2026"],
            ["Fournisseur", "Papeterie du Centre"],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.07] px-4 py-3">
              <span className="text-sm text-white/60">{label}</span>
              <span className="text-sm font-black">{value}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-white/[0.07] p-5">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#FFEDD5]">Brouillon de relance prêt</p>
          <p className="mt-2 text-sm leading-7 text-white/85">
            « Bonjour, votre facture n° 042 de 485 000 GNF arrive à échéance le 20 décembre. Merci de confirmer votre règlement. »
          </p>
        </div>
        <p className="mt-4 inline-flex rounded-full bg-[#EA580C] px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-white">
          À valider par vous — rien n’est envoyé seul
        </p>
        <p className="mt-4 text-sm leading-6 text-white/60">
          L’IA prépare, vous gardez la décision. Aucune donnée confidentielle n’est partagée sans votre accord.
        </p>
      </article>
    </div>
  );
}
