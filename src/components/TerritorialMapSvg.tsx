import React, { useState } from 'react';
import { MapPin, Info, ShieldAlert } from 'lucide-react';

interface TerritorialMapSvgProps {
  compact?: boolean;
}

export const TerritorialMapSvg: React.FC<TerritorialMapSvgProps> = ({ compact = false }) => {
  const [selectedZone, setSelectedZone] = useState<'oaxaca' | 'chiapas' | 'mesoamerica'>('oaxaca');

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

  return (
    <div className="bg-white border border-[#D8D3C4] rounded-lg p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E8E3D5]">
        <div>
          <h3 className="text-sm font-semibold text-[#183D2B] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#2E6B45]" />
            Delimitación Territorial Corregida (ABP 1 Entregable 8 · Correcciones 1–5)
          </h3>
          <p className="text-xs text-[#5A655E] mt-0.5">
            Separación estricta entre territorio operativo nacional (Oaxaca y Chiapas) y marco regional de aprendizaje (Mesoamérica).
          </p>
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

      <div className={`grid gap-5 ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}>
        <div className={compact ? '' : 'lg:col-span-7'}>
          <div className="bg-[#F5F2E8] border border-[#D8D3C4] rounded-md p-3">
            <svg viewBox="0 0 640 318" className="w-full h-auto" role="img" aria-label="Mapa esquemático Oaxaca Chiapas y Mesoamérica">
              {/* Fondo marítimo / contextual */}
              <rect x="0" y="0" width="640" height="318" fill="#EDF2EC" rx="6" />

              {/* Contexto Centro México / Norte */}
              <path
                d="M 20,25 L 180,25 L 220,95 L 155,145 L 40,120 Z"
                fill="#E2E6DF"
                stroke="#B8C2BA"
                strokeWidth="1.2"
              />
              <text x="65" y="75" fontSize="11" fill="#68736C" fontWeight="600">
                Resto de México
              </text>

              {/* OAXACA - Territorio Operativo */}
              <g onClick={() => setSelectedZone('oaxaca')} className="cursor-pointer">
                <path
                  d="M 155,145 L 220,95 L 295,125 L 305,195 L 230,220 L 160,190 Z"
                  fill={selectedZone === 'oaxaca' ? '#183D2B' : '#2E6B45'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text x="230" y="155" fontSize="13" fill="#FFFFFF" fontWeight="700" textAnchor="middle">
                  OAXACA
                </text>
                <text x="230" y="172" fontSize="10" fill="#DDEBD6" fontFamily="monospace" textAnchor="middle">
                  51.6% pobreza
                </text>
                <circle cx="240" cy="188" r="4" fill="#A8C686" />
              </g>

              {/* Límite interestatal México (NO frontera internacional) */}
              <line x1="295" y1="125" x2="305" y2="195" stroke="#F5F2E8" strokeWidth="2.5" strokeDasharray="5 3" />

              {/* CHIAPAS - Territorio Operativo */}
              <g onClick={() => setSelectedZone('chiapas')} className="cursor-pointer">
                <path
                  d="M 295,125 L 395,130 L 420,195 L 375,245 L 305,195 Z"
                  fill={selectedZone === 'chiapas' ? '#183D2B' : '#2E6B45'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text x="357" y="175" fontSize="13" fill="#FFFFFF" fontWeight="700" textAnchor="middle">
                  CHIAPAS
                </text>
                <text x="360" y="192" fontSize="10" fill="#DDEBD6" fontFamily="monospace" textAnchor="middle">
                  66.0% pobreza
                </text>
                <circle cx="355" cy="212" r="4" fill="#A8C686" />
              </g>

              {/* Etiqueta límite interno */}
              <rect x="300" y="60" width="195" height="22" rx="3" fill="#FFFFFF" stroke="#183D2B" strokeWidth="1" />
              <text x="308" y="75" fontSize="9.5" fill="#183D2B" fontWeight="600">
                Límite estatal MX (NO internacional)
              </text>

              {/* Frontera internacional real México - Guatemala */}
              <line x1="400" y1="122" x2="380" y2="255" stroke="#C94C4C" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x="485" y="305" fontSize="9" fill="#C94C4C" fontWeight="700" textAnchor="middle">
                Frontera internacional MX–GT (sin evidencia de flujo operativo)
              </text>

              {/* MESOAMÉRICA - Marco Regional de Aprendizaje */}
              <g onClick={() => setSelectedZone('mesoamerica')} className="cursor-pointer">
                <path
                  d="M 412,135 L 535,150 L 615,245 L 555,285 L 445,250 L 395,195 Z"
                  fill={selectedZone === 'mesoamerica' ? '#D6C49B' : '#EAE4D3'}
                  stroke="#8C7B56"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text x="505" y="195" fontSize="12" fill="#4A4230" fontWeight="700" textAnchor="middle">
                  MESOAMÉRICA
                </text>
                <text x="505" y="212" fontSize="9.5" fill="#5E543D" textAnchor="middle">
                  Solo marco regional de aprendizaje
                </text>
                <text x="505" y="226" fontSize="9.5" fill="#5E543D" fontFamily="monospace" textAnchor="middle">
                  FAO 74% expo · 52% vul. (ALC)
                </text>
              </g>

              {/* Leyenda */}
              <rect x="18" y="242" width="310" height="54" rx="4" fill="#FFFFFF" stroke="#D8D3C4" />
              <rect x="28" y="254" width="12" height="12" fill="#2E6B45" rx="2" />
              <text x="46" y="264" fontSize="10" fill="#333B37">
                Territorio operativo directo (20 → 30 comunidades MX)
              </text>
              <rect x="28" y="274" width="12" height="12" fill="#EAE4D3" stroke="#8C7B56" strokeDasharray="2 2" rx="2" />
              <text x="46" y="284" fontSize="10" fill="#333B37">
                Marco comparativo regional (sin ejecución directa)
              </text>
            </svg>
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
              <span>{active.note}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
