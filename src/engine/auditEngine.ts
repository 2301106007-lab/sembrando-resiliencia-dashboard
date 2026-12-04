import { AuditFinding } from '../types/institutional';
import { EngineContextData } from './stressEngine';

export function runInstitutionalAudit(ctx: EngineContextData): AuditFinding[] {
  const findings: AuditFinding[] = [
    // FORTALEZAS
    {
      id: 'aud-f1',
      axis: 'Coherencia diagnóstico–estrategia',
      category: 'Fortaleza',
      title: 'Corrección metodológica territorial (Oaxaca y Chiapas vs. Mesoamérica)',
      evidence:
        'El Entregable 8 corregido elimina la falsa equivalencia transfronteriza entre Oaxaca y Chiapas, delimitando el proyecto como nacional/interterritorial y usando Mesoamérica como marco de aprendizaje.',
      sourceDocument: 'SEGUNDO_PARCIAL_ABP__CORREGIDO_01_6704c2d1.pdf (Pág. 2, 7–8, 18)',
      affectedComponent: 'Entregable 8 y Alcance Territorial',
      severity: 'Baja',
      consequence: 'Evita sobredimensionar un proyecto multinacional sin evidencia transfronteriza.',
      recommendation: 'Mantener esta delimitación en presentaciones a donantes y exigir evidencia causal si en el futuro se incorpora una dimensión internacional.',
      priority: 'Mediano plazo',
    },
    {
      id: 'aud-f2',
      axis: 'Calidad de indicadores y MEAL',
      category: 'Fortaleza',
      title: 'Diferenciación causal entre asistencia, capacidades y adopción sostenida',
      evidence:
        'ABP 1 (E17–E18, E22) y ABP 2 (2.4) prohíben reportar asistencia a talleres como adopción tecnológica y distinguen HDDS de evaluación clínica nutricional.',
      sourceDocument: 'ABP 1 Pág. 11–15 · ABP 2 Pág. 14, 23–24',
      affectedComponent: 'Sistema MEAL e Indicadores IND-02, IND-05',
      severity: 'Baja',
      consequence: 'Previene reportes asistenciales inflados y mejora el aprendizaje por ciclo agrícola.',
      recommendation: 'Instrumentar listas de verificación en parcela antes de habilitar metas de adopción.',
      priority: 'Corto plazo',
    },
    {
      id: 'aud-f3',
      axis: 'Continuidad institucional',
      category: 'Fortaleza',
      title: 'Diseño explícito de BCP, cadena de sucesión y canal independiente de quejas',
      evidence:
        'Sección 4.5–4.7 establece separación para investigar quejas contra la Dirección, prohibición de represalias y matriz de respuesta ante la crisis combinada del mes 18.',
      sourceDocument: 'ABP_2_ONG_SEMBRANDO_RESILENCIA___1__a16a7b4e.pdf (Pág. 43–52)',
      affectedComponent: 'Gobernanza y Continuidad (BCP)',
      severity: 'Baja',
      consequence: 'Provee estructura normativa sólida frente a salidas abruptas o denuncias graves.',
      recommendation: 'Realizar el primer ejercicio anual de mesa y formalizar poderes bancarios de la autoridad interina.',
      priority: 'Corto plazo',
    },

    // FALLAS CRÍTICAS
    {
      id: 'aud-fc1',
      axis: 'Coherencia actividades–presupuesto',
      category: 'Falla crítica',
      title: 'Conciliación presupuestaria: discrepancia ABP 2 ($1.00M) y ajuste en fórmula FAA ($791,750)',
      evidence:
        'En ABP 2 las 6 partidas del Año 1 suman MXN $8,250,000 frente a $7,250,000 declarado ($18.1M vs $19.1M trienal). La Propuesta Técnica FAA (24m, 2027–2028) corrige y desglosa por partida ($3,150,000 salarios + $118,000 equipo + $6,126,250 actividades = $9,394,250 directos + $1,018,600 indirectos 10% Minimis = $10,412,850), aunque la celda de base declarada ($10,186,000) arroja $11,204,600 (diferencia de $791,750).',
      sourceDocument: 'ABP 2 (Pág. 7, 29–30) · PROPUESTA_TECNICA Subvención FAA (donante no divulgado — confidencial) (Pág. 1–4)',
      affectedComponent: 'Presupuesto Año 1, POA y Solicitud FAA',
      severity: 'Crítica',
      consequence:
        ctx.budgetMode === 'propuesta_faa_11_2m'
          ? 'El sistema opera con la Propuesta Corregida FAA ($11,204,600 a 24 meses), pero requiere verificar con RSA/FHI 360 la base de cálculo de Minimis ($10,186,000 vs $9,394,250 reales).'
          : ctx.budgetMode === 'declarado_7_25m'
          ? 'Actualmente el sistema opera bajo el techo declarado ABP 2 ($7.25M), dejando $1,000,000 en partidas sin cobertura aprobada.'
          : 'Actualmente se utiliza la suma de partidas ABP 2 ($8.25M), elevando el requerimiento trienal a $19.1M por encima del techo trienal declarado ($18.1M).',
      recommendation: 'Adoptar el desglose corregido FAA tras conciliar la fórmula de costos indirectos (10% de Minimis) y aprobarlo formalmente en Consejo Directivo.',
      priority: 'Inmediata',
    },
    {
      id: 'aud-fc2',
      axis: 'Sostenibilidad financiera',
      category: 'Falla crítica',
      title: 'Procuración en trámite (MXN $11.20M solicitados a Subvención FAA (donante no divulgado — confidencial)) y MXN $0 confirmados para 2027–2028',
      evidence:
        ctx.confirmedFundingMxn > 0
          ? `Se registran MXN $${ctx.confirmedFundingMxn.toLocaleString('es-MX')} confirmados en sesión. Adicionalmente, la Propuesta Técnica documenta MXN $11,204,600 solicitados a Subvención FAA (donante no divulgado — confidencial) y MXN $417,000 de donaciones previas (W.K. Kellogg y PPD-PNUD/FMAM), con nota de coherencia frente a Sección 2.C ("nueva creación").`
          : 'La Propuesta Técnica (17/11/2026) formaliza una solicitud de subvención FAA ante Subvención FAA (donante no divulgado — confidencial) por MXN $11,204,600 (2027–2028) y reporta $417,000 en donaciones previas (Kellogg y PPD-PNUD/FMAM) y $1,702,014 ejecutados 2024–2026; sin embargo, aún no existe convenio firmado/confirmado para 2027–2028.',
      sourceDocument: 'PROPUESTA_TECNICA Subvención FAA (donante no divulgado — confidencial) (Pág. 1–7, 12) · ABP 1 y ABP 2',
      affectedComponent: 'Procuración de Fondos y Flujo de Caja',
      severity: 'Crítica',
      consequence: 'La ONG no debe comprometer contratos ni bancos comunitarios hasta contar con adjudicación formal de Subvención FAA (donante no divulgado — confidencial) o convenios equivalentes, y debe aclarar la coherencia documental entre constitución 01/01/2027 y presupuestos 2024–2026.',
      recommendation: 'Dar seguimiento a la evaluación FAA Subvención FAA (donante no divulgado — confidencial), mantener separado lo Solicitado de lo Confirmado y complementar $6.90M si se mantiene el alcance trienal de ABP 2.',
      priority: 'Inmediata',
    },
    {
      id: 'aud-fc3',
      axis: 'Viabilidad operativa y Línea Base',
      category: 'Falla crítica',
      title: 'Valores de línea base 2026 y metas (+30% rendimiento, 300 ha, 600 familias) sin validación de campo',
      evidence:
        'Las cifras 1.1 t/ha, 55% pérdidas, HDDS 3.2 y 4.5 meses de déficit figuran como valores propuestos pendientes de cotejo con encuestas y registros originales.',
      sourceDocument: 'ABP_2_ONG_SEMBRANDO_RESILENCIA___1__a16a7b4e.pdf (Pág. 9–10, 24, 26)',
      affectedComponent: 'Sistema MEAL y Objetivos Estratégicos OEE-1 a OEE-3',
      severity: 'Crítica',
      consequence: 'Riesgo de fijar metas inalcanzables o atribuir estadísticas internas como si fueran oficiales de Oaxaca y Chiapas.',
      recommendation: 'Ejecutar el procedimiento de validación de línea base en 6 pasos durante los Meses 1–6 antes de comprometer metas numéricas.',
      priority: 'Inmediata',
    },

    // DEBILIDADES
    {
      id: 'aud-d1',
      axis: 'Capacidad de recursos humanos',
      category: 'Debilidad',
      title: 'Tensión operativa entre 10 técnicos / 60 promotores y meta de 30 comunidades dispersas',
      evidence:
        'El propio documento advierte que no debe suponerse que 10 técnicos pueden cubrir 30 comunidades adecuadamente sin contrastar distancias, intensidad y presupuesto salarial.',
      sourceDocument: 'ABP 1 E14 (Pág. 10) · ABP 2 (Pág. 9, 18)',
      affectedComponent: 'Capital Humano y POA Año 2',
      severity: 'Alta',
      consequence: 'Sobrecarga laboral, visitas superficiales y caída en la calidad de adopción agroecológica.',
      recommendation: 'Aclarar en el Año 1 cuáles de las 20 comunidades tendrán intervención completa y cuáles serán pilotaje/diagnóstico.',
      priority: 'Corto plazo',
    },
    {
      id: 'aud-d2',
      axis: 'Robustez de la gobernanza',
      category: 'Debilidad',
      title: 'Concentración de autoridad (A) en Dirección Ejecutiva y umbral de $250,000 sin formalizar',
      evidence:
        'En la matriz RACI, Dirección concentra aprobación (A) en contratación, compras ordinarias, acuerdos comunitarios y calidad técnica; el umbral de $250,000 aún no está formalizado en política financiera ni poderes bancarios.',
      sourceDocument: 'ABP_2_ONG_SEMBRANDO_RESILENCIA___1__a16a7b4e.pdf (Pág. 39–42)',
      affectedComponent: 'Matriz RACI y Toma de Decisiones',
      severity: 'Alta',
      consequence: 'Ante una renuncia abrupta o conflicto de interés de Dirección, pueden bloquearse pagos y contratos si no hay poderes delegados.',
      recommendation: 'Formalizar política financiera con rangos, firmas mancomunadas y poderes bancarios de respaldo.',
      priority: 'Corto plazo',
    },
    {
      id: 'aud-d3',
      axis: 'Viabilidad territorial y actores',
      category: 'Debilidad',
      title: 'Asimetría institucional en mapeo estatal de Chiapas y desglose presupuestario Año 2–3',
      evidence:
        'ABP 1 identifica a SEFADER en Oaxaca pero deja pendiente identificar dependencias equivalentes en Chiapas (E9); ABP 2 solo desglosa partidas del Año 1, dejando Año 2 ($5.67M) y Año 3 ($5.18M) como totales globales.',
      sourceDocument: 'ABP 1 Pág. 8 · ABP 2 Pág. 7, 32–33',
      affectedComponent: 'Actores Chiapas y Presupuesto Años 2–3',
      severity: 'Media',
      consequence: 'Menor precisión para coordinar complementariedad en Chiapas y controlar gastos de cierre en Año 3.',
      recommendation: 'Levantar directorio institucional de Chiapas en Meses 1–3 y desglosar partidas de cierre y mantenimiento para Años 2–3.',
      priority: 'Corto plazo',
    },
    {
      id: 'aud-d4',
      axis: 'Rigor documental y bibliográfico',
      category: 'Debilidad',
      title: 'Referencias bibliográficas sin cotejar y duplicación editorial en ambos PDF',
      evidence:
        'En ABP 1 pág. 13–14 se duplica el título ENTREGABLE 20; en ABP 2 pág. 55–109 se repite íntegro el texto de pág. 2–54; y 7 obras de la bibliografía Oxford (Argandoña, CHS, Gardner, Paul, DRI, Schiavo-Campo, Wyatt) están marcadas para verificación.',
      sourceDocument: 'ABP 1 Pág. 13–14 · ABP 2 Pág. 18, 53–109',
      affectedComponent: 'Trazabilidad Documental y Bibliografía',
      severity: 'Media',
      consequence: 'Riesgo de observaciones académicas o de auditoría formal si no se depuran citas y paginación.',
      recommendation: 'Cotejar las 7 fichas bibliográficas pendientes y emitir versión editorial unificada sin páginas repetidas.',
      priority: 'Mediano plazo',
    },
  ];

  return findings;
}
