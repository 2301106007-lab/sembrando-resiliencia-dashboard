import React, { useState } from 'react';
import { SectionArt } from '../SectionArt';
import { LineChart, AlertTriangle, CheckCircle2, BookOpen, Zap } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { Gauge } from '../visuals'; import { DetailFold } from '../DetailFold';


export const MealSystemView: React.FC = () => {
  const { indicators, updateIndicator, openProvenance, openStressTest } = useInstitutional();
  const [domainFilter, setDomainFilter] = useState<string>('Todos');

  const domains = ['Todos', ...Array.from(new Set(indicators.map((i) => i.domain)))];
  const filtered = indicators.filter((i) => domainFilter === 'Todos' || i.domain === domainFilter);

  const validatedCount = indicators.filter((i) => i.baselineValidated).length;
  const alertCount = indicators.filter((i) => i.status === 'Alerta temprana').length;

  return (
        <div className="space-y-6">
      <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-[#D8D3C4] shadow-sm"><SectionArt variant="agua" className="h-24 w-full" /></div>
      <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase text-[#2E6B45]">ABP 1 E22–E23 · ABP 2 Sec. 2.3, 2.4 y 3.4</div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2 mt-0.5">
            <LineChart className="w-5 h-5 text-[#2E6B45]" />
            Sistema MEAL Offline, Validación de Línea Base 2026 y Alertas Tempranas (11 Indicadores)
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {domains.map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => setDomainFilter(dom)}
              className={`px-2.5 py-1 text-xs font-semibold rounded border ${
                domainFilter === dom ? 'bg-[#183D2B] text-white border-[#183D2B]' : 'bg-[#F5F2E8] border-[#D8D3C4]'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>
      </div>

      {/* Resumen de validación de línea base y regla anti-sesgo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-4">
          <div className="text-[11px] text-[#5A655E]">Indicadores con línea base validada</div>
          <div className="text-2xl font-bold font-mono text-[#183D2B] mt-1 tabular-nums">
            {validatedCount} / {indicators.length}
          </div>
          <div className="text-[11px] text-[#9C6114] mt-1">
            <DetailFold title="Validación de la línea base 2026" subtitle="1.1 t/ha, 55%, HDDS 3.2 y 4.5 meses · Procedimiento en 6 pasos (Meses 1–6) · Toca para leer el detalle">Valores 2026 (1.1 t/ha, 55%, HDDS 3.2, 4.5 meses) requieren procedimiento de validación en 6 pasos (Meses 1–6).</DetailFold>
          </div>
        </div>
        <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-4">
          <div className="text-[11px] text-[#5A655E]">Alertas tempranas activas</div>
          <div className="text-2xl font-bold font-mono text-[#C94C4C] mt-1 tabular-nums">{alertCount}</div>
          <div className="text-[11px] text-[#5A655E] mt-1">
            <DetailFold title="Regla de alerta temprana" subtitle="Caída en adopción, HDDS o germinación · Revisión técnica antes de expandir cobertura · Toca para leer el detalle">Regla: Caída en adopción, HDDS o germinación obliga a revisar pertinencia técnica antes de expandir cobertura.</DetailFold>
          </div>
        </div>
        <div className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-4 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold text-[#183D2B]">Regla de integridad MEAL (Pág. 20–21, 32)</div>
            <p className="text-[11px] text-[#333B37] mt-1">
              <DetailFold title="Detalle de la regla de integridad" subtitle="Sin conexión en comunidades rurales · Metas sin cambios retroactivos · Toca para leer el detalle">El sistema opera sin conexión en comunidades rurales y prohíbe cambiar metas retroactivamente para ocultar bajo desempeño.</DetailFold>
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openStressTest({
                componentId: 'sistema-meal',
                componentLabel: 'Sistema MEAL Offline y Calidad de Datos',
                moduleName: 'Sistema MEAL',
                functionInNgo: 'Mide aprendizaje, adopción sostenida, salvaguardas y evaluación de contribución sin conectividad permanente.',
                dependencies: ['Validación de línea base Meses 1–6', 'Responsable MEAL independiente', 'Promotores capacitados en captura'],
                associatedRisks: ['Pérdida de datos por falta de conectividad', 'Confundir asistencia con adopción', 'Sesgos al levantar encuestas'],
                applicableShockTypes: ['crisis_operativa', 'crisis_integridad', 'crisis_climatica'],
                contingencyMechanisms: ['Captura offline y respaldos físicos', 'Auditorías de datos y triangulación comunitaria'],
              })
            }
            className="mt-2 px-3 py-1.5 bg-[#E89B38] text-white text-xs font-semibold rounded flex items-center justify-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" /> Probar resiliencia del MEAL
          </button>
        </div>
      </div>

      {/* Tarjetas gauge MEAL: linea base 2026 frente a meta */}
      <div aria-hidden="true" className="h-3 rounded-full opacity-80" style={{ backgroundImage: 'radial-gradient(circle at 6px 50%, #2E6B45 3px, transparent 4px), radial-gradient(circle at 18px 50%, #A8C686 3px, transparent 4px)', backgroundSize: '24px 12px' }} />
      <section id="poa-seguimiento" className="scroll-mt-24">
        <div className="text-[11px] font-mono uppercase text-[#2E6B45]">MEAL · Linea base 2026 a meta</div>
        <h3 className="text-lg font-extrabold tracking-tight text-[#183D2B] mt-0.5">Gauges MEAL: de la linea base a la meta</h3>
        <p className="text-xs text-[#5A655E] mt-1">
          <DetailFold title="Cómo leer los gauges MEAL" subtitle="Línea base 2026 frente a la meta aprobada · Las líneas base no cambian · Toca para leer el detalle" kicker="1.1 → 1.43 t/ha · HDDS 3.2 → 4.0">Los gauges muestran la linea base 2026 frente a la meta aprobada. Las lineas base no cambian; el avance se medira a partir de 2027, cuando inicia la ejecucion.</DetailFold>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-3">
          <Gauge label="Rendimiento de maiz" value={1.1} min={1.1} max={1.43} target={1.43} unit="t/ha" note="Meta ABP 2" />
          <Gauge label="Diversidad de dieta (HDDS)" value={3.2} min={3.2} max={4.0} target={4.0} unit="puntos" note="Meta aprobada: HDDS 4.0" targetLabel="4.0" />
          <Gauge label="Bancos de semillas" value={0} min={0} max={30} target={30} unit="bancos" />
          <Gauge label="Promotores formados" value={0} min={0} max={60} target={60} unit="promotores" />
          <Gauge label="Reserva alimentaria" value={0} min={0} max={3} target={3} unit="meses" />
        </div>
      </section>

      {/* Lista de Indicadores */}
      <div className="space-y-3">
        {filtered.map((ind) => (
          <div key={ind.id} className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] rounded-2xl shadow-sm p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#EAE4D3]">
              <div>
                <div className="text-[11px] font-mono font-semibold text-[#2E6B45]">
                  {ind.code} · {ind.domain} · Objetivo {ind.linkedObjectiveId.toUpperCase()} · {ind.provenance.pageRef}
                </div>
                <h3 className="text-lg font-extrabold tracking-tight text-[#183D2B] mt-0.5">{ind.name}</h3>
                <p className="text-xs text-[#5A655E] mt-0.5">{ind.definition}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateIndicator(ind.id, { baselineValidated: !ind.baselineValidated })}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded border flex items-center gap-1 ${
                    ind.baselineValidated
                      ? 'bg-[#EDF5EE] border-[#2E6B45] text-[#2E6B45]'
                      : 'bg-[#FFF9ED] border-[#E89B38] text-[#9C6114]'
                  }`}
                >
                  {ind.baselineValidated ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                  {ind.baselineValidated ? 'Línea base validada' : 'Validar línea base'}
                </button>
                <select
                  value={ind.status}
                  onChange={(e) => updateIndicator(ind.id, { status: e.target.value as typeof ind.status })}
                  className={`text-[11px] font-semibold border rounded px-2 py-1 ${
                    ind.status === 'Alerta temprana'
                      ? 'border-[#C94C4C] text-[#C94C4C] bg-[#FFF4F4]'
                      : 'border-[#D8D3C4] text-[#183D2B] bg-white'
                  }`}
                >
                  <option value="Pendiente línea base">Pendiente línea base</option>
                  <option value="En seguimiento">En seguimiento</option>
                  <option value="Alerta temprana">Alerta temprana</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 text-xs">
              <div className="bg-[#FBF9F4] p-2.5 rounded">
                <div className="text-[10px] font-mono uppercase text-[#5A655E]">Fórmula y unidad</div>
                <div className="font-medium text-[#183D2B] mt-0.5">{ind.formula}</div>
                <div className="text-[11px] text-[#5A655E]">Unidad: {ind.unit} · Frecuencia: {ind.frequency}</div>
              </div>
              <div className="bg-[#FBF9F4] p-2.5 rounded">
                <div className="text-[10px] font-mono uppercase text-[#5A655E]">Línea base 2026</div>
                <div className="font-semibold text-[#9C6114] mt-0.5">{ind.baselineValue}</div>
              </div>
              <div className="bg-[#FBF9F4] p-2.5 rounded">
                <div className="text-[10px] font-mono uppercase text-[#5A655E]">Meta (sujeta a validación)</div>
                <div className="font-medium text-[#2E6B45] mt-0.5">{ind.targetValue}</div>
              </div>
              <div className="bg-[#FBF9F4] p-2.5 rounded">
                <div className="text-[10px] font-mono uppercase text-[#5A655E]">Resultado observado actual</div>
                <input
                  type="text"
                  value={ind.observedResult}
                  onChange={(e) => updateIndicator(ind.id, { observedResult: e.target.value })}
                  className="w-full border border-[#D8D3C4] rounded px-2 py-1 text-xs mt-0.5 bg-white font-mono"
                />
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-[#EAE4D3] flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="text-[#333B37]">
                <strong className="text-[#C94C4C]">Regla de alerta temprana:</strong> {ind.earlyWarningRule}{' '}
                <span className="text-[#5A655E]">· Limitación: {ind.limitations}</span>
              </div>
              <button
                type="button"
                onClick={() => openProvenance(`${ind.code} · ${ind.name}`, ind.provenance)}
                className="text-[#2E6B45] font-semibold hover:underline flex items-center gap-1 shrink-0"
              >
                <BookOpen className="w-3 h-3" /> Origen
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
