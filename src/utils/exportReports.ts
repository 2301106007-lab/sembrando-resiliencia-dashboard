import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';
import {
  Abp1Deliverable,
  AuditFinding,
  BudgetLineItem,
  BudgetMode,
  DonorFundingRecord,
  InstitutionalRisk,
  MealIndicator,
  PoaActivity,
  RaciRow,
  ResilienceDimensionScore,
  SimulationResult,
  StrategicObjective,
} from '../types/institutional';

export type ReportTypeId =
  | 'ejecutivo'
  | 'diagnostico_ecosistema'
  | 'planeacion_estrategica'
  | 'poa'
  | 'presupuestario'
  | 'gobernanza'
  | 'meal'
  | 'riesgos'
  | 'estres_individual'
  | 'estres_multidimensional'
  | 'resiliencia'
  | 'recomendaciones';

export const REPORT_CATALOG: { id: ReportTypeId; number: number; title: string; scope: string }[] = [
  { id: 'ejecutivo', number: 1, title: 'Informe ejecutivo de la ONG', scope: 'Resumen integral ABP 1 + ABP 2, KPIs y brechas' },
  { id: 'diagnostico_ecosistema', number: 2, title: 'Informe de diagnóstico del ecosistema', scope: '24 entregables ABP 1, correcciones y actores' },
  { id: 'planeacion_estrategica', number: 3, title: 'Informe de planeación estratégica', scope: 'Identidad, Árbol de soluciones y OEE-1 a OEE-4' },
  { id: 'poa', number: 4, title: 'Informe de ejecución del POA', scope: 'Actividades Años 1–3, Gantt y productos verificables' },
  { id: 'presupuestario', number: 5, title: 'Informe presupuestario', scope: 'Presupuesto trienal, discrepancia $1M y procuración' },
  { id: 'gobernanza', number: 6, title: 'Informe de gobernanza', scope: 'Órganos, RACI, límites legales y sucesión' },
  { id: 'meal', number: 7, title: 'Informe MEAL', scope: '11 indicadores, línea base 2026 y alertas tempranas' },
  { id: 'riesgos', number: 8, title: 'Informe de riesgos', scope: 'PESTEL (ABP 1) + 7 riesgos institucionales (ABP 2)' },
  { id: 'estres_individual', number: 9, title: 'Informe de prueba de estrés individual', scope: 'Último componente o escenario individual evaluado' },
  { id: 'estres_multidimensional', number: 10, title: 'Informe de prueba de estrés multidimensional', scope: 'Simulación simultánea y efectos en cadena' },
  { id: 'resiliencia', number: 11, title: 'Informe de resiliencia institucional', scope: 'Calificación explicable 0–100 en 5 dimensiones' },
  { id: 'recomendaciones', number: 12, title: 'Informe de recomendaciones y acciones correctivas', scope: 'Auditoría externa: Fortalezas, Debilidades y Fallas Críticas' },
];

export interface ReportDataBundle {
  versionLabel: string;
  budgetMode: BudgetMode;
  deliverables: Abp1Deliverable[];
  objectives: StrategicObjective[];
  activities: PoaActivity[];
  budgetItems: BudgetLineItem[];
  donors: DonorFundingRecord[];
  raciRows: RaciRow[];
  indicators: MealIndicator[];
  risks: InstitutionalRisk[];
  dimensions: ResilienceDimensionScore[];
  auditFindings: AuditFinding[];
  lastSimulation: SimulationResult | null;
}

