import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Zap, Play, ShieldAlert, CheckCircle2, Camera, ArrowRight, RotateCcw } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { PRESET_SCENARIOS, runStressSimulation } from '../../engine/stressEngine';
import { ShockConfig, ShockType } from '../../types/institutional';

const SHOCK_OPTIONS: { type: ShockType; label: string; defaultIntensity: number }[] = [
  { type: 'crisis_financiera', label: '1. Crisis financiera (retiro de donante / recorte)', defaultIntensity: 40 },
  { type: 'crisis_gobernanza', label: '2. Crisis de gobernanza (salida Dirección / conflicto)', defaultIntensity: 75 },
  { type: 'crisis_capital_humano', label: '3. Crisis de capital humano (falta de especialistas / técnicos)', defaultIntensity: 60 },
  { type: 'crisis_integridad', label: '4. Crisis de integridad (quejas masivas / legitimidad)', defaultIntensity: 70 },
  { type: 'crisis_climatica', label: '5. Crisis climática y territorial (sequía / bloqueos)', defaultIntensity: 75 },
  { type: 'crisis_operativa', label: '6. Crisis operativa (retraso POA / fallas MEAL)', defaultIntensity: 60 },
];

export const StressSimulatorView: React.FC = () => {
  const {
    budgetMode,
    totalBudgetMxn,
    confirmedFundingMxn,
    objectives,
    activities,
    budgetItems,
    indicators,
    raciRows,
    lastSimulation,
    setLastSimulation,
    createSnapshot,
    setActiveModule, baselineOverall,
  } = useInstitutional();

  const [selectedPresetId, setSelectedPresetId] = useState<string>('preset-mes18');
  const [scenarioTitle, setScenarioTitle] = useState<string>(PRESET_SCENARIOS[0].name);
  const [activeShocks, setActiveShocks] = useState<ShockConfig[]>(PRESET_SCENARIOS[0].shocks);
  const [regionalNodesContingency, setRegionalNodesContingency] = useState(false);
  const [interimSuccessionContingency, setInterimSuccessionContingency] = useState(true);
  const [snapshotNotice, setSnapshotNotice] = useState('');

  const handleLoadPreset = (presetId: string) => {
    const found = PRESET_SCENARIOS.find((p) => p.id === presetId);
    if (!found) return;
    setSelectedPresetId(presetId);
    setScenarioTitle(found.name);
    setActiveShocks(found.shocks.map((s) => ({ ...s, parameters: { ...s.parameters } })));
  };

  const toggleShockType = (type: ShockType) => {
    const exists = activeShocks.find((s) => s.type === type);
    if (exists) {
      setActiveShocks(activeShocks.filter((s) => s.type !== type));
    } else {
      const meta = SHOCK_OPTIONS.find((o) => o.type === type)!;
      setActiveShocks([
        ...activeShocks,
        {
          id: `custom-${type}-${Date.now()}`,
          type,
          label: meta.label,
          intensityPct: meta.defaultIntensity,
          durationMonths: 9,
          onsetMonth: 18,
          parameters: {
            donorCutPct: type === 'crisis_financiera' ? meta.defaultIntensity : undefined,
            executiveResignation: type === 'crisis_gobernanza',
            undeclaredConflict: type === 'crisis_gobernanza',
            specialistShortage: type === 'crisis_capital_humano',
            massComplaints: type === 'crisis_integridad',
            severeDroughtOrRoadblock: type === 'crisis_climatica',
            poaDelayMonths: type === 'crisis_operativa' ? 4 : undefined,
          },
        },
      ]);
      setSelectedPresetId('custom');
      setScenarioTitle('Escenario Multidimensional Personalizado');
    }
  };

  const updateShockParam = (id: string, patch: Partial<ShockConfig>) => {
    setActiveShocks((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next = { ...s, ...patch };
        if (s.type === 'crisis_financiera' && patch.intensityPct !== undefined) {
          next.parameters = { ...next.parameters, donorCutPct: patch.intensityPct };
        }
        return next;
      })
    );
  };

  const handleExecuteSimulation = () => {
    const enrichedShocks = activeShocks.map((s) => ({
      ...s,
      parameters: {
        ...s.parameters,
        applyRegionalNodesContingency: regionalNodesContingency,
        applyInterimSuccession: interimSuccessionContingency,
      },
    }));

    const res = runStressSimulation(
      scenarioTitle,
      enrichedShocks,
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
      `Sistema Sembrando Resiliencia (${enrichedShocks.length} choque${enrichedShocks.length === 1 ? '' : 's'})`
    );
    setLastSimulation(res);
    setSnapshotNotice('');
  };

  const handleSaveSnapshot = () => {
    if (!lastSimulation) return;
    createSnapshot(
      `Simulación: ${lastSimulation.scenarioName} (${lastSimulation.overallAfter}/100)`,
      `Choques activos: ${lastSimulation.shocks.map((s) => s.label).join('; ')}. Pérdida neta: -${lastSimulation.resilienceLoss} pts.`
    );
    setSnapshotNotice('Versión guardada en Control de Versiones y Comparación Antes/Después.');
  };

  const comparisonData = lastSimulation
    ? lastSimulation.dimensions.map((d) => ({
        name: d.name.replace(/^\d+\.\s*/, ''),
        Antes: d.beforeScore,
        Después: d.afterScore,
      }))
    : [];

  return (
    <div className="space-y-6">
      <div className="bg-[#183D2B] text-white rounded-lg p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#A8C686]">
            Motor Determinista de Pruebas de Estrés · Sin Puntuaciones Arbitrarias
          </div>
          <h2 className="text-lg font-bold mt-0.5 flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#E89B38]" />
            Simulador de Choques Individuales, Simultáneos y Cascadas Institucionales
          </h2>
          <p className="text-xs text-white/80 mt-1">
            Evalúa escenarios del ABP 2 (incluido el Mes 18 combinado) o diseña combinaciones simultáneas con interacción no lineal.
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleLoadPreset('preset-mes18')}
          className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded text-xs font-semibold flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Cargar Crisis Mes 18
        </button>
      </div>

      {/* Selector de Escenarios Preconfigurados */}
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 space-y-4">
        <div className="text-xs font-bold uppercase tracking-wide text-[#183D2B]">
          1. Escenarios Preconfigurados del Proyecto
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {PRESET_SCENARIOS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleLoadPreset(preset.id)}
              className={`text-left p-3 rounded border text-xs transition-colors ${
                selectedPresetId === preset.id
                  ? 'bg-[#183D2B] text-white border-[#183D2B]'
                  : 'bg-[#FBF9F4] hover:bg-[#EFEAD9] border-[#D8D3C4] text-[#333B37]'
              }`}
            >
              <div className="font-bold">{preset.name}</div>
              <div className={`text-[11px] mt-1 line-clamp-2 ${selectedPresetId === preset.id ? 'text-white/80' : 'text-[#5A655E]'}`}>
                {preset.description}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Constructor de Choques Simultáneos y Contingencias */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 bg-white border border-[#D8D3C4] rounded-lg p-5 space-y-4 text-xs">
          <div className="font-bold uppercase tracking-wide text-[#183D2B]">
            2. Activar / Combinar Choques Simultáneos ({activeShocks.length} activos)
          </div>
          <div className="space-y-2">
            {SHOCK_OPTIONS.map((opt) => {
              const checked = activeShocks.some((s) => s.type === opt.type);
              return (
                <label
                  key={opt.type}
                  className={`flex items-center gap-2.5 p-2.5 rounded border cursor-pointer ${
                    checked ? 'bg-[#FFF9ED] border-[#E89B38]' : 'bg-[#FBF9F4] border-[#EAE4D3]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleShockType(opt.type)}
                    className="accent-[#C94C4C]"
                  />
                  <span className="font-medium text-[#183D2B]">{opt.label}</span>
                </label>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#EAE4D3] space-y-2">
            <div className="font-bold text-[#183D2B]">Contingencias Institucionales Activas</div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={regionalNodesContingency}
                onChange={(e) => setRegionalNodesContingency(e.target.checked)}
                className="accent-[#2E6B45]"
              />
              <span>Activar sustitución a 15 nodos regionales (previa consulta)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={interimSuccessionContingency}
                onChange={(e) => setInterimSuccessionContingency(e.target.checked)}
                className="accent-[#2E6B45]"
              />
              <span>Activar cadena de sucesión interina y separación de investigación</span>
            </label>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#D8D3C4] rounded-lg p-5 flex flex-col justify-between space-y-4 text-xs">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold uppercase tracking-wide text-[#183D2B]">
                3. Calibrar Intensidad y Horizonte de Cada Choque
              </span>
              <input
                type="text"
                value={scenarioTitle}
                onChange={(e) => setScenarioTitle(e.target.value)}
                className="border border-[#D8D3C4] rounded px-2.5 py-1 text-xs font-semibold text-[#183D2B] w-72"
              />
            </div>

            {activeShocks.length === 0 ? (
              <div className="bg-[#F5F2E8] p-4 rounded text-[#5A655E]">
                Selecciona al menos un choque en el panel izquierdo para ejecutar la prueba de estrés.
              </div>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {activeShocks.map((sh) => (
                  <div key={sh.id} className="bg-[#FBF9F4] border border-[#EAE4D3] rounded p-3 space-y-2">
                    <div className="font-bold text-[#183D2B]">{sh.label}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#5A655E]">
                          Intensidad: <strong className="font-mono text-[#C94C4C]">{sh.intensityPct}%</strong>
                        </label>
                        <input
                          type="range"
                          min={10}
                          max={95}
                          step={5}
                          value={sh.intensityPct}
                          onChange={(e) => updateShockParam(sh.id, { intensityPct: Number(e.target.value) })}
                          className="w-full accent-[#C94C4C]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#5A655E]">
                          Duración: <strong className="font-mono">{sh.durationMonths} meses</strong>
                        </label>
                        <input
                          type="range"
                          min={3}
                          max={24}
                          step={3}
                          value={sh.durationMonths}
                          onChange={(e) => updateShockParam(sh.id, { durationMonths: Number(e.target.value) })}
                          className="w-full accent-[#2E6B45]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#5A655E]">
                          Mes de inicio: <strong className="font-mono">Mes {sh.onsetMonth}</strong>
                        </label>
                        <input
                          type="range"
                          min={1}
                          max={36}
                          value={sh.onsetMonth}
                          onChange={(e) => updateShockParam(sh.id, { onsetMonth: Number(e.target.value) })}
                          className="w-full accent-[#183D2B]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#EAE4D3] flex flex-wrap items-center justify-between gap-3">
            <div className="text-[11px] text-[#5A655E]">
              {activeShocks.length >= 2
                ? 'Efecto compuesto activo: se aplicará multiplicador de interacción simultánea no lineal.'
                : 'Choque individual seleccionado.'}
            </div>
            <button
              type="button"
              disabled={activeShocks.length === 0}
              onClick={handleExecuteSimulation}
              className="px-5 py-2.5 bg-[#183D2B] hover:bg-[#2E6B45] disabled:opacity-40 text-white text-xs font-bold rounded flex items-center gap-2"
            >
              <Play className="w-4 h-4 text-[#A8C686]" />
              Ejecutar Prueba de Estrés
            </button>
          </div>
        </div>
      </div>

      {/* RESULTADOS DE LA SIMULACIÓN */}
      {lastSimulation && (
        <div className="space-y-5">
          <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EAE4D3]">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#2E6B45]">
                  Resultado de Simulación · {lastSimulation.timestamp.slice(0, 16).replace('T', ' ')}
                </div>
                <h3 className="text-base font-bold text-[#183D2B]">{lastSimulation.scenarioName}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleSaveSnapshot}
                  className="px-3 py-1.5 bg-[#F5F2E8] hover:bg-[#EAE4D3] border border-[#D8D3C4] rounded text-xs font-semibold flex items-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5 text-[#183D2B]" /> Guardar versión para comparar
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModule('reports')}
                  className="px-3 py-1.5 bg-[#2E6B45] text-white rounded text-xs font-semibold"
                >
                  Descargar Informe de Estrés →
                </button>
              </div>
            </div>

            {snapshotNotice && (
              <div className="bg-[#EDF5EE] border border-[#2E6B45]/40 text-[#2E6B45] px-3 py-2 rounded text-xs font-medium">
                {snapshotNotice}
              </div>
            )}

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="bg-[#F5F2E8] p-3.5 rounded">
                <div className="text-[11px] text-[#5A655E]">Resiliencia Antes</div>
                <div className="text-2xl font-bold font-mono text-[#183D2B] tabular-nums">{lastSimulation.overallBefore}/100</div>
                <div className="text-[11px] text-[#5A655E]">{lastSimulation.categoryBefore}</div>
              </div>
              <div className="bg-[#F5F2E8] p-3.5 rounded">
                <div className="text-[11px] text-[#5A655E]">Resiliencia Post-Choque</div>
                <div className={`text-2xl font-bold font-mono tabular-nums ${lastSimulation.overallAfter < 50 ? 'text-[#C94C4C]' : 'text-[#E89B38]'}`}>
                  {lastSimulation.overallAfter}/100
                </div>
                <div className="text-[11px] text-[#5A655E]">{lastSimulation.categoryAfter}</div>
              </div>
              <div className="bg-[#F5F2E8] p-3.5 rounded">
                <div className="text-[11px] text-[#5A655E]">Pérdida de Resiliencia</div>
                <div className="text-2xl font-bold font-mono text-[#C94C4C] tabular-nums">-{lastSimulation.resilienceLoss} pts</div>
                <div className="text-[11px] text-[#5A655E]">Escala operativa 0–100</div>
              </div>
              <div className="bg-[#F5F2E8] p-3.5 rounded">
                <div className="text-[11px] text-[#5A655E]">Impacto Presupuestario</div>
                <div className="text-lg font-bold font-mono text-[#C94C4C] tabular-nums">
                  MXN ${(lastSimulation.budgetImpactMxn / 1e6).toFixed(2)}M
                </div>
                <div className="text-[11px] text-[#5A655E]">Brecha inducida estimada</div>
              </div>
              <div className="bg-[#F5F2E8] p-3.5 rounded">
                <div className="text-[11px] text-[#5A655E]">¿Puede seguir operando?</div>
                <div className="text-sm font-bold flex items-center gap-1.5 mt-1">
                  {lastSimulation.canContinueOperating ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#2E6B45]" />
                      <span className="text-[#2E6B45]">Sí (condicionada)</span>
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

            <div className="bg-[#FBF9F4] border border-[#D8D3C4] p-3.5 rounded text-xs">
              <strong className="text-[#183D2B]">Dictamen de continuidad y gobernanza: </strong>
              {lastSimulation.governanceVerdict}
            </div>

            {/* Gráfica Comparativa 5 Dimensiones + Tabla Explicativa */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData} layout="vertical" margin={{ left: 20 }}>
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Antes" fill="#2E6B45" radius={[0, 3, 3, 0]} />
                    <Bar dataKey="Después" fill="#C94C4C" radius={[0, 3, 3, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="lg:col-span-7 overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#D8D3C4] text-[#5A655E]">
                      <th className="py-2 pr-2">Dimensión (0–100)</th>
                      <th className="py-2 px-2">Antes</th>
                      <th className="py-2 px-2">Después</th>
                      <th className="py-2 pl-2">Criterio explicable</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE4D3]">
                    {lastSimulation.dimensions.map((d) => (
                      <tr key={d.id}>
                        <td className="py-2 pr-2 font-bold text-[#183D2B]">{d.name}</td>
                        <td className="py-2 px-2 font-mono">{d.beforeScore}</td>
                        <td className="py-2 px-2 font-mono font-bold text-[#C94C4C]">
                          {d.afterScore} ({d.delta})
                        </td>
                        <td className="py-2 pl-2 text-[11px] text-[#5A655E]">{d.explanation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Cascadas, Componentes Colapsados y Acciones */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-[#FFF4F4] p-4 rounded space-y-2">
                <div className="font-bold text-[#C94C4C]">Componentes Colapsados / Afectados</div>
                {lastSimulation.collapsedComponents.length === 0 ? (
                  <p className="text-[#5A655E]">Sin colapsos totales.</p>
                ) : (
                  <ul className="space-y-1 list-disc pl-4 text-[#C94C4C]">
                    {lastSimulation.collapsedComponents.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                )}
                <div className="pt-2 border-t border-[#C94C4C]/20">
                  <strong>Objetivos:</strong> {lastSimulation.affectedObjectives.join(', ') || 'Ninguno'}
                </div>
                <div>
                  <strong>Actividades POA:</strong> {lastSimulation.affectedActivities.join(', ') || 'Ninguna'}
                </div>
              </div>

              <div className="bg-[#FBF9F4] p-4 rounded space-y-2">
                <div className="font-bold text-[#183D2B]">Cadena de Efectos en Cascada</div>
                <div className="space-y-1.5">
                  {lastSimulation.cascadeEffects.map((ce) => (
                    <div key={ce.order} className="bg-white p-2 rounded border border-[#EAE4D3]">
                      <div className="font-semibold text-[#183D2B]">
                        {ce.order}. {ce.fromNode} → {ce.toNode}
                      </div>
                      <div className="text-[11px] text-[#5A655E]">{ce.mechanism}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#EDF5EE] p-4 rounded space-y-2">
                <div className="font-bold text-[#2E6B45]">Contingencias y Acciones Correctivas</div>
                <ul className="space-y-1">
                  {lastSimulation.correctiveActions.map((act, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 text-[#2E6B45] shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
                {lastSimulation.residualRisks.length > 0 && (
                  <div className="pt-2 border-t border-[#2E6B45]/20 text-[11px] text-[#9C6114]">
                    <strong>Riesgo residual:</strong> {lastSimulation.residualRisks[0]}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
