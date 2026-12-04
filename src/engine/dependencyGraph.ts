import { DependencyNode } from '../types/institutional';

export const INSTITUTIONAL_DEPENDENCY_NODES: DependencyNode[] = [
  // Capa Diagnóstico (ABP 1)
  {
    id: 'node-diag-territorial',
    label: 'Diagnóstico Multicriterio Oaxaca y Chiapas (E1, E6, E7)',
    layer: 'Diagnóstico',
    importance: 'Crítica',
    criticalityScore: 9,
    responsible: 'Coordinaciones y MEAL',
    status: 'Condicionado',
    dependencies: [],
    risks: ['Selección sin consentimiento o sin validar accesibilidad vial'],
    sourceRef: 'ABP 1 · Entregables 1, 6, 7',
  },
  {
    id: 'node-diag-climatico',
    label: 'Línea Base Climática y Territorial (E2, E8)',
    layer: 'Diagnóstico',
    importance: 'Alta',
    criticalityScore: 8,
    responsible: 'MEAL y Equipo Técnico',
    status: 'Condicionado',
    dependencies: ['node-diag-territorial'],
    risks: ['Extrapolar estadísticas regionales de FAO como datos locales'],
    sourceRef: 'ABP 1 · Entregables 2, 8',
  },
  {
    id: 'node-actores',
    label: 'Ecosistema de Actores y No Duplicación (E9–E12, E16)',
    layer: 'Diagnóstico',
    importance: 'Alta',
    criticalityScore: 8,
    responsible: 'Dirección y Coordinaciones',
    status: 'Activo',
    dependencies: ['node-diag-territorial'],
    risks: ['Falta identificar contrapartes estatales equivalentes en Chiapas'],
    sourceRef: 'ABP 1 · Entregables 9–12, 16',
  },
  // Capa Estrategia (ABP 2)
  {
    id: 'node-oee1',
    label: 'OEE-1 · Resiliencia productiva y suelos',
    layer: 'Estrategia',
    importance: 'Crítica',
    criticalityScore: 9,
    responsible: 'Coordinación Técnica',
    status: 'Condicionado',
    dependencies: ['node-diag-territorial', 'node-diag-climatico'],
    risks: ['Meta +30% rendimiento sin línea base validada'],
    sourceRef: 'ABP 2 · Sección 2.2 / 2.4',
  },
  {
    id: 'node-oee2',
    label: 'OEE-2 · Agrobiodiversidad (Bancos de semillas)',
    layer: 'Estrategia',
    importance: 'Crítica',
    criticalityScore: 9,
    responsible: 'Equipo Técnico y Comités',
    status: 'Condicionado',
    dependencies: ['node-diag-territorial', 'node-actores'],
    risks: ['Deterioro biológico o falta de acuerdos de custodia'],
    sourceRef: 'ABP 2 · Sección 2.2 / 2.5',
  },
  {
    id: 'node-oee3',
    label: 'OEE-3 · Seguridad alimentaria (HDDS y déficit)',
    layer: 'Estrategia',
    importance: 'Alta',
    criticalityScore: 8,
    responsible: 'MEAL y Promotores',
    status: 'Condicionado',
    dependencies: ['node-oee1', 'node-oee2'],
    risks: ['Choques climáticos y precios externos'],
    sourceRef: 'ABP 2 · Sección 2.2 / 2.4',
  },
  {
    id: 'node-oee4',
    label: 'OEE-4 · Gobernanza e inclusión (Mujeres y jóvenes)',
    layer: 'Estrategia',
    importance: 'Crítica',
    criticalityScore: 9,
    responsible: 'Coordinaciones y Dirección',
    status: 'Activo',
    dependencies: ['node-actores'],
    risks: ['Participación nominal sin acceso a decisiones'],
    sourceRef: 'ABP 2 · Sección 2.2 / 2.5',
  },
  // Capa Gobernanza & Presupuesto & Capital Humano
  {
    id: 'node-consejo',
    label: 'Consejo Directivo y Sucesión',
    layer: 'Gobernanza',
    importance: 'Crítica',
    criticalityScore: 10,
    responsible: 'Consejo Directivo',
    status: 'Activo',
    dependencies: [],
    risks: ['Bloqueo de decisiones o falta de poderes actualizados'],
    sourceRef: 'ABP 2 · Sección 4.1–4.2, 4.7',
  },
  {
    id: 'node-direccion',
    label: 'Dirección Ejecutiva y Matriz RACI',
    layer: 'Gobernanza',
    importance: 'Crítica',
    criticalityScore: 10,
    responsible: 'Dirección Ejecutiva',
    status: 'Activo',
    dependencies: ['node-consejo'],
    risks: ['Salida inesperada mes 18 / conflicto de interés / concentración de firmas'],
    sourceRef: 'ABP 2 · Sección 4.2–4.3',
  },
  {
    id: 'node-presupuesto',
    label: 'Presupuesto Trienal ($18.1M) y Flujo de Caja',
    layer: 'Presupuesto',
    importance: 'Crítica',
    criticalityScore: 10,
    responsible: 'Administración y Finanzas',
    status: 'Alerta',
    dependencies: ['node-consejo', 'node-direccion'],
    risks: ['Discrepancia $1,000,000 en Año 1; retiro 40% de donante en mes 18'],
    sourceRef: 'ABP 2 · Sección 1.2.3 y 3.1',
  },
  {
    id: 'node-rrhh',
    label: 'Equipo de Campo (10 Técnicos y 60 Promotores)',
    layer: 'Capital Humano',
    importance: 'Crítica',
    criticalityScore: 9,
    responsible: 'Coordinaciones Regionales',
    status: 'Condicionado',
    dependencies: ['node-presupuesto', 'node-direccion'],
    risks: ['Sobrecarga en 30 comunidades; falta de especialistas para Unidad Móvil'],
    sourceRef: 'ABP 2 · Sección 2.3 Capital humano',
  },
  // Capa POA
  {
    id: 'node-poa-y1',
    label: 'POA Año 1 · Instalación, Línea Base y 10 Bancos',
    layer: 'POA',
    importance: 'Crítica',
    criticalityScore: 9,
    responsible: 'Coordinaciones y MEAL',
    status: 'Condicionado',
    dependencies: ['node-presupuesto', 'node-rrhh', 'node-oee1', 'node-oee2', 'node-oee4'],
    risks: ['Retrasos en acuerdos o aprobación bloqueada por brecha presupuestaria'],
    sourceRef: 'ABP 2 · Sección 3.1',
  },
  {
    id: 'node-poa-y2',
    label: 'POA Año 2 · Expansión a 30 comunidades / Mes 18',
    layer: 'POA',
    importance: 'Alta',
    criticalityScore: 8,
    responsible: 'Dirección y Coordinaciones',
    status: 'Condicionado',
    dependencies: ['node-poa-y1', 'node-presupuesto'],
    risks: ['Crisis combinada mes 18 (recorte 40%, Unidad Móvil, salida Dirección)'],
    sourceRef: 'ABP 2 · Sección 3.2',
  },
  {
    id: 'node-poa-y3',
    label: 'POA Año 3 · Transferencia y Salida Gradual',
    layer: 'POA',
    importance: 'Alta',
    criticalityScore: 8,
    responsible: 'Dirección, Coordinaciones y Comités',
    status: 'Condicionado',
    dependencies: ['node-poa-y2', 'node-oee4'],
    risks: ['Retiro prematuro sin autonomía comunitaria consolidada'],
    sourceRef: 'ABP 2 · Sección 3.3',
  },
  // Capa MEAL & Resultados
  {
    id: 'node-meal',
    label: 'Sistema MEAL Offline y Canal de Quejas',
    layer: 'MEAL',
    importance: 'Crítica',
    criticalityScore: 9,
    responsible: 'Responsable MEAL',
    status: 'Activo',
    dependencies: ['node-poa-y1', 'node-direccion'],
    risks: ['Fallas de conectividad, sesgos en datos o quejas masivas sin independencia'],
    sourceRef: 'ABP 2 · Sección 2.3 y 4.5',
  },
  {
    id: 'node-resultados',
    label: 'Resultados Contributivos y Autonomía Comunitaria 2029',
    layer: 'Resultados',
    importance: 'Crítica',
    criticalityScore: 10,
    responsible: 'Comunidades y Sembrando Resiliencia A.C.',
    status: 'Condicionado',
    dependencies: ['node-poa-y3', 'node-meal', 'node-oee3'],
    risks: ['Pérdida de confianza comunitaria o choque climático extremo'],
    sourceRef: 'ABP 1 E24 y ABP 2 Visión 2029',
  },
];

