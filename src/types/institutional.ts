export type NavModuleId =
  | 'executive'
  | 'abp1'
  | 'abp2'
  | 'trees'
  | 'toc'
  | 'objectives'
  | 'poa'
  | 'budget'
  | 'governance'
  | 'meal'
  | 'risks'
  | 'stress'
  | 'audit'
  | 'reports'
  | 'settings' | 'cover' | 'community';

export type WorkspaceMode = 'ejecutivo' | 'auditoria';

export type BudgetMode = 'declarado_7_25m' | 'partidas_8_25m' | 'propuesta_faa_11_2m';

export type ValidationLevel =
  | 'Documentado y validado'
  | 'Documentado — pendiente validación de campo'
  | 'Discrepancia detectada'
  | 'Hipótesis operativa';

export interface ProvenanceRecord {
  documentOrigin: string;
  abp: 'ABP 1' | 'ABP 2' | 'ABP 1 + ABP 2' | 'Motor de Simulación';
  moduleName: string;
  deliverableCode: string;
  pageRef: string;
  validationStatus: ValidationLevel;
  notes?: string;
}

export interface Abp1Deliverable {
  id: string;
  number: number;
  title: string;
  modulo: 'Módulo I. Identificación y Diagnóstico' | 'Módulo II. Ecosistema de Actores' | 'Módulo III. Teoría de Cambio y Marco';
  tema: string;
  territorio: 'Oaxaca y Chiapas' | 'Contexto Regional Mesoamérica' | 'Territorio Operativo + Marco Regional';
  tipoEvidencia: 'Cuantitativa oficial' | 'Contexto regional FAO' | 'Hipótesis de campo' | 'Diseño metodológico' | 'Corrección metodológica';
  riskLevel: 'Crítico' | 'Alto' | 'Medio' | 'Bajo';
  description: string;
  problemAddressed: string;
  dataAndEvidence: string[];
  methodology: string;
  relatedActors: string[];
  expectedResults: string[];
  indicators: string[];
  sources: string[];
  criticalAssumptions: string[];
  associatedRisks: string[];
  vulnerabilities: string[];
  relatedDeliverables: number[];
  provenance: ProvenanceRecord;
  subSections?: { heading: string; items: string[] }[];
}

export interface Abp1Correction {
  id: string;
  number: number;
  topic: string;
  summary: string;
  pageRef: string;
}

export interface ActorRecord {
  id: string;
  name: string;
  scope: 'Territorial / Nacional' | 'Internacional / Red Técnica (Referencia)';
  category: string;
  roleInProject: string;
  power: 'Alto' | 'Medio' | 'Bajo';
  interest: 'Alto' | 'Medio' | 'Bajo';
  territoryCoverage: string;
  dependencyRisk: 'Alto' | 'Medio' | 'Bajo';
  engagementStrategy: string;
  provenance: ProvenanceRecord;
}

export interface DuplicationAnalysisItem {
  id: string;
  area: string;
  aspectChecked: string;
  classification: 'Confirmado' | 'Potencial' | 'No identificado';
  territoryRef: string;
  valueAddStrategy: string;
  provenance: ProvenanceRecord;
}

export interface PestelRiskItem {
  id: string;
  dimension: 'Político e Institucional' | 'Económico' | 'Social' | 'Tecnológico / Metodológico' | 'Ambiental' | 'Sostenibilidad';
  riskTitle: string;
  description: string;
  mitigation: string;
  probability: 'Alta' | 'Media-Alta' | 'Media' | 'Variable';
  impact: 'Muy Alto' | 'Alto' | 'Medio-Alto';
  provenance: ProvenanceRecord;
}

export interface SolutionTreeRow {
  id: string;
  problemIdentified: string;
  proposedSolution: string;
  changeMechanism: string;
  verifiableResult: string;
  linkedObjectiveId: string;
  provenance: ProvenanceRecord;
}

export interface InstitutionalValue {
  id: string;
  name: string;
  definition: string;
  observableBehavior: string;
  supervisorRole: string;
}

