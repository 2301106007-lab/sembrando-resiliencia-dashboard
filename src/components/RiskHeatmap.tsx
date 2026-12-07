import React from 'react';

export interface HeatmapRisk {
  id: string;
  title: string;
  category: string;
  priority: string;
  preliminaryProbability: string;
  impact: string;
}

const PROB_COLS = [
  { clave: 'variable', nombre: 'Variable' },
  { clave: 'media', nombre: 'Media' },
  { clave: 'media-alta', nombre: 'Media-alta' },
  { clave: 'alta', nombre: 'Alta' },
];

const IMPACT_ROWS = [
  { clave: 'muy-alto', nombre: 'Muy alto' },
  { clave: 'alto', nombre: 'Alto' },
  { clave: 'medio-alto', nombre: 'Medio-alto' },
];

const nivelProb = (t: string) => {
  const s = t.toLowerCase();
  if (s.includes('variable')) return 'variable';
  if (s.includes('media-alta')) return 'media-alta';
  if (s.includes('alta')) return 'alta';
  if (s.includes('media')) return 'media';
  return 'variable';
};

const nivelImpacto = (t: string) => {
  const s = t.toLowerCase();
  if (s.includes('muy alto')) return 'muy-alto';
  if (s.includes('medio-alto')) return 'medio-alto';
  if (s.includes('alto')) return 'alto';
  return 'medio-alto';
};

const colorCelda = (p: string, i: string) => {
  if (p === 'variable') return '#FEF3C7';
  const pv = p === 'alta' ? 4 : p === 'media-alta' ? 3 : 2;
  const iv = i === 'muy-alto' ? 3 : i === 'alto' ? 2 : 1;
  const sev = pv * iv;
  if (sev >= 10) return '#FECACA';
  if (sev >= 6) return '#FDE68A';
  if (sev >= 4) return '#FEF3C7';
  return '#D1FAE5';
};

export const RiskHeatmap: React.FC<{ risks: HeatmapRisk[] }> = ({ risks }) => {
  const ubicados = risks.map((r, idx) => ({ ...r, n: idx + 1, p: nivelProb(r.preliminaryProbability), i: nivelImpacto(r.impact) }));
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Mapa de calor de riesgos</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">Dónde se concentran los 7 riesgos</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">Probabilidad (columnas) por impacto (filas), con los niveles textuales del registro. La columna «Variable» agrupa los riesgos cuya probabilidad cambia por territorio o manejo.</p>
      <div className="mt-4 overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid" style={{ gridTemplateColumns: '110px repeat(4, minmax(0, 1fr))' }}>
            <div className="p-2 text-[11px] font-semibold text-slate-500">Impacto \ Probabilidad</div>
            {PROB_COLS.map((c) => (
              <div key={c.clave} className="p-2 text-center text-xs font-semibold text-slate-700">{c.nombre}</div>
            ))}
            {IMPACT_ROWS.map((row) => (
              <React.Fragment key={row.clave}>
                <div className="flex items-center p-2 text-xs font-semibold text-slate-700">{row.nombre}</div>
                {PROB_COLS.map((col) => {
                  const enCelda = ubicados.filter((r) => r.p === col.clave && r.i === row.clave);
                  return (
                    <div key={col.clave} className="min-h-[64px] border border-white p-1.5" style={{ backgroundColor: colorCelda(col.clave, row.clave) }}>
                      {enCelda.map((r) => (
                        <span key={r.id} title={`${r.title} — Probabilidad: ${r.preliminaryProbability}; Impacto: ${r.impact}`} className="mb-1 mr-1 inline-block rounded border border-slate-300 bg-white/90 px-1.5 py-0.5 text-[11px] font-semibold text-slate-800">R{r.n} · {r.category}</span>
                      ))}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-600">
        <span className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm bg-[#FECACA]" />Severidad alta</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm bg-[#FDE68A]" />Severidad media</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm bg-[#D1FAE5]" />Severidad baja</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm bg-[#FEF3C7]" />Probabilidad variable</span>
      </div>
      <ol className="mt-4 space-y-1.5 text-xs text-slate-600">
        {ubicados.map((r) => (
          <li key={r.id}><strong className="text-slate-900">R{r.n} · {r.title}</strong> — Probabilidad: {r.preliminaryProbability}; Impacto: {r.impact}.</li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-slate-500">La probabilidad del registro es preliminar y textual; la posición en el mapa usa el nivel dominante (en R4, el de especialistas). El detalle, las medidas de control y la respuesta crítica están en el registro.</p>
    </section>
  );
};
