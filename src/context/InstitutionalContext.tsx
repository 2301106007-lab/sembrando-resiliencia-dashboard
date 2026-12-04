import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ABP1_DELIVERABLES } from '../data/abp1Data';
import {
  ABP2_BUDGET_ITEMS,
  ABP2_MEAL_INDICATORS,
  ABP2_OBJECTIVES,
  ABP2_POA_ACTIVITIES,
  ABP2_PRIORITIZATION_MATRIX,
  ABP2_RACI_MATRIX,
  ABP2_RISKS,
  ABP2_SOLUTION_TREE,
  INITIAL_DONOR_PIPELINE,
} from '../data/abp2Data';
import { runInstitutionalAudit } from '../engine/auditEngine';
import { computeBaselineDimensions, EngineContextData } from '../engine/stressEngine';
import {
  clearLocalInstitutionalState,
  loadLocalInstitutionalState,
  saveInstitutionalState,
} from '../storage/persistenceAdapter';
import {
  Abp1Deliverable,
  AuditFinding,
  BudgetLineItem,
  BudgetMode,
  DonorFundingRecord,
  InstitutionalRisk,
  MealIndicator,
  NavModuleId,
  PoaActivity,
  PrioritizationItem,
  ProvenanceRecord,
  RaciRow,
  ResilienceDimensionScore,
  SimulationResult,
  SnapshotVersion,
  SolutionTreeRow,
  StrategicObjective,
  WorkspaceMode,
} from '../types/institutional';

export interface StressTargetRequest {
  componentId: string;
  componentLabel: string;
  moduleName: string;
  functionInNgo: string;
  dependencies: string[];
  associatedRisks: string[];
  applicableShockTypes: (
    | 'crisis_financiera'
    | 'crisis_gobernanza'
    | 'crisis_capital_humano'
    | 'crisis_integridad'
    | 'crisis_climatica'
    | 'crisis_operativa'
  )[];
  contingencyMechanisms: string[];
}

interface ModificationLogEntry {
  id: string;
  timestamp: string;
  module: string;
  description: string;
}

interface PersistedData {
  budgetMode: BudgetMode;
  deliverables: Abp1Deliverable[];
  solutionTree: SolutionTreeRow[];
  prioritization: PrioritizationItem[];
  objectives: StrategicObjective[];
  activities: PoaActivity[];
  budgetItems: BudgetLineItem[];
  donors: DonorFundingRecord[];
  raciRows: RaciRow[];
  indicators: MealIndicator[];
  risks: InstitutionalRisk[];
  snapshots: SnapshotVersion[];
  modLogs: ModificationLogEntry[];
  lastSimulation: SimulationResult | null;
}

interface InstitutionalContextValue extends PersistedData {
  activeModule: NavModuleId;
  setActiveModule: (id: NavModuleId) => void;
  workspaceMode: WorkspaceMode;
  setWorkspaceMode: (mode: WorkspaceMode) => void;
  presentationMode: boolean;
  setPresentationMode: (v: boolean) => void;
  setBudgetMode: (mode: BudgetMode) => void;
  // Computed
  totalBudgetMxn: number;
  year1BudgetMxn: number;
  confirmedFundingMxn: number;
  receivedFundingMxn: number;
  executedFundingMxn: number;
  requestedFundingMxn: number;
  potentialFundingMxn: number;
  financialGapMxn: number;
  baselineDimensions: ResilienceDimensionScore[];
  overallResilienceScore: number;
  auditFindings: AuditFinding[];
  // Mutations
  updateObjective: (id: string, patch: Partial<StrategicObjective>) => void;
  updatePrioritization: (id: string, patch: Partial<PrioritizationItem>) => void;
  updateActivity: (id: string, patch: Partial<PoaActivity>) => void;
  updateIndicator: (id: string, patch: Partial<MealIndicator>) => void;
  updateRaciRow: (id: string, patch: Partial<RaciRow>) => void;
  updateSolutionRow: (id: string, patch: Partial<SolutionTreeRow>) => void;
  addDonor: (donor: DonorFundingRecord) => void;
  updateDonor: (id: string, patch: Partial<DonorFundingRecord>) => void;
  addCustomDeliverable: (deliverable: Abp1Deliverable) => void;
  setLastSimulation: (sim: SimulationResult | null) => void;
  createSnapshot: (label: string, notes: string) => void;
  restoreDefaults: () => void;
  exportFullConfigJson: () => string;
  importFullConfigJson: (raw: string) => { ok: boolean; error?: string };
  // Drawers / Modals
  provenanceTarget: { title: string; provenance: ProvenanceRecord } | null;
  openProvenance: (title: string, provenance: ProvenanceRecord) => void;
  closeProvenance: () => void;
  stressTarget: StressTargetRequest | null;
  openStressTest: (req: StressTargetRequest) => void;
  closeStressTest: () => void;
  saveStatusMessage: string;
}

