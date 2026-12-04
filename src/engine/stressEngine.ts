import {
  BudgetLineItem,
  BudgetMode,
  MealIndicator,
  PoaActivity,
  RaciRow,
  ResilienceCategory,
  ResilienceDimensionScore,
  ShockConfig,
  SimulationResult,
  StrategicObjective,
  CascadeStep,
} from '../types/institutional';

export function getResilienceCategory(score: number): ResilienceCategory {
  if (score >= 90) return 'Resiliencia muy alta';
  if (score >= 75) return 'Resiliencia alta';
  if (score >= 60) return 'Resiliencia moderada';
  if (score >= 40) return 'Vulnerabilidad elevada';
  return 'Vulnerabilidad crítica';
}

export interface EngineContextData {
  budgetMode: BudgetMode;
  totalBudgetMxn: number;
  confirmedFundingMxn: number;
  objectives: StrategicObjective[];
  activities: PoaActivity[];
  budgetItems: BudgetLineItem[];
  indicators: MealIndicator[];
  raciRows: RaciRow[];
  baselineValidatedCount: number;
}

/**
 * Cálculo transparente y verificable de las 5 dimensiones de resiliencia del ABP 2 (0 a 100).
 * Ninguna calificación es arbitraria: cada punto responde a reglas explícitas verificables en el estado del proyecto.
 */
export function computeBaselineDimensions(ctx: EngineContextData): ResilienceDimensionScore[] {
  // 1. Flexibilidad estratégica
  // Base 68 + 8 por alternativa adaptativa documentada (Unidad móvil / nodos regionales) - penalizaciones por falta de línea base o brecha financiera
  const unvalidatedBaselines = ctx.indicators.filter((i) => !i.baselineValidated).length;
  const flexRaw = 76 - Math.min(12, unvalidatedBaselines * 1.2) + (ctx.confirmedFundingMxn > 0 ? 6 : 0);
  const flexScore = Math.max(25, Math.min(95, Math.round(flexRaw)));

  // 2. Robustez del POA y capacidad de gestión adaptativa
  // Penaliza si la discrepancia presupuestaria ($1M) está sin conciliar en modo declarado o si hay actividades retrasadas
  const delayedCount = ctx.activities.filter((a) => a.status === 'Retrasada').length;
  const budgetPenalty = ctx.budgetMode === 'declarado_7_25m' ? 10 : ctx.budgetMode === 'propuesta_faa_11_2m' ? 4 : 3;
  const poaScore = Math.max(20, Math.min(95, Math.round(74 - budgetPenalty - delayedCount * 4)));

  // 3. Sensibilidad del sistema MEAL y alertas tempranas
  // Valora diseño offline y 11 indicadores definidos, penaliza indicadores sin línea base validada
  const validatedRatio = ctx.indicators.length > 0 ? ctx.baselineValidatedCount / ctx.indicators.length : 0;
  const mealScore = Math.max(25, Math.min(95, Math.round(62 + validatedRatio * 24)));

  // 4. Solidez de gobernanza y plan de sucesión
  // Evalúa concentración en Dirección en RACI (ej. A en compras, contratación, acuerdos)
  const highRiskRaci = ctx.raciRows.filter((r) => r.singlePointOfFailureRisk === 'Alto').length;
  const govScore = Math.max(25, Math.min(95, Math.round(78 - highRiskRaci * 3)));

  // 5. Protocolo de crisis, ética y continuidad (BCP, quejas, conflicto de interés)
  const crisisScore = 72; // Protocolo BCP, niveles 1-3, canal de quejas y sucesión diseñados, pendientes de ejercicio de mesa anual

  return [
    {
      id: 'flexibilidad_estrategica',
      name: '1. Flexibilidad estratégica',
      beforeScore: flexScore,
      afterScore: flexScore,
      delta: 0,
      explanation: `Base documental (76 pts) por alternativas adaptativas explícitas (15 nodos regionales, posposición de Unidad Móvil), menos ${Math.min(12, Math.round(unvalidatedBaselines * 1.2))} pts por ${unvalidatedBaselines} indicadores sin línea base validada.`,
      documentaryEvidence: 'ABP 2 Págs. 15–16, 24, 31–32; ABP 1 E8 y E15.',
    },
    {
      id: 'robustez_poa',
      name: '2. Robustez del POA y gestión adaptativa',
      beforeScore: poaScore,
      afterScore: poaScore,
      delta: 0,
      explanation: `Base operativa (74 pts), menos ${budgetPenalty} pts por ${
        ctx.budgetMode === 'propuesta_faa_11_2m'
          ? 'presupuesto corregido FAA ($11.20M · 24m) pendiente de validación de base de Minimis ($791,750) y adjudicación Subvención FAA (donante no divulgado — confidencial)'
          : ctx.budgetMode === 'declarado_7_25m'
          ? 'discrepancia no conciliada de MXN $1,000,000 en Año 1'
          : 'partidas ajustadas pendientes de aprobación formal del Consejo'
      } y ${delayedCount * 4} pts por actividades retrasadas.`,
      documentaryEvidence: 'ABP 2 Págs. 27–34 (Observación de control pág. 30).',
    },
    {
      id: 'sensibilidad_meal',
      name: '3. Sensibilidad del sistema MEAL y alertas tempranas',
      beforeScore: mealScore,
      afterScore: mealScore,
      delta: 0,
      explanation: `Base de diseño offline y análisis de contribución (62 pts) + ${Math.round(validatedRatio * 24)} pts proporcionales a indicadores con línea base validada (${ctx.baselineValidatedCount}/${ctx.indicators.length}).`,
      documentaryEvidence: 'ABP 2 Págs. 20–24, 34; ABP 1 E22–E23.',
    },
    {
      id: 'solidez_gobernanza',
      name: '4. Solidez de gobernanza y plan de sucesión',
      beforeScore: govScore,
      afterScore: govScore,
      delta: 0,
      explanation: `Separación formal Consejo/Dirección/Comunidades (78 pts), menos ${highRiskRaci * 3} pts por ${highRiskRaci} procesos RACI con dependencia crítica de Dirección Ejecutiva y umbral de $250k por formalizar.`,
      documentaryEvidence: 'ABP 2 Págs. 35–42, 50.',
    },
    {
      id: 'protocolo_crisis',
      name: '5. Protocolo de crisis, ética y continuidad',
      beforeScore: crisisScore,
      afterScore: crisisScore,
      delta: 0,
      explanation: '72 pts por existencia de BCP en 3 niveles, canal independiente de quejas y protocolo de conflicto de interés, pendiente de primera prueba de mesa anual.',
      documentaryEvidence: 'ABP 2 Págs. 42–52 (ISO 22301 / CHS).',
    },
  ];
}

