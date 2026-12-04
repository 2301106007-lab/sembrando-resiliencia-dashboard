import React, { useState } from 'react';
import { Settings, Database, Upload, Download, RotateCcw, Plus, CheckCircle2, AlertTriangle, Cloud } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { Abp1Deliverable } from '../../types/institutional';

export const SettingsDataView: React.FC = () => {
  const {
    deliverables,
    addCustomDeliverable,
    exportFullConfigJson,
    importFullConfigJson,
    restoreDefaults,
    saveStatusMessage,
    modLogs,
  } = useInstitutional();

  // Nuevo entregable / ABP 3
  const [newTitle, setNewTitle] = useState('');
  const [newAbpSource, setNewAbpSource] = useState('ABP 3 (Nuevo documento)');
  const [newModulo, setNewModulo] = useState<Abp1Deliverable['modulo']>('Módulo III. Teoría de Cambio y Marco');
  const [newDesc, setNewDesc] = useState('');
  const [newStatusMsg, setNewStatusMsg] = useState('');

  // Importación JSON & Confirmación de restaurar
  const [jsonInput, setJsonInput] = useState('');
  const [importFeedback, setImportFeedback] = useState('');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const cloudflareUrl = import.meta.env.VITE_CLOUDFLARE_API_URL as string | undefined;

  const handleAddDeliverable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;
    const nextNum = deliverables.length + 1;
    addCustomDeliverable({
      id: `custom-e-${Date.now()}`,
      number: nextNum,
      title: newTitle.trim(),
      modulo: newModulo,
      tema: newAbpSource,
      territorio: 'Oaxaca y Chiapas',
      tipoEvidencia: 'Diseño metodológico',
      riskLevel: 'Medio',
      description: newDesc.trim(),
      problemAddressed: 'Incorporado desde módulo de expansión documental (ABP 3 / actualización).',
      dataAndEvidence: [newDesc.trim()],
      methodology: 'Carga incremental trazable desde Configuración y Datos.',
      relatedActors: ['Sembrando Resiliencia A.C.'],
      expectedResults: ['Integrado al catálogo institucional de entregables.'],
      indicators: ['Seguimiento en sistema MEAL'],
      sources: [newAbpSource],
      criticalAssumptions: ['Validado por Coordinación y MEAL'],
      associatedRisks: ['Pendiente validación de campo'],
      vulnerabilities: [],
      relatedDeliverables: [],
      provenance: {
        documentOrigin: newAbpSource,
        abp: 'ABP 2',
        moduleName: newModulo,
        deliverableCode: `Entregable ${nextNum}`,
        pageRef: 'Carga operativa en sesión',
        validationStatus: 'Documentado — pendiente validación de campo',
      },
    });
    setNewTitle('');
    setNewDesc('');
    setNewStatusMsg(`Entregable #${nextNum} agregado al catálogo institucional.`);
  };

  const handleDownloadBackup = () => {
    const raw = exportFullConfigJson();
    const blob = new Blob([raw], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Sembrando_Resiliencia_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJson = () => {
    const res = importFullConfigJson(jsonInput);
    if (res.ok) {
      setImportFeedback('Configuración y datos importados correctamente.');
      setJsonInput('');
    } else {
      setImportFeedback(res.error ?? 'Error al importar JSON.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5">
        <div className="text-[11px] font-mono uppercase text-[#2E6B45]">Persistencia Local, Expansión (ABP 3+) y Arquitectura Cloudflare</div>
        <h2 className="text-lg font-bold text-[#183D2B] flex items-center gap-2 mt-0.5">
          <Settings className="w-5 h-5 text-[#2E6B45]" />
          Configuración del Sistema, Carga de Nuevos Documentos y Respaldos
        </h2>
      </div>

      {/* Estado de Persistencia y Cloudflare */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 space-y-3 text-xs">
          <h3 className="text-sm font-bold text-[#183D2B] flex items-center gap-2">
            <Database className="w-4 h-4 text-[#2E6B45]" /> Estado de Almacenamiento
          </h3>
          <div className="bg-[#F5F2E8] p-3.5 rounded space-y-1.5">
            <div>
              <strong>Modo activo:</strong> <span className="font-mono text-[#2E6B45]">{saveStatusMessage}</span>
            </div>
            <div>
              <strong>API Cloudflare Worker / D1:</strong>{' '}
              <span className="font-mono">{cloudflareUrl ? cloudflareUrl : 'No configurada (operación 100% local en navegador)'}</span>
            </div>
          </div>
          <p className="text-[#5A655E]">
            El proyecto incluye los artefactos listos para despliegue en Cloudflare Pages + Workers + D1 (SQL) + R2 (almacenamiento de PDFs y reportes) sin credenciales quemadas en código.
          </p>
          <div className="bg-[#FBF9F4] p-3 rounded text-[11px] text-[#333B37] flex items-start gap-2">
            <Cloud className="w-4 h-4 text-[#2E6B45] shrink-0 mt-0.5" />
            <span>
              Endpoints Worker incluidos: <code className="font-mono">/api/health</code>, <code className="font-mono">/api/state</code> (D1) y <code className="font-mono">/api/reports</code> (R2), respaldados por migración SQL inicial en <code className="font-mono">cloudflare/d1/schema.sql</code>.
            </span>
          </div>
        </div>

        {/* Exportar / Importar / Restaurar */}
        <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 space-y-3 text-xs">
          <h3 className="text-sm font-bold text-[#183D2B]">Respaldo JSON y Restauración a Datos Originales</h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="px-3.5 py-2 bg-[#183D2B] hover:bg-[#2E6B45] text-white font-semibold rounded flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Exportar estado completo (.json)
            </button>
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="px-3.5 py-2 bg-[#FFF4F4] hover:bg-[#C94C4C] hover:text-white border border-[#C94C4C]/40 text-[#C94C4C] font-semibold rounded flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Restaurar datos originales (ABP 1 + ABP 2)
            </button>
          </div>

          {confirmResetOpen && (
            <div className="bg-[#FFF4F4] border border-[#C94C4C] rounded p-3 space-y-2">
              <div className="font-bold text-[#C94C4C] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> ¿Confirmar restauración completa?
              </div>
              <p>Se borrarán las ediciones en sesión, instantáneas nuevas y registros locales, restaurando exactamente el estado documental inicial.</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    restoreDefaults();
                    setConfirmResetOpen(false);
                  }}
                  className="px-3 py-1 bg-[#C94C4C] text-white font-semibold rounded"
                >
                  Sí, restaurar ahora
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(false)}
                  className="px-3 py-1 bg-white border border-[#D8D3C4] rounded"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-[#EAE4D3] space-y-2">
            <label className="block font-semibold text-[#183D2B]">Importar estado desde JSON</label>
            <textarea
              rows={3}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="Pega aquí el contenido de un respaldo .json exportado..."
              className="w-full border border-[#D8D3C4] rounded p-2 font-mono text-[11px] bg-[#FBF9F4]"
            />
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={handleImportJson}
                className="px-3 py-1.5 bg-[#2E6B45] text-white font-semibold rounded flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" /> Importar JSON
              </button>
              {importFeedback && <span className="text-[11px] font-semibold text-[#183D2B]">{importFeedback}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Formulario para agregar nuevo ABP / Entregable */}
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 text-xs">
        <h3 className="text-sm font-bold text-[#183D2B] mb-1">Incorporar Nuevo Entregable o Documento (ABP 3 / Actualizaciones)</h3>
        <p className="text-[#5A655E] mb-4">
          Permite escalar el sistema añadiendo nuevos entregables sin alterar la integridad de los 24 entregables base del ABP 1 ni el plan ABP 2.
        </p>

        {newStatusMsg && (
          <div className="mb-3 bg-[#EDF5EE] text-[#2E6B45] px-3 py-2 rounded flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4" /> {newStatusMsg}
          </div>
        )}

        <form onSubmit={handleAddDeliverable} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block font-medium text-[#5A655E] mb-1">Título del nuevo entregable</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Ej. Diagnóstico estatal Chiapas (contrapartes)"
              className="w-full border border-[#D8D3C4] rounded px-2.5 py-2 bg-[#FBF9F4]"
            />
          </div>
          <div>
            <label className="block font-medium text-[#5A655E] mb-1">Documento / ABP de origen</label>
            <input
              type="text"
              value={newAbpSource}
              onChange={(e) => setNewAbpSource(e.target.value)}
              className="w-full border border-[#D8D3C4] rounded px-2.5 py-2 bg-[#FBF9F4]"
            />
          </div>
          <div>
            <label className="block font-medium text-[#5A655E] mb-1">Módulo asociado</label>
            <select
              value={newModulo}
              onChange={(e) => setNewModulo(e.target.value as Abp1Deliverable['modulo'])}
              className="w-full border border-[#D8D3C4] rounded px-2.5 py-2 bg-white"
            >
              <option value="Módulo I. Identificación y Diagnóstico">Módulo I. Identificación y Diagnóstico</option>
              <option value="Módulo II. Ecosistema de Actores">Módulo II. Ecosistema de Actores</option>
              <option value="Módulo III. Teoría de Cambio y Marco">Módulo III. Teoría de Cambio y Marco</option>
            </select>
          </div>
          <div className="md:col-span-3">
            <label className="block font-medium text-[#5A655E] mb-1">Descripción y evidencia documental</label>
            <textarea
              rows={2}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Resumen analítico, hallazgos y fuente verificable..."
              className="w-full border border-[#D8D3C4] rounded px-2.5 py-2 bg-[#FBF9F4]"
            />
          </div>
          <div className="md:col-span-3 flex justify-end">
            <button type="submit" className="px-4 py-2 bg-[#183D2B] hover:bg-[#2E6B45] text-white font-semibold rounded flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Incorporar al catálogo ({deliverables.length} actuales)
            </button>
          </div>
        </form>
      </div>

      {/* Bitácora completa */}
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 text-xs">
        <h3 className="text-sm font-bold text-[#183D2B] mb-2">Historial Reciente de Operaciones ({modLogs.length})</h3>
        <div className="divide-y divide-[#EAE4D3] max-h-48 overflow-y-auto">
          {modLogs.map((l) => (
            <div key={l.id} className="py-1.5 flex justify-between gap-2">
              <span><strong>{l.module}</strong>: {l.description}</span>
              <span className="font-mono text-[#5A655E]">{l.timestamp.slice(0, 19).replace('T', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