export interface PrioritizationItem {
  id: string;
  priorityTier: 'Inmediata' | 'Alta, condicionada' | 'Estratégica por fases' | 'Complementaria' | 'No prioritaria inicialmente';
  interventions: string;
  justification: string;
  decision: string;
  impactScore: number; // 1-10 operativo editable
  effortScore: number; // 1-10 operativo editable
  estimatedCostLabel: string;
  technicalViability: 'Alta' | 'Media' | 'Condicionada' | 'Baja';
  executionYear: string;
  provenance: ProvenanceRecord;
}

export interface StrategicObjective {
  id: string;
  code: string;
  type: 'Externo' | 'Interno / Operativo';
  title: string;
  description: string;
  expectedResults: string[];
  mainIndicators: string[];
  targetAtClosure: string;
  baselineStatus: string;
  responsible: string;
  linkedBudgetMxn: number;
  assumptionsAndRisks: string[];
  status: 'En planeación' | 'Pendiente línea base' | 'Condicionado';
  progressPct: number;
  provenance: ProvenanceRecord;
}

export interface StrategicInitiative {
  id: string;
  number: number;
  name: string;
  linkedObjectives: string[];
  description: string;
  plannedTargetsNote: string;
  activities: string[];
  products: string[];
  keyRisk: string;
  mitigation: string;
  provenance: ProvenanceRecord;
}

export interface PoaActivity {
  id: string;
  year: 1 | 2 | 3;
  period: string;
  quarterStart: number; // 1..12
  quarterEnd: number;   // 1..12
  name: string;
  subactivities: string[];
  verifiableProduct: string;
  mainDependency: string;
  linkedObjectiveIds: string[];
  linkedIndicatorIds: string[];
  responsible: string;
  budgetMxn: number;
  status: 'Programada' | 'En curso' | 'Retrasada' | 'Condicionada' | 'En revisión';
  isCritical: boolean;
  progressPct: number;
  risks: string[];
  provenance: ProvenanceRecord;
}

export interface BudgetLineItem {
  id: string;
  year: 1 | 2 | 3;
  category: string;
  costType: 'Esencial' | 'Ajustable' | 'Inversión aplazable';
  amountMxn: number;
  linkedObjectiveIds: string[];
  linkedActivityIds: string[];
  notes: string;
  provenance: ProvenanceRecord;
}

export interface DonorFundingRecord {
  id: string;
  donorName: string;
  classification: 'Confirmado' | 'Solicitado' | 'Potencial' | 'Recibido' | 'Ejercido';
  amountMxn: number;
  yearScope: string;
  dependencyPct: number;
  conditions: string;
  isDemoData?: boolean;
  provenance: ProvenanceRecord;
}

export type RaciCode = 'R' | 'A' | 'C' | 'I' | 'A/R' | 'R/C' | 'I/C' | string;

export interface GovernanceOrgan {
  id: string;
  level: string;
  name: string;
  legalVsAdminNote: string;
  functions: string[];
  limits: string[];
  designatedDeputy: string;
  canApproveBankPayments: boolean;
  provenance: ProvenanceRecord;
}

export interface RaciRow {
  id: string;
  processOrDecision: string;
  consejo: RaciCode;
  direccion: RaciCode;
  administracion: RaciCode;
  coordinaciones: RaciCode;
  equipoCampo: RaciCode;
  instanciaComunitaria: RaciCode;
  legalAuthorityNote: string;
  singlePointOfFailureRisk: 'Alto' | 'Medio' | 'Bajo';
  provenance: ProvenanceRecord;
}

export interface MealIndicator {
  id: string;
  code: string;
  name: string;
  domain: 'Productivo' | 'Agrobiodiversidad' | 'Seguridad Alimentaria' | 'Gobernanza e Inclusión' | 'Ecológico / Restauración' | 'Operativo / Financiero' | 'Salvaguardas';
  definition: string;
  formula: string;
  unit: string;
  baselineValue: string;
  baselineValidated: boolean;
  targetValue: string;
  observedResult: string;
  frequency: string;
  verificationSource: string;
  responsible: string;
  disaggregation: string;
  limitations: string;
  linkedObjectiveId: string;
  relatedRiskId: string;
  earlyWarningRule: string;
  status: 'Pendiente línea base' | 'En seguimiento' | 'Alerta temprana';
  provenance: ProvenanceRecord;
}