export const PRESET_SCENARIOS: { id: string; name: string; description: string; shocks: ShockConfig[] }[] = [
  {
    id: 'preset-mes18',
    name: 'Escenario Mes 18 (Crisis Combinada Documental)',
    description:
      'Replica el escenario de estrés del ABP 2: recorte 40% de un donante + salida de Dirección por conflicto de interés + falta de especialistas para Unidad Móvil + quejas masivas.',
    shocks: [
      {
        id: 'sh-m18-fin',
        type: 'crisis_financiera',
        label: 'Retiro del 40% de aportación de un donante',
        intensityPct: 40,
        durationMonths: 12,
        onsetMonth: 18,
        parameters: { donorCutPct: 40, applyRegionalNodesContingency: false },
      },
      {
        id: 'sh-m18-gov',
        type: 'crisis_gobernanza',
        label: 'Salida inesperada de Dirección por conflicto de interés',
        intensityPct: 75,
        durationMonths: 6,
        onsetMonth: 18,
        parameters: { executiveResignation: true, undeclaredConflict: true, applyInterimSuccession: true },
      },
      {
        id: 'sh-m18-hr',
        type: 'crisis_capital_humano',
        label: 'Falta de especialistas para Unidad Móvil de Suelo',
        intensityPct: 55,
        durationMonths: 12,
        onsetMonth: 18,
        parameters: { specialistShortage: true },
      },
      {
        id: 'sh-m18-int',
        type: 'crisis_integridad',
        label: 'Quejas masivas por calidad o conducta',
        intensityPct: 70,
        durationMonths: 6,
        onsetMonth: 18,
        parameters: { massComplaints: true },
      },
    ],
  },
  {
    id: 'preset-fin-40',
    name: 'Escenario 1 · Crisis Financiera (-40% donante)',
    description: 'Evalúa el recorte del 40% de un donante y retraso de desembolsos sobre presupuesto, POA y cobertura de bancos.',
    shocks: [
      {
        id: 'sh-fin-1',
        type: 'crisis_financiera',
        label: 'Recorte financiero del 40% y retraso de flujo',
        intensityPct: 40,
        durationMonths: 12,
        onsetMonth: 18,
        parameters: { donorCutPct: 40 },
      },
    ],
  },
  {
    id: 'preset-gov-raci',
    name: 'Escenario 2 · Crisis de Gobernanza (Renuncia Dirección)',
    description: 'Renuncia abrupta de Dirección Ejecutiva y conflicto de interés evaluando bloqueos en matriz RACI y facultades bancarias.',
    shocks: [
      {
        id: 'sh-gov-1',
        type: 'crisis_gobernanza',
        label: 'Vacío en Dirección Ejecutiva y riesgo de firmas bancarias',
        intensityPct: 80,
        durationMonths: 4,
        onsetMonth: 14,
        parameters: { executiveResignation: true, undeclaredConflict: true, applyInterimSuccession: false },
      },
    ],
  },
  {
    id: 'preset-hr',
    name: 'Escenario 3 · Crisis de Capital Humano',
    description: 'Imposibilidad de contratar especialistas y rotación de técnicos agroecológicos en 30 comunidades dispersas.',
    shocks: [
      {
        id: 'sh-hr-1',
        type: 'crisis_capital_humano',
        label: 'Falta de especialistas y sobrecarga de 10 técnicos',
        intensityPct: 65,
        durationMonths: 9,
        onsetMonth: 12,
        parameters: { specialistShortage: true },
      },
    ],
  },
  {
    id: 'preset-integridad',
    name: 'Escenario 4 · Crisis de Integridad y Legitimidad',
    description: 'Quejas comunitarias masivas y pérdida de confianza ante asambleas ejidales.',
    shocks: [
      {
        id: 'sh-int-1',
        type: 'crisis_integridad',
        label: 'Quejas masivas y tensión con asambleas comunitarias',
        intensityPct: 75,
        durationMonths: 6,
        onsetMonth: 16,
        parameters: { massComplaints: true },
      },
    ],
  },
  {
    id: 'preset-clima',
    name: 'Escenario 5 · Crisis Climática y Territorial',
    description: 'Canícula severa prolongada (55% pérdida de referencia) + bloqueos viales en Oaxaca y Chiapas.',
    shocks: [
      {
        id: 'sh-cli-1',
        type: 'crisis_climatica',
        label: 'Sequía prolongada, heladas y bloqueos de acceso',
        intensityPct: 80,
        durationMonths: 8,
        onsetMonth: 15,
        parameters: { severeDroughtOrRoadblock: true },
      },
    ],
  },
  {
    id: 'preset-operativa',
    name: 'Escenario 6 · Crisis Operativa y Retrasos del POA',
    description: 'Retrasos de 4 meses en adquisiciones de bancos de semillas, fallas de conectividad MEAL y pérdida de registros.',
    shocks: [
      {
        id: 'sh-op-1',
        type: 'crisis_operativa',
        label: 'Retraso de adquisiciones y falla de registros',
        intensityPct: 60,
        durationMonths: 6,
        onsetMonth: 7,
        parameters: { poaDelayMonths: 4 },
      },
    ],
  },
];

