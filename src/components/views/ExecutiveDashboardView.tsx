import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Cell,
} from 'recharts';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileSearch,
  Layers,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { getResilienceCategory } from '../../engine/stressEngine';
import { TerritorialMapSvg } from '../TerritorialMapSvg'; import { DetailFold } from '../DetailFold';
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


export const ExecutiveDashboardView: React.FC = () => {
  const {
    deliverables,
    objectives,
    activities,
    budgetMode,
    setBudgetMode,
    totalBudgetMxn,
    year1BudgetMxn,
    confirmedFundingMxn,
    requestedFundingMxn,
    executedFundingMxn,
    financialGapMxn,
    indicators,
    risks,
    baselineDimensions,
    overallResilienceScore,
    lastSimulation,
    auditFindings,
    modLogs,
    setActiveModule,
    openProvenance,
    openStressTest,
  } = useInstitutional();

  const criticalAuditCount = auditFindings.filter((f) => f.category === 'Falla crítica').length;
  const validatedBaselinesCount = indicators.filter((i) => i.baselineValidated).length;
  const criticalRisksCount = risks.filter((r) => r.priority === 'Crítica').length;

  const poaProgressByYear = [
    {
      name: budgetMode === 'propuesta_faa_11_2m' ? 'Año 1 FAA (2027)' : 'Año 1 (9 act.)',
      avance: Math.round(
        activities.filter((a) => a.year === 1).reduce((s, a) => s + a.progressPct, 0) /
          Math.max(1, activities.filter((a) => a.year === 1).length)
      ),
      presupuestoM: Number((year1BudgetMxn / 1000000).toFixed(2)),
    },
    {
      name: budgetMode === 'propuesta_faa_11_2m' ? 'Año 2 FAA (2028)' : 'Año 2 (4 líneas)',
      avance: Math.round(
        activities.filter((a) => a.year === 2).reduce((s, a) => s + a.progressPct, 0) /
          Math.max(1, activities.filter((a) => a.year === 2).length)
      ),
      presupuestoM: budgetMode === 'propuesta_faa_11_2m' ? 5.6 : 5.67,
    },
    {
      name: budgetMode === 'propuesta_faa_11_2m' ? 'Año 3 (Fuera FAA)' : 'Año 3 (3 fases)',
      avance: Math.round(
        activities.filter((a) => a.year === 3).reduce((s, a) => s + a.progressPct, 0) /
          Math.max(1, activities.filter((a) => a.year === 3).length)
      ),
      presupuestoM: budgetMode === 'propuesta_faa_11_2m' ? 0 : 5.18,
    },
  ];

  const riskDistData = [
    { level: 'Crítica', cantidad: risks.filter((r) => r.priority === 'Crítica').length, color: '#C94C4C' },
    { level: 'Alta', cantidad: risks.filter((r) => r.priority === 'Alta').length, color: '#E89B38' },
    { level: 'Media', cantidad: risks.filter((r) => r.priority === 'Media').length, color: '#2E6B45' },
  ];

  const radarData = (lastSimulation ? lastSimulation.dimensions : baselineDimensions).map((d) => ({
    dimension: ({ 'Flexibilidad estratégica': 'Flexibilidad', 'Robustez del POA y gestión adaptativa': 'POA y adaptación', 'Sensibilidad del sistema MEAL y alertas tempranas': 'MEAL y alertas', 'Solidez de gobernanza y plan de sucesión': 'Gobernanza y sucesión', 'Protocolo de crisis, ética y continuidad': 'Crisis y continuidad' } as Record<string, string>)[d.name.replace(/^\d+\.\s*/, '')] ?? d.name.replace(/^\d+\.\s*/, ''),
    Base: d.beforeScore,
    PostChoque: d.afterScore,
  }));

  // 13 KPIs fieles al documento
  const kpis = [
    { label: '1. Entregables ABP 1', value: `${deliverables.length}`, sub: '3 módulos · 8 correcciones', tone: 'text-[#183D2B]' },
    { label: '2. Objetivos estratégicos', value: `${objectives.length}`, sub: '4 externos (OEE) · 2 internos (OEI)', tone: 'text-[#183D2B]' },
    { label: '3. Actividades POA (36m)', value: `${activities.length}`, sub: '9 A1 · 4 A2 · 3 A3', tone: 'text-[#183D2B]' },
    {
      label: budgetMode === 'propuesta_faa_11_2m' ? '4. Presupuesto FAA (24m)' : '4. Presupuesto trienal',
      value: `MXN $${(totalBudgetMxn / 1000000).toFixed(2)}M`,
      sub:
        budgetMode === 'propuesta_faa_11_2m'
          ? 'Propuesta Subvención FAA (donante no divulgado — confidencial) (2027–2028)'
          : budgetMode === 'declarado_7_25m'
          ? 'Techo declarado ($7.25M A1)'
          : 'Suma partidas ($8.25M A1)',
      tone: 'text-[#183D2B]',
    },
    {
      label: budgetMode === 'propuesta_faa_11_2m' ? '5. Ajuste vs ABP 2 / Fórmula' : '5. Discrepancia Año 1',
      value: budgetMode === 'propuesta_faa_11_2m' ? 'MXN $791.8k' : 'MXN $1.00M',
      sub:
        budgetMode === 'propuesta_faa_11_2m'
          ? 'Suma FAA $10.41M vs base 10% $11.20M'
          : 'Partidas $8.25M vs declarado $7.25M',
      tone: 'text-[#C94C4C]',
    },
    {
      label: '6. Procuración y Confirmado',
      value: `MXN $${confirmedFundingMxn.toLocaleString('es-MX')}`,
      sub: `Solicitado FAA: $${(requestedFundingMxn / 1e6).toFixed(2)}M · Previos: $${(executedFundingMxn / 1e3).toFixed(0)}k`,
      tone: confirmedFundingMxn === 0 ? 'text-[#9C6114]' : 'text-[#2E6B45]',
    },
    { label: '7. Cobertura planeada', value: '20 → 30 com.', sub: 'Meta 600 familias (por validar)', tone: 'text-[#183D2B]' },
    { label: '8. Equipo y promotoría', value: '10 Téc / 60 Prom', sub: '10 duplas A1 · Revisar carga/km', tone: 'text-[#E89B38]' },
    { label: '9. Bancos de semillas meta', value: '10 A1 → 30 A3', sub: 'Contingencia Mes 18: 15 nodos', tone: 'text-[#183D2B]' },
    { label: '10. Indicadores MEAL', value: `${indicators.length}`, sub: `${validatedBaselinesCount}/${indicators.length} líneas base validadas`, tone: 'text-[#E89B38]' },
    { label: '11. Riesgos críticos ABP 2', value: `${criticalRisksCount} / ${risks.length}`, sub: 'Mes 18: financiero, sucesión, quejas', tone: 'text-[#C94C4C]' },
    { label: '12. Fallas críticas auditoría', value: `${criticalAuditCount}`, sub: `${auditFindings.length} hallazgos totales`, tone: 'text-[#C94C4C]' },
    {
      label: '13. Resiliencia institucional',
      value: `${lastSimulation ? lastSimulation.overallAfter : overallResilienceScore}/100`,
      sub: lastSimulation ? `Post-simulación (${lastSimulation.categoryAfter})` : getResilienceCategory(overallResilienceScore),
      tone: (lastSimulation ? lastSimulation.overallAfter : overallResilienceScore) < 60 ? 'text-[#C94C4C]' : 'text-[#2E6B45]',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Encabezado estratégico y toggle de criterio presupuestario */}
      <div className="bg-[#183D2B] text-white rounded-lg p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#A8C686]">
            Sembrando Resiliencia A.C. · Sistema Integral 2026–2029
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mt-1">
            Tablero Ejecutivo de Planeación, Diagnóstico Territorial y Resiliencia
          </h2>
          <p className="text-xs text-white/80 mt-1 max-w-3xl">
            Integra los 24 entregables del diagnóstico ecosistémico (ABP 1) con la planeación estratégica, matriz RACI, MEAL, POA trienal y la Propuesta Técnica de procuración Subvención FAA (donante no divulgado — confidencial) ($11.20M).
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 shrink-0">
          <div className="bg-white/10 rounded p-2 text-xs">
            <div className="text-[10px] font-mono text-[#A8C686] uppercase mb-1">Criterio Presupuestario Activo</div>
            <div className="flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setBudgetMode('declarado_7_25m')}
                className={`px-2 py-1 rounded text-[11px] font-medium ${
                  budgetMode === 'declarado_7_25m' ? 'bg-white text-[#183D2B] font-bold' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                ABP2 ($18.1M)
              </button>
              <button
                type="button"
                onClick={() => setBudgetMode('partidas_8_25m')}
                className={`px-2 py-1 rounded text-[11px] font-medium ${
                  budgetMode === 'partidas_8_25m' ? 'bg-white text-[#183D2B] font-bold' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                Partidas ($19.1M)
              </button>
              <button
                type="button"
                onClick={() => setBudgetMode('propuesta_faa_11_2m')}
                className={`px-2 py-1 rounded text-[11px] font-medium ${
                  budgetMode === 'propuesta_faa_11_2m' ? 'bg-[#A8C686] text-[#183D2B] font-bold' : 'text-white/85 hover:bg-white/10'
                }`}
              >
                Corregido FAA ($11.20M)
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveModule('stress')}
            className="px-4 py-2 bg-[#E89B38] hover:bg-[#d48827] text-white text-xs font-bold rounded flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" />
            Simular Crisis Mes 18
          </button>
        </div>
      </div>

      <SectionArt variant="grafico" className="h-24 w-full overflow-hidden rounded-lg shadow-sm" />

      {/* Tarjeta directa de Procuración para Corregir el Presupuesto */}
      <section aria-label="Procuración y corrección presupuestaria" className="bg-white border border-[#2E6B45]/40 rounded-lg p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 text-xs">
          <div className="font-bold text-[#183D2B] text-sm">
            Procuración de Fondos para Corregir el Presupuesto · Solicitud FAA Subvención FAA (donante no divulgado — confidencial) (24 meses · 2027–2028)
          </div>
          <DetailFold title="Detalle del presupuesto por partida" subtitle="600 familias / 30 comunidades · Toca para leer el detalle" kicker={`MXN $11,204,600 solicitados · Brecha remanente: MXN $${financialGapMxn.toLocaleString('es-MX')}`}><p className="text-[#333B37]">
            La Propuesta Técnica (17 nov 2026) detalla el presupuesto por partida para 600 familias / 30 comunidades por{' '}
            <strong className="font-mono tabular-nums text-[#183D2B]">MXN $11,204,600</strong> solicitados ($3.15M salarios + $118k equipo + $6.13M actividades + $1.02M indirectos 10%; suma directa $10,412,850 vs fórmula $11,204,600), más{' '}
            <strong className="font-mono tabular-nums">$417,000</strong> en donaciones previas (W.K. Kellogg y PPD–PNUD/FMAM). Brecha remanente frente al techo activo:{' '}
            <strong className="font-mono tabular-nums text-[#C94C4C]">MXN ${financialGapMxn.toLocaleString('es-MX')}</strong>.
          </p></DetailFold>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          {budgetMode !== 'propuesta_faa_11_2m' && (
            <button
              type="button"
              onClick={() => setBudgetMode('propuesta_faa_11_2m')}
              className="px-3 py-1.5 bg-[#2E6B45] hover:bg-[#183D2B] text-white text-xs font-semibold rounded"
            >
              Aplicar Presupuesto Corregido ($11.20M)
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveModule('budget')}
            className="px-3 py-1.5 bg-[#F5F2E8] hover:bg-[#EAE4D3] border border-[#D8D3C4] text-[#183D2B] text-xs font-semibold rounded flex items-center gap-1"
          >
            Abrir Procuración y Conciliación <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 13 KPIs */}
      <section aria-label="Indicadores clave institucionales">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="bg-white border border-[#D8D3C4] rounded-lg p-3.5 flex flex-col justify-between">
              <div className="text-[11px] font-medium text-[#5A655E]">{kpi.label}</div>
              <div className={`text-lg font-bold font-mono tabular-nums mt-1 ${kpi.tone}`}>{kpi.value}</div>
              <div className="text-[11px] text-[#5A655E] mt-1 leading-tight">{kpi.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Alertas prioritarias y mapa de conexión ABP 1 <-> ABP 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 bg-white border border-[#D8D3C4] rounded-lg p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#C94C4C]" />
              Alertas Documentales y Operativas Prioritarias
            </h3>
            <button
              type="button"
              onClick={() => setActiveModule('audit')}
              className="text-xs font-semibold text-[#2E6B45] hover:underline"
            >
              Ver auditoría completa →
            </button>
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="bg-[#FFF4F4] border border-[#C94C4C]/30 rounded p-3">
              <div className="font-bold text-[#C94C4C]">1. Discrepancia de MXN $1,000,000 en Año 1 (ABP 2 pág. 7, 29–30)</div>
              <DetailFold title="Detalle: discrepancia de $1,000,000" subtitle="Año 1: 6 partidas vs. total declarado · Toca para leer el detalle"><p className="text-[#333B37] mt-0.5">
                Las 6 partidas suman $8,250,000 frente al total declarado de $7,250,000 ($18.1M vs $19.1M trienal). El sistema permite alternar ambos criterios sin ocultar la diferencia.
              </p></DetailFold>
            </div>
            <div className="bg-[#FFF9ED] border border-[#E89B38]/40 rounded p-3">
              <div className="font-bold text-[#9C6114]">2. Línea Base 2026 sin validación de campo (ABP 2 pág. 24)</div>
              <DetailFold title="Detalle: línea base 2026 sin validar" subtitle="1.1 t/ha, HDDS 3.2 y 4.5 meses de déficit · Toca para leer el detalle"><p className="text-[#333B37] mt-0.5">
                Las cifras 1.1 t/ha, 55% pérdida por canícula, HDDS 3.2 y 4.5 meses de déficit son propuestas por validar en Meses 1–6. Las metas (+30%, 300 ha, 600 familias) son provisionales.
              </p></DetailFold>
            </div>
            <div className="bg-[#FFF4F4] border border-[#C94C4C]/30 rounded p-3">
              <div className="font-bold text-[#C94C4C]">3. Procuración en curso ($11.20M solicitados · ${confirmedFundingMxn.toLocaleString('es-MX')} confirmados)</div>
              <DetailFold title="Detalle: procuración en curso" subtitle="$11,204,600 confirmados · Toca para leer el detalle"><p className="text-[#333B37] mt-0.5">
                La solicitud FAA Subvención FAA (donante no divulgado — confidencial) ($11,204,600) y las donaciones previas ($417,000 Kellogg y PPD–PNUD) están documentadas; el financiamiento futuro sigue pendiente de adjudicación formal y los complementos ABP 2 están marcados como DEMO.
              </p></DetailFold>
            </div>
            <div className="bg-[#F5F2E8] border border-[#D8D3C4] rounded p-3">
              <div className="font-bold text-[#183D2B]">4. Asimetría Chiapas y Concentración RACI</div>
              <DetailFold title="Detalle: asimetría Chiapas y RACI" subtitle="Dependencias estatales por identificar · Toca para leer el detalle"><p className="text-[#333B37] mt-0.5">
                Pendiente identificar dependencias estatales en Chiapas equivalentes a SEFADER Oaxaca (E9) y formalizar umbral de gasto MXN $250,000 en poderes bancarios.
              </p></DetailFold>
            </div>
          </div>
        </div>

        {/* Conexión ABP 1 <-> ABP 2 */}
        <div className="lg:col-span-6 bg-white border border-[#D8D3C4] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#2E6B45]" />
                Arquitectura de Trazabilidad ABP 1 ↔ ABP 2
              </h3>
              <button
                type="button"
                onClick={() =>
                  openProvenance('Integración Documental ABP 1 + ABP 2', {
                    documentOrigin: 'SEGUNDO_PARCIAL_ABP__CORREGIDO_01_6704c2d1.pdf + ABP_2_ONG_SEMBRANDO_RESILENCIA___1__a16a7b4e.pdf',
                    abp: 'ABP 1 + ABP 2',
                    moduleName: 'Arquitectura Sistémica Completa',
                    deliverableCode: '24 Entregables + Plan 2026–2029',
                    pageRef: 'ABP1 Pág. 1–19 · ABP2 Pág. 1–54',
                    validationStatus: 'Documentado y validado',
                    notes: 'Enlace directo desde diagnóstico territorial hasta matriz RACI, POA, MEAL y BCP.',
                  })
                }
                className="text-xs font-semibold text-[#2E6B45] hover:underline flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" /> Ver procedencia
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              {[
                {
                  from: 'ABP 1 E1, E6, E7 (Pobreza y SIG)',
                  to: 'ABP 2 POA A1 (Selección 20 comunidades)',
                  link: 'abp1' as const,
                },
                {
                  from: 'ABP 1 E4–E5 (Árbol de Problemas y 5 Porqués)',
                  to: 'ABP 2 Sec. 1.1–2.2 (Árbol de Soluciones y OEE 1–4)',
                  link: 'trees' as const,
                },
                {
                  from: 'ABP 1 E8–E12 (Oaxaca/Chiapas y No Duplicación)',
                  to: 'ABP 2 Sec. 2.1, 4.1 (Actores y Estrategia Externa)',
                  link: 'abp2' as const,
                },
                {
                  from: 'ABP 1 E17–E23 (Teoría de Cambio y M&E)',
                  to: 'ABP 2 Sec. 2.4 y 3.4 (11 Indicadores SMART y MEAL)',
                  link: 'meal' as const,
                },
                {
                  from: 'ABP 1 E20–E21 (Supuestos y PESTEL)',
                  to: 'ABP 2 Sec. 4.6–4.7 (7 Riesgos, BCP y Crisis Mes 18)',
                  link: 'risks' as const,
                },
              ].map((row, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveModule(row.link)}
                  className="w-full text-left bg-[#FBF9F4] hover:bg-[#EFEAD9] border border-[#E6E0D0] rounded p-2.5 flex items-center justify-between gap-2 transition-colors"
                >
                  <div>
                    <div className="font-semibold text-[#183D2B]">{row.from}</div>
                    <div className="text-[#5A655E] mt-0.5 flex items-center gap-1">
                      <ArrowRight className="w-3 h-3 text-[#2E6B45]" />
                      <span>{row.to}</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-[#2E6B45] shrink-0">Explorar</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#EAE4D3] flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                openStressTest({
                  componentId: 'sys-global',
                  componentLabel: 'Sistema Institucional Sembrando Resiliencia',
                  moduleName: 'Dashboard Ejecutivo',
                  functionInNgo: 'Articulación integral del diagnóstico (ABP 1) con ejecución trienal, presupuesto, gobernanza y MEAL (ABP 2).',
                  dependencies: ['Financiamiento trienal ($18.1M)', '10 Técnicos + 60 Promotores', 'Autoridad del Consejo y Dirección', 'Acuerdos comunitarios Oaxaca/Chiapas'],
                  associatedRisks: ['Retiro 40% donante en Mes 18', 'Salida abrupta de Dirección', 'Discrepancia $1M Año 1', 'Eventos climáticos extremos'],
                  applicableShockTypes: ['crisis_financiera', 'crisis_gobernanza', 'crisis_capital_humano', 'crisis_integridad', 'crisis_climatica', 'crisis_operativa'],
                  contingencyMechanisms: ['Sustitución parcial por 15 nodos regionales', 'Sucesión interina delimitada', 'BCP Niveles 1–3 y canal independiente de quejas'],
                })
              }
              className="px-3 py-1.5 bg-[#183D2B] hover:bg-[#2E6B45] text-white text-xs font-semibold rounded flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-[#E89B38]" /> Someter sistema a prueba de estrés
            </button>
            <button
              type="button"
              onClick={() => setActiveModule('reports')}
              className="px-3 py-1.5 bg-white border border-[#D8D3C4] hover:bg-[#F5F2E8] text-xs font-semibold rounded flex items-center gap-1.5"
            >
              <FileSearch className="w-3.5 h-3.5 text-[#183D2B]" /> Generar informes ejecutivos
            </button>
          </div>
        </div>
      </div>

      {/* Gráficas: Radar Resiliencia, Distribución de Riesgos, Avance POA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-lg p-5 shadow-sm">
          <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-1">Índice de Resiliencia (5 Dimensiones)</h3>
          <p className="text-[11px] text-[#5A655E] mb-3">
            Escala operativa 0–100 · {lastSimulation ? `Comparando Base vs. ${lastSimulation.scenarioName}` : 'Línea base documental'}
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius={80}>
                <PolarGrid stroke="#D8D3C4" />
                <PolarAngleAxis dataKey="dimension" tick={(props: any) => { const words = String(props.payload.value).split(' '); const lines: string[] = []; let cur = ''; words.forEach((w: string) => { const nxt = cur ? cur + ' ' + w : w; if (nxt.length > 18 && cur) { lines.push(cur); cur = w; } else { cur = nxt; } }); if (cur) lines.push(cur); const lh = 10; const y0 = props.y - ((lines.length - 1) * lh) / 2 + 3; return (<g>{lines.map((l, i) => (<text key={i} x={props.x} y={y0 + i * lh} textAnchor="middle" fontSize={9} fill="#333B37">{l}</text>))}</g>); }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9 }} />
                <Radar name="Base" dataKey="Base" stroke="#183D2B" fill="#2E6B45" fillOpacity={0.35} />
                {lastSimulation && (
                  <Radar name="Post-choque" dataKey="PostChoque" stroke="#C94C4C" fill="#C94C4C" fillOpacity={0.25} />
                )}
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-lg p-5 shadow-sm">
          <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-1">Distribución de Riesgos Institucionales</h3>
          <p className="text-[11px] text-[#5A655E] mb-3">7 riesgos maestros del ABP 2 (ISO 31000)</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskDistData}>
                <XAxis dataKey="level" tick={{ fontSize: 11, fill: '#333B37' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="cantidad" radius={[4, 4, 0, 0]}>
                  {riskDistData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-lg p-5 shadow-sm">
          <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-1">Presupuesto y Avance POA (2026–2029)</h3>
          <p className="text-[11px] text-[#5A655E] mb-3">Millones MXN por año vs. avance físico de arranque (%)</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={poaProgressByYear}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#333B37' }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="presupuestoM" name="Presupuesto (M MXN)" fill="#2E6B45" radius={[4, 4, 0, 0]} />
                <Bar dataKey="avance" name="Avance POA (%)" fill="#E89B38" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Mapa territorial compacto */}
      <SeedDivider />
      <TerritorialMapSvg compact />

      {/* Bitácora de modificaciones y trazabilidad */}
      <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-lg p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#2E6B45]" />
            Bitácora de Cambios, Simulaciones y Trazabilidad
          </h3>
          <button
            type="button"
            onClick={() => setActiveModule('audit')}
            className="text-xs font-semibold text-[#2E6B45] hover:underline flex items-center gap-1"
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Comparar versiones
          </button>
        </div>
        <div className="divide-y divide-[#EAE4D3] max-h-56 overflow-y-auto">
          {modLogs.slice(0, 8).map((log) => (
            <div key={log.id} className="py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-semibold text-[#183D2B]">{log.module}</span>
                <span className="text-[#5A655E]"> · {log.description}</span>
              </div>
              <span className="font-mono text-[11px] text-[#5A655E]">{log.timestamp.slice(0, 16).replace('T', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
