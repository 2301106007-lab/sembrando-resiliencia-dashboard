import React, { useState } from 'react';
import { ClipboardCheck, AlertTriangle, CheckCircle2, HelpCircle, Camera, GitCompare } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { getResilienceCategory } from '../../engine/stressEngine';
import { SectionArt } from '../SectionArt';

const SeedDivider = () => (
  <div aria-hidden="true" className="flex items-center gap-3 py-0.5">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#A8C686] to-[#2E6B45]/60" />
    <svg width="132" height="20" viewBox="0 0 132 20" fill="none" className="shrink-0">
      <ellipse cx="10" cy="14" rx="5" ry="3.2" fill="#C9A227" transform="rotate(-18 10 14)" />
      <path d="M32 17v-7M32 10c-4 0-6-2.4-6.4-6C29.4 4.4 31.6 6.6 32 10Zm0 0c.4-3.4 2.6-5.6 6.4-6-.4 3.6-2.4 6-6.4 6Z" stroke="#2E6B45" strokeWidth="1.8" strokeLinecap="round" fill="#A8C686" />
      <ellipse cx="54" cy="14" rx="5" ry="3.2" fill="#2E6B45" transform="rotate(16 54 14)" />
      <path d="M66 3c3.2 3.6 4.8 6 4.8 8.2a4.8 4.8 0 1 1-9.6 0C61.2 9 62.8 6.6 66 3Z" fill="#3B82C4" />
      <ellipse cx="86" cy="14" rx="5" ry="3.2" fill="#C9A227" transform="rotate(-16 86 14)" />
      <path d="M104 17v-7M104 10c-4 0-6-2.4-6.4-6 3.8.4 6 2.6 6.4 6Zm0 0c.4-3.4 2.6-5.6 6.4-6-.4 3.6-2.4 6-6.4 6Z" stroke="#2E6B45" strokeWidth="1.8" strokeLinecap="round" fill="#A8C686" />
      <ellipse cx="124" cy="14" rx="5" ry="3.2" fill="#2E6B45" transform="rotate(18 124 14)" />
    </svg>
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#A8C686] to-[#2E6B45]/60" />
  </div>
);

