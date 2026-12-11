import React, { useState } from 'react';
import { SectionArt } from '../SectionArt';
import { ShieldAlert, Zap, BookOpen, Layers } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { ABP2_CONTINUITY_BCP } from '../../data/abp2Data';
import { RiskHeatmap } from '../RiskHeatmap';

export const RiskManagementView: React.FC = () => {
  const { risks, openProvenance, openStressTest, setActiveModule } = useInstitutional();
  const [priorityFilter, setPriorityFilter] = useState<'Todos' | 'Crítica' | 'Alta' | 'Media'>('Todos');

  const filtered = risks.filter((r) => priorityFilter === 'Todos' || r.priority === priorityFilter);

  return (
        <div className="space-y-6">
      <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-[#D8D3C4] shadow-sm"><SectionArt variant="clima" className="h-24 w-full" /></div>
      <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase text-[#2E6B45]">ABP 2 · Secciones 4.6 y 4.7 (ISO 31000 & ISO 22301)</div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2 mt-0.5">
            <ShieldAlert className="w-5 h-5 text-[#C94C4C]" />
            Gestión Integral de Riesgos, Plan de Continuidad (BCP) y Matriz de Crisis Mes 18
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['Todos', 'Crítica', 'Alta', 'Media'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriorityFilter(p)}
              className={`px-3 py-1.5 text-xs font-semibold rounded border ${
                priorityFilter === p ? 'bg-[#183D2B] text-white border-[#183D2B]' : 'bg-[#F5F2E8] border-[#D8D3C4]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Registro de 7 Riesgos Institucionales */}
      <div aria-hidden="true" className="h-3 rounded-full opacity-80" style={{ backgroundImage: 'radial-gradient(circle at 6px 50%, #2E6B45 3px, transparent 4px), radial-gradient(circle at 18px 50%, #A8C686 3px, transparent 4px)', backgroundSize: '24px 12px' }} />
      <RiskHeatmap risks={risks} />

      {/* Registro de 7 Riesgos Institucionales */}
      <div id="gob-riesgos" className="grid grid-cols-1 md:grid-cols-2 gap-4 scroll-mt-24">
        {filtered.map((r) => (
          <div key={r.id} className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 flex flex-col justify-between space-y-3 text-xs">
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#2E6B45] font-semibold">{r.category} · {r.provenance.pageRef}</span>
                <span className={`font-bold ${r.priority === 'Crítica' ? 'text-[#C94C4C]' : 'text-[#9C6114]'}`}>
                  Prioridad {r.priority}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#183D2B]">{r.title}</h3>
              <p className="text-[#333B37]">{r.description}</p>

              <div className="grid grid-cols-2 gap-2 bg-[#FBF9F4] p-2.5 rounded text-[11px]">
                <div><strong>Probabilidad:</strong> {r.preliminaryProbability}</div>
                <div><strong>Impacto:</strong> {r.impact}</div>
                <div className="col-span-2"><strong>Señal de alerta:</strong> {r.alertSignal}</div>
                <div className="col-span-2"><strong>Responsable:</strong> {r.owner}</div>
              </div>

              <div className="space-y-1">
                <div><strong className="text-[#2E6B45]">Controles preventivos:</strong> {r.controlMeasures}</div>
                <div><strong className="text-[#C94C4C]">Respuesta ante crisis:</strong> {r.criticalResponse}</div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#EAE4D3] flex items-center justify-between">
              <button
                type="button"
                onClick={() => openProvenance(r.title, r.provenance)}
                className="text-[#2E6B45] font-semibold hover:underline flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" /> Origen
              </button>
              <button
                type="button"
                onClick={() =>
                  openStressTest({
                    componentId: r.id,
                    componentLabel: r.title,
                    moduleName: 'Gestión de Riesgos',
                    functionInNgo: r.description,
                    dependencies: [r.owner],
                    associatedRisks: [r.alertSignal],
                    applicableShockTypes:
                      r.category === 'Financiero'
                        ? ['crisis_financiera']
                        : r.category === 'Capital Humano'
                        ? ['crisis_capital_humano', 'crisis_gobernanza']
                        : r.category === 'Ético y Salvaguardas'
                        ? ['crisis_integridad']
                        : r.category === 'Climático'
                        ? ['crisis_climatica']
                        : ['crisis_operativa', 'crisis_climatica'],
                    contingencyMechanisms: [r.controlMeasures, r.criticalResponse],
                  })
                }
                className="px-2.5 py-1 bg-[#F5F2E8] hover:bg-[#E89B38] hover:text-white border border-[#D8D3C4] rounded font-semibold flex items-center gap-1"
              >
                <Zap className="w-3 h-3" /> Simular activación
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Plan de Continuidad Operativa (BCP) y Escenario Mes 18 */}
      <div id="gob-continuidad" className="grid grid-cols-1 lg:grid-cols-12 gap-5 scroll-mt-24">
        <div className="lg:col-span-5 bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 space-y-4 text-xs">
          <h3 className="text-base font-bold text-[#183D2B] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#2E6B45]" />
            Plan de Continuidad Operativa (BCP · 3 Niveles y 7 Funciones Críticas)
          </h3>
          <div className="space-y-2">
            {ABP2_CONTINUITY_BCP.responseLevels.map((lvl) => (
              <div key={lvl.level} className="bg-[#FBF9F4] p-3 rounded">
                <div className="font-bold text-[#183D2B]">{lvl.level}</div>
                <div className="text-[#333B37] mt-0.5">{lvl.action}</div>
              </div>
            ))}
          </div>
          <div>
            <div className="font-bold text-[#183D2B] mb-1.5">7 Funciones Institucionales Protegidas</div>
            <ul className="space-y-1 list-disc pl-4 text-[#333B37]">
              {ABP2_CONTINUITY_BCP.criticalFunctions.map((cf, i) => <li key={i}>{cf}</li>)}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7 bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-[#183D2B]">Respuesta Documental ante Crisis Combinada del Mes 18 (Pág. 52)</h3>
            <button
              type="button"
              onClick={() => setActiveModule('stress')}
              className="px-3 py-1.5 bg-[#183D2B] hover:bg-[#2E6B45] text-white font-semibold rounded flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-[#E89B38]" /> Ejecutar Mes 18 en Simulador
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D8D3C4] text-[#5A655E]">
                  <th className="py-2 pr-3">Evento simultáneo (Mes 18)</th>
                  <th className="py-2 pr-3">Respuesta inmediata</th>
                  <th className="py-2">Medida de continuidad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D3]">
                {ABP2_CONTINUITY_BCP.mes18CombinedPlan.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-2.5 pr-3 font-bold text-[#C94C4C]">{row.event}</td>
                    <td className="py-2.5 pr-3">{row.immediateResponse}</td>
                    <td className="py-2.5 text-[#2E6B45] font-medium">{row.continuityMeasure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