const InstitutionalContext = createContext<InstitutionalContextValue | null>(null);

function buildDefaultState(): PersistedData {
  return {
    budgetMode: 'propuesta_faa_11_2m',
    deliverables: ABP1_DELIVERABLES,
    solutionTree: ABP2_SOLUTION_TREE,
    prioritization: ABP2_PRIORITIZATION_MATRIX,
    objectives: ABP2_OBJECTIVES,
    activities: ABP2_POA_ACTIVITIES,
    budgetItems: ABP2_BUDGET_ITEMS,
    donors: INITIAL_DONOR_PIPELINE,
    raciRows: ABP2_RACI_MATRIX,
    indicators: ABP2_MEAL_INDICATORS,
    risks: ABP2_RISKS,
    snapshots: [
      {
        id: 'snap-original',
        label: 'v1.0 · Línea Base Documental Original (ABP 1 + ABP 2)',
        createdAt: '2026-10-01T09:00:00.000Z',
        author: 'Extracción documental verificada',
        notes: 'Conserva íntegros los 24 entregables corregidos (ABP 1) y el documento integral ABP 2 sin modificaciones.',
        budgetMode: 'declarado_7_25m',
        resilienceScore: 68,
        totalBudgetMxn: 18100000,
        activeActivitiesCount: ABP2_POA_ACTIVITIES.length,
        criticalRisksCount: ABP2_RISKS.filter((r) => r.priority === 'Crítica').length,
      },
    ],
    modLogs: [
      {
        id: 'log-init-1',
        timestamp: '2026-10-01T09:00:00.000Z',
        module: 'Integración Documental',
        description: 'Carga verificada de 24 entregables (ABP 1) y 4 secciones operativas (ABP 2).',
      },
      {
        id: 'log-init-2',
        timestamp: '2026-10-01T09:05:00.000Z',
        module: 'Auditoría Presupuestaria',
        description: 'Registrada discrepancia de MXN $1,000,000 en Año 1 ($7,250,000 declarado vs. $8,250,000 suma de partidas).',
      },
    ],
    lastSimulation: null,
  };
}