function buildReportPayload(type: ReportTypeId, bundle: ReportDataBundle) {
  const meta = REPORT_CATALOG.find((r) => r.id === type)!;
  const generatedAt = new Date().toISOString();

  let rows: Record<string, string | number>[] = [];
  let summaryLines: string[] = [];

  switch (type) {
    case 'ejecutivo':
      summaryLines = [
        `Organización: Sembrando Resiliencia A.C. (2026–2029) · Territorio: Oaxaca y Chiapas, México`,
        `Versión del modelo: ${bundle.versionLabel} · Modo presupuestario: ${
          bundle.budgetMode === 'propuesta_faa_11_2m'
            ? 'Propuesta Corregida FAA Subvención FAA (donante no divulgado — confidencial) ($11,204,600 · 24 meses)'
            : bundle.budgetMode === 'declarado_7_25m'
            ? 'Techo declarado ABP 2 ($7,250,000 Año 1)'
            : 'Suma de partidas ABP 2 ($8,250,000 Año 1)'
        }`,
        `Entregables ABP 1: ${bundle.deliverables.length} · Objetivos ABP 2: ${bundle.objectives.length} · Actividades POA: ${bundle.activities.length}`,
        `Hallazgos críticos de auditoría: ${bundle.auditFindings.filter((f) => f.category === 'Falla crítica').length}`,
      ];
      rows = bundle.dimensions.map((d) => ({
        Dimensión: d.name,
        Antes: d.beforeScore,
        Después: d.afterScore,
        Explicación: d.explanation,
        Fuente: d.documentaryEvidence,
      }));
      break;

    case 'diagnostico_ecosistema':
      summaryLines = [
        'Fuente: SEGUNDO_PARCIAL_ABP__CORREGIDO_01_6704c2d1.pdf (24 entregables).',
        'Nota metodológica: Oaxaca y Chiapas son territorio operativo nacional; Mesoamérica es marco de aprendizaje.',
      ];
      rows = bundle.deliverables.map((d) => ({
        Número: d.number,
        Módulo: d.modulo,
        Entregable: d.title,
        Territorio: d.territorio,
        Evidencia: d.tipoEvidencia,
        Riesgo: d.riskLevel,
        Validación: d.provenance.validationStatus,
        Fuentes: d.sources.join('; '),
      }));
      break;

    case 'planeacion_estrategica':
      summaryLines = ['Fuente: ABP_2_ONG_SEMBRANDO_RESILENCIA___1__a16a7b4e.pdf · Sección 1 y 2.'];
      rows = bundle.objectives.map((o) => ({
        Código: o.code,
        Tipo: o.type,
        Objetivo: o.title,
        Meta_al_cierre: o.targetAtClosure,
        Línea_base: o.baselineStatus,
        Presupuesto_MXN: o.linkedBudgetMxn,
        Responsable: o.responsible,
        Estado: o.status,
      }));
      break;

    case 'poa':
      summaryLines = ['Plan Operativo Anual 2026–2029 (Años 1, 2 y 3) con productos verificables y dependencias.'];
      rows = bundle.activities.map((a) => ({
        Año: a.year,
        Periodo: a.period,
        Actividad: a.name,
        Producto_verificable: a.verifiableProduct,
        Dependencia: a.mainDependency,
        Responsable: a.responsible,
        Presupuesto_MXN: a.budgetMxn,
        Estado: a.status,
        Crítica: a.isCritical ? 'Sí' : 'No',
      }));
      break;

    case 'presupuestario':
      summaryLines = [
        'Alerta ABP 2: las 6 partidas del Año 1 suman MXN $8,250,000 frente al total declarado de $7,250,000.',
        'Propuesta Técnica Subvención FAA (donante no divulgado — confidencial) (2027–2028, 24 meses): Solicitud FAA por MXN $11,204,600 ($9,394,250 directos sumados + $1,018,600 indirectos 10% Minimis = $10,412,850 suma directa; diferencia de fórmula $791,750).',
        'Donativos previos documentados (Sección 2.G): W.K. Kellogg ($208,500) y PPD México – PNUD/FMAM ($208,500). Filas marcadas DEMO son complementos potenciales.',
      ];
      rows = [
        ...bundle.budgetItems.map((b) => ({
          Año: `Año ${b.year}`,
          Partida_o_Fuente: b.category,
          Clasificación: b.costType,
          Monto_MXN: b.amountMxn,
          Notas: b.notes,
        })),
        ...bundle.donors.map((d) => ({
          Año: d.yearScope,
          Partida_o_Fuente: d.donorName,
          Clasificación: `${d.classification}${d.isDemoData ? ' (DATOS DEMOSTRATIVOS)' : ''}`,
          Monto_MXN: d.amountMxn,
          Notas: d.conditions,
        })),
      ];
      break;

    case 'gobernanza':
      summaryLines = [
        'Matriz RACI y separación de poderes: la RACI no sustituye estatutos, poderes notariales ni asambleas comunitarias.',
      ];
      rows = bundle.raciRows.map((r) => ({
        Proceso: r.processOrDecision,
        Consejo: r.consejo,
        Dirección: r.direccion,
        Administración: r.administracion,
        Coordinaciones: r.coordinaciones,
        Campo: r.equipoCampo,
        Comunidad: r.instanciaComunitaria,
        Riesgo_concentración: r.singlePointOfFailureRisk,
        Nota_legal: r.legalAuthorityNote,
      }));
      break;

    case 'meal':
      summaryLines = ['Tablero MEAL: 11 indicadores trazables. Las metas dependen de validar la línea base 2026 en Meses 1–6.'];
      rows = bundle.indicators.map((i) => ({
        Código: i.code,
        Indicador: i.name,
        Dominio: i.domain,
        Línea_base: i.baselineValue,
        Meta: i.targetValue,
        Observado: i.observedResult,
        Frecuencia: i.frequency,
        Estado: i.status,
        Alerta_temprana: i.earlyWarningRule,
      }));
      break;

    case 'riesgos':
      summaryLines = ['Registro de riesgos institucionales (ISO 31000 / ABP 2 Sección 4.6).'];
      rows = bundle.risks.map((r) => ({
        Categoría: r.category,
        Riesgo: r.title,
        Probabilidad: r.preliminaryProbability,
        Impacto: r.impact,
        Prioridad: r.priority,
        Responsable: r.owner,
        Controles: r.controlMeasures,
        Respuesta_crítica: r.criticalResponse,
      }));
      break;

    case 'estres_individual':
    case 'estres_multidimensional':
      if (bundle.lastSimulation) {
        const sim = bundle.lastSimulation;
        summaryLines = [
          `Escenario evaluado: ${sim.scenarioName}`,
          `Componente objetivo: ${sim.targetComponentLabel}`,
          `Resiliencia antes: ${sim.overallBefore}/100 (${sim.categoryBefore}) → Después: ${sim.overallAfter}/100 (${sim.categoryAfter})`,
          `Pérdida neta: -${sim.resilienceLoss} pts · Impacto presupuestario estimado: MXN $${sim.budgetImpactMxn.toLocaleString('es-MX')}`,
          `Dictamen operativo: ${sim.governanceVerdict}`,
        ];
        rows = sim.dimensions.map((d) => ({
          Dimensión: d.name,
          Antes: d.beforeScore,
          Después: d.afterScore,
          Variación: d.delta,
          Justificación: d.explanation,
        }));
      } else {
        summaryLines = ['No se ha ejecutado ninguna simulación todavía. Se exportan puntuaciones de línea base.'];
        rows = bundle.dimensions.map((d) => ({
          Dimensión: d.name,
          Puntuación: d.beforeScore,
          Explicación: d.explanation,
        }));
      }
      break;

    case 'resiliencia':
      summaryLines = [
        'Modelo operativo de 5 dimensiones (0–100) basado en la matriz de resiliencia del ABP 2.',
        'Escala operativa del dashboard (no corresponde a resultados históricos ejecutados).',
      ];
      rows = bundle.dimensions.map((d) => ({
        Dimensión: d.name,
        Puntaje_Base: d.beforeScore,
        Puntaje_Post_Simulación: d.afterScore,
        Delta: d.delta,
        Criterio_Verificable: d.explanation,
        Evidencia: d.documentaryEvidence,
      }));
      break;

    case 'recomendaciones':
      summaryLines = ['Evaluación de auditoría externa en 3 categorías: Fortalezas, Debilidades y Fallas Críticas.'];
      rows = bundle.auditFindings.map((f) => ({
        Categoría: f.category,
        Eje: f.axis,
        Hallazgo: f.title,
        Gravedad: f.severity,
        Prioridad: f.priority,
        Evidencia: f.evidence,
        Recomendación: f.recommendation,
        Fuente: f.sourceDocument,
      }));
      break;
  }

  return {
    meta,
    generatedAt,
    version: bundle.versionLabel,
    limitations:
      'Los valores de línea base 2026 (1.1 t/ha, 55% pérdidas, HDDS 3.2, 4.5 meses) y los donantes en pipeline requieren validación documental y financiera antes de comprometer metas definitivas.',
    sources: [
      'SEGUNDO_PARCIAL_ABP__CORREGIDO_01_6704c2d1.pdf (ABP 1 · 25 sep 2026)',
      'ABP_2_ONG_SEMBRANDO_RESILENCIA___1__a16a7b4e.pdf (ABP 2 · oct 2026)',
    ],
    summaryLines,
    rows,
  };
}

