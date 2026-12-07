import React, { useEffect, useMemo, useState } from 'react';
import { CalendarClock, Zap, BookOpen, AlertTriangle, RotateCcw } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';

export const PoaScheduleView: React.FC = () => {
  const { activities, updateActivity, openProvenance, openStressTest } = useInstitutional();
  const [yearFilter, setYearFilter] = useState<'Todos' | 1 | 2 | 3>('Todos');

  useEffect(() => {
    const onNavAnchor = (e: Event) => {
      const anchor = (e as CustomEvent<string>).detail;
      if (anchor === 'poa-ano1') setYearFilter(1);
      if (anchor === 'poa-ano2') setYearFilter(2);
      if (anchor === 'poa-ano3') setYearFilter(3);
    };
    window.addEventListener('nav-anchor', onNavAnchor);
    return () => window.removeEventListener('nav-anchor', onNavAnchor);
  }, []);

  // Simulador interactivo de afectación del POA
  const [simActivityId, setSimActivityId] = useState<string>('poa-y1-5');
  const [delayQuarters, setDelayQuarters] = useState<number>(1);
  const [staffCutActive, setStaffCutActive] = useState<boolean>(false);
  const [budgetReductionPct, setBudgetReductionPct] = useState<number>(0);

  const filtered = useMemo(
    () => activities.filter((a) => yearFilter === 'Todos' || a.year === yearFilter),
    [activities, yearFilter]
  );

  const targetActivity = activities.find((a) => a.id === simActivityId) ?? activities[0];
  const poaDisruptionImpact = useMemo(() => {
    if (!targetActivity) return null;
    const newStart = Math.min(12, targetActivity.quarterStart + delayQuarters);
    const newEnd = Math.min(12, targetActivity.quarterEnd + delayQuarters);
    const affectedObjs = targetActivity.linkedObjectiveIds.map((id) => id.toUpperCase());
    const affectedInds = targetActivity.linkedIndicatorIds.map((id) => id.toUpperCase());
    const effectiveBudget = Math.round(targetActivity.budgetMxn * (1 - budgetReductionPct / 100));
    const missesAgriculturalWindow = delayQuarters >= 1 && (targetActivity.year === 1 || targetActivity.year === 2);

    return {
      newStart,
      newEnd,
      affectedObjs,
      affectedInds,
      effectiveBudget,
      missesAgriculturalWindow,
      staffImpactNote: staffCutActive
        ? 'La falta de técnicos/especialistas exige activar formación cruzada o posponer expansión a 30 comunidades.'
        : 'Capacidad técnica nominal mantenida (sujeta a validación distancias/km).',
    };
  }, [targetActivity, delayQuarters, staffCutActive, budgetReductionPct]);

  const applyDisruptionToPoa = () => {
    if (!targetActivity || !poaDisruptionImpact) return;
    updateActivity(targetActivity.id, {
      quarterStart: poaDisruptionImpact.newStart,
      quarterEnd: poaDisruptionImpact.newEnd,
      status: delayQuarters > 0 || budgetReductionPct >= 25 ? 'Retrasada' : targetActivity.status,
      budgetMxn: poaDisruptionImpact.effectiveBudget,
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase text-[#2E6B45]">ABP 2 · Sección 3 Plan Operativo Anual (2026–2029)</div>
          <h2 className="text-lg font-bold text-[#183D2B] flex items-center gap-2 mt-0.5">
            <CalendarClock className="w-5 h-5 text-[#2E6B45]" />
            POA Trienal, Cronograma Gantt (12 Trimestres) y Simulador de Afectación Operativa
          </h2>
        </div>

        <div className="flex gap-1.5">
          {(['Todos', 1, 2, 3] as const).map((y) => (
            <button
              key={String(y)}
              id={y === 1 ? 'poa-ano1' : y === 2 ? 'poa-ano2' : y === 3 ? 'poa-ano3' : undefined}
              type="button"
              onClick={() => setYearFilter(y)}
              className={`px-3 py-1.5 text-xs font-semibold rounded border ${
                yearFilter === y ? 'bg-[#183D2B] text-white border-[#183D2B]' : 'bg-[#F5F2E8] border-[#D8D3C4]'
              }`}
            >
              {y === 'Todos' ? `Todos (${activities.length})` : `Año ${y}`}
            </button>
          ))}
        </div>
      </div>

      {/* Gantt Chart 12 Trimestres */}
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 overflow-x-auto">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-[#183D2B]">Cronograma Gantt Trienal (Q1–Q12 · 36 Meses)</h3>
          <div className="text-[11px] text-[#9C6114] font-semibold">Hito Mes 18 (Q6): Escenario de estrés combinado</div>
        </div>
        <div className="min-w-[820px]">
          <div className="grid grid-cols-16 gap-1 text-[10px] font-mono text-[#5A655E] pb-2 border-b border-[#D8D3C4]">
            <div className="col-span-4 font-bold text-[#183D2B]">Actividad POA / Periodo</div>
            {Array.from({ length: 12 }, (_, idx) => (
              <div
                key={idx}
                className={`text-center font-semibold py-0.5 rounded ${
                  idx + 1 === 6 ? 'bg-[#FFF4F4] text-[#C94C4C]' : ''
                }`}
              >
                Q{idx + 1}
              </div>
            ))}
          </div>

          <div className="divide-y divide-[#EAE4D3]">
            {filtered.map((act) => (
              <div key={act.id} className="grid grid-cols-16 gap-1 items-center py-2 text-xs">
                <div className="col-span-4 pr-2">
                  <div className="font-semibold text-[#183D2B] leading-tight" title={act.name}>
                    A{act.year} · {act.name}
                  </div>
                  <div className="text-[10px] text-[#5A655E] flex items-center gap-2">
                    <span>{act.period}</span>
                    {act.isCritical && <span className="text-[#C94C4C] font-semibold">· Crítica</span>}
                  </div>
                </div>
                {Array.from({ length: 12 }, (_, idx) => {
                  const q = idx + 1;
                  const active = q >= act.quarterStart && q <= act.quarterEnd;
                  const barColor =
                    act.status === 'Retrasada'
                      ? 'bg-[#C94C4C]'
                      : act.status === 'Condicionada'
                      ? 'bg-[#E89B38]'
                      : 'bg-[#2E6B45]';
                  return (
                    <div key={q} className="h-5 flex items-center">
                      {active ? (
                        <div className={`w-full h-3.5 rounded-sm ${barColor}`} title={`${act.name} (Q${act.quarterStart}–Q${act.quarterEnd})`} />
                      ) : (
                        <div className="w-full h-1 bg-[#F0ECE0] rounded-sm" />
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simulador de Afectación del POA */}
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[#EAE4D3]">
          <div>
            <h3 className="text-sm font-bold text-[#183D2B] flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#E89B38]" />
              Simulador de Afectación del POA (Retraso, Falta de Personal, Recorte Presupuestario)
            </h3>
            <p className="text-xs text-[#5A655E]">
              Evalúa cómo el retraso o recorte de un paquete altera la ventana agrícola local e impacta objetivos e indicadores MEAL.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setDelayQuarters(1);
              setStaffCutActive(false);
              setBudgetReductionPct(0);
            }}
            className="text-xs text-[#5A655E] hover:text-[#183D2B] flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reiniciar parámetros
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
          <div className="lg:col-span-6 space-y-3">
            <div>
              <label className="block text-[#5A655E] font-medium mb-1">Actividad a simular</label>
              <select
                value={simActivityId}
                onChange={(e) => setSimActivityId(e.target.value)}
                className="w-full border border-[#D8D3C4] rounded px-2.5 py-2 bg-white"
              >
                {activities.map((a) => (
                  <option key={a.id} value={a.id}>
                    Año {a.year} · {a.name} ({a.period})
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#5A655E] mb-1">
                  Retrasar inicio (trimestres): <strong className="font-mono">+{delayQuarters}Q</strong>
                </label>
                <input
                  type="range"
                  min={0}
                  max={4}
                  value={delayQuarters}
                  onChange={(e) => setDelayQuarters(Number(e.target.value))}
                  className="w-full accent-[#2E6B45]"
                />
              </div>
              <div>
                <label className="block text-[#5A655E] mb-1">
                  Recorte de partida: <strong className="font-mono">-{budgetReductionPct}%</strong>
                </label>
                <input
                  type="range"
                  min={0}
                  max={50}
                  step={5}
                  value={budgetReductionPct}
                  onChange={(e) => setBudgetReductionPct(Number(e.target.value))}
                  className="w-full accent-[#C94C4C]"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={staffCutActive}
                onChange={(e) => setStaffCutActive(e.target.checked)}
                className="accent-[#2E6B45]"
              />
              Simular falta o rotación de personal técnico/especialistas
            </label>
            <button
              type="button"
              onClick={applyDisruptionToPoa}
              className="px-4 py-2 bg-[#183D2B] hover:bg-[#2E6B45] text-white font-semibold rounded"
            >
              Reprogramar actividad en el POA actual
            </button>
          </div>

          {poaDisruptionImpact && targetActivity && (
            <div className="lg:col-span-6 bg-[#FBF9F4] rounded p-4 space-y-2.5">
              <div className="font-bold text-[#183D2B]">Impacto Proyectado de la Reprogramación</div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white p-2.5 rounded">
                  <div className="text-[11px] text-[#5A655E]">Nueva ventana trimestral</div>
                  <div className="font-mono font-bold text-[#183D2B]">
                    Q{poaDisruptionImpact.newStart}–Q{poaDisruptionImpact.newEnd}
                  </div>
                </div>
                <div className="bg-white p-2.5 rounded">
                  <div className="text-[11px] text-[#5A655E]">Presupuesto ajustado</div>
                  <div className="font-mono font-bold text-[#C94C4C]">
                    MXN ${poaDisruptionImpact.effectiveBudget.toLocaleString('es-MX')}
                  </div>
                </div>
              </div>
              {poaDisruptionImpact.missesAgriculturalWindow && (
                <div className="bg-[#FFF4F4] text-[#C94C4C] p-2.5 rounded flex items-start gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Alerta de ciclo agrícola: un retraso de {delayQuarters} trimestre(s) desfasaría entregas respecto a la ventana de siembra de Oaxaca y Chiapas.
                  </span>
                </div>
              )}
              <div className="text-[#333B37]">
                <strong>Objetivos afectados:</strong> {poaDisruptionImpact.affectedObjs.join(', ')} ·{' '}
                <strong>Indicadores:</strong> {poaDisruptionImpact.affectedInds.join(', ')}
              </div>
              <div className="text-[#5A655E]">{poaDisruptionImpact.staffImpactNote}</div>
            </div>
          )}
        </div>
      </div>

      {/* Tabla detallada WBS / EDT */}
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 overflow-x-auto">
        <h3 className="text-sm font-bold text-[#183D2B] mb-3">Matriz de Actividades, Productos Verificables y Dependencias</h3>
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-[#D8D3C4] text-[#5A655E]">
              <th className="py-2 pr-3">Año / Periodo</th>
              <th className="py-2 pr-3">Actividad y Producto verificable</th>
              <th className="py-2 pr-3">Responsable</th>
              <th className="py-2 pr-3">Presupuesto</th>
              <th className="py-2 pr-3">Estado</th>
              <th className="py-2 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE4D3]">
            {filtered.map((a) => (
              <tr key={a.id}>
                <td className="py-2.5 pr-3 whitespace-nowrap font-mono">
                  <div className="font-bold text-[#183D2B]">Año {a.year}</div>
                  <div className="text-[11px] text-[#5A655E]">{a.period}</div>
                </td>
                <td className="py-2.5 pr-3">
                  <div className="font-bold text-[#183D2B]">{a.name}</div>
                  <div className="text-[11px] text-[#5A655E] mt-0.5">Producto: {a.verifiableProduct}</div>
                  <div className="text-[11px] text-[#2E6B45]">Depende de: {a.mainDependency}</div>
                </td>
                <td className="py-2.5 pr-3">{a.responsible}</td>
                <td className="py-2.5 pr-3 font-mono tabular-nums whitespace-nowrap">
                  MXN ${a.budgetMxn.toLocaleString('es-MX')}
                </td>
                <td className="py-2.5 pr-3">
                  <select
                    value={a.status}
                    onChange={(e) => updateActivity(a.id, { status: e.target.value as typeof a.status })}
                    className="border border-[#D8D3C4] rounded px-2 py-1 text-[11px] bg-white font-semibold"
                  >
                    <option value="Programada">Programada</option>
                    <option value="En curso">En curso</option>
                    <option value="Condicionada">Condicionada</option>
                    <option value="En revisión">En revisión</option>
                    <option value="Retrasada">Retrasada</option>
                  </select>
                </td>
                <td className="py-2.5 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => openProvenance(a.name, a.provenance)}
                    className="text-[#2E6B45] hover:underline mr-2 inline-flex items-center gap-1"
                  >
                    <BookOpen className="w-3 h-3" /> Origen
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openStressTest({
                        componentId: a.id,
                        componentLabel: a.name,
                        moduleName: `POA Año ${a.year}`,
                        functionInNgo: `${a.verifiableProduct}. Dependencia: ${a.mainDependency}`,
                        dependencies: [a.mainDependency, a.responsible],
                        associatedRisks: a.risks,
                        applicableShockTypes: ['crisis_operativa', 'crisis_financiera', 'crisis_climatica'],
                        contingencyMechanisms: ['Reprogramación ligada a ciclos agrícolas locales'],
                      })
                    }
                    className="px-2 py-1 bg-[#F5F2E8] hover:bg-[#E89B38] hover:text-white border border-[#D8D3C4] rounded text-[11px] font-semibold"
                  >
                    Estrés
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
