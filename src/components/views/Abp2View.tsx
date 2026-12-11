import React, { useEffect, useState } from 'react';
import { SectionArt } from '../SectionArt';
import { BookOpen, AlertTriangle, CheckCircle2, Users, FileCheck2, Compass, Zap } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { Abp2IdentityDiagram } from '../Abp2IdentityDiagram'; import { DetailFold } from '../DetailFold';
import {
  ABP2_DOCUMENT_META,
  ABP2_HUMAN_CAPITAL,
  ABP2_IDENTITY,
  ABP2_INITIATIVES,
  ABP2_OXFORD_BIBLIOGRAPHY,
  ABP2_PROCESSES,
  ABP2_REQUIRED_MANUALS,
  ABP2_VALUES,
} from '../../data/abp2Data';

export const Abp2View: React.FC = () => {
  const { openProvenance, openStressTest, setActiveModule } = useInstitutional();
  const [section, setSection] = useState<'identidad' | 'estrategia' | 'iniciativas' | 'capital' | 'bibliografia'>('identidad');

  useEffect(() => {
    const onNavAnchor = (e: Event) => {
      const anchor = (e as CustomEvent<string>).detail;
      if (anchor === 'pe-externa' || anchor === 'pe-matriz') setSection('estrategia');
      if (anchor === 'pe-identidad') setSection('identidad');
    };
    window.addEventListener('nav-anchor', onNavAnchor);
    return () => window.removeEventListener('nav-anchor', onNavAnchor);
  }, []);

  return (
        <div className="space-y-6">
      <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-[#D8D3C4] shadow-sm"><SectionArt variant="documento" className="h-24 w-full" /></div>
      {/* Cabecera ABP 2 */}
      <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#2E6B45]">
              {ABP2_DOCUMENT_META.sourceFile} · {ABP2_DOCUMENT_META.date} · {ABP2_DOCUMENT_META.planningPeriod}
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#183D2B] mt-1">{ABP2_DOCUMENT_META.title}</h2>
            <p className="text-xs text-[#5A655E] mt-1">
              Autor: {ABP2_DOCUMENT_META.author} · Docente: {ABP2_DOCUMENT_META.professor} · Territorio: {ABP2_DOCUMENT_META.territory}
            </p>
            <p className="text-[11px] text-[#9C6114] mt-1.5 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              {ABP2_DOCUMENT_META.noteDuplicatePages}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'identidad', label: 'Identidad, Valores y Propuesta de Valor' },
              { id: 'estrategia', label: 'Crecimiento, Unidad Móvil y Procesos' },
              { id: 'iniciativas', label: '4 Iniciativas Estratégicas' },
              { id: 'capital', label: 'Capital Humano y Manuales' },
              { id: 'bibliografia', label: 'Bibliografía Oxford (25)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id as typeof section)}
                className={`px-3 py-1.5 text-xs font-semibold rounded border transition-colors ${
                  section === tab.id
                    ? 'bg-[#183D2B] text-white border-[#183D2B]'
                    : 'bg-[#F5F2E8] text-[#333B37] border-[#D8D3C4] hover:bg-[#EAE4D3]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SECCIÓN 1: IDENTIDAD, VALORES Y PROPUESTA DE VALOR */}
      {section === 'identidad' && (
        <div id="pe-identidad" className="space-y-5 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 space-y-2">
              <div className="text-xs font-mono uppercase text-[#2E6B45] font-semibold">Objetivo Central (Pág. 1–2)</div>
              <DetailFold title="Objetivo central" subtitle="Qué busca el ABP 2 · Pág. 1–2 · Toca para leer el detalle"><p className="text-xs text-[#333B37] leading-relaxed">{ABP2_IDENTITY.centralObjective}</p></DetailFold>
            </div>
            <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 space-y-2">
              <div className="text-xs font-mono uppercase text-[#2E6B45] font-semibold">Misión Institucional (1.2.1)</div>
              <DetailFold title="Misión institucional" subtitle="Sec. 1.2.1 · Dimensiones de la misión · Toca para leer el detalle"><p className="text-xs text-[#333B37] leading-relaxed">{ABP2_IDENTITY.mission}</p></DetailFold>
              <div className="pt-2 border-t border-[#EAE4D3] space-y-1 text-[11px]">
                {ABP2_IDENTITY.missionDimensions.map((d) => (
                  <div key={d.label}>
                    <strong className="text-[#183D2B]">{d.label}:</strong> {d.detail}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 space-y-2">
              <div className="text-xs font-mono uppercase text-[#2E6B45] font-semibold">Visión 2029 y Metas Verificables</div>
              <DetailFold title="Visión 2029" subtitle="Metas verificables y cautela · Toca para leer el detalle"><p className="text-xs text-[#333B37] leading-relaxed">{ABP2_IDENTITY.vision}</p></DetailFold>
              <ul className="pt-2 border-t border-[#EAE4D3] space-y-1 text-[11px] text-[#333B37]">
                {ABP2_IDENTITY.visionVerifiableResults.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
              <div className="bg-[#FFF9ED] p-2 rounded text-[11px] text-[#9C6114] mt-2">
                {ABP2_IDENTITY.visionCaution}
              </div>
            </div>
          </div>

          <Abp2IdentityDiagram values={ABP2_VALUES} />

          {/* 7 Valores Institucionales */}
          <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 overflow-x-auto">
            <h3 className="text-base font-bold text-[#183D2B] mb-3">7 Valores Institucionales con Conductas Observables (1.2.2)</h3>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D8D3C4] text-[#5A655E]">
                  <th className="py-2 pr-3">Valor</th>
                  <th className="py-2 pr-3">Definición</th>
                  <th className="py-2 pr-3">Conducta observable</th>
                  <th className="py-2">Responsable de supervisión</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D3]">
                {ABP2_VALUES.map((v) => (
                  <tr key={v.id}>
                    <td className="py-2.5 pr-3 font-bold text-[#183D2B]">{v.name}</td>
                    <td className="py-2.5 pr-3">{v.definition}</td>
                    <td className="py-2.5 pr-3 text-[#2E6B45]">{v.observableBehavior}</td>
                    <td className="py-2.5 text-[#5A655E]">{v.supervisorRole}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Lienzo de Propuesta de Valor */}
          <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5">
            <h3 className="text-base font-bold text-[#183D2B] mb-3">Propuesta de Valor (Osterwalder · Sec. 1.2.3 Pág. 10–11)</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-[#FBF9F4] p-4 rounded">
                <div className="font-bold text-[#183D2B] mb-2">Necesidades identificadas de familias</div>
                <ul className="space-y-1.5 list-disc pl-4">
                  {ABP2_IDENTITY.valueProposition.familyNeeds.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#FBF9F4] p-4 rounded">
                <div className="font-bold text-[#2E6B45] mb-2">Servicios propuestos por la ONG</div>
                <ul className="space-y-1.5 list-disc pl-4">
                  {ABP2_IDENTITY.valueProposition.proposedServices.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#F5F2E8] p-4 rounded">
                <div className="font-bold text-[#183D2B] mb-2">Diferenciación y Cautela</div>
                <DetailFold title="Diferenciación y cautela" subtitle="Qué distingue a la ONG · Propuesta de valor · Toca para leer el detalle"><p className="leading-relaxed">{ABP2_IDENTITY.valueProposition.differentiation}</p></DetailFold>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECCIÓN 2: CRECIMIENTO, UNIDAD MÓVIL Y 3 PROCESOS */}
      {section === 'estrategia' && (
      <div id="pe-externa" className="space-y-5 scroll-mt-24">
      <div aria-hidden="true" className="h-3 rounded-full opacity-80" style={{ backgroundImage: 'radial-gradient(circle at 6px 50%, #2E6B45 3px, transparent 4px), radial-gradient(circle at 18px 50%, #A8C686 3px, transparent 4px)', backgroundSize: '24px 12px' }} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#183D2B]">Evaluación de Crecimiento Programático y Escenario Mes 18 (2.2)</h3>
                <button
                  type="button"
                  onClick={() => setActiveModule('stress')}
                  className="text-xs font-semibold text-[#E89B38] hover:underline flex items-center gap-1"
                >
                  <Zap className="w-3.5 h-3.5" /> Probar escenario
                </button>
              </div>
              <div className="space-y-2 text-xs">
                <div className="bg-[#FBF9F4] p-3 rounded">
                  <strong>Año 1 (20 comunidades / 10 bancos):</strong> Instalación institucional, línea base y validación (aclarar cobertura piloto vs completa de las 20 comunidades). Presupuesto declarado $7.25M (partidas suman $8.25M).
                </div>
                <div className="bg-[#FBF9F4] p-3 rounded">
                  <strong>Año 2 (Expansión condicionada hasta 30 comunidades · $5.67M):</strong> Sujeta a financiamiento y desempeño del Año 1. En el <strong>Mes 18</strong>, un recorte del 40% de un donante obliga a evaluar la concentración en <strong>15 nodos regionales</strong> previa consulta comunitaria.
                </div>
                <div className="bg-[#FBF9F4] p-3 rounded">
                  <strong>Año 3 (Transferencia y salida gradual · $5.18M):</strong> Entrega a comités comunitarios, planes correctivos y evaluación final independiente.
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#183D2B]">Evaluación de Nuevos Servicios: Unidad Móvil de Suelo (2.2 Pág. 16)</h3>
                <button
                  type="button"
                  onClick={() =>
                    openStressTest({
                      componentId: 'unidad-movil',
                      componentLabel: 'Unidad Móvil de Diagnóstico Microbiológico de Suelo',
                      moduleName: 'ABP 2 · Estrategia Externa',
                      functionInNgo: 'Servicio especializado propuesto pero pospuesto por altos costos fijos y falta de especialistas sostenibles.',
                      dependencies: ['Especialistas en microbiología', 'Presupuesto operativo permanente', 'Logística en caminos rurales'],
                      associatedRisks: ['Imposibilidad de contratar especialistas en Mes 18', 'Altos costos fijos de mantenimiento y calibración'],
                      applicableShockTypes: ['crisis_capital_humano', 'crisis_financiera'],
                      contingencyMechanisms: ['Posposición formal', 'Convenios externos con ECOSUR, INIFAP y universidades', 'Pruebas sencillas claramente delimitadas'],
                    })
                  }
                  className="px-2.5 py-1 bg-[#F5F2E8] hover:bg-[#E89B38] hover:text-white border border-[#D8D3C4] rounded text-[11px] font-semibold"
                >
                  SOMETER A ESTRÉS
                </button>
              </div>
              <p className="text-xs text-[#333B37]">
                <DetailFold title="Por qué se pospone la unidad móvil" subtitle="Inversión elevada, calibración y especialistas difíciles de sostener · Toca para leer el detalle">El documento concluye que adquirir una unidad móvil propia exige inversión elevada, calibración y especialistas difíciles de sostener.</DetailFold>
              </p>
              <div className="bg-[#FFF4F4] border border-[#C94C4C]/30 p-3 rounded text-xs text-[#333B37]">
                <strong className="text-[#C94C4C]">Regla de integridad técnica:</strong> Cuando falten especialistas, no se deben sustituir análisis microbiológicos especializados por pruebas básicas presentándolas como equivalentes. Alternativa válida: convenios con ECOSUR, INIFAP o universidades.
              </div>
            </div>
          </div>

          {/* 3 Procesos críticos */}
          <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5">
            <h3 className="text-base font-bold text-[#183D2B] mb-3">3 Procesos Operativos Críticos y Controles Internos (2.3 Pág. 18–20)</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {ABP2_PROCESSES.map((proc) => (
                <div key={proc.id} className="bg-[#FBF9F4] p-4 rounded flex flex-col justify-between space-y-3">
                  <div>
                    <div className="font-bold text-[#183D2B] mb-2">{proc.name}</div>
                    <ul className="space-y-1 text-[#333B37]">
                      {proc.steps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-[#EAE4D3] text-[11px] text-[#9C6114]">
                    <strong>Salvaguarda:</strong> {proc.qualityGuardrail}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div id="pe-matriz" className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 scroll-mt-24">
            <h3 className="text-base font-bold text-[#183D2B]">Matriz estratégica (Subentregable 2.2 y 2.4)</h3>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs">
              <span className="px-3 py-2 rounded bg-[#F5F2E8] border border-[#D8D3C4] font-semibold text-[#183D2B]">Oaxaca</span>
              <span className="font-bold text-[#2E6B45]">→</span>
              <span className="px-3 py-2 rounded bg-[#183D2B] text-white font-semibold">Matriz multicriterio (Oaxaca / Chiapas)</span>
              <span className="font-bold text-[#2E6B45]">←</span>
              <span className="px-3 py-2 rounded bg-[#F5F2E8] border border-[#D8D3C4] font-semibold text-[#183D2B]">Chiapas</span>
            </div>
            <ul className="text-xs text-[#333B37] space-y-1 mt-3 list-disc pl-5">
              <li>Subactividad: Aplicación de matriz multicriterio (Oaxaca/Chiapas).</li>
              <li>Verificación: Expedientes de entregables y matriz de seguimiento.</li>
              <li>Criterios y puntajes: por confirmar — el ABP 2 registra la matriz como entregable 2.4 sin publicar sus criterios ni puntajes en el tablero.</li>
            </ul>
          </div>
        </div>
      )}

      {/* SECCIÓN 3: 4 INICIATIVAS ESTRATÉGICAS */}
      {section === 'iniciativas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ABP2_INITIATIVES.map((init) => (
            <div key={init.id} className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#2E6B45] font-semibold">
                  <span>Iniciativa {init.number} · {init.linkedObjectives.join(', ')}</span>
                  <span>{init.provenance.pageRef}</span>
                </div>
                <h3 className="text-base font-bold text-[#183D2B] mt-1">{init.name}</h3>
                <DetailFold title="Descripción de la iniciativa" subtitle="Qué hace esta iniciativa · Alcance, actividades y productos abajo · Toca para leer el detalle"><p className="text-xs text-[#333B37] mt-1.5">{init.description}</p></DetailFold>
                <div className="mt-2 bg-[#F5F2E8] p-2.5 rounded text-[11px] text-[#183D2B]">
                  <strong>Alcance planeado:</strong> {init.plannedTargetsNote}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="font-semibold text-[#5A655E] mb-1">Actividades</div>
                    <ul className="space-y-0.5 list-disc pl-4">
                      {init.activities.map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                  </div>
                  <div>
                    <div className="font-semibold text-[#5A655E] mb-1">Productos verificables</div>
                    <ul className="space-y-0.5 list-disc pl-4">
                      {init.products.map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="pt-3 border-t border-[#EAE4D3] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="text-[11px] text-[#C94C4C]">
                  <strong>Riesgo:</strong> {init.keyRisk}
                </div>
                <button
                  type="button"
                  onClick={() => openProvenance(`Iniciativa ${init.number}: ${init.name}`, init.provenance)}
                  className="text-xs font-semibold text-[#2E6B45] hover:underline flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Trazabilidad
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SECCIÓN 4: CAPITAL HUMANO Y 7 MANUALES */}
      {section === 'capital' && (
        <div className="space-y-5">
          <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 overflow-x-auto">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-[#183D2B] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#2E6B45]" />
                Estructura de Capital Humano, Brechas y Tensiones Operativas (2.3 Pág. 16–18)
              </h3>
            </div>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D8D3C4] text-[#5A655E]">
                  <th className="py-2 pr-3">Puesto / Rol</th>
                  <th className="py-2 pr-3">Competencias clave</th>
                  <th className="py-2 pr-3">Brechas por evaluar</th>
                  <th className="py-2">Nota de tensión / control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D3]">
                {ABP2_HUMAN_CAPITAL.map((hc, idx) => (
                  <tr key={idx}>
                    <td className="py-2.5 pr-3 font-bold text-[#183D2B]">{hc.role}</td>
                    <td className="py-2.5 pr-3">{hc.competencies}</td>
                    <td className="py-2.5 pr-3">{hc.gapsToEvaluate}</td>
                    <td className="py-2.5 text-[#9C6114]">{hc.tensionNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5">
            <h3 className="text-base font-bold text-[#183D2B] flex items-center gap-2 mb-3">
              <FileCheck2 className="w-4 h-4 text-[#2E6B45]" />
              7 Manuales e Instrumentos Normativos Requeridos (Pág. 20)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {ABP2_REQUIRED_MANUALS.map((m, idx) => (
                <div key={idx} className="bg-[#FBF9F4] p-3 rounded flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#2E6B45] shrink-0" />
                  <span className="font-medium text-[#183D2B]">{idx + 1}. {m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECCIÓN 5: BIBLIOGRAFÍA OXFORD (25 REFERENCIAS) */}
      {section === 'bibliografia' && (
        <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5">
          <h3 className="text-base font-bold text-[#183D2B] mb-1">
            Bibliografía Completa en Estilo Oxford (ABP 2 Pág. 53–54)
          </h3>
          <p className="text-xs text-[#5A655E] mb-4">
            <DetailFold title="Cómo leer la bibliografía" subtitle="Referencias verificadas y obras por cotejar · 25 referencias · Toca para leer el detalle">Distingue las referencias verificadas de las obras marcadas explícitamente en el documento para cotejo bibliográfico antes de entrega formal.</DetailFold>
          </p>
          <div className="divide-y divide-[#EAE4D3] text-xs">
            {ABP2_OXFORD_BIBLIOGRAPHY.map((b, idx) => (
              <div key={idx} className="py-2.5 flex items-start justify-between gap-4">
                <span className="text-[#333B37]">{idx + 1}. {b.ref}</span>
                <span className={`shrink-0 font-mono text-[11px] font-semibold flex items-center gap-1 ${b.verified ? 'text-[#2E6B45]' : 'text-[#9C6114]'}`}>
                  {b.verified ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                  {b.verified ? 'Verificada' : 'Por cotejar'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