export function downloadJsonReport(type: ReportTypeId, bundle: ReportDataBundle) {
  const payload = buildReportPayload(type, bundle);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  triggerDownload(blob, `Sembrando_Resiliencia_${type}_${dateSlug()}.json`);
}

export function downloadCsvReport(type: ReportTypeId, bundle: ReportDataBundle) {
  const payload = buildReportPayload(type, bundle);
  const headers = payload.rows.length > 0 ? Object.keys(payload.rows[0]) : ['Nota'];
  const csvLines = [
    `# ${payload.meta.title}`,
    `# Fecha: ${payload.generatedAt} | Versión: ${payload.version}`,
    headers.map(escapeCsv).join(','),
    ...payload.rows.map((row) => headers.map((h) => escapeCsv(String(row[h] ?? ''))).join(',')),
  ];
  const blob = new Blob(['\uFEFF' + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, `Sembrando_Resiliencia_${type}_${dateSlug()}.csv`);
}

export function downloadExcelReport(type: ReportTypeId, bundle: ReportDataBundle) {
  const payload = buildReportPayload(type, bundle);
  const wb = XLSX.utils.book_new();
  const wsData = XLSX.utils.json_to_sheet(payload.rows);
  const wsMeta = XLSX.utils.aoa_to_sheet([
    ['SEMBRANDO RESILIENCIA A.C. — REPORTE INSTITUCIONAL'],
    ['Informe', payload.meta.title],
    ['Fecha de generación', payload.generatedAt],
    ['Versión', payload.version],
    ['Alcance', payload.meta.scope],
    ['Limitaciones', payload.limitations],
    ['Fuentes', payload.sources.join(' | ')],
    [],
    ['Resumen ejecutivo'],
    ...payload.summaryLines.map((line) => [line]),
  ]);
  XLSX.utils.book_append_sheet(wb, wsMeta, 'Ficha y Resumen');
  XLSX.utils.book_append_sheet(wb, wsData, 'Datos');
  XLSX.writeFile(wb, `Sembrando_Resiliencia_${type}_${dateSlug()}.xlsx`);
}

export function downloadPdfReport(type: ReportTypeId, bundle: ReportDataBundle) {
  const payload = buildReportPayload(type, bundle);
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const margin = 42;
  const maxWidth = 612 - margin * 2;
  let y = 48;

  doc.setFillColor(24, 61, 43); // #183D2B
  doc.rect(0, 0, 612, 74, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('SEMBRANDO RESILIENCIA A.C. | INTELIGENCIA INSTITUCIONAL', margin, 30);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(payload.meta.title, margin, 48);
  doc.setFontSize(8.5);
  doc.text(`Fecha: ${payload.generatedAt.slice(0, 10)}   |   Versión: ${payload.version}`, margin, 62);

  y = 98;
  doc.setTextColor(51, 59, 55);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('Resumen y contexto', margin, y);
  y += 14;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  for (const line of payload.summaryLines) {
    const wrapped = doc.splitTextToSize(`• ${line}`, maxWidth);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 12 + 3;
  }

  y += 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('Registros detallados', margin, y);
  y += 14;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  payload.rows.forEach((row, idx) => {
    const lineText = `${idx + 1}. ` + Object.entries(row).map(([k, v]) => `${k}: ${v}`).join(' · ');
    const wrapped = doc.splitTextToSize(lineText, maxWidth);
    if (y + wrapped.length * 11 > 730) {
      doc.addPage();
      y = 48;
    }
    doc.text(wrapped, margin, y);
    y += wrapped.length * 11 + 5;
  });

  if (y + 60 > 740) {
    doc.addPage();
    y = 48;
  }
  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('Limitaciones y fuentes documentales:', margin, y);
  y += 12;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  const limLines = doc.splitTextToSize(`${payload.limitations} Fuentes: ${payload.sources.join(' | ')}`, maxWidth);
  doc.text(limLines, margin, y);

  doc.save(`Sembrando_Resiliencia_${type}_${dateSlug()}.pdf`);
}

function escapeCsv(val: string): string {
  if (val.includes(',') || val.includes('"') || val.includes('\n')) {
    return `"${val.replace(/"/g, '""')}"`;
  }
  return val;
}

function dateSlug(): string {
  return new Date().toISOString().slice(0, 10);
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
