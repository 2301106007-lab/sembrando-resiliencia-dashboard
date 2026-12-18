import React, { useState } from 'react';

/**
 * Nota de metodología por apartado (pedido de Rodrigo, 18 dic 2026):
 * cada sección de la página declara qué metodología se utilizó para
 * construirla, detrás de un botón desplegable con título y subtítulo.
 * Solo texto informativo: no cambia datos, cifras ni apartados.
 */
const METODOLOGIA: Record<string, { titulo: string; texto: string }> = {
  cover: {
    titulo: 'Síntesis ejecutiva de la propuesta aprobada',
    texto:
      'La portada resume la propuesta técnica aprobada al 100% (subvención FAA de precio fijo, $11,204,600 MXN, 2027–2028, hasta 30 comunidades y 600 familias en Oaxaca y Chiapas). Las cifras de entrada (confirmado, brecha 2029 y resiliencia base 70/100) salen del Sistema de Procuración de Fondos, sin redondeos que cambien el dato exacto, disponible en Presupuestos.',
  },
  community: {
    titulo: 'Diagnóstico territorial con datos oficiales',
    texto:
      'Metodología de diagnóstico territorial: indicadores oficiales citados con fuente y año (pobreza INEGI/CONEVAL, inseguridad alimentaria ENSANUT) y cartografía con contornos reales simplificados de Natural Earth. No se marcan comunidades porque las 30 exactas aún están por confirmar; el marco de Mesoamérica es solo de aprendizaje regional.',
  },
  executive: {
    titulo: 'Tablero de indicadores clave (KPI) de la propuesta',
    texto:
      'Metodología de tablero ejecutivo: se seleccionan los indicadores que resumen el proyecto (presupuesto por año, confirmado contra requerido, brecha y semáforo de resiliencia 70/100) y se calculan desde los datos aprobados del Sistema. El puntaje de resiliencia es una línea base interna de planificación, no una medición de campo.',
  },
  abp1: {
    titulo: 'Aprendizaje Basado en Proyectos: identificación del problema',
    texto:
      'Metodología ABP, primera fase: identificación y delimitación del problema con evidencia secundaria citada (censos y estudios oficiales), análisis de causas y efectos y definición de la población objetivo en Oaxaca y Chiapas.',
  },
  abp2: {
    titulo: 'Aprendizaje Basado en Proyectos: diseño de la solución',
    texto:
      'Metodología ABP, segunda fase: diseño de la intervención (escuelas de campo, bancos de semillas, conservación de suelo y agua, restauración, planes climáticos y gobernanza), con actividades, responsables, cronograma y presupuesto por costos unitarios.',
  },
  trees: {
    titulo: 'Árbol de problemas y árbol de objetivos',
    texto:
      'Metodología del marco lógico: el árbol de problemas ordena causas (raíces) y efectos (copa) del problema central; el árbol de objetivos lo convierte en medios y fines, de donde salen los objetivos estratégicos OE-01 a OE-05.',
  },
  toc: {
    titulo: 'Teoría del cambio',
    texto:
      'Metodología de teoría del cambio: cadena de resultados insumos → actividades → productos → resultados → impacto, con los supuestos que deben cumplirse en cada eslabón (por ejemplo, que las variedades nativas sostengan el rendimiento de 1.1 a 1.43 t/ha bajo lluvia errática).',
  },
  objectives: {
    titulo: 'Marco lógico: objetivos, línea base y metas',
    texto:
      'Metodología de marco lógico: cada objetivo estratégico (OE-01 a OE-05) lleva indicador, línea base y meta trienal (rendimiento 1.1 → 1.43 t/ha, 0 → 30 bancos de semillas, HDDS 3.2 → 4.0 propuesto, 0 → 60 promotores, 0 → 3 meses de reserva). Las líneas base son valores internos por validar en campo, no estadística oficial.',
  },
  poa: {
    titulo: 'Plan Operativo Anual (POA) por metas físicas y costos unitarios',
    texto:
      'Metodología POA en cadena: objetivo estratégico → actividad de la propuesta aprobada → meta física anual (2027 instalación, 2028 consolidación) → costo calculado desde el presupuesto detallado con costos unitarios aprobados (banco $50,000, ciclo ECA $36,000, kit $8,000), nunca capturado a mano. Cada fila lleva indicador, medio de verificación, responsable, fechas y fuente de financiamiento. POA 2027 $6,219,138 + POA 2028 $4,985,462 = $11,204,600 aprobados; 2029 ($973,500) es estimado sin aprobar.',
  },
  budget: {
    titulo: 'Presupuesto de precio fijo (FAA) y brecha de financiamiento',
    texto:
      'Metodología presupuestal de la propuesta aprobada: secciones A salarios, B prestaciones (sin desglose en el documento), C equipo, actividades por costo unitario y D costos indirectos al 10% de minimis. La brecha se calcula requerido menos confirmado; la ruta de cobertura 2029 usa valores ponderados por probabilidad estimada, etiquetados como condicionales, nunca como dinero confirmado.',
  },
  governance: {
    titulo: 'Gobernanza participativa y matriz de responsabilidades',
    texto:
      'Metodología de gobernanza: comités comunitarios y acuerdos de asamblea, participación de mujeres y jóvenes, y matriz RACI (responsable, aprueba, consultado, informado) para cada proceso institucional.',
  },
  meal: {
    titulo: 'MEAL: monitoreo, evaluación, aprendizaje y rendición de cuentas',
    texto:
      'Metodología MEAL: indicadores con línea base, medición intermedia y final, medios de verificación por actividad (listas de asistencia, inventarios de bancos, actas) y cadencia de reportes al donante. Los datos secundarios citados se etiquetan con fuente y año; no se presentan como mediciones propias.',
  },
  risks: {
    titulo: 'Matriz de riesgos probabilidad × impacto',
    texto:
      'Metodología de gestión de riesgos: cada riesgo se califica por probabilidad e impacto, se ordena en semáforo y lleva medida de mitigación y responsable. La concentración del 100% del financiamiento confirmado en un solo donante se declara como riesgo estructural.',
  },
  stress: {
    titulo: 'Simulación de choques y flujo de caja a 36 meses',
    texto:
      'Metodología de prueba de estrés: se combinan hasta 6 choques (reducción o retraso de ingresos, aumento de partidas, gasto extraordinario, demanda mayor) y palancas de respuesta con costo, sobre un flujo mensual de 36 meses. Supuestos declarados en pantalla: caja inicial $0 porque lo recibido es $0, perfil de desembolso supuesto y 2029 estimado sin aprobar. La simulación no altera el puntaje base 70/100.',
  },
  audit: {
    titulo: 'Auditoría documental y reconciliación de cifras',
    texto:
      'Metodología de auditoría interna: comparación documento contra documento (ABP 2 original contra propuesta FAA aprobada), registro de hallazgos con su corrección y verificación de que cada cifra de la página coincide con el Sistema. Lo estimado, ponderado o condicional se etiqueta como tal; nunca se presenta como confirmado.',
  },
  reports: {
    titulo: 'Reportes generados desde el Sistema',
    texto:
      'Metodología de reporte: los informes se generan desde los mismos datos del Sistema de Procuración de Fondos (objetivos, POA, presupuesto, indicadores), sin cifras capturadas por separado, para que reporte y tablero nunca se contradigan.',
  },
  settings: {
    titulo: 'Configuración y datos del Sistema',
    texto:
      'Metodología de datos: parámetros únicos de configuración (año fiscal 2027, ejercicio 2027–2029, moneda MXN, tipo de cambio 17.50, indirectos 10%) que alimentan todos los cálculos de la página desde una sola fuente.',
  },
};

export const MethodologyNote: React.FC<{ moduleId: string }> = ({ moduleId }) => {
  const [open, setOpen] = useState(false);
  const item = METODOLOGIA[moduleId];
  if (!item) return null;
  return (
    <section className="mt-8 rounded border border-line bg-paper">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <span>
          <span className="block text-xs font-bold uppercase tracking-widest text-emerald-400">
            Metodología utilizada
          </span>
          <span className="block text-sm font-semibold text-ink">{item.titulo}</span>
          <span className="block text-xs text-neutral-500">
            Presiona para {open ? 'ocultar' : 'ver'} cómo se construyó este apartado
          </span>
        </span>
        <span className="text-lg font-bold text-emerald-400" aria-hidden="true">
          {open ? '▴' : '▾'}
        </span>
      </button>
      {open && (
        <p className="border-t border-line px-4 py-3 text-sm leading-relaxed text-neutral-700">
          {item.texto}
        </p>
      )}
    </section>
  );
};
