import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  CartesianGrid,
} from 'recharts';
import { Search, Filter, BookOpen, Zap, X, AlertTriangle, CheckCircle2, FileText } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import {
  ABP1_ACTORS,
  ABP1_BIBLIOGRAPHY,
  ABP1_CORRECTIONS,
  ABP1_DOCUMENT_META,
  ABP1_DUPLICATIONS,
  ABP1_PESTEL_RISKS,
} from '../../data/abp1Data';
import { Abp1Deliverable } from '../../types/institutional';
import { TerritorialMapSvg } from '../TerritorialMapSvg';
import { StateStatsBars } from '../StateStatsBars'; import { DetailFold } from '../DetailFold';
import { SectionArt } from '../SectionArt';
const SeedDivider: React.FC = () => (
  <div aria-hidden="true" className="flex items-center justify-center gap-2 py-1 select-none">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#A8C686] to-[#2E6B45]" />
    {[0,1,2,3,4,5,6].map((i) => (
      <svg key={i} viewBox="0 0 24 24" className="h-4 w-4 shrink-0"><path d="M12 21v-8" stroke="#2E6B45" strokeWidth="2" strokeLinecap="round" fill="none"/><path d="M12 13c0-4 3-7 8-7 0 5-3 8-8 7Z" fill="#A8C686"/><path d="M12 11c0-4-3-6-7-6 0 4 3 7 7 6Z" fill="#2E6B45"/></svg>
    ))}
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#A8C686] to-[#2E6B45]" />
  </div>
);