export interface InstitutionalRisk {
  id: string;
  title: string;
  category: 'Sociopolítico' | 'Financiero' | 'Técnico y Biológico' | 'Capital Humano' | 'Datos y Conectividad' | 'Ético y Salvaguardas' | 'Climático';
  preliminaryProbability: string;
  impact: 'Muy alto' | 'Alto' | 'Medio-alto' | 'Medio';
  priority: 'Crítica' | 'Alta' | 'Media';
  description: string;
  controlMeasures: string;
  criticalResponse: string;
  owner: string;
  alertSignal: string;
  provenance: ProvenanceRecord;
}

export interface DependencyNode {
  id: string;
  label: string;
  layer: 'Diagnóstico' | 'Estrategia' | 'POA' | 'Presupuesto' | 'Capital Humano' | 'Gobernanza' | 'MEAL' | 'Resultados';
  importance: 'Crítica' | 'Alta' | 'Media';
  criticalityScore: number; // 1-10
  responsible: string;
  status: 'Activo' | 'Condicionado' | 'Alerta' | 'Colapsado';
  dependencies: string[]; // upstream node IDs
  risks: string[];
  sourceRef: string;
}

export type ShockType =
  | 'crisis_financiera'
  | 'crisis_gobernanza'
  | 'crisis_capital_humano'
  | 'crisis_integridad'
  | 'crisis_climatica'
  | 'crisis_operativa'
  | 'crisis_mes18_combinada'
  | 'personalizada';

export interface ShockConfig {
  id: string;
  type: ShockType;
  label: string;
  intensityPct: number; // 10..100
  durationMonths: number;
  onsetMonth: number; // 1..36
  targetComponentId?: string;
  targetModule?: string;
  parameters: {
    donorCutPct?: number;
    executiveResignation?: boolean;
    undeclaredConflict?: boolean;
    specialistShortage?: boolean;
    massComplaints?: boolean;
    severeDroughtOrRoadblock?: boolean;
    poaDelayMonths?: number;
    applyRegionalNodesContingency?: boolean;
    applyInterimSuccession?: boolean;
  };
}

export interface ResilienceDimensionScore {
  id: 'flexibilidad_estrategica' | 'robustez_poa' | 'sensibilidad_meal' | 'solidez_gobernanza' | 'protocolo_crisis';
  name: string;
  beforeScore: number;
  afterScore: number;
  delta: number;
  explanation: string;
  documentaryEvidence: string;
}

export type ResilienceCategory =
  | 'Resiliencia muy alta'
  | 'Resiliencia alta'
  | 'Resiliencia moderada'
  | 'Vulnerabilidad elevada'
  | 'Vulnerabilidad crítica';

export interface CascadeStep {
  order: number;
  fromNode: string;
  toNode: string;
  mechanism: string;
  severity: 'Crítica' | 'Alta' | 'Moderada';
}

export interface SimulationResult {
  id: string;
  timestamp: string;
  scenarioName: string;
  shocks: ShockConfig[];
  targetComponentLabel: string;
  overallBefore: number;
  overallAfter: number;
  resilienceLoss: number;
  categoryBefore: ResilienceCategory;
  categoryAfter: ResilienceCategory;
  dimensions: ResilienceDimensionScore[];
  collapsedComponents: string[];
  affectedObjectives: string[];
  affectedActivities: string[];
  affectedIndicators: string[];
  budgetImpactMxn: number;
  residualRisks: string[];
  cascadeEffects: CascadeStep[];
  existingContingencyMechanisms: string[];
  correctiveActions: string[];
  canContinueOperating: boolean;
  governanceVerdict: string;
}

export interface AuditFinding {
  id: string;
  axis: string;
  category: 'Fortaleza' | 'Debilidad' | 'Falla crítica';
  title: string;
  evidence: string;
  sourceDocument: string;
  affectedComponent: string;
  severity: 'Crítica' | 'Alta' | 'Media' | 'Baja';
  consequence: string;
  recommendation: string;
  priority: 'Inmediata' | 'Corto plazo' | 'Mediano plazo';
}

export interface SnapshotVersion {
  id: string;
  label: string;
  createdAt: string;
  author: string;
  notes: string;
  budgetMode: BudgetMode;
  resilienceScore: number;
  totalBudgetMxn: number;
  activeActivitiesCount: number;
  criticalRisksCount: number;
  lastSimulation?: SimulationResult;
}