export const AuditComparisonView: React.FC = () => {
  const {
    auditFindings,
    baselineDimensions,
    overallResilienceScore,
    lastSimulation,
    snapshots,
    createSnapshot,
    totalBudgetMxn,
    activities,
    risks,
  } = useInstitutional();

  const [categoryFilter, setCategoryFilter] = useState<'Todos' | 'Falla crítica' | 'Debilidad' | 'Fortaleza'>('Todos');
  const [snapLabel, setSnapLabel] = useState('');
  const [snapNotes, setSnapNotes] = useState('');
  const [compareSnapId, setCompareSnapId] = useState<string>(snapshots[0]?.id ?? 'snap-original');

  const filteredFindings = auditFindings.filter(
    (f) => categoryFilter === 'Todos' || f.category === categoryFilter
  );

  const selectedBaselineSnap = snapshots.find((s) => s.id === compareSnapId) ?? snapshots[0];
  const currentScore = lastSimulation ? lastSimulation.overallAfter : overallResilienceScore;
  const currentCriticalRisks = risks.filter((r) => r.priority === 'Crítica').length;

  const handleSaveSnapshot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!snapLabel.trim()) return;
    createSnapshot(snapLabel.trim(), snapNotes.trim() || 'Instantánea operativa capturada desde módulo de Auditoría.');
    setSnapLabel('');
    setSnapNotes('');
  };

  return (
    <div className="space-y-6">
      <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-[#2E6B45]/30 shadow-sm">
        <SectionArt variant="documento" className="h-24 w-full" />
      </div>
      <div className="bg-gradient-to-br from-white via-[#FBF9F4] to-[#EDF5EE] border border-[#D8D3C4] border-t-4 border-t-[#183D2B] rounded-2xl shadow-sm p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase text-[#2E6B45]">Evaluación Externa Automatizada · 11 Ejes Institucionales</div>
          <h2 className="text-xl lg:text-2xl font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2.5 mt-0.5">
            <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#183D2B] text-[#A8C686] ring-2 ring-[#A8C686]/60 shadow-sm"><ClipboardCheck className="w-5 h-5" /></span>
            Auditoría de Coherencia, Evaluación de Resiliencia y Comparador Antes / Después
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['Todos', 'Falla crítica', 'Debilidad', 'Fortaleza'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategoryFilter(c)}
              className={`px-3 py-1.5 text-xs font-semibold rounded border ${
                categoryFilter === c ? 'bg-[#183D2B] text-white border-[#183D2B]' : 'bg-[#F5F2E8] border-[#D8D3C4]'
              }`}
            >
              {c} ({c === 'Todos' ? auditFindings.length : auditFindings.filter((f) => f.category === c).length})
            </button>
          ))}
        </div>
      </div>

      {/* Calificación Explicable en 5 Dimensiones */}
      <div className="bg-white border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-2xl shadow-sm p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base lg:text-lg font-extrabold tracking-tight text-[#183D2B]">Índice Explicable de Resiliencia Institucional (0–100)</h3>
            <p className="text-xs text-[#5A655E]">
              Escala operativa transparente: 90–100 Muy alta · 75–89 Alta · 60–74 Moderada · 40–59 Vulnerabilidad elevada · 0–39 Crítica.
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-extrabold font-mono text-[#183D2B] tabular-nums">{overallResilienceScore}/100</div>
            <div className="text-xs font-semibold text-[#2E6B45]">{getResilienceCategory(overallResilienceScore)}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {baselineDimensions.map((dim) => (
            <div key={dim.id} className="bg-gradient-to-b from-[#FBF9F4] to-[#EDF5EE] border border-[#EAE4D3] border-t-4 border-t-[#A8C686] rounded-xl p-3.5 text-xs space-y-1.5 shadow-sm">
              <div className="font-bold text-[#183D2B]">{dim.name}</div>
              <div className="text-xl font-bold font-mono text-[#2E6B45] tabular-nums">{dim.beforeScore}/100</div>
              <p className="text-[11px] text-[#333B37] leading-snug">{dim.explanation}</p>
              <div className="text-[10px] font-mono text-[#5A655E] pt-1 border-t border-[#EAE4D3]">{dim.documentaryEvidence}</div>
            </div>
          ))}
        </div>
      </div>

      <SeedDivider />
      {/* Comparador Antes vs Después + Control de Versiones */}
      <div className="bg-white border border-[#D8D3C4] border-t-4 border-t-[#3B82C4] rounded-2xl shadow-sm p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base lg:text-lg font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2">
            <GitCompare className="w-4 h-4 text-[#2E6B45]" />
            Comparación Antes vs. Después y Versionado ({snapshots.length} versiones)
          </h3>
          <select
            value={compareSnapId}
            onChange={(e) => setCompareSnapId(e.target.value)}
            className="text-xs border border-[#D8D3C4] rounded px-2.5 py-1.5 bg-[#FBF9F4]"
          >
            {snapshots.map((s) => (
              <option key={s.id} value={s.id}>
                Comparar contra: {s.label}
              </option>
            ))}
          </select>
        </div>

        {selectedBaselineSnap && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div className="bg-gradient-to-b from-[#F5F2E8] to-white border border-[#EAE4D3] border-t-4 border-t-[#A8C686] p-3.5 rounded-xl shadow-sm">
              <div className="text-[11px] text-[#5A655E]">Índice de Resiliencia</div>
              <div className="font-mono font-bold text-base mt-1">
                {selectedBaselineSnap.resilienceScore} → {currentScore} pts{' '}
                <span className={currentScore - selectedBaselineSnap.resilienceScore < 0 ? 'text-[#C94C4C]' : 'text-[#2E6B45]'}>
                  ({currentScore - selectedBaselineSnap.resilienceScore >= 0 ? '+' : ''}
                  {currentScore - selectedBaselineSnap.resilienceScore})
                </span>
              </div>
            </div>
            <div className="bg-gradient-to-b from-[#F5F2E8] to-white border border-[#EAE4D3] border-t-4 border-t-[#A8C686] p-3.5 rounded-xl shadow-sm">
              <div className="text-[11px] text-[#5A655E]">Presupuesto Trienal Activo</div>
              <div className="font-mono font-bold text-base mt-1">
                ${(selectedBaselineSnap.totalBudgetMxn / 1e6).toFixed(2)}M → ${(totalBudgetMxn / 1e6).toFixed(2)}M
              </div>
            </div>
            <div className="bg-gradient-to-b from-[#F5F2E8] to-white border border-[#EAE4D3] border-t-4 border-t-[#A8C686] p-3.5 rounded-xl shadow-sm">
              <div className="text-[11px] text-[#5A655E]">Actividades POA</div>
              <div className="font-mono font-bold text-base mt-1">
                {selectedBaselineSnap.activeActivitiesCount} → {activities.length} paquetes
              </div>
            </div>
            <div className="bg-gradient-to-b from-[#F5F2E8] to-white border border-[#EAE4D3] border-t-4 border-t-[#A8C686] p-3.5 rounded-xl shadow-sm">
              <div className="text-[11px] text-[#5A655E]">Riesgos Críticos</div>
              <div className="font-mono font-bold text-base mt-1">
                {selectedBaselineSnap.criticalRisksCount} → {currentCriticalRisks}
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSaveSnapshot} className="bg-[#FBF9F4] p-3.5 rounded flex flex-wrap items-end gap-3 text-xs">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[11px] font-medium text-[#5A655E] mb-1">Guardar nueva versión / escenario</label>
            <input
              type="text"
              value={snapLabel}
              onChange={(e) => setSnapLabel(e.target.value)}
              placeholder="Ej. v1.1 · Presupuesto conciliado $8.25M"
              className="w-full border border-[#D8D3C4] rounded px-2.5 py-1.5 bg-white"
            />
          </div>
          <div className="flex-1 min-w-[220px]">
            <label className="block text-[11px] font-medium text-[#5A655E] mb-1">Notas de cambio</label>
            <input
              type="text"
              value={snapNotes}
              onChange={(e) => setSnapNotes(e.target.value)}
              placeholder="Resumen de ajustes realizados..."
              className="w-full border border-[#D8D3C4] rounded px-2.5 py-1.5 bg-white"
            />
          </div>
          <button type="submit" className="px-4 py-1.5 bg-[#183D2B] hover:bg-[#2E6B45] text-white font-semibold rounded flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5" /> Guardar versión
          </button>
        </form>
      </div>

      <SeedDivider />
      {/* Hallazgos detallados de Auditoría */}
      <div className="space-y-3">
        {filteredFindings.map((f) => (
          <div key={f.id} className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-l-4 border-l-[#2E6B45] rounded-2xl shadow-sm p-5 text-xs space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                {f.category === 'Falla crítica' ? (
                  <AlertTriangle className="w-4 h-4 text-[#C94C4C]" />
                ) : f.category === 'Debilidad' ? (
                  <HelpCircle className="w-4 h-4 text-[#E89B38]" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-[#2E6B45]" />
                )}
                <span className="text-[#183D2B]">{f.title}</span>
              </div>
              <span className="font-mono text-[11px] text-[#5A655E]">
                {f.category} · {f.axis} · Prioridad: <strong>{f.priority}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#FBF9F4] p-3 rounded">
              <div>
                <div className="font-semibold text-[#5A655E] mb-0.5">Evidencia documental</div>
                <p className="text-[#333B37]">{f.evidence}</p>
              </div>
              <div>
                <div className="font-semibold text-[#C94C4C] mb-0.5">Consecuencia operativa</div>
                <p className="text-[#333B37]">{f.consequence}</p>
              </div>
              <div>
                <div className="font-semibold text-[#2E6B45] mb-0.5">Acción correctiva recomendada</div>
                <p className="text-[#333B37]">{f.recommendation}</p>
              </div>
            </div>

            <div className="text-[11px] font-mono text-[#5A655E]">
              Componente afectado: {f.affectedComponent} · Fuente: {f.sourceDocument}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
