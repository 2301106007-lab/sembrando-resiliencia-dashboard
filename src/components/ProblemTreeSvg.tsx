import React from 'react';

const efectos: string[][] = [
  ['Pobreza rural', 'persistente'],
  ['Perfil nutricional', 'deficiente'],
  ['Degradación de', 'suelo y agua'],
  ['Migración /', 'movilidad'],
  ['Menor disponibilidad', 'alimentaria e ingresos', 'inciertos'],
];

const raices: { titulo: string; lineas: string[] }[] = [
  { titulo: 'Causas directas', lineas: ['• Dependencia del temporal', '• Suelos erosionados', '• Acceso restringido a', '  semillas, agua, crédito', '  y mercados'] },
  { titulo: 'Causas indirectas', lineas: ['• Acompañamiento técnico', '  discontinuo', '• Desarticulación', '  institucional', '• Barreras lingüísticas', '  y de género'] },
  { titulo: 'Causas estructurales', lineas: ['• Desigualdad territorial', '• Pobreza', '  multidimensional', '• Limitada gobernanza', '  comunitaria'] },
];

const ly = (y: number, h: number, i: number, n: number) => y + h / 2 + (i - (n - 1) / 2) * 13 + 3;

export const ProblemTreeSvg: React.FC = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Árbol del problema</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">Del efecto a la raíz, en un solo diagrama</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">El mismo árbol del problema de la sección, dibujado: arriba los efectos, en el tronco el problema central y abajo las causas que lo sostienen.</p>
      <div className="mt-4 overflow-x-auto">
        <svg viewBox="0 0 660 460" className="min-w-[560px] w-full h-auto" role="img" aria-label="Diagrama del árbol del problema">
          <rect x="0" y="0" width="660" height="460" fill="#FDFCF8" rx="6" />
          <text x="10" y="16" fontSize="10" fill="#991B1B" fontWeight="700">EFECTOS</text>
          {efectos.map((lineas, i) => (
            <g key={lineas[0]}>
              <rect x={10 + i * 130} y="24" width="120" height="56" rx="6" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1.5" />
              {lineas.map((l, j) => (
                <text key={l} x={70 + i * 130} y={ly(24, 56, j, lineas.length)} fontSize="10" fill="#7F1D1D" textAnchor="middle">{l}</text>
              ))}
              <line x1={70 + i * 130} y1="80" x2={70 + i * 130} y2="98" stroke="#991B1B" strokeWidth="1.5" />
            </g>
          ))}
          <line x1="70" y1="98" x2="590" y2="98" stroke="#991B1B" strokeWidth="1.5" />
          <line x1="330" y1="98" x2="330" y2="170" stroke="#991B1B" strokeWidth="1.5" />
          <rect x="146" y="170" width="368" height="82" rx="6" fill="#183D2B" />
          <text x="330" y="194" fontSize="9.5" fill="#A8C686" fontWeight="700" textAnchor="middle">PROBLEMA CENTRAL · HIPÓTESIS DIAGNÓSTICA</text>
          <text x="330" y="212" fontSize="12.5" fill="#FFFFFF" fontWeight="700" textAnchor="middle">Sistemas alimentarios familiares con baja resiliencia</text>
          <text x="330" y="228" fontSize="12.5" fill="#FFFFFF" fontWeight="700" textAnchor="middle">ante la variabilidad climática</text>
          <text x="330" y="244" fontSize="12.5" fill="#FFFFFF" fontWeight="700" textAnchor="middle">y marginación institucional</text>
          <line x1="330" y1="252" x2="330" y2="276" stroke="#2E6B45" strokeWidth="1.5" />
          <line x1="110" y1="276" x2="550" y2="276" stroke="#2E6B45" strokeWidth="1.5" />
          {[110, 330, 550].map((cx) => (<line key={cx} x1={cx} y1="276" x2={cx} y2="296" stroke="#2E6B45" strokeWidth="1.5" />))}
          <text x="10" y="290" fontSize="10" fill="#183D2B" fontWeight="700">CAUSAS (RAÍCES)</text>
          {raices.map((r, i) => (
            <g key={r.titulo}>
              <rect x={10 + i * 220} y="296" width="200" height="112" rx="6" fill="#F0F7F2" stroke="#A8C686" strokeWidth="1.5" />
              <text x={20 + i * 220} y="318" fontSize="11.5" fill="#183D2B" fontWeight="700">{r.titulo}</text>
              {r.lineas.map((l, j) => (
                <text key={l} x={20 + i * 220} y={334 + j * 13} fontSize="10.5" fill="#333B37">{l}</text>
              ))}
            </g>
          ))}
          <text x="330" y="436" fontSize="10.5" fill="#5A655E" textAnchor="middle">Lee de abajo hacia arriba: las causas generan el problema; el problema genera los efectos.</text>
        </svg>
      </div>
    </section>
  );
};