export const Abp1View: React.FC = () => {
  const { deliverables, openProvenance, openStressTest, setActiveModule } = useInstitutional();
  const [activeTab, setActiveTab] = useState<'entregables' | 'visualizaciones' | 'correcciones'>('entregables');

  useEffect(() => {
    const onNavAnchor = (e: Event) => {
      const anchor = (e as CustomEvent<string>).detail;
      if (anchor === 'sec-problema' || anchor === 'sec-poblacion' || anchor === 'sec-vacios') setActiveTab('entregables');
      if (anchor === 'sec-geoespacial' || anchor === 'sec-transfronterizo' || anchor === 'sec-actores' || anchor === 'sec-duplicaciones' || anchor === 'sec-barreras' || anchor === 'sec-oportunidad') setActiveTab('visualizaciones');
      if (anchor === 'sec-metodo' || anchor === 'sec-diferenciador') setActiveTab('correcciones');
    };
    window.addEventListener('nav-anchor', onNavAnchor);
    return () => window.removeEventListener('nav-anchor', onNavAnchor);
  }, []);

  // Search & 6 filters
  const [search, setSearch] = useState('');
  const [filterModulo, setFilterModulo] = useState('Todos');
  const [filterTema, setFilterTema] = useState('Todos');
  const [filterTerritorio, setFilterTerritorio] = useState('Todos');
  const [filterActor, setFilterActor] = useState('Todos');
  const [filterEvidencia, setFilterEvidencia] = useState('Todos');
  const [filterRiesgo, setFilterRiesgo] = useState('Todos');

  const [selectedDeliverable, setSelectedDeliverable] = useState<Abp1Deliverable | null>(null);

  const uniqueModulos = useMemo(() => ['Todos', ...Array.from(new Set(deliverables.map((d) => d.modulo)))], [deliverables]);
  const uniqueTemas = useMemo(() => ['Todos', ...Array.from(new Set(deliverables.map((d) => d.tema)))], [deliverables]);
  const uniqueTerritorios = useMemo(() => ['Todos', ...Array.from(new Set(deliverables.map((d) => d.territorio)))], [deliverables]);
  const uniqueActors = useMemo(
    () => ['Todos', ...Array.from(new Set(deliverables.flatMap((d) => d.relatedActors))).sort()],
    [deliverables]
  );
  const uniqueEvidencias = useMemo(() => ['Todos', ...Array.from(new Set(deliverables.map((d) => d.tipoEvidencia)))], [deliverables]);
  const uniqueRiesgos = ['Todos', 'Crítico', 'Alto', 'Medio', 'Bajo'];

  const filtered = useMemo(() => {
    return deliverables.filter((d) => {
      const q = search.trim().toLowerCase();
      const matchesQ =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.problemAddressed.toLowerCase().includes(q) ||
        String(d.number) === q;
      const matchesModulo = filterModulo === 'Todos' || d.modulo === filterModulo;
      const matchesTema = filterTema === 'Todos' || d.tema === filterTema;
      const matchesTerr = filterTerritorio === 'Todos' || d.territorio === filterTerritorio;
      const matchesActor = filterActor === 'Todos' || d.relatedActors.includes(filterActor);
      const matchesEv = filterEvidencia === 'Todos' || d.tipoEvidencia === filterEvidencia;
      const matchesRisk = filterRiesgo === 'Todos' || d.riskLevel === filterRiesgo;
      return matchesQ && matchesModulo && matchesTema && matchesTerr && matchesActor && matchesEv && matchesRisk;
    });
  }, [deliverables, search, filterModulo, filterTema, filterTerritorio, filterActor, filterEvidencia, filterRiesgo]);

  const faoVsLocalChart = [
    { indicador: 'Pobreza Chiapas (INEGI 2025)', valor: 66.0, tipo: 'Territorio MX' },
    { indicador: 'Pobreza Oaxaca (INEGI 2025)', valor: 51.6, tipo: 'Territorio MX' },
    { indicador: 'Pobreza Indígena Oaxaca', valor: 71.3, tipo: 'Territorio MX' },
    { indicador: 'Carencia vivienda Chiapas', valor: 48.6, tipo: 'Territorio MX' },
    { indicador: 'Carencia vivienda Oaxaca', valor: 46.7, tipo: 'Territorio MX' },
    { indicador: 'Exposición climática ALC (FAO 2025a · Contexto)', valor: 74.0, tipo: 'Contexto Regional' },
    { indicador: 'Vuln. subalimentación ALC (FAO 2024 · Contexto)', valor: 52.0, tipo: 'Contexto Regional' },
  ];

  const actorScatterData = ABP1_ACTORS.map((a) => ({
    name: a.name,
    poder: a.power === 'Alto' ? 3 : a.power === 'Medio' ? 2 : 1,
    interes: a.interest === 'Alto' ? 3 : a.interest === 'Medio' ? 2 : 1,
    z: a.dependencyRisk === 'Alto' ? 240 : a.dependencyRisk === 'Medio' ? 140 : 80,
    riesgo: a.dependencyRisk,
  }));

  const triggerStressForDeliverable = (d: Abp1Deliverable) => {
    openStressTest({
      componentId: d.id,
      componentLabel: `Entregable ${d.number}: ${d.title}`,
      moduleName: `ABP 1 · ${d.modulo}`,
      functionInNgo: d.description,
      dependencies: d.relatedActors,
      associatedRisks: d.associatedRisks,
      applicableShockTypes:
        d.number === 2 || d.number === 1
          ? ['crisis_climatica', 'crisis_operativa']
          : d.number >= 9 && d.number <= 16
          ? ['crisis_gobernanza', 'crisis_integridad', 'crisis_capital_humano']
          : ['crisis_operativa', 'crisis_financiera', 'crisis_climatica'],
      contingencyMechanisms: d.criticalAssumptions,
    });
  };

  return (
    <div className="space-y-6">
      {/* Cabecera documental */}
      <div id="sec-problema" className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-lg p-5 shadow-sm scroll-mt-24">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#2E6B45]">
              {ABP1_DOCUMENT_META.sourceFile} · {ABP1_DOCUMENT_META.date}
            </div>
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-[#183D2B] mt-1">{ABP1_DOCUMENT_META.title}</h2>
            <p className="text-xs text-[#5A655E] mt-1">
              {ABP1_DOCUMENT_META.operatingTerritory} · {ABP1_DOCUMENT_META.regionalReferenceFrame}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'entregables', label: `24 Entregables (${filtered.length})` },
              { id: 'visualizaciones', label: '14 Visualizaciones Analíticas' },
              { id: 'correcciones', label: '8 Correcciones Metodológicas' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`px-3 py-1.5 text-xs font-semibold rounded border transition-colors ${
                  activeTab === t.id
                    ? 'bg-[#183D2B] text-white border-[#183D2B]'
                    : 'bg-[#F5F2E8] text-[#333B37] border-[#D8D3C4] hover:bg-[#EAE4D3]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <SectionArt variant="clima" className="h-24 w-full overflow-hidden rounded-lg shadow-sm" />
      <SeedDivider />

      {/* TAB 1: 24 ENTREGABLES CON BUSCADOR Y 6 FILTROS */}
      {activeTab === 'entregables' && (
        <div className="space-y-5">
          <div id="sec-poblacion" className="bg-white border border-[#D8D3C4] rounded-lg p-4 space-y-3 scroll-mt-24">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-[#5A655E] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por número (1–24), título, problema o evidencia..."
                  className="w-full pl-9 pr-3 py-2 text-xs border border-[#D8D3C4] rounded bg-[#FBF9F4]"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setFilterModulo('Todos');
                  setFilterTema('Todos');
                  setFilterTerritorio('Todos');
                  setFilterActor('Todos');
                  setFilterEvidencia('Todos');
                  setFilterRiesgo('Todos');
                }}
                className="px-3 py-2 text-xs font-medium border border-[#D8D3C4] rounded hover:bg-[#F5F2E8]"
              >
                Limpiar filtros
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2.5">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#5A655E] mb-1">
                  <Filter className="w-3 h-3 inline mr-1" />1. Módulo
                </label>
                <select
                  value={filterModulo}
                  onChange={(e) => setFilterModulo(e.target.value)}
                  className="w-full text-xs border border-[#D8D3C4] rounded px-2 py-1.5 bg-white"
                >
                  {uniqueModulos.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#5A655E] mb-1">2. Tema</label>
                <select
                  value={filterTema}
                  onChange={(e) => setFilterTema(e.target.value)}
                  className="w-full text-xs border border-[#D8D3C4] rounded px-2 py-1.5 bg-white"
                >
                  {uniqueTemas.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#5A655E] mb-1">3. Territorio</label>
                <select
                  value={filterTerritorio}
                  onChange={(e) => setFilterTerritorio(e.target.value)}
                  className="w-full text-xs border border-[#D8D3C4] rounded px-2 py-1.5 bg-white"
                >
                  {uniqueTerritorios.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#5A655E] mb-1">4. Actor</label>
                <select
                  value={filterActor}
                  onChange={(e) => setFilterActor(e.target.value)}
                  className="w-full text-xs border border-[#D8D3C4] rounded px-2 py-1.5 bg-white"
                >
                  {uniqueActors.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#5A655E] mb-1">5. Evidencia</label>
                <select
                  value={filterEvidencia}
                  onChange={(e) => setFilterEvidencia(e.target.value)}
                  className="w-full text-xs border border-[#D8D3C4] rounded px-2 py-1.5 bg-white"
                >
                  {uniqueEvidencias.map((ev) => (
                    <option key={ev} value={ev}>{ev}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#5A655E] mb-1">6. Nivel de riesgo</label>
                <select
                  value={filterRiesgo}
                  onChange={(e) => setFilterRiesgo(e.target.value)}
                  className="w-full text-xs border border-[#D8D3C4] rounded px-2 py-1.5 bg-white"
                >
                  {uniqueRiesgos.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div id="sec-vacios" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 scroll-mt-24">
            {filtered.map((d) => (
              <div
                key={d.id}
                className="bg-white border border-[#D8D3C4] rounded-lg p-4 flex flex-col justify-between hover:border-[#2E6B45] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#5A655E]">
                    <span>E{String(d.number).padStart(2, '0')} · {d.provenance.pageRef}</span>
                    <span
                      className={`font-semibold ${
                        d.riskLevel === 'Crítico'
                          ? 'text-[#C94C4C]'
                          : d.riskLevel === 'Alto'
                          ? 'text-[#9C6114]'
                          : 'text-[#2E6B45]'
                      }`}
                    >
                      Riesgo {d.riskLevel}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#183D2B] mt-1">{d.title}</h3>
                  <div className="text-[11px] text-[#5A655E] mt-1">
                    {d.modulo} · {d.tipoEvidencia}
                  </div>
                  <p className="text-xs text-[#333B37] mt-2 line-clamp-3">{d.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EAE4D3] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDeliverable(d)}
                    className="text-xs font-semibold text-[#183D2B] hover:underline"
                  >
                    Ver ficha completa
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openProvenance(`Entregable ${d.number}: ${d.title}`, d.provenance)}
                      className="text-[11px] text-[#5A655E] hover:text-[#183D2B] flex items-center gap-1"
                    >
                      <BookOpen className="w-3 h-3" /> Origen
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerStressForDeliverable(d)}
                      className="px-2 py-1 text-[11px] font-semibold bg-[#F5F2E8] hover:bg-[#E89B38] hover:text-white border border-[#D8D3C4] rounded flex items-center gap-1 transition-colors"
                    >
                      <Zap className="w-3 h-3" /> Estrés
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: 14 VISUALIZACIONES DEL ABP 1 */}
      {activeTab === 'visualizaciones' && (
        <div className="space-y-6">
          {/* Viz 1 & 7: Mapa Territorial Oaxaca/Chiapas + Mesoamérica */}
          <div id="sec-geoespacial" className="scroll-mt-24"><TerritorialMapSvg /></div>

          {/* Barras INEGI/ENSANUT por estado (pobreza, extrema, inseguridad alimentaria) */}
        <StateStatsBars />

        {/* Viz 2: Datos Territoriales vs Contexto FAO */}
          <div id="sec-transfronterizo" className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-lg p-5 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-sm font-bold text-[#183D2B]">
                  Separación Metodológica: Estadísticas Oficiales Oaxaca/Chiapas vs. Contexto Regional FAO
                </h3>
                <p className="text-xs text-[#5A655E]">
                  Corrección 4: Los datos de FAO (74% y 52%) son contexto latinoamericano/caribeño, nunca mediciones comunitarias mexicanas.
                </p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={faoVsLocalChart} layout="vertical" margin={{ left: 40, right: 20 }}>
                  <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="indicador" width={235} tick={{ fontSize: 10, fill: '#333B37' }} />
                  <Tooltip />
                  <Bar dataKey="valor" fill="#2E6B45" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Viz 6 & 10: Mapa de Actores (Poder vs Interés) y Matriz */}
          <div id="sec-actores" className="grid grid-cols-1 lg:grid-cols-12 gap-5 scroll-mt-24">
            <div className="lg:col-span-5 bg-white border border-[#D8D3C4] rounded-lg p-5">
              <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-1">Matriz Dinámica Poder × Interés (E11)</h3>
              <p className="text-xs text-[#5A655E] mb-3">Tamaño proporcional al riesgo de dependencia operativa</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 10, right: 15, bottom: 10, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EAE4D3" />
                    <XAxis type="number" dataKey="interes" name="Interés" domain={[0.5, 3.5]} ticks={[1, 2, 3]} tick={{ fontSize: 10 }} />
                    <YAxis type="number" dataKey="poder" name="Poder" domain={[0.5, 3.5]} ticks={[1, 2, 3]} tick={{ fontSize: 10 }} />
                    <ZAxis type="number" dataKey="z" range={[70, 320]} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter data={actorScatterData} fill="#183D2B" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              <div className="text-[11px] text-[#5A655E]">Escala: 1 = Bajo · 2 = Medio · 3 = Alto (revisión semestral obligatoria)</div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#D8D3C4] rounded-lg p-5 overflow-x-auto">
              <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-3">Cartera de Actores Territoriales y Redes (E9–E10)</h3>
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D8D3C4] text-[#5A655E]">
                    <th className="py-2 pr-2">Actor</th>
                    <th className="py-2 pr-2">Ámbito</th>
                    <th className="py-2 pr-2">Poder / Interés</th>
                    <th className="py-2">Riesgo dep.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4D3]">
                  {ABP1_ACTORS.map((a) => (
                    <tr key={a.id}>
                      <td className="py-2 pr-2 font-semibold text-[#183D2B]">{a.name}</td>
                      <td className="py-2 pr-2 text-[#5A655E]">{a.scope}</td>
                      <td className="py-2 pr-2 font-mono">{a.power} / {a.interest}</td>
                      <td className={`py-2 font-semibold ${a.dependencyRisk === 'Alto' ? 'text-[#C94C4C]' : 'text-[#333B37]'}`}>
                        {a.dependencyRisk}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Viz 12: Duplicaciones y Solapamiento */}
          <div id="sec-duplicaciones" className="bg-white border border-[#D8D3C4] rounded-lg p-5 overflow-x-auto scroll-mt-24">
            <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-3">Análisis de Duplicaciones y Regla de Valor Agregado (E12)</h3>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D8D3C4] text-[#5A655E]">
                  <th className="py-2 pr-3">Área</th>
                  <th className="py-2 pr-3">Aspecto verificado</th>
                  <th className="py-2 pr-3">Clasificación</th>
                  <th className="py-2">Estrategia sin duplicación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D3]">
                {ABP1_DUPLICATIONS.map((dup) => (
                  <tr key={dup.id}>
                    <td className="py-2.5 pr-3 font-semibold text-[#183D2B]">{dup.area}</td>
                    <td className="py-2.5 pr-3">{dup.aspectChecked}</td>
                    <td className="py-2.5 pr-3 font-mono font-semibold">{dup.classification}</td>
                    <td className="py-2.5">{dup.valueAddStrategy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Viz 11: PESTEL y Riesgos ABP 1 */}
          <div id="sec-barreras" className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-lg p-5 shadow-sm scroll-mt-24">
            <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-3">Matriz PESTEL de Riesgos Estructurales (E21)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {ABP1_PESTEL_RISKS.map((r) => (
                <div key={r.id} className="bg-[#FBF9F4] rounded p-3.5 text-xs space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px] text-[#2E6B45] font-semibold">
                    <span>{r.dimension}</span>
                    <span>{r.probability}</span>
                  </div>
                  <div className="font-bold text-[#183D2B]">{r.riskTitle}</div>
                  <p className="text-[#333B37]">{r.description}</p>
                  <div className="pt-1 border-t border-[#EAE4D3] text-[#5A655E]">
                    <strong>Mitigación:</strong> {r.mitigation}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Accesos directos a visualizaciones integradas */}
          <div id="sec-oportunidad" className="bg-[#FBF9F4] border border-[#D8D3C4] rounded-lg p-4 flex flex-wrap items-center justify-between gap-3 text-xs scroll-mt-24">
            <span>
              <strong>Visualizaciones complementarias integradas en sus módulos especializados:</strong> Árbol de Problemas & 5 Porqués, Teoría de Cambio (E17–E19) e Indicadores SMART (E22–E23).
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => setActiveModule('trees')} className="px-3 py-1.5 bg-[#183D2B] text-white rounded font-semibold">
                Ir a Árboles
              </button>
              <button type="button" onClick={() => setActiveModule('toc')} className="px-3 py-1.5 bg-[#2E6B45] text-white rounded font-semibold">
                Ir a Teoría de Cambio
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 8 CORRECCIONES METODOLÓGICAS Y BIBLIOGRAFÍA */}
      {activeTab === 'correcciones' && (
        <div className="space-y-5">
          <div id="sec-metodo" className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-lg p-5 shadow-sm scroll-mt-24">
            <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-3">
              Cuadro de las 8 Correcciones Metodológicas Incorporadas (ABP 1 Pág. 2, 18)
            </h3>
            <div id="sec-diferenciador" className="grid grid-cols-1 md:grid-cols-2 gap-3 scroll-mt-24">
              {ABP1_CORRECTIONS.map((c) => (
                <div key={c.id} className="bg-[#FBF9F4] rounded p-3.5 text-xs">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#2E6B45] font-semibold">
                    <span>Corrección {c.number} — {c.topic}</span>
                    <span>{c.pageRef}</span>
                  </div>
                  <p className="text-[#333B37] mt-1">{c.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#D8D3C4] rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-[#183D2B]" />
              <h3 className="text-sm font-bold text-[#183D2B]">Referencias Bibliográficas ABP 1 (14 Fuentes · Pág. 19)</h3>
            </div>
            <ul className="space-y-1.5 text-xs text-[#333B37]">
              {ABP1_BIBLIOGRAPHY.map((ref, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2E6B45] shrink-0 mt-0.5" />
                  <span>{ref}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 bg-[#FFF9ED] border border-[#E89B38]/40 rounded p-3 text-xs text-[#9C6114] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Nota editorial detectada en el PDF fuente: el encabezado "ENTREGABLE 20: Matriz de Supuestos Críticos y Mitigación" aparece repetido entre las páginas 13 y 14.</span>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Ficha Completa del Entregable */}
      {selectedDeliverable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white border border-[#D8D3C4] rounded-lg shadow-2xl w-full max-w-3xl max-h-[88vh] flex flex-col">
            <div className="px-6 py-4 bg-[#183D2B] text-white flex items-center justify-between rounded-t-lg">
              <div>
                <div className="text-[11px] font-mono text-[#A8C686]">
                  Entregable {selectedDeliverable.number} · {selectedDeliverable.modulo} · {selectedDeliverable.provenance.pageRef}
                </div>
                <h3 className="text-base font-bold mt-0.5">{selectedDeliverable.title}</h3>
              </div>
              <button type="button" onClick={() => setSelectedDeliverable(null)} className="p-1 text-white hover:bg-white/10 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4 text-xs text-[#333B37] flex-1">
              <div className="bg-[#F5F2E8] p-3.5 rounded">
                <div className="font-bold text-[#183D2B] mb-1">Descripción y Problema que atiende</div>
                <DetailFold title="Descripción completa" subtitle="El texto completo del entregable · Toca para leer el detalle" kicker={selectedDeliverable.modulo + ' · ' + selectedDeliverable.tema}><p>{selectedDeliverable.description}</p></DetailFold>
                <p className="mt-1.5 text-[#5A655E]"><strong>Problema:</strong> {selectedDeliverable.problemAddressed}</p>
              </div>
              <div>
                <DetailFold title="Datos, evidencia y contenido documental" subtitle="Fuentes y contenido del entregable · Toca para ver el detalle">
                <ul className="space-y-1 list-disc pl-4">
                  {selectedDeliverable.dataAndEvidence.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul></DetailFold>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-[#FBF9F4] p-3 rounded">
                  <div className="font-bold text-[#183D2B] mb-1">Metodología y Actores</div>
                  <DetailFold title="Metodología completa" subtitle="Cómo se construyó este entregable · Toca para leer el detalle"><p>{selectedDeliverable.methodology}</p></DetailFold>
                  <p className="mt-1.5 text-[#5A655E]"><strong>Actores:</strong> {selectedDeliverable.relatedActors.join(', ')}</p>
                </div>
                <div className="bg-[#FBF9F4] p-3 rounded">
                  <div className="font-bold text-[#183D2B] mb-1">Indicadores y Resultados Esperados</div>
                  <DetailFold title="Resultados esperados" subtitle="Qué se espera lograr con este entregable · Toca para ver el detalle"><p>{selectedDeliverable.expectedResults.join('; ')}</p></DetailFold>
                  <p className="mt-1.5 text-[#5A655E]"><strong>Indicadores:</strong> {selectedDeliverable.indicators.join(' · ')}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-[#FFF9ED] p-3 rounded">
                  <DetailFold title="Supuestos críticos" subtitle="Condiciones que se dan por sentadas · Toca para ver el detalle">
                  <ul className="space-y-1">
                    {selectedDeliverable.criticalAssumptions.map((c, idx) => (
                      <li key={idx}>• {c}</li>
                    ))}
                  </ul></DetailFold>
                </div>
                <div className="bg-[#FFF4F4] p-3 rounded">
                  <DetailFold title="Riesgos y vulnerabilidades" subtitle="Qué puede salir mal y cómo se vigila · Toca para ver el detalle">
                  <ul className="space-y-1">
                    {selectedDeliverable.associatedRisks.concat(selectedDeliverable.vulnerabilities).map((r, idx) => (
                      <li key={idx}>• {r}</li>
                    ))}
                  </ul></DetailFold>
                </div>
              </div>
              <div className="text-[11px] text-[#5A655E]">
                <strong>Fuentes:</strong> {selectedDeliverable.sources.join(' · ')} · <strong>Relacionados:</strong> Entregables {selectedDeliverable.relatedDeliverables.join(', ')}
              </div>
            </div>
            <div className="px-6 py-3 bg-[#F5F2E8] border-t border-[#D8D3C4] flex justify-between items-center rounded-b-lg">
              <button
                type="button"
                onClick={() => {
                  const target = selectedDeliverable;
                  setSelectedDeliverable(null);
                  triggerStressForDeliverable(target);
                }}
                className="px-3 py-1.5 bg-[#E89B38] text-white text-xs font-bold rounded flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" /> SOMETER A PRUEBA DE ESTRÉS
              </button>
              <button
                type="button"
                onClick={() => setSelectedDeliverable(null)}
                className="px-4 py-1.5 bg-[#183D2B] text-white text-xs font-semibold rounded"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