export function runStressSimulation(
  scenarioName: string,
  shocks: ShockConfig[],
  ctx: EngineContextData,
  targetComponentLabel = 'Sistema Institucional Completo (ABP 1 + ABP 2)'
): SimulationResult {
  const baseDimensions = computeBaselineDimensions(ctx);
  const overallBefore = Math.round(baseDimensions.reduce((acc, d) => acc + d.beforeScore, 0) / baseDimensions.length);

  // Acumuladores de impacto por dimensión
  const penalties: Record<ResilienceDimensionScore['id'], number> = {
    flexibilidad_estrategica: 0,
    robustez_poa: 0,
    sensibilidad_meal: 0,
    solidez_gobernanza: 0,
    protocolo_crisis: 0,
  };

  const collapsedComponents = new Set<string>();
  const affectedObjectives = new Set<string>();
  const affectedActivities = new Set<string>();
  const affectedIndicators = new Set<string>();
  const residualRisks = new Set<string>();
  const cascadeEffects: CascadeStep[] = [];
  const existingContingencies = new Set<string>();
  const correctiveActions = new Set<string>();

  let budgetImpactMxn = 0;

  shocks.forEach((shock, idx) => {
    const intensityFactor = shock.intensityPct / 100;
    const durationFactor = Math.min(1.4, 0.7 + shock.durationMonths / 24);

    if (shock.type === 'crisis_financiera') {
      const cutPct = shock.parameters.donorCutPct ?? shock.intensityPct;
      // Nota fiel del documento: un recorte de 40% en un donante no equivale automáticamente a 40% del presupuesto total salvo que sea donante único
      const effectiveInstitutionalCutPct = cutPct * 0.65;
      budgetImpactMxn += Math.round(ctx.totalBudgetMxn * (effectiveInstitutionalCutPct / 100));

      penalties.robustez_poa += Math.round(28 * intensityFactor * durationFactor);
      penalties.flexibilidad_estrategica += Math.round(14 * intensityFactor);
      penalties.sensibilidad_meal += Math.round(10 * intensityFactor);

      affectedObjectives.add('OEE-1 · Resiliencia productiva y suelos');
      affectedObjectives.add('OEE-2 · Agrobiodiversidad (expansión a 30 bancos)');
      affectedActivities.add('poa-y1-5: Instalación de bancos de semillas');
      affectedActivities.add('poa-y2-1: Expansión condicionada a 30 comunidades');
      affectedIndicators.add('IND-11 · Ejecución presupuestaria');
      affectedIndicators.add('IND-07 · Bancos operativos');

      if (cutPct >= 35) {
        collapsedComponents.add('Expansión a 30 bancos comunitarios (requiere contingencia de 15 nodos)');
      }

      if (shock.parameters.applyRegionalNodesContingency) {
        penalties.flexibilidad_estrategica -= 6;
        existingContingencies.add('Sustitución parcial por 15 nodos regionales previa consulta comunitaria (ABP 2 pág. 8, 15).');
      } else {
        residualRisks.add('Riesgo de recorte desordenado que afecte personal de campo si no se protegen costos esenciales.');
      }

      cascadeEffects.push({
        order: cascadeEffects.length + 1,
        fromNode: `Choque financiero (-${cutPct}% donante)`,
        toNode: 'Recorte / reprogramación del POA y compras',
        mechanism: 'Brecha de flujo obliga a congelar inversiones aplazables (bancos nuevos, Unidad Móvil).',
        severity: cutPct >= 30 ? 'Crítica' : 'Alta',
      });
      cascadeEffects.push({
        order: cascadeEffects.length + 1,
        fromNode: 'Reprogramación del POA',
        toNode: 'Cobertura territorial y acompañamiento',
        mechanism: 'Menor frecuencia de visitas o concentración en nodos regionales aumenta distancias para familias.',
        severity: 'Alta',
      });

      existingContingencies.add('Separación entre costos esenciales (personal, salvaguardas, MEAL) e inversiones aplazables (ABP 2 pág. 7).');
      correctiveActions.add('Verificar si el recorte aplica a fuente específica o presupuesto total y actualizar flujo de caja.');
      correctiveActions.add('Negociar formalmente cambios de alcance con financiadores y asambleas comunitarias.');
    }

    if (shock.type === 'crisis_gobernanza') {
      const hasSuccession = shock.parameters.applyInterimSuccession !== false;
      penalties.solidez_gobernanza += Math.round((hasSuccession ? 20 : 38) * intensityFactor);
      penalties.protocolo_crisis += Math.round((hasSuccession ? 12 : 28) * intensityFactor);
      penalties.robustez_poa += Math.round((hasSuccession ? 12 : 26) * intensityFactor);

      affectedObjectives.add('OEI-2 · Gobernanza íntegra y procesos');
      affectedActivities.add('poa-y1-3: Acuerdos de colaboración');
      affectedActivities.add('poa-y1-9: Revisión anual y decisión de expansión');
      affectedIndicators.add('IND-09 · Quejas y salvaguardas');

      if (!hasSuccession) {
        collapsedComponents.add('Autorización de pagos y firma de convenios (parálisis por falta de poderes bancarios)');
        collapsedComponents.add('Contratación de personal técnico (A=Dirección en RACI)');
      } else {
        existingContingencies.add('Cadena de sucesión interina con autoridad delimitada y separación de investigación (ABP 2 pág. 43, 50).');
      }

      residualRisks.add('Vacío de facultades legales/bancarias si la RACI no está respaldada por poderes notariales vigentes.');
      cascadeEffects.push({
        order: cascadeEffects.length + 1,
        fromNode: 'Salida / conflicto de Dirección Ejecutiva',
        toNode: 'Procesos RACI dependientes (compras, contratos, convenios)',
        mechanism: 'Concentración de autoridad A en Dirección detiene autorizaciones ordinarias hasta actualizar firmas.',
        severity: hasSuccession ? 'Alta' : 'Crítica',
      });
      correctiveActions.add('Activar autoridad interina designada por el Consejo y revocar accesos bancarios/documentales salientes.');
      correctiveActions.add('Separar la investigación del conflicto de interés mediante comité independiente (sin auto-investigación).');
    }

    if (shock.type === 'crisis_capital_humano') {
      penalties.robustez_poa += Math.round(20 * intensityFactor);
      penalties.flexibilidad_estrategica += Math.round(14 * intensityFactor);
      penalties.sensibilidad_meal += Math.round(10 * intensityFactor);

      affectedObjectives.add('OEI-1 · Capital humano');
      affectedObjectives.add('OEE-1 · Resiliencia productiva y suelos');
      affectedActivities.add('poa-y1-4: Contratación y formación');
      affectedActivities.add('poa-y2-3: Revisión Unidad Móvil de Suelo');
      affectedIndicators.add('IND-05 · Adopción sostenida de prácticas');

      if (shock.intensityPct >= 50) {
        collapsedComponents.add('Unidad Móvil de Diagnóstico Microbiológico de Suelo (sin especialistas sostenibles)');
      }

      residualRisks.add('Sobrecarga de 10 técnicos frente a 30 comunidades dispersas reduce calidad de acompañamiento.');
      cascadeEffects.push({
        order: cascadeEffects.length + 1,
        fromNode: 'Falta de especialistas y rotación técnica',
        toNode: 'Suspensión de Unidad Móvil / menor tutoría a promotores',
        mechanism: 'Pérdida de capacidad técnica reduce acompañamiento en Escuelas de Campo y calidad de datos MEAL.',
        severity: 'Alta',
      });
      existingContingencies.add('Alternativa adaptativa: posponer Unidad Móvil, buscar alianzas (ECOSUR/INIFAP) y mantener pruebas sencillas delimitadas.');
      correctiveActions.add('No sustituir análisis microbiológicos especializados por pruebas básicas como si fueran equivalentes.');
      correctiveActions.add('Activar formación cruzada y revisar relación comunidades/técnico antes de expandir a 30 comunidades.');
    }

    if (shock.type === 'crisis_integridad') {
      penalties.protocolo_crisis += Math.round(26 * intensityFactor);
      penalties.solidez_gobernanza += Math.round(22 * intensityFactor);
      penalties.sensibilidad_meal += Math.round(14 * intensityFactor);

      affectedObjectives.add('OEE-4 · Gobernanza e inclusión');
      affectedObjectives.add('OEI-2 · Procesos y salvaguardas');
      affectedActivities.add('poa-y1-3: Acuerdos comunitarios');
      affectedActivities.add('poa-y1-8: Implementación MEAL y canal de quejas');
      affectedIndicators.add('IND-06 · Participación efectiva');
      affectedIndicators.add('IND-09 · Quejas resueltas');

      if (shock.intensityPct >= 65) {
        collapsedComponents.add('Licencia social y legitimidad ante asambleas comunitarias afectadas');
      }

      residualRisks.add('Riesgo de represalias o pérdida permanente de confianza comunitaria si las quejas no son independientes.');
      cascadeEffects.push({
        order: cascadeEffects.length + 1,
        fromNode: 'Quejas masivas por conducta o baja calidad',
        toNode: 'Ruptura de acuerdos comunitarios y suspensión de campo',
        mechanism: 'Sin canal independiente ni medidas protectoras, asambleas retiran consentimiento para bancos y parcelas.',
        severity: 'Crítica',
      });
      existingContingencies.add('Protocolo de 8 pasos de quejas, canales múltiples y prohibición de remisión al denunciado (ABP 2 pág. 45–46).');
      correctiveActions.add('Proteger de inmediato a denunciantes, suspender actividad con riesgo de daño y abrir investigación independiente.');
    }

    if (shock.type === 'crisis_climatica') {
      penalties.robustez_poa += Math.round(22 * intensityFactor);
      penalties.flexibilidad_estrategica += Math.round(18 * intensityFactor);
      penalties.sensibilidad_meal += Math.round(12 * intensityFactor);

      affectedObjectives.add('OEE-1 · Resiliencia productiva y suelos');
      affectedObjectives.add('OEE-3 · Seguridad alimentaria y nutrición');
      affectedActivities.add('poa-y1-6: Escuelas de Campo');
      affectedActivities.add('poa-y1-7: Conservación de suelo y agua');
      affectedIndicators.add('IND-01 · Rendimiento t/ha');
      affectedIndicators.add('IND-03 · Meses de escasez');
      affectedIndicators.add('IND-08 · Supervivencia forestal');

      if (shock.intensityPct >= 75) {
        collapsedComponents.add('Meta provisional de +30% rendimiento en ciclos afectados por canícula severa');
      }

      residualRisks.add('Eventos extremos pueden superar la amortiguación agroecológica inicial (55% pérdida base).');
      cascadeEffects.push({
        order: cascadeEffects.length + 1,
        fromNode: 'Sequía extrema / canícula / bloqueos viales',
        toNode: 'Pérdida de cosechas y retraso de supervisión en campo',
        mechanism: 'Afecta rendimiento de milpa, eleva déficit estacional de granos y dificulta acceso a comunidades.',
        severity: 'Crítica',
      });
      existingContingencies.add('Bancos comunitarios de semillas, milpa diversificada y planes comunitarios de contingencia.');
      correctiveActions.add('Documentar factores climáticos externos en MEAL y activar reservas de semilla y calendarios adaptados.');
    }

    if (shock.type === 'crisis_operativa') {
      penalties.robustez_poa += Math.round(24 * intensityFactor);
      penalties.sensibilidad_meal += Math.round(18 * intensityFactor);

      affectedObjectives.add('OEI-2 · Procesos y sistemas');
      affectedActivities.add('poa-y1-5: Montaje de bancos de semillas');
      affectedActivities.add('poa-y1-8: Sistema MEAL offline');
      affectedIndicators.add('IND-10 · Cumplimiento físico POA');

      residualRisks.add('Desfase respecto a ventanas de siembra locales invalida entrega tardía de semillas o kits.');
      cascadeEffects.push({
        order: cascadeEffects.length + 1,
        fromNode: 'Retrasos de compras / fallas de datos offline',
        toNode: 'Desfase frente a ciclos agrícolas',
        mechanism: 'Materiales entregados fuera de época agrícola pierden efectividad y generan datos incompletos.',
        severity: 'Alta',
      });
      existingContingencies.add('Procedimientos offline de captura MEAL y reprogramación ligada a ciclos agrícolas.');
      correctiveActions.add('Ajustar cronograma a ciclos locales (no por conveniencia administrativa) y auditar respaldos MEAL.');
    }

    if (shock.type === 'crisis_mes18_combinada' || shock.type === 'personalizada') {
      // Si se selecciona genérico sin sub-choques, aplicar choque integral moderado
      if (shocks.length === 1) {
        penalties.robustez_poa += Math.round(22 * intensityFactor);
        penalties.solidez_gobernanza += Math.round(18 * intensityFactor);
        penalties.protocolo_crisis += Math.round(18 * intensityFactor);
        penalties.flexibilidad_estrategica += Math.round(14 * intensityFactor);
        penalties.sensibilidad_meal += Math.round(12 * intensityFactor);
        affectedObjectives.add('OEE-1, OEE-2, OEE-4, OEI-2');
        correctiveActions.add('Activar Comité de Crisis Nivel 3 del Plan de Continuidad Operativa (BCP).');
      }
    }

    // Evitar unused var warning
    void idx;
  });

  // INTERACCIÓN NO LINEAL POR CHOQUES SIMULTÁNEOS (No solo suma lineal)
  if (shocks.length >= 2) {
    const interactionMultiplier = Math.min(18, (shocks.length - 1) * 5);
    penalties.robustez_poa += interactionMultiplier;
    penalties.protocolo_crisis += Math.round(interactionMultiplier * 0.9);
    penalties.solidez_gobernanza += Math.round(interactionMultiplier * 0.8);
    penalties.flexibilidad_estrategica += Math.round(interactionMultiplier * 0.7);
    penalties.sensibilidad_meal += Math.round(interactionMultiplier * 0.6);

    cascadeEffects.push({
      order: cascadeEffects.length + 1,
      fromNode: `Interacción sistémica (${shocks.length} choques simultáneos)`,
      toNode: 'Efecto compuesto de sobrecarga institucional y pérdida de confianza',
      mechanism:
        'Choque financiero → recorte del POA → reducción de capacidad humana → menor acompañamiento comunitario → caída de adopción/resultados → pérdida de confianza.',
      severity: 'Crítica',
    });
    residualRisks.add(
      `Penalización por interacción simultánea (+${interactionMultiplier} pts de estrés compuesto): la coordinación paralela de múltiples crisis excede la capacidad administrativa ordinaria.`
    );
  }

  const afterDimensions: ResilienceDimensionScore[] = baseDimensions.map((dim) => {
    const netPenalty = Math.max(0, penalties[dim.id]);
    const afterScore = Math.max(5, Math.min(100, dim.beforeScore - netPenalty));
    return {
      ...dim,
      afterScore,
      delta: afterScore - dim.beforeScore,
      explanation: `${dim.explanation} Impacto simulado: ${afterScore - dim.beforeScore} pts.`,
    };
  });

  const overallAfter = Math.round(afterDimensions.reduce((acc, d) => acc + d.afterScore, 0) / afterDimensions.length);
  const canContinueOperating = overallAfter >= 40 && !collapsedComponents.has('Autorización de pagos y firma de convenios (parálisis por falta de poderes bancarios)');

  const governanceVerdict = canContinueOperating
    ? overallAfter >= 60
      ? 'Operación continua con ajustes adaptativos: los protocolos de contingencia y sucesión permiten sostener actividades esenciales protegidas.'
      : 'Continuidad condicionada (Nivel 3 BCP): requiere activación inmediata del Consejo Directivo, presupuesto de emergencia y suspensión de componentes no esenciales.'
    : 'Riesgo de parálisis operativa crítica: la combinación de vacíos legales/bancarios y pérdida de recursos impide operar sin intervención extraordinaria del Consejo.';

  return {
    id: `sim-${Date.now()}`,
    timestamp: new Date().toISOString(),
    scenarioName,
    shocks,
    targetComponentLabel,
    overallBefore,
    overallAfter,
    resilienceLoss: overallBefore - overallAfter,
    categoryBefore: getResilienceCategory(overallBefore),
    categoryAfter: getResilienceCategory(overallAfter),
    dimensions: afterDimensions,
    collapsedComponents: Array.from(collapsedComponents),
    affectedObjectives: Array.from(affectedObjectives),
    affectedActivities: Array.from(affectedActivities),
    affectedIndicators: Array.from(affectedIndicators),
    budgetImpactMxn,
    residualRisks: Array.from(residualRisks),
    cascadeEffects,
    existingContingencyMechanisms: Array.from(existingContingencies),
    correctiveActions: Array.from(correctiveActions),
    canContinueOperating,
    governanceVerdict,
  };
}
