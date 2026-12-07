import React from 'react';
import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { indicador: 'Pobreza multidimensional', Chiapas: 66.0, Oaxaca: 51.6 },
  { indicador: 'Pobreza extrema', Chiapas: 27.1, Oaxaca: 16.3 },
  { indicador: 'Inseguridad alimentaria', Chiapas: 31.1, Oaxaca: 26.9 },
];

export const StateStatsBars: React.FC = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">El problema en cifras oficiales</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">Chiapas y Oaxaca, por encima del promedio nacional</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">Porcentaje de la población en cada indicador. La brecha entre ambos estados es el punto de partida del diagnóstico.</p>
      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 48, bottom: 4, left: 8 }}>
            <XAxis type="number" domain={[0, 75]} tickFormatter={(v: number) => `${v}%`} tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="indicador" width={170} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v, name) => [typeof v === 'number' ? `${v}%` : String(v), name]} />
            <Bar dataKey="Chiapas" fill="#183D2B" barSize={16} radius={[0, 4, 4, 0]}>
              <LabelList dataKey="Chiapas" position="right" formatter={(v) => (typeof v === 'number' ? `${v}%` : '')} style={{ fontSize: 11, fontWeight: 700 }} />
            </Bar>
            <Bar dataKey="Oaxaca" fill="#7FB069" barSize={16} radius={[0, 4, 4, 0]}>
              <LabelList dataKey="Oaxaca" position="right" formatter={(v) => (typeof v === 'number' ? `${v}%` : '')} style={{ fontSize: 11, fontWeight: 700 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-600">
        <span className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm bg-[#183D2B]" />Chiapas</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm bg-[#7FB069]" />Oaxaca</span>
      </div>
      <p className="mt-3 text-xs text-slate-500">Fuentes: pobreza multidimensional y extrema, INEGI 2024; inseguridad alimentaria moderada + severa, ENSANUT Continua 2020–2024.</p>
    </section>
  );
};
