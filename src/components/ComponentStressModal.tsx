import React, { useEffect, useState } from 'react';
import { X, Zap, ShieldAlert, CheckCircle2, ArrowRight, Activity } from 'lucide-react';
import { useInstitutional } from '../context/InstitutionalContext';
import { runStressSimulation } from '../engine/stressEngine';
import { ShockType, SimulationResult } from '../types/institutional';

const SHOCK_LABELS: Record<ShockType, string> = {
  crisis_financiera: 'Crisis financiera (recorte de donante / flujo)',
  crisis_gobernanza: 'Crisis de gobernanza (salida Dirección / RACI)',
  crisis_capital_humano: 'Crisis de capital humano (escasez / rotación)',
  crisis_integridad: 'Crisis de integridad y legitimidad (quejas masivas)',
  crisis_climatica: 'Crisis climática y territorial (sequía / bloqueos)',
  crisis_operativa: 'Crisis operativa (retrasos POA / fallas MEAL)',
  crisis_mes18_combinada: 'Crisis combinada Mes 18',
  personalizada: 'Escenario personalizado',
};

export const ComponentStressModal: React.FC = () => {
  const {
    stressTarget,
    closeStressTest,
    budgetMode,
    totalBudgetMxn,
    confirmedFundingMxn,
    objectives,
    activities,
    budgetItems,
    indicators,
    raciRows,
    setLastSimulation,
    setActiveModule,
  } = useInstitutional();

  const [selectedShock, setSelectedShock] = useState<ShockType>('crisis_financiera');
  const [intensityPct, setIntensityPct] = useState(40);
  const [durationMonths, setDurationMonths] = useState(9);
  const [applyContingency, setApplyContingency] = useState(true);
  const [result, setResult] = useState<SimulationResult | null>(null);

  useEffect(() => {
    if (stressTarget) {
      setSelectedShock(stressTarget.applicableShockTypes[0] ?? 'crisis_operativa');
      setIntensityPct(45);
      setDurationMonths(9);
      setApplyContingency(true);
      setResult(null);
    }
  }, [stressTarget]);

  if (!stressTarget) return null;

  const handleRun = () => {
    const sim = runStressSimulation(
      `Prueba individual: ${stressTarget.componentLabel}`,
      [
        {
          id: `comp-${Date.now()}`,
          type: selectedShock,
          label: `${SHOCK_LABELS[selectedShock]} sobre ${stressTarget.componentLabel}`,
          intensityPct,
          durationMonths,
          onsetMonth: 18,
          targetComponentId: stressTarget.componentId,
          targetModule: stressTarget.moduleName,
          parameters: {
            donorCutPct: selectedShock === 'crisis_financiera' ? intensityPct : undefined,
            executiveResignation: selectedShock === 'crisis_gobernanza',
            undeclaredConflict: selectedShock === 'crisis_gobernanza' && intensityPct >= 60,
            specialistShortage: selectedShock === 'crisis_capital_humano',
            massComplaints: selectedShock === 'crisis_integridad',
            severeDroughtOrRoadblock: selectedShock === 'crisis_climatica',
            poaDelayMonths: selectedShock === 'crisis_operativa' ? Math.ceil(durationMonths / 2) : undefined,
            applyRegionalNodesContingency: applyContingency,
            applyInterimSuccession: applyContingency,
          },
        },
      ],
      {
        budgetMode,
        totalBudgetMxn,
        confirmedFundingMxn,
        objectives,
        activities,
        budgetItems,
        indicators,
        raciRows,
        baselineValidatedCount: indicators.filter((i) => i.baselineValidated).length,
      },
      stressTarget.componentLabel
    );
    setResult(sim);
    setLastSimulation(sim);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white border border-[#D8D3C4] rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 bg-[#183D2B] text-white flex items-center justify-between rounded-t-lg">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#A8C686]">
              Evaluación Individual de Vulnerabilidad y Continuidad · {stressTarget.moduleName}
            </div>
            <h3 className="text-base font-bold mt-0.5 flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#E89B38]" />
              Someter a Prueba de Estrés: {stressTarget.componentLabel}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeStressTest}
            className="p-1.5 rounded hover:bg-white/10 text-white"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Contexto del componente */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#F5F2E8] p-4 rounded-md">
            <div>
              <div className="text-xs font-semibold text-[#183D2B] mb-1">Función dentro de la ONG</div>
              <p className="text-xs text-[#333B37]">{stressTarget.functionInNgo}</p>
              <div className="text-xs font-semibold text-[#183D2B] mt-3 mb-1">Dependencias registradas</div>
              <ul className="text-xs text-[#333B37] space-y-1">
                {stressTarget.dependencies.map((d, i) => (
                  <li key={i}>· {d}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#C94C4C] mb-1">Riesgos asociados</div>
              <ul className="text-xs text-[#333B37] space-y-1">
                {stressTarget.associatedRisks.map((r, i) => (
                  <li key={i}>· {r}</li>
                ))}
              </ul>
              <div className="text-xs font-semibold text-[#2E6B45] mt-3 mb-1">Mecanismos de contingencia existentes</div>
              <ul className="text-xs text-[#333B37] space-y-1">
                {stressTarget.contingencyMechanisms.map((c, i) => (
                  <li key={i}>· {c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Controles del choque */}
          <div className="border border-[#D8D3C4] rounded-md p-4 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wide text-[#183D2B]">
              Configuración de Choque Aplicable
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#5A655E] mb-1">Tipo de choque</label>
                <select
                  value={selectedShock}
                  onChange={(e) => setSelectedShock(e.target.value as ShockType)}
                  className="w-full border border-[#D8D3C4] rounded px-2.5 py-2 text-xs bg-white text-[#333B37]"
                >
                  {stressTarget.applicableShockTypes.map((st) => (
                    <option key={st} value={st}>
                      {SHOCK_LABELS[st]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5A655E] mb-1">
                  Intensidad del choque: <span className="font-mono font-bold text-[#183D2B]">{intensityPct}%</span>
                </label>
                <input
                  type="range"
                  min={15}
                  max={95}
                  step={5}
                  value={intensityPct}
                  onChange={(e) => setIntensityPct(Number(e.target.value))}
                  className="w-full accent-[#2E6B45]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5A655E] mb-1">
                  Duración estimada: <span className="font-mono font-bold text-[#183D2B]">{durationMonths} meses</span>
                </label>
                <input
                  type="range"
                  min={3}
                  max={24}
                  step={3}
                  value={durationMonths}
                  onChange={(e) => setDurationMonths(Number(e.target.value))}
                  className="w-full accent-[#2E6B45]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <label className="flex items-center gap-2 text-xs text-[#333B37] cursor-pointer">
                <input
                  type="checkbox"
                  checked={applyContingency}
                  onChange={(e) => setApplyContingency(e.target.checked)}
                  className="accent-[#2E6B45]"
                />
                Activar protocolos documentados de contingencia (sucesión interina / 15 nodos regionales)
              </label>
              <button
                type="button"
                onClick={handleRun}
                className="px-4 py-2 bg-[#183D2B] hover:bg-[#2E6B45] text-white text-xs font-semibold rounded flex items-center gap-2"
              >
                <Activity className="w-3.5 h-3.5" />
                Ejecutar prueba de estrés ahora
              </button>
            </div>
          </div>

          {/* Resultados */}
          {result && (
            <div className="space-y-4 border-t border-[#E8E3D5] pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="bg-[#F5F2E8] p-3 rounded">
                  <div className="text-[11px] text-[#5A655E]">Índice antes</div>
                  <div className="text-xl font-bold font-mono text-[#183D2B] tabular-nums">{result.overallBefore}/100</div>
                  <div className="text-[11px] text-[#5A655E]">{result.categoryBefore}</div>
                </div>
                <div className="bg-[#F5F2E8] p-3 rounded">
                  <div className="text-[11px] text-[#5A655E]">Índice post-choque</div>
                  <div className={`text-xl font-bold font-mono tabular-nums ${result.overallAfter < 50 ? 'text-[#C94C4C]' : 'text-[#E89B38]'}`}>
                    {result.overallAfter}/100
                  </div>
                  <div className="text-[11px] text-[#5A655E]">{result.categoryAfter}</div>
                </div>
                <div className="bg-[#F5F2E8] p-3 rounded">
                  <div className="text-[11px] text-[#5A655E]">Pérdida de resiliencia</div>
                  <div className="text-xl font-bold font-mono text-[#C94C4C] tabular-nums">-{result.resilienceLoss} pts</div>
                  <div className="text-[11px] text-[#5A655E]">Impacto: MXN ${result.budgetImpactMxn.toLocaleString('es-MX')}</div>
                </div>
                <div className="bg-[#F5F2E8] p-3 rounded">
                  <div className="text-[11px] text-[#5A655E]">Continuidad operativa</div>
                  <div className="text-sm font-bold flex items-center gap-1.5 mt-1">
                    {result.canContinueOperating ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#2E6B45]" />
                        <span className="text-[#2E6B45]">Operación sostenida</span>
                      </>
                    ) : (
                      <>
                        <ShieldAlert className="w-4 h-4 text-[#C94C4C]" />
                        <span className="text-[#C94C4C]">Parálisis crítica</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-[#FBF9F4] p-3.5 rounded border border-[#D8D3C4] text-xs text-[#333B37]">
                <span className="font-bold text-[#183D2B]">Dictamen operativo: </span>
                {result.governanceVerdict}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-[#D8D3C4] rounded p-3.5">
                  <div className="text-xs font-bold text-[#C94C4C] mb-2">Efectos en cascada y componentes colapsados</div>
                  {result.collapsedComponents.length > 0 ? (
                    <ul className="text-xs space-y-1 mb-2 text-[#C94C4C]">
                      {result.collapsedComponents.map((c, i) => (
                        <li key={i}>• Colapso: {c}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#5A655E] mb-2">Sin colapso total de subcomponentes con las contingencias activas.</p>
                  )}
                  <div className="space-y-1.5 text-xs text-[#333B37]">
                    {result.cascadeEffects.map((ce) => (
                      <div key={ce.order} className="bg-[#F5F2E8] p-2 rounded">
                        <span className="font-semibold">{ce.fromNode}</span> → <span className="font-semibold">{ce.toNode}</span>: {ce.mechanism}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white border border-[#D8D3C4] rounded p-3.5">
                  <div className="text-xs font-bold text-[#2E6B45] mb-2">Acciones correctivas recomendadas</div>
                  <ul className="text-xs space-y-1.5 text-[#333B37]">
                    {result.correctiveActions.map((a, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <ArrowRight className="w-3.5 h-3.5 text-[#2E6B45] shrink-0 mt-0.5" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-3 bg-[#F5F2E8] border-t border-[#D8D3C4] flex items-center justify-between rounded-b-lg">
          <button
            type="button"
            onClick={() => {
              closeStressTest();
              setActiveModule('stress');
            }}
            className="text-xs font-semibold text-[#2E6B45] hover:underline"
          >
            Abrir Simulador Multidimensional Completo →
          </button>
          <button
            type="button"
            onClick={closeStressTest}
            className="px-4 py-1.5 text-xs font-semibold bg-white border border-[#D8D3C4] text-[#333B37] rounded hover:bg-[#EAE4D3]"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
