import React, { useState } from 'react';

const COLS = [
{ id: 'mapa-insumos', x: 16, title: 'INSUMOS', fill: '#183D2B', color: '#FFFFFF', items: ['Financiamiento plurianual', '10 técnicos · 60 promotores', 'Alianzas · MEAL offline'] },
{ id: 'mapa-actividades', x: 196, title: 'ACTIVIDADES', fill: '#2E6B45', color: '#FFFFFF', items: ['Diagnóstico participativo', 'Escuelas de Campo (ECA)', 'Bancos de semillas', 'Suelo y agua · Gobernanza'] },
{ id: 'mapa-outputs', x: 376, title: 'PRODUCTOS', fill: '#F5F2E8', color: '#183D2B', items: ['Promotores activos', 'Parcelas y bancos (10–30)', 'Acuerdos · Registros MEAL'] },
{ id: 'mapa-outcomes', x: 556, title: 'RESULTADOS', fill: '#FFFFFF', color: '#183D2B', items: ['R1–2 Capacidades y adopción', 'R3–4 Diversificación y HDDS', 'Reservas y respuesta a choques'] },
{ id: 'mapa-impacto', x: 736, title: 'IMPACTO', fill: '#183D2B', color: '#A8C686', items: ['Sistemas alimentarios', 'más resilientes en', 'Oaxaca y Chiapas'] },
];

export const TheoryMapSvg: React.FC = () => {
const [zoom, setZoom] = useState(1);
return (
<div id="toc-mapa" className="bg-white border border-[#D8D3C4] rounded-lg p-4 scroll-mt-24">
<div className="flex flex-wrap items-center justify-between gap-2 mb-2">
<div className="text-xs font-semibold text-[#183D2B]">Mapa causal completo de la Teoría del Cambio (E18) — con bucles de retroalimentación</div>
<div className="flex gap-1">
<button type="button" onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))} className="px-2 py-1 text-xs font-bold border border-[#D8D3C4] rounded">-</button>
<button type="button" onClick={() => setZoom(1)} className="px-2 py-1 text-xs font-bold border border-[#D8D3C4] rounded">1:1</button>
<button type="button" onClick={() => setZoom((z) => Math.min(1.8, z + 0.2))} className="px-2 py-1 text-xs font-bold border border-[#D8D3C4] rounded">+</button>
</div>
</div>
<div className="overflow-auto border border-[#EAE4D3] rounded bg-[#FBF9F4]">
<svg viewBox="0 0 920 420" width={920 * zoom} height={420 * zoom} role="img" aria-label="Mapa causal de la Teoría del Cambio">
<defs>
<marker id="tocArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2E6B45" /></marker>
<marker id="tocArrowAmber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#E89B38" /></marker>
</defs>
{COLS.map((col) => (
<g key={col.id} id={col.id}>
<rect x={col.x} y={60} width={168} height={150} rx={6} fill={col.fill} stroke="#2E6B45" strokeWidth={1} />
<text x={col.x + 84} y={84} textAnchor="middle" fontSize={11} fontWeight={700} fill={col.color}>{col.title}</text>
{col.items.map((item, i) => (
<text key={i} x={col.x + 84} y={108 + i * 18} textAnchor="middle" fontSize={10} fill={col.color}>{item}</text>
))}
</g>
))}
{[184, 364, 544, 724].map((x) => (
<line key={x} x1={x} y1={135} x2={x + 12} y2={135} stroke="#2E6B45" strokeWidth={2} markerEnd="url(#tocArrow)" />
))}
<path d="M 640 210 L 640 320 L 280 320 L 280 210" fill="none" stroke="#E89B38" strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#tocArrowAmber)" />
<text x={460} y={312} textAnchor="middle" fontSize={10} fill="#9C6114">Retroalimentación MEAL por ciclo</text>
<path d="M 820 210 L 820 372 L 100 372 L 100 210" fill="none" stroke="#E89B38" strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#tocArrowAmber)" />
<text x={460} y={364} textAnchor="middle" fontSize={10} fill="#9C6114">Evidencia para la siguiente fase</text>
</svg>
</div>
<p className="text-[11px] text-[#5A655E] mt-2">Flechas ámbar discontinuas: bucles de retroalimentación MEAL. El impacto es contributivo (Corrección 7): la ONG no asume causalidad exclusiva.</p>
</div>
);
};
