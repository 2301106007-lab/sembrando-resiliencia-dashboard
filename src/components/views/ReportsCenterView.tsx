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
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5">
        <div className="text-[11px] font-mono uppercase text-[#2E6B45]">Exportación Multi-Formato · Trazabilidad Completa</div>
        <h2 className="text-lg font-bold text-[#183D2B] flex items-center gap-2 mt-0.5">
          <FileDown className="w-5 h-5 text-[#2E6B45]" />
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {REPORT_CATALOG.map((rep) => (
          <div key={rep.id} className="bg-white border border-[#D8D3C4] rounded-lg p-4 flex flex-col justify-between space-y-4">
            <div>
              <div className="text-[11px] font-mono font-semibold text-[#2E6B45]">Informe #{String(rep.number).padStart(2, '0')}</div>
              <h3 className="text-sm font-bold text-[#183D2B] mt-0.5">{rep.title}</h3>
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
