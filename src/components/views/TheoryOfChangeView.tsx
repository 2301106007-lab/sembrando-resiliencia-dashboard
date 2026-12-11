import React, { useEffect, useMemo, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  Node,
  Edge,
  MarkerType,
} from '@xyflow/react';
import { Network, ArrowRight, BookOpen, Zap, AlertTriangle } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import {
  getDownstreamImpacts,
  getUpstreamDependencies,
  INSTITUTIONAL_DEPENDENCY_NODES,
} from '../../engine/dependencyGraph';
import { ABP1_DELIVERABLES } from '../../data/abp1Data';
import { TheoryMapSvg } from '../TheoryMapSvg'; import { DetailFold } from '../DetailFold';
import { StressCharts } from '../StressCharts';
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


export const TheoryOfChangeView: React.FC = () => {
  const { openProvenance, openStressTest } = useInstitutional();
  const [viewTab, setViewTab] = useState<'toc' | 'dependencies'>('toc');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node-presupuesto'); /* Anclas toc-* del menú: muestra la pestaña toc para que la sección exista y el desplazamiento aterrice en ella. */ useEffect(() => { const onNavAnchor = (e: Event) => { const anchor = (e as CustomEvent<string>).detail; if (anchor.startsWith('toc-')) setViewTab('toc'); }; window.addEventListener('nav-anchor', onNavAnchor); return () => window.removeEventListener('nav-anchor', onNavAnchor); }, []);

  const e17 = ABP1_DELIVERABLES.find((d) => d.number === 17)!;
  const e18 = ABP1_DELIVERABLES.find((d) => d.number === 18)!;

  // Nodos ReactFlow para Cadena Causal ToC (E18)
  const tocNodes: Node[] = useMemo(
    () => [
      {
        id: 'toc-insumos',
        position: { x: 20, y: 110 },
        data: { label: 'INSUMOS\nFinanciamiento plurianual · 10 Técnicos · 60 Promotores · Alianzas · MEAL offline' },
        style: { background: '#183D2B', color: '#fff', border: '1px solid #122F21', borderRadius: 6, width: 210, fontSize: 11, padding: 10 },
      },
      {
        id: 'toc-act',
        position: { x: 270, y: 110 },
        data: { label: 'ACTIVIDADES\nDiagnóstico · Escuelas de Campo · Bancos de semillas · Suelo/Agua · Gobernanza' },
        style: { background: '#2E6B45', color: '#fff', border: '1px solid #183D2B', borderRadius: 6, width: 215, fontSize: 11, padding: 10 },
      },
      {
        id: 'toc-prod',
        position: { x: 525, y: 110 },
        data: { label: 'PRODUCTOS\nPromotores activos · Parcelas · 10–30 bancos · Acuerdos firmados · Registros' },
        style: { background: '#F5F2E8', color: '#183D2B', border: '1.5px solid #2E6B45', borderRadius: 6, width: 210, fontSize: 11, padding: 10 },
      },
      {
        id: 'toc-res1',
        position: { x: 780, y: 20 },
        data: { label: 'RESULTADO 1–2\nCapacidades demostradas y adopción sostenida (sin depender de equipo externo)' },
        style: { background: '#FFFFFF', color: '#183D2B', border: '1.5px solid #2E6B45', borderRadius: 6, width: 225, fontSize: 11, padding: 10 },
      },
      {
        id: 'toc-res2',
        position: { x: 780, y: 185 },
        data: { label: 'RESULTADO 3–4\nDiversificación, HDDS, reservas y mayor capacidad de respuesta ante choques' },
        style: { background: '#FFFFFF', color: '#183D2B', border: '1.5px solid #2E6B45', borderRadius: 6, width: 225, fontSize: 11, padding: 10 },
      },
      {
        id: 'toc-imp',
        position: { x: 1055, y: 105 },
        data: { label: 'IMPACTO CONTRIBUTIVO (Corrección 7)\nSistemas alimentarios más resilientes en Oaxaca y Chiapas (no atribución exclusiva)' },
        style: { background: '#183D2B', color: '#A8C686', border: '2px solid #A8C686', borderRadius: 6, width: 225, fontSize: 11, padding: 10 },
      },
    ],
    []
  );

  const tocEdges: Edge[] = useMemo(
    () => [
      { id: 'e1', source: 'toc-insumos', target: 'toc-act', markerEnd: { type: MarkerType.ArrowClosed }, animated: true, style: { stroke: '#2E6B45' } },
      { id: 'e2', source: 'toc-act', target: 'toc-prod', label: 'Mecanismos 1–5', labelStyle: { fontSize: 10 }, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#2E6B45' } },
      { id: 'e3', source: 'toc-prod', target: 'toc-res1', label: 'Experimentación', labelStyle: { fontSize: 10 }, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#2E6B45' } },
      { id: 'e4', source: 'toc-prod', target: 'toc-res2', label: 'Reglas locales', labelStyle: { fontSize: 10 }, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#2E6B45' } },
      { id: 'e5', source: 'toc-res1', target: 'toc-imp', markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#183D2B' } },
      { id: 'e6', source: 'toc-res2', target: 'toc-imp', markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#183D2B' } },
      { id: 'e-fb', source: 'toc-res2', target: 'toc-act', label: 'Retroalimentación MEAL por ciclo', type: 'smoothstep', style: { stroke: '#E89B38', strokeDasharray: '4 4' }, labelStyle: { fontSize: 10, fill: '#9C6114' } },
      { id: 'e-fb2', source: 'toc-imp', target: 'toc-insumos', label: 'Evidencia para la siguiente fase', type: 'smoothstep', style: { stroke: '#E89B38', strokeDasharray: '4 4' }, labelStyle: { fontSize: 10, fill: '#9C6114' } },
    ],
    []
  );

  const selectedNode = INSTITUTIONAL_DEPENDENCY_NODES.find((n) => n.id === selectedNodeId) ?? INSTITUTIONAL_DEPENDENCY_NODES[0];
  const upstream = getUpstreamDependencies(selectedNode.id);
  const downstream = getDownstreamImpacts(selectedNode.id);

  return (
    <div className="space-y-6">
      <div id="toc-cambio" className="bg-white border border-[#D8D3C4] rounded-lg p-5 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase text-[#2E6B45]">ABP 1 Entregables 17–19, 24 · Correcciones 6–7</div>
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2 mt-0.5">
              <Network className="w-5 h-5 text-[#2E6B45]" />
              Teoría de Cambio, Mecanismos Verificables y Red de Dependencias Sistémicas
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setViewTab('toc')}
              className={`px-3 py-1.5 text-xs font-semibold rounded border ${
                viewTab === 'toc' ? 'bg-[#183D2B] text-white border-[#183D2B]' : 'bg-[#F5F2E8] border-[#D8D3C4]'
              }`}
            >
              Diagrama Teoría de Cambio
            </button>
            <button
              type="button"
              onClick={() => setViewTab('dependencies')}
              className={`px-3 py-1.5 text-xs font-semibold rounded border ${
                viewTab === 'dependencies' ? 'bg-[#183D2B] text-white border-[#183D2B]' : 'bg-[#F5F2E8] border-[#D8D3C4]'
              }`}
            >
              Grafo de Dependencias e Impacto en Cascada (16 nodos)
            </button>
            <button
              type="button"
              onClick={() => openProvenance('Teoría de Cambio (E17–E18)', e18.provenance)}
              className="px-3 py-1.5 text-xs font-semibold border border-[#D8D3C4] rounded hover:bg-[#F5F2E8] flex items-center gap-1"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#2E6B45]" /> Origen
            </button>
          </div>
        </div>
      </div>

      <SectionArt variant="comunidad" className="h-24 w-full overflow-hidden rounded-lg shadow-sm" />

      {viewTab === 'toc' && (
        <div className="space-y-5">
          {/* React Flow Canvas */}
          {/* Diagrama interactivo retirado: el mapa estático de abajo es el diagrama principal y estable. */}

          <TheoryMapSvg />{[{ id: 'toc-actividades', title: 'Actividades / Intervenciones', items: ['Diagnóstico participativo', 'Escuelas de Campo (ECA)', 'Bancos de semillas', 'Suelo y agua', 'Gobernanza'] }, { id: 'toc-outputs', title: 'Outputs / Productos', items: ['Promotores activos', 'Parcelas y bancos (10–30)', 'Acuerdos firmados', 'Registros MEAL'] }, { id: 'toc-outcomes', title: 'Outcomes / Resultados', items: ['R1–2 Capacidades demostradas y adopción sostenida', 'R3–4 Diversificación, HDDS, reservas y mayor capacidad de respuesta ante choques', 'Metas aprobadas: rendimiento de maíz 1.43 t/ha y HDDS 4.0'] }, { id: 'toc-impacto', title: 'Impacto', items: ['Sistemas alimentarios más resilientes en Oaxaca y Chiapas', 'Impacto contributivo (Corrección 7): la ONG no asume causalidad exclusiva'] }, { id: 'toc-indicadores', title: 'Indicadores de cambio', items: ['Cada transición tiene indicadores propios para no confundir productos con impacto', 'Mecanismos 1–5: de insumos a actividades', 'Experimentación: de productos a resultados 1–2', 'Reglas locales: de productos a resultados 3–4', 'Retroalimentación MEAL por ciclo y evidencia para la siguiente fase'] }].map((s) => (<section key={s.id} id={s.id} className="bg-white border border-[#D8D3C4] rounded-lg p-5 scroll-mt-24"><h3 className="text-sm font-bold text-[#183D2B]">{s.title}</h3><ul className="mt-2 space-y-1.5 text-xs text-[#333B37]">{s.items.map((it) => (<li key={it} className="flex items-start gap-2"><ArrowRight className="w-3.5 h-3.5 text-[#2E6B45] shrink-0 mt-0.5" /><span>{it}</span></li>))}</ul></section>))}

          {/* Declaración formal y 5 mecanismos (E17) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div id="toc-justificacion" className="lg:col-span-5 bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-lg p-5 shadow-sm space-y-3 scroll-mt-24">
              <div className="text-xs font-mono uppercase text-[#2E6B45] font-semibold">Declaración Formal de Cambio (E17)</div>
              <DetailFold title="Declaración formal de cambio" subtitle="La hipótesis causal de la Teoría de Cambio (E17) · Toca para leer el detalle"><p className="text-xs text-[#333B37] leading-relaxed bg-[#F5F2E8] p-3.5 rounded">
                {e17.description} — Si la ONG acompaña sostenidamente mediante diagnóstico participativo, experimentación agroecológica, conservación de semillas, agua/suelo, inclusión de mujeres y jóvenes y articulación de actores, aumentarán capacidades, organización y adopción; contribuyendo (bajo condiciones externas favorables) a mejorar seguridad alimentaria y medios de vida.
              </p>
              </DetailFold><div id="toc-externos" className="bg-[#FFF9ED] border border-[#E89B38]/40 rounded p-3 text-xs text-[#9C6114] scroll-mt-24">
                <strong>Condición de contribución (Corrección 7):</strong> La ONG no asume causalidad exclusiva. Precios, clima, políticas públicas, migración y agua modifican los resultados observados.
              </div>
            </div>

            <div id="toc-supuestos" className="lg:col-span-7 bg-white border border-[#D8D3C4] rounded-lg p-5 scroll-mt-24">
              <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-3">5 Mecanismos Causales Intermedios y Supuestos</h3>
              <div className="space-y-2.5 text-xs">
                <DetailFold title="Mecanismos en detalle" subtitle="Aprendizaje, recursos, gobernanza, diversificación y restauración · Toca para ver el detalle">{e17.dataAndEvidence.map((item, idx) => (
                  <div key={idx} className="bg-[#FBF9F4] p-3 rounded flex items-start gap-2">
                    <ArrowRight className="w-3.5 h-3.5 text-[#2E6B45] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}</DetailFold>
              </div>
            </div>
          </div>
        <div id="toc-riesgos" className="scroll-mt-24">
          <StressCharts />
        </div>
        </div>
      )}

      <SeedDivider />
      {viewTab === 'dependencies' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 bg-white border border-[#D8D3C4] rounded-lg p-5">
            <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mb-1">Nodos Críticos del Sistema (16 Componentes Conectados)</h3>
            <p className="text-xs text-[#5A655E] mb-3">Haz clic en cualquier nodo para inspeccionar su cadena de impacto aguas arriba y aguas abajo.</p>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {INSTITUTIONAL_DEPENDENCY_NODES.map((node) => {
                const isSelected = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full text-left p-3 rounded border text-xs transition-colors ${
                      isSelected
                        ? 'bg-[#183D2B] text-white border-[#183D2B]'
                        : 'bg-[#FBF9F4] hover:bg-[#EFEAD9] border-[#E6E0D0] text-[#333B37]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-[10px] uppercase ${isSelected ? 'text-[#A8C686]' : 'text-[#2E6B45]'}`}>
                        {node.layer} · Criticidad {node.criticalityScore}/10
                      </span>
                      <span className={`text-[11px] font-semibold ${isSelected ? 'text-white' : node.status === 'Alerta' ? 'text-[#C94C4C]' : 'text-[#5A655E]'}`}>
                        {node.status}
                      </span>
                    </div>
                    <div className="font-bold mt-0.5">{node.label}</div>
                    <div className={`text-[11px] mt-0.5 ${isSelected ? 'text-white/80' : 'text-[#5A655E]'}`}>
                      Responsable: {node.responsible} · {node.sourceRef}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#D8D3C4] rounded-lg p-5 space-y-4">
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#EAE4D3]">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#2E6B45]">Análisis de Cascada · {selectedNode.layer}</div>
                <h3 className="text-base font-bold text-[#183D2B]">{selectedNode.label}</h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  openStressTest({
                    componentId: selectedNode.id,
                    componentLabel: selectedNode.label,
                    moduleName: `Grafo Sistémico · ${selectedNode.layer}`,
                    functionInNgo: `Nodo estructural (${selectedNode.sourceRef}) gestionado por ${selectedNode.responsible}.`,
                    dependencies: upstream.map((u) => u.label),
                    associatedRisks: selectedNode.risks,
                    applicableShockTypes:
                      selectedNode.layer === 'Presupuesto'
                        ? ['crisis_financiera', 'crisis_operativa']
                        : selectedNode.layer === 'Gobernanza'
                        ? ['crisis_gobernanza', 'crisis_integridad']
                        : ['crisis_operativa', 'crisis_capital_humano', 'crisis_climatica'],
                    contingencyMechanisms: ['Activación de protocolo BCP por nivel y reasignación autorizada'],
                  })
                }
                className="px-2.5 py-1.5 bg-[#E89B38] text-white rounded text-xs font-semibold flex items-center gap-1 shrink-0"
              >
                <Zap className="w-3.5 h-3.5" /> Estrés sobre nodo
              </button>
            </div>

            <div className="bg-[#FFF4F4] border border-[#C94C4C]/30 rounded p-3 text-xs">
              <div className="font-bold text-[#C94C4C] flex items-center gap-1.5 mb-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Riesgos de falla del nodo
              </div>
              <ul className="space-y-1 text-[#333B37]">
                {selectedNode.risks.map((r, i) => <li key={i}>• {r}</li>)}
              </ul>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="font-bold text-[#183D2B] mb-1">Depende de (Aguas arriba · {upstream.length}):</div>
                {upstream.length === 0 ? (
                  <p className="text-[#5A655E]">Nodo raíz sin dependencias previas en el grafo.</p>
                ) : (
                  <div className="space-y-1">
                    {upstream.map((u) => (
                      <div key={u.id} className="bg-[#F5F2E8] px-2.5 py-1.5 rounded flex justify-between">
                        <span>{u.label}</span>
                        <span className="font-mono text-[10px] text-[#5A655E]">{u.layer}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="font-bold text-[#C94C4C] mb-1">
                  Impacto directo si falla ({downstream.direct.length}):
                </div>
                {downstream.direct.length === 0 ? (
                  <p className="text-[#5A655E]">Nodo terminal de resultado.</p>
                ) : (
                  <div className="space-y-1">
                    {downstream.direct.map((d) => (
                      <div key={d.id} className="bg-[#FFF4F4] px-2.5 py-1.5 rounded flex justify-between">
                        <span className="font-medium text-[#183D2B]">{d.label}</span>
                        <span className="font-mono text-[10px] text-[#C94C4C]">{d.layer}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="font-bold text-[#9C6114] mb-1">
                  Impacto indirecto en cascada ({downstream.indirect.length}):
                </div>
                {downstream.indirect.length === 0 ? (
                  <p className="text-[#5A655E]">Sin efectos indirectos adicionales.</p>
                ) : (
                  <div className="space-y-1">
                    {downstream.indirect.map((d) => (
                      <div key={d.id} className="bg-[#FFF9ED] px-2.5 py-1.5 rounded flex justify-between">
                        <span>{d.label}</span>
                        <span className="font-mono text-[10px] text-[#9C6114]">{d.layer}</span>
                      </div>
                    ))}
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
