const caseTypeBadge = (
  <span className="inline-flex rounded-full bg-[#FFEDD5]/25 px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-[#EA580C]">
    Exemple — cas type
  </span>
);

function TreasuryMockup() {
  const rows = [
    { client: "Mairie de Kaloum", amount: "1 250 000 GNF", status: "Payé", tone: "bg-[#0D9488]/15 text-[#0D9488]" },
    { client: "École privée Les Lauriers", amount: "850 000 GNF", status: "En retard · 12 j", tone: "bg-[#B45309]/15 text-[#B45309]" },
    { client: "ONG Aide & Co", amount: "2 000 000 GNF", status: "À relancer", tone: "bg-[#B45309]/15 text-[#B45309]" },
  ];
  return (
    <article className="digifind-section-shadow flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-slate-200 bg-white">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-[#F8FAFC] px-5 py-3">
        <span className="h-3 w-3 rounded-full bg-[#EA580C]" />
        <span className="h-3 w-3 rounded-full bg-[#EA580C]" />
        <span className="h-3 w-3 rounded-full bg-[#F1F5F9]" />
        <span className="ml-2 text-xs font-bold text-slate-400">digifind — tableau de bord</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-black leading-tight text-[#0F172A]">Trésorerie, en un coup d’œil</h3>
            <p className="mt-1 text-sm text-slate-500">Qui doit payer, combien, depuis quand.</p>
          </div>
          {caseTypeBadge}
        </div>
        <div className="mt-5 space-y-2">
          {rows.map((row) => (
            <div key={row.client} className="flex items-center justify-between gap-3 rounded-xl bg-[#F8FAFC] px-4 py-3">
              <span className="text-sm font-bold text-[#0F172A]">{row.client}</span>
              <span className="text-sm font-bold text-slate-600">{row.amount}</span>
              <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-black ${row.tone}`}>{row.status}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between rounded-xl bg-[#0F172A] px-4 py-3 text-white">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFEDD5]">Encaissé ce mois</span>
          <span className="text-lg font-black">4 100 000 GNF</span>
        </div>
      </div>
    </article>
  );
}

function ReceiptMockup() {
  return (
    <article className="digifind-section-shadow flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-slate-200 bg-white">
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#EA580C]">Digifind — Reçu de paiement</p>
            <h3 className="mt-2 text-xl font-black leading-tight text-[#0F172A]">Reçu PDF, généré automatiquement</h3>
          </div>
          {caseTypeBadge}
        </div>
        <div className="relative mt-5 flex-1 rounded-2xl border border-dashed border-[#0F172A]/25 bg-[#F8FAFC] p-5">
          <div className="flex justify-between text-sm">
            <span className="font-bold text-[#0F172A]">Reçu n° DF-2026-0142</span>
            <span className="text-slate-500">12 nov. 2026</span>
          </div>
          <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
            <p><strong className="text-[#0F172A]">Élève :</strong> A. D. — École privée (exemple)</p>
            <p><strong className="text-[#0F172A]">Objet :</strong> Frais de scolarité — Trimestre 2</p>
            <p><strong className="text-[#0F172A]">Montant :</strong> 350 000 GNF</p>
            <p><strong className="text-[#0F172A]">Règlement :</strong> Orange Money</p>
          </div>
          <span className="absolute right-5 top-16 rotate-[-8deg] rounded-lg border-2 border-[#0D9488] px-3 py-1 text-sm font-black uppercase tracking-[0.2em] text-[#0D9488]">
            Payé
          </span>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-500">
          Le reçu est créé dès le paiement enregistré, numéroté et retrouvable — plus de reçu réécrit à la main.
        </p>
      </div>
    </article>
  );
}

function WhatsappMockup() {
  return (
    <article className="digifind-section-shadow flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-slate-200 bg-white">
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-black leading-tight text-[#0F172A]">Fil WhatsApp Business structuré</h3>
            <p className="mt-1 text-sm text-slate-500">Commandes, avances et restes à payer, sans cahier.</p>
          </div>
          {caseTypeBadge}
        </div>
        <div className="mt-5 flex-1 rounded-2xl bg-[#0F172A] p-4">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EA580C] text-sm font-black text-white">D</span>
            <div>
              <p className="text-sm font-black text-white">Boutique du marché</p>
              <p className="text-xs text-white/55">WhatsApp Business · en ligne</p>
            </div>
          </div>
          <div className="mt-4 space-y-3 text-sm leading-6">
            <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white/10 px-4 py-2.5 text-white/85">
              Bonjour, je voudrais commander 2 cartons.
            </p>
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-[#EA580C] px-4 py-2.5 font-semibold text-white">
              Bonjour ! Commande notée : 2 cartons — 150 000 GNF. Avance : 50 000 GNF. Reste : 100 000 GNF.
            </p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white/10 px-4 py-2.5 text-white/85">
              Merci, je paie le reste demain.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {["/prix", "/delai", "/paiement"].map((chip) => (
              <span key={chip} className="rounded-full border border-[#FFEDD5]/50 bg-white/5 px-3 py-1 text-xs font-bold text-[#FFEDD5]">
                {chip}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-500">
          Chaque commande est reliée au tableau de suivi : plus aucune commande oubliée dans les messages.
        </p>
      </div>
    </article>
  );
}

export function ProofMockups() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <TreasuryMockup />
      <ReceiptMockup />
      <WhatsappMockup />
    </div>
  );
}