export const InstitutionalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedData>(() => {
    const saved = loadLocalInstitutionalState<PersistedData>();
    if (saved?.data) {
      return saved.data;
    }
    return buildDefaultState();
  });

  const [activeModule, setActiveModule] = useState<NavModuleId>('executive');
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('auditoria');
  const [presentationMode, setPresentationMode] = useState(false);
  const [provenanceTarget, setProvenanceTarget] = useState<{ title: string; provenance: ProvenanceRecord } | null>(null);
  const [stressTarget, setStressTarget] = useState<StressTargetRequest | null>(null);
  const [saveStatusMessage, setSaveStatusMessage] = useState('Sincronizado localmente');

  useEffect(() => {
    saveInstitutionalState(state).then((res) => {
      setSaveStatusMessage(res.mode === 'cloudflare' ? 'Sincronizado con Cloudflare D1' : 'Guardado en almacenamiento local');
    });
  }, [state]);

  const year1ItemsSum = useMemo(
    () => state.budgetItems.filter((b) => b.year === 1).reduce((s, b) => s + b.amountMxn, 0),
    [state.budgetItems]
  );

  const year1BudgetMxn =
    state.budgetMode === 'propuesta_faa_11_2m'
      ? 6219138
      : state.budgetMode === 'declarado_7_25m'
      ? 7250000
      : year1ItemsSum;
  const year2BudgetMxn = useMemo(
    () =>
      state.budgetMode === 'propuesta_faa_11_2m'
        ? 4985462
        : state.budgetItems.filter((b) => b.year === 2).reduce((s, b) => s + b.amountMxn, 0),
    [state.budgetItems, state.budgetMode]
  );
  const year3BudgetMxn = useMemo(
    () =>
      state.budgetMode === 'propuesta_faa_11_2m'
        ? 973500 // 2029 estimado, no aprobado
        : state.budgetItems.filter((b) => b.year === 3).reduce((s, b) => s + b.amountMxn, 0),
    [state.budgetItems, state.budgetMode]
  );

  const totalBudgetMxn =
    state.budgetMode === 'propuesta_faa_11_2m'
      ? 12178100
      : year1BudgetMxn + year2BudgetMxn + year3BudgetMxn;

  const confirmedFundingMxn = useMemo(
    () => state.donors.filter((d) => d.classification === 'Confirmado').reduce((s, d) => s + d.amountMxn, 0),
    [state.donors]
  );
  const receivedFundingMxn = useMemo(
    () => state.donors.filter((d) => d.classification === 'Recibido').reduce((s, d) => s + d.amountMxn, 0),
    [state.donors]
  );
  const executedFundingMxn = useMemo(
    () => state.donors.filter((d) => d.classification === 'Ejercido').reduce((s, d) => s + d.amountMxn, 0),
    [state.donors]
  );
  const requestedFundingMxn = useMemo(
    () => state.donors.filter((d) => d.classification === 'Solicitado').reduce((s, d) => s + d.amountMxn, 0),
    [state.donors]
  );
  const potentialFundingMxn = useMemo(
    () => state.donors.filter((d) => d.classification === 'Solicitado' || d.classification === 'Potencial').reduce((s, d) => s + d.amountMxn, 0),
    [state.donors]
  );

  const financialGapMxn = Math.max(0, totalBudgetMxn - confirmedFundingMxn - receivedFundingMxn);

  const engineCtx: EngineContextData = useMemo(
    () => ({
      budgetMode: state.budgetMode,
      totalBudgetMxn,
      confirmedFundingMxn,
      objectives: state.objectives,
      activities: state.activities,
      budgetItems: state.budgetItems,
      indicators: state.indicators,
      raciRows: state.raciRows,
      baselineValidatedCount: state.indicators.filter((i) => i.baselineValidated).length,
    }),
    [state, totalBudgetMxn, confirmedFundingMxn]
  );

  const baselineDimensions = useMemo(() => computeBaselineDimensions(engineCtx), [engineCtx]);
  const overallResilienceScore = useMemo(
    () => Math.round(baselineDimensions.reduce((a, d) => a + d.beforeScore, 0) / baselineDimensions.length),
    [baselineDimensions]
  );

  const auditFindings = useMemo(() => runInstitutionalAudit(engineCtx), [engineCtx]);

  const appendLog = (prev: PersistedData, module: string, description: string): ModificationLogEntry[] => [
    {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      module,
      description,
    },
    ...prev.modLogs.slice(0, 29),
  ];

  const setBudgetMode = (budgetMode: BudgetMode) => {
    const modeLabel =
      budgetMode === 'propuesta_faa_11_2m'
        ? 'Presupuesto Corregido Propuesta FAA Subvención FAA (donante no divulgado — confidencial) ($11,204,600 · 24 meses)'
        : budgetMode === 'declarado_7_25m'
        ? 'Total declarado ABP 2 ($7,250,000 Año 1 / $18.10M trienal)'
        : 'Suma de partidas ABP 2 ($8,250,000 Año 1 / $19.10M trienal)';
    setState((prev) => ({
      ...prev,
      budgetMode,
      modLogs: appendLog(prev, 'Presupuesto', `Cambio de criterio presupuestario a: ${modeLabel}.`),
    }));
  };

  const updateObjective = (id: string, patch: Partial<StrategicObjective>) => {
    setState((prev) => ({
      ...prev,
      objectives: prev.objectives.map((o) => (o.id === id ? { ...o, ...patch } : o)),
      modLogs: appendLog(prev, 'Objetivos Estratégicos', `Actualización en objetivo ${id}.`),
    }));
  };

  const updatePrioritization = (id: string, patch: Partial<PrioritizationItem>) => {
    setState((prev) => ({
      ...prev,
      prioritization: prev.prioritization.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      modLogs: appendLog(prev, 'Matriz de Priorización', `Ajuste en intervención ${id}.`),
    }));
  };

  const updateActivity = (id: string, patch: Partial<PoaActivity>) => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((a) => (a.id === id ? { ...a, ...patch } : a)),
      modLogs: appendLog(prev, 'POA y Cronograma', `Actualización de actividad ${id}.`),
    }));
  };

  const updateIndicator = (id: string, patch: Partial<MealIndicator>) => {
    setState((prev) => ({
      ...prev,
      indicators: prev.indicators.map((i) => (i.id === id ? { ...i, ...patch } : i)),
      modLogs: appendLog(prev, 'Sistema MEAL', `Actualización de indicador ${id}.`),
    }));
  };

  const updateRaciRow = (id: string, patch: Partial<RaciRow>) => {
    setState((prev) => ({
      ...prev,
      raciRows: prev.raciRows.map((r) => (r.id === id ? { ...r, ...patch } : r)),
      modLogs: appendLog(prev, 'Gobernanza (RACI)', `Modificación de asignación RACI en ${id}.`),
    }));
  };

  const updateSolutionRow = (id: string, patch: Partial<SolutionTreeRow>) => {
    setState((prev) => ({
      ...prev,
      solutionTree: prev.solutionTree.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      modLogs: appendLog(prev, 'Árbol de Soluciones', `Actualización en relación solución-resultado ${id}.`),
    }));
  };

  const addDonor = (donor: DonorFundingRecord) => {
    setState((prev) => ({
      ...prev,
      donors: [...prev.donors, donor],
      modLogs: appendLog(prev, 'Procuración de Fondos', `Registro de fuente: ${donor.donorName} (${donor.classification}).`),
    }));
  };

  const updateDonor = (id: string, patch: Partial<DonorFundingRecord>) => {
    setState((prev) => ({
      ...prev,
      donors: prev.donors.map((d) => (d.id === id ? { ...d, ...patch } : d)),
      modLogs: appendLog(
        prev,
        'Procuración de Fondos',
        `Actualización de estatus en fuente ${id}${patch.classification ? ` → ${patch.classification}` : ''}.`
      ),
    }));
  };

  const addCustomDeliverable = (deliverable: Abp1Deliverable) => {
    setState((prev) => ({
      ...prev,
      deliverables: [...prev.deliverables, deliverable],
      modLogs: appendLog(prev, 'ABP / Documentos', `Incorporado nuevo entregable: ${deliverable.title}.`),
    }));
  };

  const setLastSimulation = (sim: SimulationResult | null) => {
    setState((prev) => ({
      ...prev,
      lastSimulation: sim,
      modLogs: sim ? appendLog(prev, 'Simulador de Estrés', `Ejecutada simulación "${sim.scenarioName}" (${sim.overallBefore} → ${sim.overallAfter}/100).`) : prev.modLogs,
    }));
  };

  const createSnapshot = (label: string, notes: string) => {
    setState((prev) => {
      const snap: SnapshotVersion = {
        id: `snap-${Date.now()}`,
        label,
        createdAt: new Date().toISOString(),
        author: 'Usuario en sesión',
        notes,
        budgetMode: prev.budgetMode,
        resilienceScore: prev.lastSimulation ? prev.lastSimulation.overallAfter : overallResilienceScore,
        totalBudgetMxn,
        activeActivitiesCount: prev.activities.length,
        criticalRisksCount: prev.risks.filter((r) => r.priority === 'Crítica').length,
        lastSimulation: prev.lastSimulation ?? undefined,
      };
      return {
        ...prev,
        snapshots: [snap, ...prev.snapshots],
        modLogs: appendLog(prev, 'Control de Versiones', `Guardada versión: ${label}.`),
      };
    });
  };

  const restoreDefaults = () => {
    clearLocalInstitutionalState();
    setState(buildDefaultState());
  };

  const exportFullConfigJson = () => JSON.stringify(state, null, 2);

  const importFullConfigJson = (raw: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(raw) as PersistedData;
      if (!Array.isArray(parsed.deliverables) || !Array.isArray(parsed.objectives) || !Array.isArray(parsed.activities)) {
        return { ok: false, error: 'El archivo JSON no contiene la estructura mínima de entregables, objetivos y POA.' };
      }
      setState(parsed);
      return { ok: true };
    } catch {
      return { ok: false, error: 'JSON inválido. Verifica la sintaxis del archivo importado.' };
    }
  };

  return (
    <InstitutionalContext.Provider
      value={{
        ...state,
        activeModule,
        setActiveModule,
        workspaceMode,
        setWorkspaceMode,
        presentationMode,
        setPresentationMode,
        setBudgetMode,
        totalBudgetMxn,
        year1BudgetMxn,
        confirmedFundingMxn,
        receivedFundingMxn,
        executedFundingMxn,
        requestedFundingMxn,
        potentialFundingMxn,
        financialGapMxn,
        baselineDimensions,
        overallResilienceScore,
        auditFindings,
        updateObjective,
        updatePrioritization,
        updateActivity,
        updateIndicator,
        updateRaciRow,
        updateSolutionRow,
        addDonor,
        updateDonor,
        addCustomDeliverable,
        setLastSimulation,
        createSnapshot,
        restoreDefaults,
        exportFullConfigJson,
        importFullConfigJson,
        provenanceTarget,
        openProvenance: (title, provenance) => setProvenanceTarget({ title, provenance }),
        closeProvenance: () => setProvenanceTarget(null),
        stressTarget,
        openStressTest: (req) => setStressTarget(req),
        closeStressTest: () => setStressTarget(null),
        saveStatusMessage,
      }}
    >
      {children}
    </InstitutionalContext.Provider>
  );
};

export function useInstitutional() {
  const ctx = useContext(InstitutionalContext);
  if (!ctx) throw new Error('useInstitutional must be used within InstitutionalProvider');
  return ctx;
}
