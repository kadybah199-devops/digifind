"use client";

import { useState } from "react";

export function TransformationSlider() {
  const [value, setValue] = useState(55);

  return (
    <div>
      <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] border border-slate-200 bg-[#F3F6F9] shadow-xl">
        <div className="absolute inset-0 p-7 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">Avant</p>
          <h3 className="mt-3 max-w-sm text-3xl font-black text-[#0A2540]">Le papier décide du rythme.</h3>
          <div aria-hidden="true" className="absolute bottom-8 left-7 right-7 grid grid-cols-3 gap-3 sm:left-9 sm:right-auto sm:w-[420px]">
            {["Dossier ?", "Saisie ×2", "Chiffres ?"].map((label, index) => (
              <div key={label} className={`rounded-2xl border border-slate-200 bg-white p-4 text-sm font-bold text-slate-500 shadow-sm ${index === 1 ? "rotate-2" : "-rotate-2"}`}>
                {label}
                <div className="mt-3 space-y-2">
                  <span className="block h-2 rounded-full bg-slate-200" />
                  <span className="block h-2 w-2/3 rounded-full bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-0 bg-[#0A2540] p-7 text-white sm:p-9" style={{ clipPath: `inset(0 0 0 ${value}%)` }}>
          <div aria-hidden="true" className="digifind-grid-bg absolute inset-0 opacity-60" />
          <div aria-hidden="true" className="animate-digifind-scan absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-[#9fd8ff]/25 to-transparent" />
          <div className="relative ml-auto max-w-sm text-right">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9fd8ff]">Après Digifind</p>
            <h3 className="mt-3 text-3xl font-black">L’organisation pilote.</h3>
          </div>
          <div aria-hidden="true" className="absolute bottom-8 right-7 w-[min(420px,calc(100%-3.5rem))] rounded-[1.5rem] border border-white/15 bg-white/10 p-5 backdrop-blur sm:right-9">
            {[
              ["Documents", "86%"],
              ["Processus", "72%"],
              ["Décisions", "64%"],
            ].map(([label, width]) => (
              <div key={label} className="mb-4 last:mb-0">
                <div className="flex justify-between text-xs font-bold text-white/70"><span>{label}</span><span>{width}</span></div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gradient-to-r from-[#0B84D8] to-[#9fd8ff]" style={{ width }} /></div>
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="absolute inset-y-0 w-1 bg-[#0B84D8] shadow-[0_0_30px_rgba(11,132,216,0.7)]" style={{ left: `${value}%` }} />
        <div aria-hidden="true" className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#0B84D8] text-lg font-black text-white shadow-xl" style={{ left: `${value}%` }}>
          ↔
        </div>
      </div>
      <input aria-label="Comparer avant et après" type="range" min={5} max={95} value={value} onChange={(event) => setValue(Number(event.target.value))} className="digifind-range mt-5 w-full" />
      <div className="mt-2 flex justify-between text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
        <span>Avant</span>
        <span>Après</span>
      </div>
    </div>
  );
}
