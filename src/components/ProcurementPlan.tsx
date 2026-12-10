import React from 'react';
import { AlertTriangle, Handshake, Megaphone, Target, Users } from 'lucide-react';
import { ExampleCampaign } from './ExampleCampaign';

const motor1 = [
  { fuente: 'Extensión FAA — canal confidencial', monto: '$3,000,000', prob: '0.4', pond: '$1,200,000' },
  { fuente: 'PPD Fase 8', monto: '$850,000', prob: '0.4', pond: '$340,000' },
  { fuente: 'CFHF año 2', monto: '$875,000', prob: '0.3', pond: '$262,500' },
  { fuente: 'Reece', monto: '$345,000', prob: '0.2', pond: '$69,000' },
  { fuente: 'Renovación Kellogg — hipótesis: mismo monto', monto: '$208,500', prob: '0.3', pond: '$62,550' },
  { fuente: 'Nuevo donante grande', monto: '$340,638', prob: '0.2', pond: '$68,128' },
];

const motor2 = [
  { label: '2027 · 40 donantes', valor: '$120,000', g: 40 },
  { label: '2028 · 100 donantes', valor: '$300,000', g: 100 },
  { label: '2029 · 170 donantes', valor: '$510,000', g: 170 },
];

export const ProcurementPlan: React.FC = () => {
  return (
    <section id="di-procuracion" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Plan de procuración 2029</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">Tres motores para sostener el 2029</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">Tres motores: grandes donantes, donantes recurrentes y campañas. El ponderado es una expectativa estadística, no dinero recibido.</p>
      <p className="mt-2 text-xs font-semibold text-emerald-800">Toca cada motor para plegarlo o desplegarlo.</p>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <details open className="rounded-xl border border-slate-200 p-4">
          <summary className="cursor-pointer list-none"><div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2"><Handshake className="h-5 w-5 text-emerald-700" /><h3 className="font-semibold text-slate-900">Motor 1 · Grandes donantes</h3></div><span className="text-sm font-bold text-slate-900">$5,619,138</span></div><p className="mt-1 text-xs text-slate-500">Toca para plegar o desplegar · Meta 2029 por canal</p></summary>
          <table className="mt-3 w-full text-left text-xs">
            <thead><tr className="text-slate-500"><th className="py-1 pr-2 font-medium">Fuente</th><th className="py-1 pr-2 text-right font-medium">Monto</th><th className="py-1 pr-2 text-right font-medium">Prob.</th><th className="py-1 text-right font-medium">Ponderado</th></tr></thead>
            <tbody>
              {motor1.map((r) => (<tr key={r.fuente} className="border-t border-slate-100"><td className="py-1.5 pr-2">{r.fuente}</td><td className="py-1.5 pr-2 text-right">{r.monto}</td><td className="py-1.5 pr-2 text-right">{r.prob}</td><td className="py-1.5 text-right font-medium">{r.pond}</td></tr>))}
            </tbody>
          </table>
          <div className="mt-3 flex items-baseline justify-between border-t border-slate-200 pt-2 text-sm"><span className="text-slate-600">Ponderado total</span><strong className="text-slate-900">$2,002,178</strong></div>
          <div className="mt-2 flex h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="bg-emerald-600" style={{ flexGrow: 35.6 }} /><div className="bg-slate-200" style={{ flexGrow: 64.4 }} /></div>
          <p className="mt-1 text-xs text-slate-500">Cobertura ponderada: 35.6% de la meta</p>
          <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-50 p-2 text-xs text-amber-900"><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />Regla: si la cobertura es menor de 40% en junio de 2028, se ajusta el alcance del 2029.</p>
        </details>
        <details open className="rounded-xl border border-slate-200 p-4">
          <summary className="cursor-pointer list-none"><div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2"><Users className="h-5 w-5 text-emerald-700" /><h3 className="font-semibold text-slate-900">Motor 2 · Donantes recurrentes</h3></div><span className="text-sm font-bold text-slate-900">40 → 100 → 170</span></div><p className="mt-1 text-xs text-slate-500">Toca para plegar o desplegar · $250 al mes</p></summary>
          <div className="mt-3 space-y-2 text-xs">
            {motor2.map((r) => (<div key={r.label}><div className="flex justify-between"><span className="text-slate-600">{r.label}</span><strong>{r.valor}</strong></div><div className="mt-0.5 flex h-2 overflow-hidden rounded-full bg-slate-100"><div className="bg-emerald-600" style={{ flexGrow: r.g }} /></div></div>))}
          </div>
          <div className="mt-3 flex items-baseline justify-between border-t border-slate-200 pt-2 text-sm"><span className="text-slate-600">Total del trienio</span><strong className="text-slate-900">$930,000</strong></div>
          <p className="mt-2 text-xs text-slate-600">Ingreso mensual meta 2029: <strong>$42,500</strong> (170 × $250).</p>
          <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-600"><Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />Retención meta: ≥ 75% de los donantes recurrentes.</p>
        </details>
        <details open className="rounded-xl border border-slate-200 p-4">
          <summary className="cursor-pointer list-none"><div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2"><Megaphone className="h-5 w-5 text-emerald-700" /><h3 className="font-semibold text-slate-900">Motor 3 · Campañas</h3></div><span className="text-sm font-bold text-slate-900">$270,000</span></div><p className="mt-1 text-xs text-slate-500">Toca para plegar o desplegar · Donativos únicos del trienio</p></summary>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-slate-600">Donantes nuevos</dt><dd className="font-semibold">170</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Costo total de campañas</dt><dd className="font-semibold">$36,000</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Costo por donante (CPA)</dt><dd className="font-semibold">$212</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Meta de CPA</dt><dd className="font-semibold">≤ $300</dd></div>
          </dl>
          <p className="mt-3 text-xs text-slate-600">Siete campañas entre enero de 2027 y marzo de 2029. Cada una recorre la mini-ruta completa, con seguimiento a cada donante nuevo.</p>
        </details>
      </div>
      <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">Lectura: la meta no es dinero en caja; el ponderado prioriza el esfuerzo y solo se cuenta como ingreso cuando el donante confirma.</p>
      <ExampleCampaign />
    </section>
  );
};
