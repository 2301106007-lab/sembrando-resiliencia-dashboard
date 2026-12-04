import React from 'react';
import { X, FileText, BookOpen, AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react';
import { useInstitutional } from '../context/InstitutionalContext';

export const ProvenanceDrawer: React.FC = () => {
  const { provenanceTarget, closeProvenance } = useInstitutional();

  if (!provenanceTarget) return null;

  const { title, provenance } = provenanceTarget;

  const getStatusIcon = () => {
    switch (provenance.validationStatus) {
      case 'Documentado y validado':
        return <CheckCircle2 className="w-4 h-4 text-[#2E6B45]" />;
      case 'Discrepancia detectada':
        return <AlertTriangle className="w-4 h-4 text-[#C94C4C]" />;
      default:
        return <HelpCircle className="w-4 h-4 text-[#E89B38]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-[#D8D3C4] flex flex-col">
        <div className="px-6 py-4 bg-[#183D2B] text-white flex items-center justify-between">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#A8C686]">
              Trazabilidad Documental Verificable
            </div>
            <h3 className="text-base font-bold mt-0.5">{title}</h3>
          </div>
          <button
            type="button"
            onClick={closeProvenance}
            className="p-1.5 rounded hover:bg-white/10 text-white"
            aria-label="Cerrar panel de trazabilidad"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-sm text-[#333B37]">
          <div className="bg-[#F5F2E8] rounded-md p-4 space-y-3">
            <div className="text-xs font-semibold text-[#183D2B] uppercase tracking-wide">
              Cadena de Origen
            </div>
            <div className="text-xs font-mono text-[#333B37] leading-relaxed">
              {provenance.abp} → {provenance.moduleName} → {provenance.deliverableCode} → {provenance.pageRef}
            </div>
          </div>

          <dl className="divide-y divide-[#EAE4D3]">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-xs font-medium text-[#5A655E] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Documento de origen
              </dt>
              <dd className="text-xs font-mono text-right font-semibold text-[#183D2B] break-all">
                {provenance.documentOrigin}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-xs font-medium text-[#5A655E]">ABP / Fuente</dt>
              <dd className="text-xs font-semibold text-right">{provenance.abp}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-xs font-medium text-[#5A655E]">Módulo o sección</dt>
              <dd className="text-xs text-right">{provenance.moduleName}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-xs font-medium text-[#5A655E]">Entregable / Código</dt>
              <dd className="text-xs font-semibold text-right">{provenance.deliverableCode}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-xs font-medium text-[#5A655E]">Ubicación exacta</dt>
              <dd className="text-xs font-mono text-right">{provenance.pageRef}</dd>
            </div>
            <div className="py-3 flex justify-between items-center gap-4">
              <dt className="text-xs font-medium text-[#5A655E]">Estado de validación</dt>
              <dd className="text-xs font-semibold flex items-center gap-1.5">
                {getStatusIcon()}
                <span>{provenance.validationStatus}</span>
              </dd>
            </div>
          </dl>

          {provenance.notes && (
            <div className="bg-[#FFF9ED] border border-[#E89B38]/50 rounded-md p-3.5 text-xs text-[#333B37]">
              <div className="font-semibold text-[#9C6114] mb-1">Nota de auditoría y trazabilidad</div>
              <p>{provenance.notes}</p>
            </div>
          )}

          <div className="pt-3 border-t border-[#EAE4D3] text-xs text-[#5A655E] flex items-start gap-2">
            <BookOpen className="w-4 h-4 text-[#2E6B45] shrink-0 mt-0.5" />
            <span>
              Este registro proviene directamente de los documentos fuente cargados para Sembrando Resiliencia A.C. y no sustituye las validaciones de campo ni los acuerdos comunitarios.
            </span>
          </div>
        </div>

        <div className="px-6 py-3 bg-[#F5F2E8] border-t border-[#D8D3C4] flex justify-end">
          <button
            type="button"
            onClick={closeProvenance}
            className="px-4 py-2 text-xs font-semibold bg-[#183D2B] text-white rounded hover:bg-[#2E6B45]"
          >
            Cerrar trazabilidad
          </button>
        </div>
      </div>
    </div>
  );
};
