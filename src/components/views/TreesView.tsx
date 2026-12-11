import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';
import { GitBranch, Edit3, Check, BookOpen, Zap } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { ABP1_DELIVERABLES } from '../../data/abp1Data';
import { ProblemTreeSvg } from '../ProblemTreeSvg';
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


export const TreesView: React.FC = () => {
  const { solutionTree, updateSolutionRow, prioritization, updatePrioritization, openProvenance, openStressTest } =
    useInstitutional();
  const [editingSolId, setEditingSolId] = useState<string | null>(null);
  const [solDraft, setSolDraft] = useState({ proposedSolution: '', changeMechanism: '', verifiableResult: '' });

  const problemTreeDeliverable = ABP1_DELIVERABLES.find((d) => d.number === 4)!;
  const fiveWhysDeliverable = ABP1_DELIVERABLES.find((d) => d.number === 5)!;

  const scatterData = prioritization.map((p) => ({
    name: p.priorityTier,
    full: p.interventions,
    esfuerzo: Number(p.effortScore.toFixed(1)),
    impacto: Number(p.impactScore.toFixed(1)),
    z: 180,
  }));

  return (
    <div className="space-y-6">
      <SectionArt variant="semillas" className="h-24 w-full overflow-hidden rounded-lg shadow-sm" />
      {/* Sección 1: Árbol de Problemas (ABP 1 E4 & E5) */}
      <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-lg p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#EAE4D3]">
          <div>
            <div className="text-[11px] font-mono uppercase text-[#2E6B45]">ABP 1 · Entregables 4 y 5 (Pág. 4–6)</div>
            <h2 className="text-lg md:text-xl font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[#2E6B45]" />
              Árbol de Problemas y Análisis Causal (5 Porqués) — Oaxaca y Chiapas
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openProvenance('Árbol de Problemas (E4)', problemTreeDeliverable.provenance)}
            className="text-xs font-semibold text-[#2E6B45] hover:underline flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5" /> Trazabilidad
          </button>
        </div>

        <ProblemTreeSvg />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
          <div className="lg:col-span-7 space-y-3">
            <div className="bg-[#FFF4F4] border border-[#C94C4C]/30 rounded p-3.5">
              <div className="font-bold text-[#C94C4C] mb-1">Efectos de Largo Plazo e Inmediatos</div>
              <p className="text-[#333B37]">
                Pobreza rural persistente · Perfil nutricional deficiente · Degradación de suelo y agua · Migración/movilidad · Menor disponibilidad alimentaria e ingresos inciertos.
              </p>
            </div>
            <div className="bg-[#183D2B] text-white rounded p-3.5 text-center">
              <div className="text-[10px] font-mono uppercase text-[#A8C686]">Problema Central (Hipótesis diagnóstica)</div>
              <div className="font-bold text-sm mt-0.5">
                Sistemas alimentarios familiares con baja resiliencia ante la variabilidad climática y marginación institucional
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="bg-[#FBF9F4] p-3 rounded">
                <div className="font-bold text-[#183D2B] mb-1">Causas Directas</div>
                <ul className="space-y-1 text-[#333B37]">
                  <li>• Dependencia del temporal</li>
                  <li>• Suelos erosionados</li>
                  <li>• Acceso restringido a semillas, agua, crédito y mercados</li>
                </ul>
              </div>
              <div className="bg-[#FBF9F4] p-3 rounded">
                <div className="font-bold text-[#183D2B] mb-1">Causas Indirectas</div>
                <ul className="space-y-1 text-[#333B37]">
                  <li>• Acompañamiento técnico discontinuo</li>
                  <li>• Desarticulación institucional</li>
                  <li>• Barreras lingüísticas y de género</li>
                </ul>
              </div>
              <div className="bg-[#FBF9F4] p-3 rounded">
                <div className="font-bold text-[#183D2B] mb-1">Causas Estructurales</div>
                <ul className="space-y-1 text-[#333B37]">
                  <li>• Desigualdad territorial</li>
                  <li>• Pobreza multidimensional</li>
                  <li>• Limitada gobernanza comunitaria</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F5F2E8] rounded p-4 space-y-2">
            <div className="font-bold text-[#183D2B]">Metodología de los 5 Porqués (Hipótesis operativa E5)</div>
            <ul className="space-y-1.5 text-[#333B37]">
              {fiveWhysDeliverable.dataAndEvidence.map((item, idx) => (
                <li key={idx} className="bg-white/80 rounded p-2">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <SeedDivider />
      {/* Sección 2: Árbol de Soluciones Editable (ABP 2 Sec. 1.1) */}
      <div id="arbol-soluciones" className="bg-white border border-[#D8D3C4] rounded-lg p-5 overflow-x-auto scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <div className="text-[11px] font-mono uppercase text-[#2E6B45]">ABP 2 · Subentregable 1.1 (Pág. 3–4)</div>
            <h3 className="text-lg font-extrabold tracking-tight text-[#183D2B]">
              Árbol de Soluciones: Relación Problema → Solución → Mecanismo de Cambio → Resultado Verificable
            </h3>
          </div>
        </div>

        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-[#D8D3C4] text-[#5A655E]">
              <th className="py-2 pr-3">Problema identificado</th>
              <th className="py-2 pr-3">Solución propuesta</th>
              <th className="py-2 pr-3">Mecanismo de cambio</th>
              <th className="py-2 pr-3">Resultado verificable</th>
              <th className="py-2 pr-3">Objetivo</th>
              <th className="py-2 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE4D3]">
            {solutionTree.map((row) => {
              const isEditing = editingSolId === row.id;
              return (
                <tr key={row.id}>
                  <td className="py-2.5 pr-3 font-semibold text-[#183D2B]">{row.problemIdentified}</td>
                  <td className="py-2.5 pr-3">
                    {isEditing ? (
                      <input
                        type="text"
                        value={solDraft.proposedSolution}
                        onChange={(e) => setSolDraft({ ...solDraft, proposedSolution: e.target.value })}
                        className="w-full border border-[#2E6B45] rounded px-2 py-1 text-xs"
                      />
                    ) : (
                      row.proposedSolution
                    )}
                  </td>
                  <td className="py-2.5 pr-3">
                    {isEditing ? (
                      <input
                        type="text"
                        value={solDraft.changeMechanism}
                        onChange={(e) => setSolDraft({ ...solDraft, changeMechanism: e.target.value })}
                        className="w-full border border-[#2E6B45] rounded px-2 py-1 text-xs"
                      />
                    ) : (
                      row.changeMechanism
                    )}
                  </td>
                  <td className="py-2.5 pr-3">
                    {isEditing ? (
                      <input
                        type="text"
                        value={solDraft.verifiableResult}
                        onChange={(e) => setSolDraft({ ...solDraft, verifiableResult: e.target.value })}
                        className="w-full border border-[#2E6B45] rounded px-2 py-1 text-xs"
                      />
                    ) : (
                      row.verifiableResult
                    )}
                  </td>
                  <td className="py-2.5 pr-3 font-mono font-bold text-[#2E6B45] uppercase">{row.linkedObjectiveId}</td>
                  <td className="py-2.5 text-right whitespace-nowrap">
                    {isEditing ? (
                      <button
                        type="button"
                        onClick={() => {
                          updateSolutionRow(row.id, solDraft);
                          setEditingSolId(null);
                        }}
                        className="px-2 py-1 bg-[#2E6B45] text-white rounded inline-flex items-center gap-1 text-[11px]"
                      >
                        <Check className="w-3 h-3" /> Guardar
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingSolId(row.id);
                          setSolDraft({
                            proposedSolution: row.proposedSolution,
                            changeMechanism: row.changeMechanism,
                            verifiableResult: row.verifiableResult,
                          });
                        }}
                        className="text-[#5A655E] hover:text-[#183D2B] inline-flex items-center gap-1 text-[11px] mr-2"
                      >
                        <Edit3 className="w-3 h-3" /> Editar
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openProvenance(row.proposedSolution, row.provenance)}
                      className="text-[#2E6B45] hover:underline text-[11px]"
                    >
                      Origen
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <SeedDivider />
      {/* Sección 3: Matriz de Priorización Impacto vs Esfuerzo (ABP 2 Sec. 1.2) */}
      <div id="arbol-priorizacion" className="grid grid-cols-1 lg:grid-cols-12 gap-5 scroll-mt-24">
        <div className="lg:col-span-5 bg-white border border-[#D8D3C4] rounded-lg p-5">
          <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-1">Gráfico Impacto vs. Esfuerzo (Sec. 1.2)</h3>
          <p className="text-xs text-[#5A655E] mb-3">
            Los puntajes (1–10) pueden ajustarse en la tabla contigua para simular cambios de priorización.
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 15, bottom: 10, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EAE4D3" />
                <XAxis type="number" dataKey="esfuerzo" name="Esfuerzo" domain={[0, 10]} tick={{ fontSize: 11 }} />
                <YAxis type="number" dataKey="impacto" name="Impacto" domain={[0, 10]} tick={{ fontSize: 11 }} />
                <ZAxis type="number" dataKey="z" range={[120, 220]} />
                <ReferenceLine x={5} stroke="#D8D3C4" strokeDasharray="4 4" />
                <ReferenceLine y={5} stroke="#D8D3C4" strokeDasharray="4 4" />
                <Tooltip />
                <Scatter data={scatterData} fill="#2E6B45" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[11px] text-[#5A655E]">
            Cuadrante superior izquierdo (Alto impacto / Menor esfuerzo): Prioridad inmediata.
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#D8D3C4] rounded-lg p-5 overflow-x-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-extrabold tracking-tight text-[#183D2B]">Matriz de Priorización Editable (5 Niveles)</h3>
            <button
              type="button"
              onClick={() =>
                openStressTest({
                  componentId: 'matriz-priorizacion',
                  componentLabel: 'Matriz de Priorización de Soluciones',
                  moduleName: 'Árboles y Priorización',
                  functionInNgo: 'Define secuencia de ejecución y separación entre intervenciones inmediatas, condicionadas y pospuestas.',
                  dependencies: ['Diagnóstico multicriterio', 'Disponibilidad financiera Año 1–3'],
                  associatedRisks: ['Ejecutar obras costosas o Unidad Móvil antes de asegurar capacidades básicas'],
                  applicableShockTypes: ['crisis_financiera', 'crisis_operativa'],
                  contingencyMechanisms: ['Posposición de Unidad Móvil', 'Escalonamiento por fases'],
                })
              }
              className="px-2.5 py-1 bg-[#F5F2E8] hover:bg-[#E89B38] hover:text-white border border-[#D8D3C4] rounded text-[11px] font-semibold flex items-center gap-1"
            >
              <Zap className="w-3 h-3" /> Someter a estrés
            </button>
          </div>
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-[#D8D3C4] text-[#5A655E]">
                <th className="py-2 pr-2">Prioridad</th>
                <th className="py-2 pr-2">Intervenciones</th>
                <th className="py-2 pr-2">Impacto (1–10)</th>
                <th className="py-2 pr-2">Esfuerzo (1–10)</th>
                <th className="py-2">Viabilidad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4D3]">
              {prioritization.map((p) => (
                <tr key={p.id}>
                  <td className="py-2.5 pr-2 font-bold text-[#183D2B]">{p.priorityTier}</td>
                  <td className="py-2.5 pr-2">
                    <div className="font-medium">{p.interventions}</div>
                    <div className="text-[11px] text-[#5A655E]">{p.decision} · {p.executionYear}</div>
                  </td>
                  <td className="py-2.5 pr-2 font-mono">
                    <input
                      type="number"
                      min={1}
                      max={10}
                      step={0.5}
                      value={Number(p.impactScore.toFixed(1))}
                      onChange={(e) => updatePrioritization(p.id, { impactScore: Number(e.target.value) })}
                      className="w-16 border border-[#D8D3C4] rounded px-1.5 py-1 text-xs font-mono"
                    />
                  </td>
                  <td className="py-2.5 pr-2 font-mono">
                    <input
                      type="number"
                      min={1}
                      max={10}
                      step={0.5}
                      value={Number(p.effortScore.toFixed(1))}
                      onChange={(e) => updatePrioritization(p.id, { effortScore: Number(e.target.value) })}
                      className="w-16 border border-[#D8D3C4] rounded px-1.5 py-1 text-xs font-mono"
                    />
                  </td>
                  <td className="py-2.5 font-semibold text-[#2E6B45]">{p.technicalViability}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
