import React from 'react';

// Componentes visuales compartidos: gauges, barras linea base a meta y KPI.
// Sin fotos: solo graficos, diagramas y matrices. Cifras aprobadas: rendimiento 1.1 a 1.43 t/ha,
// HDDS 3.2 a 4.0, bancos 0 a 30, promotores 0 a 60, reserva 0 a 3 meses.

export const fmt = (n: number) => n.toLocaleString('es-MX');

export type Semaforo = { bar: string; text: string; badge: string; label: string };

export function semaforo(pct: number): Semaforo {
  if (pct >= 80) return { bar: 'bg-emerald-700', text: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-800', label: 'Verde - en ruta' };
  if (pct >= 50) return { bar: 'bg-amber-600', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-800', label: 'Ambar - atencion' };
  return { bar: 'bg-red-700', text: 'text-red-700', badge: 'bg-red-100 text-red-800', label: 'Rojo - rezago' };
}

export function Gauge({ label, value, min, max, target, unit, note, baseline, targetLabel }: { label: string; value: number; min: number; max: number; target: number; unit: string; note?: string; baseline?: number; targetLabel?: string }) {
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  const s = semaforo((value / target) * 100);
  const angle = (pct / 100) * 180;
  const rad = (Math.PI * (180 - angle)) / 180;
  const x = 100 - 78 * Math.cos(rad);
  const y = 95 - 78 * Math.sin(rad);
  const vd = `M 22 95 A 78 78 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
  return (
    <div className="bg-white border border-stone-300 rounded-lg p-4 text-center" role="img" aria-label={`${label}: ${value} ${unit}, meta ${targetLabel ?? target} ${unit}`}>
      <div className="text-xs font-bold uppercase tracking-wide text-emerald-950">{label}</div>
      <svg viewBox="0 0 200 110" className="w-full max-w-[220px] mx-auto" aria-hidden="true">
        <g className="text-stone-200"><path d="M 22 95 A 78 78 0 0 1 178 95" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" /></g>
        <g className={s.text}><path d={vd} fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" /></g>
        <text x="100" y="88" textAnchor="middle" fontSize="22" fontWeight="800" fill="currentColor" className="text-emerald-950">{value}</text>
        <text x="100" y="104" textAnchor="middle" fontSize="11" fill="currentColor" className="text-stone-500">{unit} - meta {targetLabel ?? target}</text>
      </svg>
      <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full ${s.badge}`}>{s.label}</span>
      <div className="text-[11px] text-stone-500 mt-1">Linea base {baseline ?? min} {unit} a meta {targetLabel ?? target} {unit}{note ? ` - ${note}` : ''}</div>
    </div>
  );
}

export function BaselineMetaBar({ label, base, meta, current, unit, format }: { label: string; base: number; meta: number; current: number; unit: string; format?: (n: number) => string }) {
  const f = format ? format : (n: number) => String(n);
  const pct = meta === base ? 0 : Math.max(0, Math.min(100, ((current - base) / (meta - base)) * 100));
  const s = semaforo(pct);
  return (
    <div className="bg-white border border-stone-300 rounded-lg p-3">
      <div className="flex justify-between text-xs font-semibold text-emerald-950"><span>{label}</span><span>{f(current)} / {f(meta)} {unit}</span></div>
      <div className="flex h-3 bg-stone-200 rounded-full mt-2 overflow-hidden" role="img" aria-label={`${label}: ${f(current)} de meta ${f(meta)} ${unit}`}>
        <div className={s.bar} style={{ flexGrow: pct }} />
        <div style={{ flexGrow: 100 - pct }} />
      </div>
      <div className="flex justify-between text-[11px] text-stone-500 mt-1"><span>Linea base: {f(base)} {unit}</span><span>Meta: {f(meta)} {unit}</span><span className={`font-bold ${s.text}`}>{pct.toFixed(0)}&#37; - {s.label}</span></div>
    </div>
  );
}

export function KpiCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-white border border-stone-300 rounded-lg p-4">
      <div className="text-[11px] font-bold uppercase tracking-wide text-stone-500">{label}</div>
      <div className="text-2xl font-extrabold text-emerald-950 mt-1">{value}</div>
      {sub ? <div className="text-xs text-stone-500 mt-1">{sub}</div> : null}
    </div>
  );
}
