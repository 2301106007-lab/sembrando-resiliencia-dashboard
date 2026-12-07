import React from 'react';
import { Megaphone } from 'lucide-react';

const campanas = [
  { nombre: '40 fundadores', fecha: 'ene–mar 2027', unicos: '$0', nuevos: 20, costo: '$5,000', copy: 'Sé de los 40 fundadores que siembran la base: $250 al mes sostienen el seguimiento de un banco de semillas.', nota: '$0 en únicos por diseño: es una campaña de donantes recurrentes.' },
  { nombre: 'Un banco, una comunidad', fecha: 'Día de la Tierra · abr 2027', unicos: '$50,000', nuevos: 5, costo: '$3,000', copy: 'Un banco de semillas cuesta $50,000. Entre todos lo completamos en abril.', nota: '' },
  { nombre: 'Siembra desde lejos', fecha: 'sep–oct 2027', unicos: '$0', nuevos: 10, costo: '$8,000', copy: '', nota: '$0 en únicos por diseño: captación de donantes recurrentes entre migrantes.' },
  { nombre: 'Giving Tuesday + fin de año', fecha: 'dic 2027', unicos: '$30,000', nuevos: 5, costo: '$2,000', copy: '', nota: '' },
  { nombre: 'Tu siembra vale doble', fecha: 'mar–jun 2028', unicos: '$50,000', nuevos: 30, costo: '$4,000', copy: '', nota: '' },
  { nombre: 'Fin de año 2028', fecha: 'dic 2028', unicos: '$50,000', nuevos: 30, costo: '$4,000', copy: '', nota: '' },
  { nombre: 'Segundo ciclo', fecha: 'oct 2028–mar 2029', unicos: '$90,000', nuevos: 70, costo: '$10,000', copy: '', nota: '' },
];

export const CampaignCards: React.FC = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Campañas 2027–2029</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">Siete campañas, una misma ruta</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">Cada campaña recorre la mini-ruta completa con stewardship: atracción, convencimiento, retención, incremento y recomendación.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {campanas.map((c, i) => (
          <article key={c.nombre} className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-emerald-700">Campaña {i + 1} · {c.fecha}</p>
                <h3 className="mt-0.5 font-semibold text-slate-900">«{c.nombre}»</h3>
              </div>
              <Megaphone className="h-5 w-5 shrink-0 text-emerald-700" />
            </div>
            {c.copy && (<p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm italic text-emerald-950">“{c.copy}”</p>)}
            {c.nota && (<p className="mt-2 text-xs text-slate-500">{c.nota}</p>)}
            <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center">
              <div><dt className="text-[11px] text-slate-500">Únicos</dt><dd className="text-sm font-bold text-slate-900">{c.unicos}</dd></div>
              <div><dt className="text-[11px] text-slate-500">Nuevos</dt><dd className="text-sm font-bold text-slate-900">{c.nuevos}</dd></div>
              <div><dt className="text-[11px] text-slate-500">Costo</dt><dd className="text-sm font-bold text-slate-900">{c.costo}</dd></div>
            </dl>
          </article>
        ))}
        <div className="flex flex-col justify-center rounded-xl border border-emerald-700 bg-emerald-700 p-4 text-white">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-100">Total del trienio</p>
          <p className="mt-2 text-2xl font-bold">$270,000 en únicos</p>
          <p className="mt-1 text-sm text-emerald-100">170 donantes nuevos · costo $36,000 · CPA $212 (meta ≤ $300)</p>
        </div>
      </div>
    </section>
  );
};
