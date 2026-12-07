import React, { useMemo } from 'react';

// Organigrama en SVG, generado a partir de ABP2_GOVERNANCE_ORGANS (sin cargos inventados).
// Cada nivel del dato es un piso del organigrama; las cajas muestran nombre y funcion.

type Organ = { name: string; level: string; functions?: string[]; legalVsAdminNote?: string };

const PALETTE = [
  { box: 'fill-emerald-50 stroke-emerald-800', title: 'fill-emerald-950', sub: 'fill-emerald-800', label: 'fill-emerald-800' },
  { box: 'fill-sky-50 stroke-sky-800', title: 'fill-sky-950', sub: 'fill-sky-800', label: 'fill-sky-800' },
  { box: 'fill-amber-50 stroke-amber-800', title: 'fill-amber-950', sub: 'fill-amber-800', label: 'fill-amber-800' },
  { box: 'fill-rose-50 stroke-rose-800', title: 'fill-rose-950', sub: 'fill-rose-800', label: 'fill-rose-800' },
  { box: 'fill-violet-50 stroke-violet-800', title: 'fill-violet-950', sub: 'fill-violet-800', label: 'fill-violet-800' },
];

function wrapText(text: string | undefined, maxChars: number): string[] {
  const words = (text ? text : '').split(' ');
  const lines: string[] = []; 
  let current = ''; 
  words.forEach((w) => {
    const next = current ? current.concat(' ', w) : w;
    if (next.length > maxChars && current) { lines.push(current); current = w; } else { current = next; }
  });
  if (current) lines.push(current);
  return lines;
}

export function OrgChartSvg({ organs }: { organs: Organ[] }) {
  const tiers = useMemo(() => {
    const out: { level: string; items: Organ[] }[] = []; 
    organs.forEach((o) => {
      const tier = out.find((t) => t.level === o.level);
      if (tier) { tier.items.push(o); } else { out.push({ level: o.level, items: [o] }); }
    });
    return out;
  }, [organs]);
  const W = 780;
  const tierH = 118;
  const H = tiers.length * tierH + 30;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Organigrama institucional por niveles">
      {tiers.map((tier, ti) => {
        const palette = PALETTE[ti % PALETTE.length];
        const n = tier.items.length;
        const boxW = Math.min(250, (W - 24 * (n + 1)) / n);
        const gap = (W - boxW * n) / (n + 1);
        const y = 30 + ti * tierH;
        return (
          <g key={tier.level}>
            <text x="12" y={y - 8} fontSize="11" fontWeight="700" className={palette.label}>{tier.level}</text>
            {tier.items.map((o, oi) => {
              const x = gap + oi * (boxW + gap);
              const nameLines = wrapText(o.name, 26);
              const roleLines = wrapText(o.functions && o.functions[0] ? o.functions[0] : o.legalVsAdminNote, 30);
              return (
                <g key={o.name}>
                  <rect x={x} y={y} width={boxW} height="86" rx="8" className={palette.box} strokeWidth="1.5" />
                  {nameLines.slice(0, 2).map((ln, li) => (
                    <text key={li} x={x + boxW / 2} y={y + 22 + li * 15} textAnchor="middle" fontSize="12" fontWeight="700" className={palette.title}>{ln}</text>
                  ))}
                  {roleLines.slice(0, 2).map((ln, li) => (
                    <text key={li} x={x + boxW / 2} y={y + 52 + li * 13} textAnchor="middle" fontSize="10" className={palette.sub}>{ln}</text>
                  ))}
                  {ti < tiers.length - 1 ? <line x1={x + boxW / 2} y1={y + 86} x2={x + boxW / 2} y2={y + 118} stroke="currentColor" className="text-stone-400" strokeWidth="1.5" /> : null}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
