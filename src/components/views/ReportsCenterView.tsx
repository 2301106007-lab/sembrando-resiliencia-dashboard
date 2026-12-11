import React, { useState } from 'react';
import { FileDown, FileSpreadsheet, FileText, FileJson, CheckCircle2 } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import {
  downloadCsvReport,
  downloadExcelReport,
  downloadJsonReport,
  downloadPdfReport,
  REPORT_CATALOG,
  ReportDataBundle,
  ReportTypeId,
} from '../../utils/exportReports';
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

export const ReportsCenterView: React.FC = () => {
  const {
    budgetMode,
    deliverables,
    objectives,
    activities,
    budgetItems,
    donors,
    raciRows,
    indicators,
    risks,
    baselineDimensions,
    auditFindings,
    lastSimulation,
    snapshots,
  } = useInstitutional();

  const [lastExportMsg, setLastExportMsg] = useState<string>('');

  const bundle: ReportDataBundle = {
    versionLabel: snapshots[0]?.label ?? 'v1.0',
    budgetMode,
    deliverables,
    objectives,
    activities,
    budgetItems,
    donors,
    raciRows,
    indicators,
    risks,
    dimensions: lastSimulation ? lastSimulation.dimensions : baselineDimensions,
    auditFindings,
    lastSimulation,
  };

  const handleExport = (id: ReportTypeId, title: string, format: 'pdf' | 'xlsx' | 'csv' | 'json') => {
    if (format === 'pdf') downloadPdfReport(id, bundle);
    if (format === 'xlsx') downloadExcelReport(id, bundle);
    if (format === 'csv') downloadCsvReport(id, bundle);
    if (format === 'json') downloadJsonReport(id, bundle);
    setLastExportMsg(`Descargado "${title}" en formato ${format.toUpperCase()} con fecha, versión, fuentes y limitaciones.`);
  };

  return (
    <div className="space-y-6">
      <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-[#2E6B45]/30 shadow-sm">
        <SectionArt variant="grafico" className="h-24 w-full" />
      </div>
      <div className="bg-gradient-to-br from-white via-[#FBF9F4] to-[#EDF5EE] border border-[#D8D3C4] border-t-4 border-t-[#183D2B] rounded-2xl shadow-sm p-5">
        <div className="text-[11px] font-mono uppercase text-[#2E6B45]">Exportación Multi-Formato · Trazabilidad Completa</div>
        <h2 className="text-xl lg:text-2xl font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2.5 mt-0.5">
          <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#183D2B] text-[#A8C686] ring-2 ring-[#A8C686]/60 shadow-sm"><FileDown className="w-5 h-5" /></span>
          Centro de Reportes Descargables (12 Informes · PDF, Excel, CSV y JSON)
        </h2>
        <p className="text-xs text-[#5A655E] mt-1">
          Todos los informes incluyen fecha, versión activa, fuentes documentales (ABP 1 / ABP 2) y advertencia explícita sobre valores de línea base pendientes de validación.
        </p>

        {lastExportMsg && (
          <div className="mt-3 bg-[#EDF5EE] border border-[#2E6B45]/40 text-[#2E6B45] px-3 py-2 rounded text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{lastExportMsg}</span>
          </div>
        )}
      </div>

      <SeedDivider />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {REPORT_CATALOG.map((rep) => (
          <div key={rep.id} className="bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-2xl shadow-sm p-4 flex flex-col justify-between space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF5EE] border border-[#A8C686]/60 px-2 py-0.5 text-[11px] font-mono font-bold text-[#2E6B45]">Informe #{String(rep.number).padStart(2, '0')}</div>
              <h3 className="text-base font-extrabold tracking-tight text-[#183D2B] mt-0.5">{rep.title}</h3>
              <p className="text-xs text-[#5A655E] mt-1">{rep.scope}</p>
            </div>

            <div className="grid grid-cols-4 gap-1.5 pt-3 border-t border-[#EAE4D3]">
              <button
                type="button"
                onClick={() => handleExport(rep.id, rep.title, 'pdf')}
                className="px-2 py-1.5 bg-[#183D2B] hover:bg-[#2E6B45] text-white rounded text-[11px] font-semibold flex items-center justify-center gap-1"
                title="Descargar PDF"
              >
                <FileText className="w-3 h-3" /> PDF
              </button>
              <button
                type="button"
                onClick={() => handleExport(rep.id, rep.title, 'xlsx')}
                className="px-2 py-1.5 bg-[#2E6B45] hover:bg-[#183D2B] text-white rounded text-[11px] font-semibold flex items-center justify-center gap-1"
                title="Descargar Excel"
              >
                <FileSpreadsheet className="w-3 h-3" /> XLSX
              </button>
              <button
                type="button"
                onClick={() => handleExport(rep.id, rep.title, 'csv')}
                className="px-2 py-1.5 bg-[#F5F2E8] hover:bg-[#EAE4D3] border border-[#D8D3C4] text-[#183D2B] rounded text-[11px] font-semibold"
                title="Descargar CSV"
              >
                CSV
              </button>
              <button
                type="button"
                onClick={() => handleExport(rep.id, rep.title, 'json')}
                className="px-2 py-1.5 bg-[#F5F2E8] hover:bg-[#EAE4D3] border border-[#D8D3C4] text-[#183D2B] rounded text-[11px] font-semibold flex items-center justify-center gap-1"
                title="Descargar JSON"
              >
                <FileJson className="w-3 h-3" /> JSON
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
