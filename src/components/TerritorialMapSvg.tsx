import React, { useState } from 'react';
import { MapPin, Info, ShieldAlert } from 'lucide-react'; import { DetailFold } from './DetailFold';

interface TerritorialMapSvgProps {
  compact?: boolean;
}

type Zona = 'oaxaca' | 'chiapas' | 'mesoamerica';
type Vista = 'territorio' | 'indicadores';
type Indicador = 'pobreza' | 'extrema' | 'inseguridad';

/* Siluetas esquemáticas mejoradas (viewBox 0 0 640 360). Oaxaca alargada este-oeste con el Istmo; Chiapas compacta al sureste. Las formas son esquemáticas y no sustituyen cartografía oficial. */
const RESTO_D = 'M 24,28 L 250,28 L 268,84 L 236,118 L 196,132 L 120,138 L 52,116 L 24,78 Z';
const OAXACA_D = 'M 150,148 L 196,132 L 248,120 L 292,124 L 318,138 L 330,158 L 336,196 L 322,226 L 288,238 L 250,230 L 212,242 L 178,232 L 152,208 L 140,178 Z';
const CHIAPAS_D = 'M 334,148 L 388,132 L 436,136 L 452,152 L 448,196 L 428,238 L 414,272 L 380,282 L 352,268 L 338,232 L 338,198 Z';
const MESO_D = 'M 452,152 L 540,168 L 612,238 L 566,296 L 472,286 L 414,272 L 428,238 L 448,196 Z';

const INDICADORES: Record<Indicador, { nombre: string; corto: string; valores: { oaxaca: number; chiapas: number }; fuente: string }> = {
  pobreza: { nombre: 'Pobreza multidimensional', corto: 'Pobreza', valores: { oaxaca: 51.6, chiapas: 66.0 }, fuente: 'INEGI, pobreza multidimensional 2024' },
  extrema: { nombre: 'Pobreza extrema', corto: 'Pobreza extrema', valores: { oaxaca: 16.3, chiapas: 27.1 }, fuente: 'INEGI, pobreza extrema 2024' },
  inseguridad: { nombre: 'Inseguridad alimentaria moderada + severa', corto: 'Inseg. alimentaria', valores: { oaxaca: 26.9, chiapas: 31.1 }, fuente: 'ENSANUT Continua 2020–2024' },
};

const lerpColor = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const pc = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return `rgb(${pc[0]}, ${pc[1]}, ${pc[2]})`;
};
const colorFor = (v: number) => lerpColor('#DCE8D5', '#183D2B', Math.min(1, Math.max(0, (v - 10) / 60)));
const textoClaro = (v: number) => (v - 10) / 60 > 0.5;

