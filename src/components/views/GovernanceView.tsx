import React, { useMemo, useState } from 'react';
import { SectionArt } from '../SectionArt';
import { Scale, AlertTriangle, ShieldCheck, Zap, BookOpen, CheckCircle2 } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { ABP2_GOVERNANCE_ORGANS } from '../../data/abp2Data';
import { OrgChartSvg } from '../OrgChartSvg';
import { StressCharts } from '../StressCharts'; import { DetailFold } from '../DetailFold';

export const GovernanceView: React.FC = () => {
  const { raciRows, updateRaciRow, openProvenance, openStressTest } = useInstitutional();

  // Simulador interactivo de choques de gobernanza
  const [execResignation, setExecResignation] = useState(true);
  const [undeclaredConflict, setUndeclaredConflict] = useState(true);
  const [councilDeadlock, setCouncilDeadlock] = useState(false);
  const [lostBankPowers, setLostBankPowers] = useState(false);
  const [missingSuccession, setMissingSuccession] = useState(false);
  const [raciOpen, setRaciOpen] = useState(false);

  const govSim = useMemo(() => {
    const blockedProcesses: string[] = [];
    if (execResignation && (missingSuccession || lostBankPowers)) {
      blockedProcesses.push('Contratación de personal técnico (A=Dirección)', 'Autorización de pagos ordinarios y convenios');
    } else if (execResignation) {
      blockedProcesses.push('Reorganización temporal bajo Dirección Interina (requiere actualizar firmas bancarias)');
    }
    if (councilDeadlock) {
      blockedProcesses.push('Aprobación presupuestaria, remoción de Dirección y contratación de auditoría externa');
    }
    if (undeclaredConflict) {
      blockedProcesses.push('Investigación separada del conflicto por comité independiente (prohibida auto-investigación)');
    }

    const canOperate = !councilDeadlock && !(execResignation && lostBankPowers && missingSuccession);
    return {
      canOperate,
      blockedProcesses,
      verdict: canOperate
        ? 'Continuidad institucional posible: la cadena de sucesión y el Consejo permiten sostener pagos esenciales y separar la investigación.'
        : 'RIESGO DE PARÁLISIS OPERATIVA: Sin poderes bancarios vigentes ni quórum/sucesión del Consejo, los pagos y contratos quedan bloqueados.',
    };
  }, [execResignation, undeclaredConflict, councilDeadlock, lostBankPowers, missingSuccession]);

  return (
        <div className="space-y-6">
      <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-[#D8D3C4] shadow-sm"><SectionArt variant="gobernanza" className="h-24 w-full" /></div>
      <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase text-[#2E6B45]">ABP 2 · Sección 4 Gobernanza, Ética y Toma de Decisiones (Pág. 35–46)</div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2 mt-0.5">
              <Scale className="w-5 h-5 text-[#2E6B45]" />
              Gobernanza Institucional, Matriz RACI Editable y Simulador de Sucesión
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              openStressTest({
                componentId: 'gob-raci',
                componentLabel: 'Sistema de Gobernanza y Matriz RACI',
                moduleName: 'Gobernanza Institucional',
                functionInNgo: 'Separa Consejo Directivo, Dirección Ejecutiva, Administración, Coordinaciones y Asambleas Comunitarias.',
                dependencies: ['Estatutos sociales y poderes bancarios vigentes', 'Comité independiente para quejas', 'Formalización umbral $250,000'],
                associatedRisks: ['Salida abrupta de Dirección en Mes 18', 'Conflicto de interés no declarado', 'Concentración de autoridad (A) en Dirección'],
                applicableShockTypes: ['crisis_gobernanza', 'crisis_integridad'],
                contingencyMechanisms: ['Cadena de sucesión interina', 'Separación de investigación de quejas', 'Prohibición de represalias'],
              })
            }
            className="px-3 py-1.5 bg-[#E89B38] text-white text-xs font-bold rounded flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" /> Probar resiliencia de gobernanza
          </button>
        </div>
      </div>

      {/* Advertencia Legal vs Administrativa */}
      <div id="gob-separacion" className="bg-[#FFF9ED] border border-[#E89B38]/40 rounded-lg p-4 text-xs text-[#333B37] flex items-start gap-3 scroll-mt-24">
        <AlertTriangle className="w-5 h-5 text-[#9C6114] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-[#9C6114]">Separación estricta entre facultades jurídicas/bancarias, gestión administrativa y autonomía comunitaria</div>
          <p>
            <DetailFold title="Advertencia legal: qué no sustituye la matriz RACI" subtitle="RACI es guía administrativa · Umbral de gastos extraordinarios: MXN $250,000 · La columna comunitaria no traslada responsabilidades · Toca para leer el detalle" kicker="Umbral: MXN $250,000">Según ABP 2 (Pág. 39–42): (1) La matriz RACI es una guía administrativa y <strong>no sustituye estatutos ni poderes notariales/bancarios</strong>; (2) El umbral de gastos extraordinarios de <strong>MXN $250,000</strong> requiere formalización en política financiera; (3) La columna comunitaria <strong>no traslada responsabilidades legales o financieras</strong> de la ONG a las asambleas.</DetailFold>
          </p>
        </div>
      </div>

      {/* Organigrama institucional en SVG */}
      <div aria-hidden="true" className="h-3 rounded-full opacity-80" style={{ backgroundImage: 'radial-gradient(circle at 6px 50%, #2E6B45 3px, transparent 4px), radial-gradient(circle at 18px 50%, #A8C686 3px, transparent 4px)', backgroundSize: '24px 12px' }} />
      <section id="gob-estructura" className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 scroll-mt-24">
        <h3 className="text-base font-bold text-[#183D2B]">Organigrama institucional</h3>
        <p className="text-xs text-[#5A655E] mt-1">
          Cada nivel proviene de ABP2_GOVERNANCE_ORGANS; las cajas muestran el órgano y su primera función clave. Sin cargos inventados.
        </p>
        <div className="overflow-x-auto mt-3">
          <OrgChartSvg organs={ABP2_GOVERNANCE_ORGANS} />
        </div>
      </section>

      {/* Mapa de Órganos */}
      <div id="gob-funciones" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 scroll-mt-24">
        {ABP2_GOVERNANCE_ORGANS.map((org) => (
          <div key={org.id} className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-4 flex flex-col justify-between space-y-3 text-xs">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#2E6B45] font-semibold">
                <span>{org.level}</span>
                <span>{org.canApproveBankPayments ? 'Facultad bancaria' : 'Sin firma bancaria'}</span>
              </div>
              <h3 className="text-base font-bold text-[#183D2B]">{org.name}</h3>
              <DetailFold title="Nota legal del órgano" subtitle="Qué distingue lo jurídico de lo administrativo en este órgano · Toca para leer el detalle"><p className="text-[11px] text-[#5A655E] bg-[#FBF9F4] p-2 rounded">{org.legalVsAdminNote}</p></DetailFold>
              <div>
                <div className="font-semibold text-[#183D2B] mb-1">Funciones clave</div>
                <ul className="space-y-0.5 list-disc pl-4 text-[#333B37]">
                  {org.functions.slice(0, 4).map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </div>
              <div className="text-[11px] text-[#C94C4C]">
                <strong>Límite:</strong> {org.limits[0]}
              </div>
            </div>
            <div className="pt-2 border-t border-[#EAE4D3] flex items-center justify-between text-[11px]">
              <span className="text-[#5A655E]">Suplencia: <strong className="text-[#183D2B]">{org.designatedDeputy}</strong></span>
              <button
                type="button"
                onClick={() => openProvenance(org.name, org.provenance)}
                className="text-[#2E6B45] hover:underline shrink-0 ml-2"
              >
                Origen
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Matriz RACI Editable */}
      <div id="gob-decisiones" className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 overflow-x-auto scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-base font-bold text-[#183D2B]">Matriz RACI Editable (10 Procesos y Decisiones Críticas · Pág. 39–40)</h3>
            <button type="button" onClick={() => setRaciOpen(!raciOpen)} className="text-xs font-semibold px-3 py-1.5 rounded bg-[#E8F5E9] text-[#2E6B45] border border-[#2E6B45] mt-2">{raciOpen ? 'Ocultar matriz RACI' : 'Mostrar matriz RACI'}</button>
            <p className="text-xs text-[#5A655E]">
              R = Responsable de ejecutar · A = Autoridad que aprueba · C = Consultado · I = Informado. Ajusta los códigos para evaluar concentración.
            </p>
          </div>
        </div>

        {raciOpen ? (
        <table className="w-full text-xs text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-[#D8D3C4] text-[#5A655E]">
              <th className="py-2 pr-3">Decisión / Proceso</th>
              <th className="py-2 px-2">Consejo</th>
              <th className="py-2 px-2">Dirección</th>
              <th className="py-2 px-2">Admin</th>
              <th className="py-2 px-2">Coord.</th>
              <th className="py-2 px-2">Campo</th>
              <th className="py-2 px-2">Comunidad</th>
              <th className="py-2 pl-2">Riesgo punto único</th>
              <th className="py-2 text-right">Origen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE4D3]">
            {raciRows.map((row) => (
              <tr key={row.id}>
                <td className="py-2.5 pr-3">
                  <div className="font-semibold text-[#183D2B]">{row.processOrDecision}</div>
                  <div className="text-[10px] text-[#5A655E]">{row.legalAuthorityNote}</div>
                </td>
                {(['consejo', 'direccion', 'administracion', 'coordinaciones', 'equipoCampo', 'instanciaComunitaria'] as const).map((col) => (
                  <td key={col} className="py-2 px-1">
                    <input
                      type="text"
                      value={row[col]}
                      onChange={(e) => updateRaciRow(row.id, { [col]: e.target.value })}
                      className="w-20 border border-[#D8D3C4] rounded px-1.5 py-1 text-[11px] font-mono text-center bg-[#FBF9F4]"
                    />
                  </td>
                ))}
                <td className={`py-2 pl-2 font-semibold ${row.singlePointOfFailureRisk === 'Alto' ? 'text-[#C94C4C]' : 'text-[#2E6B45]'}`}>
                  {row.singlePointOfFailureRisk}
                </td>
                <td className="py-2 text-right">
                  <button
                    type="button"
                    onClick={() => openProvenance(`RACI: ${row.processOrDecision}`, row.provenance)}
                    className="text-[#2E6B45] hover:underline inline-flex items-center gap-1"
                  >
                    <BookOpen className="w-3 h-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
                </table>
        ) : (
          <p className="text-xs text-[#5A655E] mt-3">Matriz colapsada: {raciRows.length} procesos con Responsable y Aprobador distintos. Despliégala con el botón para ver y editar las celdas.</p>
        )}
      </div>

      <StressCharts />

      {/* Simulador de Choque de Gobernanza */}
      <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5">
        <h3 className="text-base font-bold text-[#183D2B] mb-3">Simulador de Choque de Gobernanza, Conflicto de Interés y Sucesión</h3>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
          <div className="lg:col-span-5 space-y-2 bg-[#FBF9F4] p-4 rounded">
            <div className="font-semibold text-[#183D2B] mb-1">Activa eventos de falla institucional:</div>
            {[
              { state: execResignation, set: setExecResignation, label: 'Salida inesperada / renuncia de Dirección Ejecutiva (Mes 18)' },
              { state: undeclaredConflict, set: setUndeclaredConflict, label: 'Conflicto de interés no declarado con proveedor o contratista' },
              { state: councilDeadlock, set: setCouncilDeadlock, label: 'Bloqueo / falta de quórum del Consejo Directivo' },
              { state: lostBankPowers, set: setLostBankPowers, label: 'Pérdida de firmas / poderes bancarios vigentes tras salida' },
              { state: missingSuccession, set: setMissingSuccession, label: 'Ausencia de autoridad interina previamente designada' },
            ].map((item, idx) => (
              <label key={idx} className="flex items-center gap-2 cursor-pointer py-1">
                <input
                  type="checkbox"
                  checked={item.state}
                  onChange={(e) => item.set(e.target.checked)}
                  className="accent-[#C94C4C]"
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className={`p-4 rounded border ${govSim.canOperate ? 'bg-[#F5F2E8] border-[#2E6B45]/40' : 'bg-[#FFF4F4] border-[#C94C4C]/40'}`}>
              <div className="font-bold flex items-center gap-2 text-sm">
                {govSim.canOperate ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#2E6B45]" />
                    <span className="text-[#183D2B]">Dictamen: Operación con Contingencia Activa</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-[#C94C4C]" />
                    <span className="text-[#C94C4C]">Dictamen: Parálisis Operativa Crítica</span>
                  </>
                )}
              </div>
              <p className="mt-1.5 text-[#333B37]">{govSim.verdict}</p>
            </div>

            <div id="gob-transparencia" className="bg-[#FBF9F4] p-4 rounded scroll-mt-24">
              <div className="font-bold text-[#183D2B] mb-1.5 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2E6B45]" /> Procesos impactados y salvaguardas aplicables
              </div>
              {govSim.blockedProcesses.length === 0 ? (
                <p className="text-[#5A655E]">Sin bloqueos activos en los procesos RACI evaluados.</p>
              ) : (
                <ul className="space-y-1 list-disc pl-4 text-[#333B37]">
                  {govSim.blockedProcesses.map((bp, i) => <li key={i}>{bp}</li>)}
                </ul>
              )}
              <div className="mt-3 pt-2 border-t border-[#EAE4D3] text-[11px] text-[#5A655E]">
                <strong>Protocolo ético y quejas (Sec. 4.5):</strong> <DetailFold title="Protocolo ético y de quejas" subtitle="Canales presenciales, telefónicos, buzones y remotos · Las denuncias contra la Dirección no se remiten a la propia persona señalada · Toca para leer el detalle">Canales presenciales, telefónicos, buzones y remotos; prohibida la remisión de denuncias contra la Dirección a la propia persona señalada.</DetailFold>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
