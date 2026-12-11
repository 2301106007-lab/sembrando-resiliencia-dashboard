import React, { useEffect, useState } from 'react';
import { SectionArt } from '../SectionArt';
import { Target, BookOpen, Zap, SlidersHorizontal } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext'; import { DetailFold } from '../DetailFold';

export const ObjectivesView: React.FC = () => {
  const { objectives, updateObjective, activities, indicators, openProvenance, openStressTest } = useInstitutional();
  const [filterType, setFilterType] = useState<'Todos' | 'Externo' | 'Interno / Operativo'>('Todos');

  useEffect(() => {
    const onNavAnchor = (e: Event) => {
      const anchor = (e as CustomEvent<string>).detail;
      if (anchor === 'pe-interna') setFilterType('Interno / Operativo');
      if (anchor === 'pe-iniciativas') setFilterType('Todos');
    };
    window.addEventListener('nav-anchor', onNavAnchor);
    return () => window.removeEventListener('nav-anchor', onNavAnchor);
  }, []);

  const filtered = objectives.filter((o) => filterType === 'Todos' || o.type === filterType);

  return (
        <div className="space-y-6">
      <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-[#D8D3C4] shadow-sm"><SectionArt variant="grafico" className="h-24 w-full" /></div>
      <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase text-[#2E6B45]">ABP 2 · Sección 2.2, 2.3 y 2.4 Matriz Estratégica</div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2 mt-0.5">
            <Target className="w-5 h-5 text-[#2E6B45]" />
            Objetivos Estratégicos Externos (OEE 1–4) e Internos (OEI 1–2)
          </h2>
          <p className="text-xs text-[#5A655E] mt-1">
            <DetailFold title="Qué enlaza cada objetivo" subtitle="Metas provisionales · Línea base · Presupuesto · POA e indicadores MEAL · Toca para leer el detalle">Cada objetivo enlaza sus metas provisionales, estado de línea base, presupuesto, actividades del POA e indicadores MEAL.</DetailFold>
          </p>
        </div>

        <div id="pe-interna" className="flex gap-1.5 scroll-mt-24">
          {(['Todos', 'Externo', 'Interno / Operativo'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 text-xs font-semibold rounded border ${
                filterType === t ? 'bg-[#183D2B] text-white border-[#183D2B]' : 'bg-[#F5F2E8] border-[#D8D3C4]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="h-3 rounded-full opacity-80" style={{ backgroundImage: 'radial-gradient(circle at 6px 50%, #2E6B45 3px, transparent 4px), radial-gradient(circle at 18px 50%, #A8C686 3px, transparent 4px)', backgroundSize: '24px 12px' }} />
      <div id="pe-iniciativas" className="grid grid-cols-1 lg:grid-cols-2 gap-5 scroll-mt-24">
        {filtered.map((obj) => {
          const linkedActs = activities.filter((a) => a.linkedObjectiveIds.includes(obj.id));
          const linkedInds = indicators.filter((i) => i.linkedObjectiveId === obj.id);

          return (
            <div key={obj.id} className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-mono font-semibold text-[#2E6B45] uppercase">
                      {obj.code} · {obj.type} · {obj.provenance.pageRef}
                    </div>
                    <h3 className="text-lg font-extrabold tracking-tight text-[#183D2B] mt-0.5">{obj.title}</h3>
                  </div>
                  <select
                    value={obj.status}
                    onChange={(e) => updateObjective(obj.id, { status: e.target.value as typeof obj.status })}
                    className="text-xs border border-[#D8D3C4] rounded px-2 py-1 bg-[#FBF9F4] font-semibold text-[#183D2B]"
                  >
                    <option value="En planeación">En planeación</option>
                    <option value="Pendiente línea base">Pendiente línea base</option>
                    <option value="Condicionado">Condicionado</option>
                  </select>
                </div>

                <DetailFold title="Descripción del objetivo" subtitle="Qué busca este objetivo · Metas, presupuesto y responsable abajo · Toca para leer el detalle"><p className="text-xs text-[#333B37]">{obj.description}</p></DetailFold>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#FBF9F4] p-3 rounded">
                  <div>
                    <div className="text-[11px] text-[#5A655E]">Presupuesto vinculado</div>
                    <div className="font-mono font-bold text-[#183D2B] tabular-nums">
                      MXN ${obj.linkedBudgetMxn.toLocaleString('es-MX')}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#5A655E]">Responsable principal</div>
                    <div className="font-semibold text-[#183D2B]">{obj.responsible}</div>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="text-[11px] text-[#5A655E]">Estado de línea base</div>
                    <div className="text-[#9C6114] font-medium">{obj.baselineStatus}</div>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="text-[11px] text-[#5A655E]">Meta al cierre (2029)</div>
                    <div className="text-[#333B37]">{obj.targetAtClosure}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="font-bold text-[#183D2B] mb-1">Resultados esperados</div>
                    <ul className="space-y-1 list-disc pl-4 text-[#333B37]">
                      {obj.expectedResults.map((er, i) => <li key={i}>{er}</li>)}
                    </ul>
                  </div>
                  <div>
                    <div className="font-bold text-[#C94C4C] mb-1">Supuestos y riesgos</div>
                    <ul className="space-y-1 list-disc pl-4 text-[#333B37]">
                      {obj.assumptionsAndRisks.map((ar, i) => <li key={i}>{ar}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="text-xs bg-[#F5F2E8] p-3 rounded space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#183D2B] flex items-center gap-1">
                      <SlidersHorizontal className="w-3.5 h-3.5" /> Avance operativo simulado
                    </span>
                    <span className="font-mono font-bold tabular-nums">{obj.progressPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={2}
                    value={obj.progressPct}
                    onChange={(e) => updateObjective(obj.id, { progressPct: Number(e.target.value) })}
                    className="w-full accent-[#2E6B45]"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#EAE4D3] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="text-[11px] text-[#5A655E]">
                  POA vinculados: <strong className="font-mono">{linkedActs.length}</strong> · Indicadores MEAL:{' '}
                  <strong className="font-mono">{linkedInds.length}</strong>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openProvenance(`${obj.code} · ${obj.title}`, obj.provenance)}
                    className="text-xs font-semibold text-[#2E6B45] hover:underline flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Origen
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openStressTest({
                        componentId: obj.id,
                        componentLabel: `${obj.code}: ${obj.title}`,
                        moduleName: 'Objetivos Estratégicos',
                        functionInNgo: obj.description,
                        dependencies: linkedActs.map((a) => a.name),
                        associatedRisks: obj.assumptionsAndRisks,
                        applicableShockTypes:
                          obj.code === 'OEI-2'
                            ? ['crisis_gobernanza', 'crisis_financiera', 'crisis_integridad']
                            : obj.code === 'OEI-1'
                            ? ['crisis_capital_humano', 'crisis_financiera']
                            : ['crisis_climatica', 'crisis_financiera', 'crisis_operativa'],
                        contingencyMechanisms: ['Ajuste de calendario agrícola', 'Concentración en 15 nodos regionales'],
                      })
                    }
                    className="px-2.5 py-1 bg-[#F5F2E8] hover:bg-[#E89B38] hover:text-white border border-[#D8D3C4] rounded text-[11px] font-semibold flex items-center gap-1"
                  >
                    <Zap className="w-3 h-3" /> Someter a estrés
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