export const TerritorialMapSvg: React.FC<TerritorialMapSvgProps> = ({ compact = false }) => {
  const [selectedZone, setSelectedZone] = useState<Zona>('oaxaca');
  const [vista, setVista] = useState<Vista>('territorio');
  const [indicador, setIndicador] = useState<Indicador>('pobreza');

  const zoneDetails = {
    oaxaca: {
      title: 'Oaxaca, México — Territorio Operativo Directo (10 comunidades Año 1)',
      badge: 'Ámbito Nacional · Entidad Federativa',
      metrics: [
        'Pobreza multidimensional (2024): 51.6% (INEGI 2025)',
        'Carencia en servicios básicos de vivienda: 46.7% (INEGI 2025)',
        'Pobreza en población indígena: 71.3% (+12.8 pts sobre promedio estatal, Finanzas Oaxaca 2025)',
        'Contraparte estatal identificada: SEFADER Oaxaca (E9)',
      ],
      note: 'La colindancia Oaxaca–Chiapas es interterritorial dentro de México, no una frontera internacional (Correcciones 1 y 2).',
    },
    chiapas: {
      title: 'Chiapas, México — Territorio Operativo Directo (10 comunidades Año 1)',
      badge: 'Ámbito Nacional · Entidad Federativa',
      metrics: [
        'Pobreza multidimensional (2024): 66.0% (INEGI 2025)',
        'Carencia en servicios básicos de vivienda: 48.6% (INEGI 2025)',
        'Meta Año 1: 10 comunidades iniciales (expansión condicionada Año 2 hasta 30 totales)',
        'Contrapartes estatales equivalentes a SEFADER: Pendiente de diagnóstico actualizado (E9)',
      ],
      note: 'Toda afirmación sobre dinámicas con Guatemala requiere evidencia documental específica (flujos, cuencas, comercio) no demostrada aún (E8).',
    },
    mesoamerica: {
      title: 'Mesoamérica / Centroamérica — Marco Regional de Aprendizaje (NO operativo)',
      badge: 'Contexto Comparativo y Cooperación Potencial',
      metrics: [
        '74% de países de ALC con alta exposición a fenómenos climáticos extremos (FAO 2025a · solo contexto regional)',
        '52% de países de la región con vulnerabilidad climática sobre subalimentación (FAO 2024 · solo contexto regional)',
        'Redes de referencia: FAO, SICA (Corredor Seco), AMEXCID, Groundswell International',
        'Regla de uso: Prohibido extrapolar promedios regionales de FAO como datos locales de Oaxaca y Chiapas (Corrección 4)',
      ],
      note: 'Mesoamérica conserva valor para transferencia de prácticas y aprendizaje comparado, nunca como territorio de ejecución directa automática (Corrección 3 y 5).',
    },
  };

  const active = zoneDetails[selectedZone];
  const ind = INDICADORES[indicador];
  const esInd = vista === 'indicadores';
  const fillOaxaca = esInd ? colorFor(ind.valores.oaxaca) : selectedZone === 'oaxaca' ? '#183D2B' : '#2E6B45';
  const fillChiapas = esInd ? colorFor(ind.valores.chiapas) : selectedZone === 'chiapas' ? '#183D2B' : '#2E6B45';
  const txtOaxaca = esInd ? (textoClaro(ind.valores.oaxaca) ? '#FFFFFF' : '#183D2B') : '#FFFFFF';
  const txtChiapas = esInd ? (textoClaro(ind.valores.chiapas) ? '#FFFFFF' : '#183D2B') : '#FFFFFF';
  const subOaxaca = esInd ? (textoClaro(ind.valores.oaxaca) ? '#DDEBD6' : '#3D4A40') : '#DDEBD6';
  const subChiapas = esInd ? (textoClaro(ind.valores.chiapas) ? '#DDEBD6' : '#3D4A40') : '#DDEBD6';

  return (
    <div className="bg-white border border-[#D8D3C4] rounded-lg p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E8E3D5]">
        <div>
          <h3 className="text-sm font-semibold text-[#183D2B] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#2E6B45]" />
            Delimitación Territorial Corregida (ABP 1 Entregable 8 · Correcciones 1–5)
          </h3>
          <DetailFold title="Delimitación territorial" subtitle="Territorio operativo nacional vs. marco regional · Toca para leer el detalle"><p className="text-xs text-[#5A655E] mt-0.5">
            Separación estricta entre territorio operativo nacional (Oaxaca y Chiapas) y marco regional de aprendizaje (Mesoamérica).
          </p></DetailFold>
        </div>
        <div className="flex items-center gap-1.5">
          {(['oaxaca', 'chiapas', 'mesoamerica'] as const).map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setSelectedZone(z)}
              className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors ${
                selectedZone === z
                  ? 'bg-[#183D2B] text-white border-[#183D2B]'
                  : 'bg-[#F5F2E8] text-[#333B37] border-[#D8D3C4] hover:bg-[#EAE4D3]'
              }`}
            >
              {z === 'oaxaca' ? 'Oaxaca (MX)' : z === 'chiapas' ? 'Chiapas (MX)' : 'Mesoamérica (Marco)'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 mb-4">
        <span className="text-xs font-medium text-[#5A655E] mr-1">Vista del mapa:</span>
        {(['territorio', 'indicadores'] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVista(v)}
            className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors ${
              vista === v
                ? 'bg-[#2E6B45] text-white border-[#2E6B45]'
                : 'bg-white text-[#333B37] border-[#D8D3C4] hover:bg-[#F5F2E8]'
            }`}
          >
            {v === 'territorio' ? 'Territorio' : 'Indicadores (coroplético)'}
          </button>
        ))}
        {esInd && (['pobreza', 'extrema', 'inseguridad'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setIndicador(k)}
            className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors ${
              indicador === k
                ? 'bg-[#183D2B] text-white border-[#183D2B]'
                : 'bg-white text-[#333B37] border-[#D8D3C4] hover:bg-[#F5F2E8]'
            }`}
          >
            {INDICADORES[k].corto}
          </button>
        ))}
      </div>

      <div className={`grid gap-5 ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}>
        <div className={compact ? '' : 'lg:col-span-7'}>
          <div className="bg-[#F5F2E8] border border-[#D8D3C4] rounded-md p-3">
            <svg viewBox="0 0 640 360" className="w-full h-auto" role="img" aria-label="Mapa esquemático de Oaxaca y Chiapas, México, y Mesoamérica como marco regional">
              <rect x="0" y="0" width="640" height="360" fill="#EDF2EC" rx="6" />
              {Array.from({ length: 15 }, (_, i) => (<line key={`v${i}`} x1={(i + 1) * 40} y1="0" x2={(i + 1) * 40} y2="360" stroke="#DFE6DD" strokeWidth="1" />))}
              {Array.from({ length: 8 }, (_, i) => (<line key={`h${i}`} x1="0" y1={(i + 1) * 40} x2="640" y2={(i + 1) * 40} stroke="#DFE6DD" strokeWidth="1" />))}
              <text x="24" y="20" fontSize="12" fill="#183D2B" fontWeight="700">Mapa esquemático — Oaxaca y Chiapas, México</text>
              <text x="612" y="16" fontSize="12" fill="#183D2B" fontWeight="700" textAnchor="middle">N</text>
              <circle cx="612" cy="32" r="13" fill="#FFFFFF" stroke="#183D2B" strokeWidth="1.2" />
              <polygon points="612,22 617,40 612,35 607,40" fill="#183D2B" />
              <path d={RESTO_D} fill="#E2E6DF" stroke="#B8C2BA" strokeWidth="1.2" />
              <text x="120" y="84" fontSize="11" fill="#68736C" fontWeight="600" textAnchor="middle">Resto de México</text>
              <g onClick={() => setSelectedZone('oaxaca')} className="cursor-pointer">
                <path d={OAXACA_D} fill={fillOaxaca} stroke="#FFFFFF" strokeWidth={selectedZone === 'oaxaca' ? 3 : 2} />
                <text x="238" y="180" fontSize="13" fill={txtOaxaca} fontWeight="700" textAnchor="middle">OAXACA</text>
                <text x="238" y="196" fontSize="10" fill={subOaxaca} fontFamily="monospace" textAnchor="middle">{esInd ? `${ind.valores.oaxaca}%` : '51.6% pobreza'}</text>
              </g>
              <g onClick={() => setSelectedZone('chiapas')} className="cursor-pointer">
                <path d={CHIAPAS_D} fill={fillChiapas} stroke="#FFFFFF" strokeWidth={selectedZone === 'chiapas' ? 3 : 2} />
                <text x="392" y="198" fontSize="13" fill={txtChiapas} fontWeight="700" textAnchor="middle">CHIAPAS</text>
                <text x="392" y="214" fontSize="10" fill={subChiapas} fontFamily="monospace" textAnchor="middle">{esInd ? `${ind.valores.chiapas}%` : '66.0% pobreza'}</text>
              </g>
              <line x1="332" y1="158" x2="337" y2="200" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="5 3" />
              <line x1="345" y1="106" x2="334" y2="128" stroke="#183D2B" strokeWidth="1" strokeDasharray="2 2" />
              <rect x="275" y="86" width="210" height="20" rx="3" fill="#FFFFFF" stroke="#183D2B" strokeWidth="1" />
              <text x="380" y="100" fontSize="9.5" fill="#183D2B" fontWeight="600" textAnchor="middle">Límite estatal MX — NO internacional</text>
              <polyline points="452,152 448,196 428,238 414,272" fill="none" stroke="#C94C4C" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x="492" y="308" fontSize="10" fill="#C94C4C" fontWeight="700" textAnchor="middle">Frontera MX–GT (internacional)</text>
              <g onClick={() => setSelectedZone('mesoamerica')} className="cursor-pointer">
                <path d={MESO_D} fill={selectedZone === 'mesoamerica' ? '#D6C49B' : '#EAE4D3'} stroke="#8C7B56" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="520" y="214" fontSize="12" fill="#4A4230" fontWeight="700" textAnchor="middle">MESOAMÉRICA</text>
                <text x="520" y="230" fontSize="9.5" fill="#5E543D" textAnchor="middle">Solo marco regional</text>
                <text x="520" y="244" fontSize="9.5" fill="#5E543D" textAnchor="middle">de aprendizaje</text>
              </g>
              <text x="170" y="292" fontSize="11" fill="#7A8A80" fontStyle="italic">Océano Pacífico</text>
              <text x="24" y="320" fontSize="9" fill="#5A655E">0</text>
              <text x="70" y="320" fontSize="9" fill="#5A655E" textAnchor="middle">100 km</text>
              <text x="120" y="320" fontSize="9" fill="#5A655E" textAnchor="middle">200 km</text>
              <rect x="24" y="324" width="50" height="7" fill="#183D2B" />
              <rect x="74" y="324" width="50" height="7" fill="#FFFFFF" stroke="#183D2B" strokeWidth="1" />
              <text x="132" y="331" fontSize="9" fill="#5A655E">Escala aproximada</text>
            </svg>
          </div>
          <div className="mt-3 rounded-md border border-[#D8D3C4] bg-white p-3 text-xs text-[#333B37] space-y-2">
            {esInd ? (
              <>
                <p className="font-semibold text-[#183D2B]">{ind.nombre} — {ind.fuente}</p>
                <div className="flex items-center gap-2">
                  <span>Menor</span>
                  <div className="h-3 flex-1 rounded-full" style={{ background: 'linear-gradient(to right, #DCE8D5, #183D2B)' }} />
                  <span>Mayor</span>
                </div>
                <p>Oaxaca: <strong>{ind.valores.oaxaca}%</strong> · Chiapas: <strong>{ind.valores.chiapas}%</strong>. Toca un estado para ver su ficha.</p>
              </>
            ) : (
              <>
                <p className="flex items-center gap-2"><span className="inline-block w-3 h-3 rounded-sm bg-[#2E6B45] shrink-0" /> Territorio operativo directo (Oaxaca y Chiapas, México)</p>
                <p className="flex items-center gap-2"><span className="inline-block w-3 h-3 rounded-sm bg-[#EAE4D3] border border-[#8C7B56] shrink-0" /> Mesoamérica: solo marco regional de aprendizaje, sin ejecución directa</p>
                <p className="flex items-center gap-2"><span className="inline-block w-8 border-t-2 border-dashed border-[#183D2B] shrink-0" /> Límite estatal MX — NO internacional (Oaxaca–Chiapas)</p>
                <p className="flex items-center gap-2"><span className="inline-block w-8 border-t-2 border-dashed border-[#C94C4C] shrink-0" /> Frontera internacional MX–GT (sin evidencia de flujo operativo)</p>
              </>
            )}
            <p className="rounded bg-amber-50 border border-amber-200 p-2 text-amber-900">Mapa esquemático: las 30 comunidades exactas están por confirmar (la propuesta aprobada no las nombra).</p>
            <p className="text-[11px] text-[#5A655E]">Fuente: INEGI, pobreza multidimensional y extrema 2024; ENSANUT Continua 2020–2024, inseguridad alimentaria. Las formas estatales son esquemáticas y no sustituyen cartografía oficial.</p>
          </div>
        </div>

        <div className={compact ? '' : 'lg:col-span-5 flex flex-col justify-between'}>
          <div className="bg-[#FBF9F4] rounded-md p-4 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#2E6B45] font-semibold">
              {active.badge}
            </div>
            <h4 className="text-sm font-bold text-[#183D2B]">{active.title}</h4>
            <ul className="space-y-2 text-xs text-[#333B37]">
              {active.metrics.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1 w-1.5 h-1.5 rounded-sm bg-[#2E6B45] shrink-0" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#E6E0D0] flex items-start gap-2 text-xs text-[#5A655E]">
              {selectedZone === 'mesoamerica' ? (
                <ShieldAlert className="w-4 h-4 text-[#E89B38] shrink-0 mt-0.5" />
              ) : (
                <Info className="w-4 h-4 text-[#2E6B45] shrink-0 mt-0.5" />
              )}
              <DetailFold title="Nota de la zona" subtitle={`Detalle de ${active.title} · Toca para leer el detalle`}><span>{active.note}</span></DetailFold>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