export function getDownstreamImpacts(startNodeId: string, nodes: DependencyNode[] = INSTITUTIONAL_DEPENDENCY_NODES): {
  direct: DependencyNode[];
  indirect: DependencyNode[];
} {
  const direct = nodes.filter((n) => n.dependencies.includes(startNodeId));
  const visited = new Set<string>([startNodeId, ...direct.map((d) => d.id)]);
  const indirect: DependencyNode[] = [];
  const queue = [...direct.map((d) => d.id)];

  while (queue.length > 0) {
    const current = queue.shift()!;
    const children = nodes.filter((n) => n.dependencies.includes(current));
    for (const child of children) {
      if (!visited.has(child.id)) {
        visited.add(child.id);
        indirect.push(child);
        queue.push(child.id);
      }
    }
  }
  return { direct, indirect };
}

export function getUpstreamDependencies(nodeId: string, nodes: DependencyNode[] = INSTITUTIONAL_DEPENDENCY_NODES): DependencyNode[] {
  const target = nodes.find((n) => n.id === nodeId);
  if (!target) return [];
  const result: DependencyNode[] = [];
  const visited = new Set<string>([nodeId]);
  const queue = [...target.dependencies];

  while (queue.length > 0) {
    const id = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);
    const node = nodes.find((n) => n.id === id);
    if (node) {
      result.push(node);
      queue.push(...node.dependencies);
    }
  }
  return result;
}
