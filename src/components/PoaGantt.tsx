import React from 'react';

export interface GanttActivity {
  id: string;
  name: string;
  year: number;
  quarterStart: number;
  quarterEnd: number;
  status: string;
}

const ANOS = [
  { ano: 2027, monto: '$6,219,138', valor: 6219138, estimado: false },
  { ano: 2028, monto: '$4,985,462', valor: 4985462, estimado: false },
  { ano: 2029, monto: '$973,500', valor: 973500, estimado: true },
];

const ESTADOS = [
  { nombre: 'Completado', color: '#2E6B45' },
  { nombre: 'En curso', color: '#183D2B' },
  { nombre: 'Planificado', color: '#94A3B8' },
  { nombre: 'Retrasada', color: '#C94C4C' },
  { nombre: 'Condicionada', color: '#E89B38' },
];

const colorEstado = (s: string) => ESTADOS.find((e) => e.nombre === s)?.color ?? '#94A3B8';

export const PoaGantt: React.FC<{ activities: GanttActivity[] }> = ({ activities }) => {
  const ordenadas = [...activities].sort((a, b) => a.year - b.year || a.quarterStart - b.quarterStart);
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Cronograma del POA</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">Gantt 2027–2029 y presupuesto por año</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">Cada barra es una actividad del POA, ubicada en sus trimestres. Los montos por año son los de la propuesta aprobada (Subvención FAA); 2029 es estimado.</p>
      <div className="mt-4 overflow-x-auto">
        <div className="min-w-[720px]">
          <div className="grid text-[11px] font-semibold text-slate-500" style={{ gridTemplateColumns: '220px repeat(12, minmax(0, 1fr))' }}>
            <div className="py-1 pr-2">Actividad</div>
            {['T1', 'T2', 'T3', 'T4', 'T1', 'T2', 'T3', 'T4', 'T1', 'T2', 'T3', 'T4'].map((t, i) => (
              <div key={i} className="py-1 text-center">{t}<span className="block font-normal">{2027 + Math.floor(i / 4)}</span></div>
            ))}
          </div>
          {ordenadas.map((a) => {
            const start = (a.year - 2027) * 4 + a.quarterStart;
            const span = a.quarterEnd - a.quarterStart + 1;
            return (
              <div key={a.id} className="grid items-center border-t border-slate-100" style={{ gridTemplateColumns: '220px repeat(12, minmax(0, 1fr))' }}>
                <div className="py-2 pr-2 text-xs text-slate-700">{a.name}</div>
                <div className="h-4 rounded-full" style={{ gridColumn: `${start + 1} / span ${span}`, backgroundColor: colorEstado(a.status) }} title={`${a.name} · T${a.quarterStart}–T${a.quarterEnd} ${a.year} · ${a.status}`} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600">
        {ESTADOS.map((e) => (
          <span key={e.nombre} className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: e.color }} />{e.nombre}</span>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">Hito Mes 18 (T2 2028): escenario de estrés combinado.</p>
      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <p className="text-sm font-semibold text-slate-900">Presupuesto aprobado por año (propuesta FAA)</p>
        {ANOS.map((y) => (
          <div key={y.ano}>
            <div className="flex justify-between text-xs"><span className="font-medium text-slate-700">{y.ano}{y.estimado ? ' (ESTIMADO)' : ''}</span><strong>{y.monto}</strong></div>
            <div className="mt-0.5 flex h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="bg-emerald-700" style={{ flexGrow: y.valor }} />
            </div>
          </div>
        ))}
        <p className="text-xs text-slate-500">Total del trienio: $12,178,100. La brecha 2029 ($973,500) es el monto estimado aún por procurar.</p>
      </div>
    </section>
  );
};
