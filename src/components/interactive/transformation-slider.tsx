"use client";

import { useState } from "react";

export function TransformationSlider() {
  const [value, setValue] = useState(55);

  return (
    <div>
      <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl">
        <div className="grid min-h-[340px] md:grid-cols-2">
          <div className="bg-[#F3F6F9] p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">Avant</p>
            <h3 className="mt-3 text-3xl font-black text-[#0A2540]">Le papier décide du rythme.</h3>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-600">
              <li>Dossiers difficiles à retrouver</li>
              <li>Doubles saisies et validations lentes</li>
              <li>Chiffres dispersés, décisions à l’aveugle</li>
            </ul>
          </div>
          <div className="bg-[#0A2540] p-7 text-white sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9fd8ff]">Après Digifind</p>
            <h3 className="mt-3 text-3xl font-black">L’organisation pilote ses gains.</h3>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-white/75">
              <li>Documents retrouvables en quelques secondes</li>
              <li>Processus automatisés et suivis</li>
              <li>Tableaux de bord clairs pour décider</li>
            </ul>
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
