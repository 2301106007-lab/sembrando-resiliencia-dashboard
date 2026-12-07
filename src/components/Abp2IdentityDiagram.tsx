import React from 'react';

export const Abp2IdentityDiagram: React.FC<{ values: { name: string }[] }> = ({ values }) => {
return (
<div className="bg-white border border-[#D8D3C4] rounded-lg p-4">
<div className="text-xs font-semibold text-[#183D2B] mb-2">Diagrama de identidad institucional: misión, visión y valores</div>
<div className="border border-[#2E6B45] rounded-lg bg-[#F5F2E8] p-3">
<div className="text-center text-[11px] font-bold text-[#183D2B]">VISIÓN 2029</div>
<div className="border border-[#2E6B45] rounded-lg bg-white p-3 mt-2">
<div className="text-center text-[11px] font-bold text-[#2E6B45]">MISIÓN INSTITUCIONAL (1.2.1)</div>
<p className="text-center text-[11px] text-[#5A655E] mt-1">Objetivo central, misión y visión 2029 orientan los 7 valores con conductas observables.</p>
<div className="flex flex-wrap justify-center gap-2 mt-3">
{values.map((v, i) => (
<span key={v.name} className="px-2.5 py-1.5 rounded bg-[#183D2B] text-white text-[11px] font-semibold">{i + 1}. {v.name}</span>
))}
</div>
</div>
</div>
<p className="text-[11px] text-[#5A655E] mt-2">Los 7 valores se detallan con definición, conducta observable y responsable en la tabla siguiente.</p>
</div>
);
};
