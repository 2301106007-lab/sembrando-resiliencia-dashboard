import { ProvenanceRecord } from '../types/institutional';

export interface PropuestaSalaryItem {
  id: string;
  role: string;
  monthlySalaryMxn: number;
  headcount: number;
  months: number;
  effortPct: number;
  totalMxn: number;
  notes: string;
}

export interface PropuestaEquipmentItem {
  id: string;
  description: string;
  unitCostMxn: number;
  units: number;
  totalMxn: number;
  notes: string;
}

export interface PropuestaActivityLine {
  id: string;
  description: string;
  unitCostMxn: number;
  quantityLabel: string;
  totalMxn: number;
  notes: string;
}

export interface PropuestaActivityGroup {
  id: string;
  code: string;
  title: string;
  subtotalMxn: number;
  items: PropuestaActivityLine[];
}

export interface PropuestaHistoricalYear {
  year: number;
  amountMxn: number;
  sourceRef: string;
}

export interface PropuestaPriorGrant {
  id: string;
  projectTitle: string;
  donor: string;
  grantType: string;
  amountMxn: number;
  beneficiaries: string;
  contactInfo: string;
}

export const PROPUESTA_PROVENANCE: ProvenanceRecord = {
  documentOrigin: 'PROPUESTA_TECNICA_RODRIGO_CASTELLANOS_PEREZ_SEMBRANDO_RESILENCIA__1__7f428196.pdf',
  abp: 'ABP 2',
  moduleName: 'Propuesta Técnica y Presupuesto FAA (Subvención FAA (donante no divulgado — confidencial))',
  deliverableCode: 'Subvención a Precio Fijo / FAA Grant Budget',
  pageRef: 'Págs. 1–12',
  validationStatus: 'Documentado — pendiente validación de campo',
  notes:
    'Solicitud formal firmada el 17/11/2026 para periodo 01/01/2027–31/12/2028 (24 meses) por MXN $11,204,600.00.',
};

export const PROPUESTA_META = {
  organizationName: 'Sembrando Resilencia A.C',
  projectTitle:
    'Sembrando Resiliencia A.C: Seguridad Alimentaria, Adaptación Climática y Restauración Comunitaria en Oaxaca y Chiapas',
  donorFormat: 'Subvención FAA (donante no divulgado — confidencial) — Solicitud de Presupuesto a Precio Fijo (FAA Grant Budget)',
  startDate: '01/01/2027',
  endDate: '31/12/2028',
  durationMonths: 24,
  submissionDate: '17 de noviembre de 2026',
  currency: 'Pesos (MXN)',
  rfc: 'CAPR0504148H2',
  fiscalAddress: 'Colonia Reforma, Calle Almendros, Oaxaca de Juárez, Oaxaca CP 68050',
  legalRepresentative: 'Rodrigo Castellanos Perez (Fundador y Director General)',
  secondaryContact: 'Evelyn Irais Arellano Arevalo (Coordinadora de proyecto)',
  targetCoverage: 'Hasta 600 familias rurales e indígenas de hasta 30 comunidades en Oaxaca y Chiapas',
  usaidConfirmation: 'No estará ejecutando otros fondos de USAID a partir de mayo 2022 (Sección 2.H).',
  coherenceNote:
    'Nota de auditoría documental: Sección 1 indica Constitución Legal 01/01/2027 y Sección 2.C declara entidad de nueva creación sin trayectoria previa; sin embargo, Secciones 2.F y 2.G reportan presupuestos ejecutados 2024–2026 ($1,702,014 MXN) y donaciones previas de W.K. Kellogg Foundation y PPD México – PNUD/FMAM.',
};

export const PROPUESTA_SALARIES: PropuestaSalaryItem[] = [
  {
    id: 'prop-sal-1',
    role: 'Dirección Ejecutiva',
    monthlySalaryMxn: 45000,
    headcount: 1,
    months: 24,
    effortPct: 20,
    totalMxn: 216000,
    notes: 'Supervisión institucional, representación, relación con financiadores y aprobación de decisiones (20% dedicación).',
  },
  {
    id: 'prop-sal-2',
    role: 'Coordinación del Proyecto',
    monthlySalaryMxn: 38000,
    headcount: 1,
    months: 24,
    effortPct: 60,
    totalMxn: 547200,
    notes: 'Planificación operativa, coordinación Oaxaca–Chiapas, seguimiento de entregables, riesgos y reportes (60%).',
  },
  {
    id: 'prop-sal-3',
    role: 'Coordinación Técnica de Agroecología',
    monthlySalaryMxn: 32000,
    headcount: 1,
    months: 24,
    effortPct: 60,
    totalMxn: 460800,
    notes: 'Dirección técnica de escuelas de campo, agroecología, bancos de semillas y prácticas de suelo y agua (60%).',
  },
  {
    id: 'prop-sal-4',
    role: 'Coordinación Regional Oaxaca',
    monthlySalaryMxn: 25000,
    headcount: 1,
    months: 24,
    effortPct: 50,
    totalMxn: 300000,
    notes: 'Coordinación territorial, acuerdos comunitarios, supervisión de promotores y logística en Oaxaca (50%).',
  },
  {
    id: 'prop-sal-5',
    role: 'Coordinación Regional Chiapas',
    monthlySalaryMxn: 25000,
    headcount: 1,
    months: 24,
    effortPct: 50,
    totalMxn: 300000,
    notes: 'Coordinación territorial, acuerdos comunitarios, supervisión de promotores y logística en Chiapas (50%).',
  },
  {
    id: 'prop-sal-6',
    role: 'Coordinación de Administración y Finanzas',
    monthlySalaryMxn: 25000,
    headcount: 1,
    months: 24,
    effortPct: 40,
    totalMxn: 240000,
    notes: 'Control presupuestario, compras, expedientes, conciliaciones, comprobación y cumplimiento administrativo (40%).',
  },
  {
    id: 'prop-sal-7',
    role: 'Responsable de MEAL y Salvaguardas',
    monthlySalaryMxn: 30000,
    headcount: 1,
    months: 24,
    effortPct: 40,
    totalMxn: 288000,
    notes: 'Línea base, indicadores, seguimiento, evaluación, mecanismos de quejas, protección de datos y salvaguardas (40%).',
  },
  {
    id: 'prop-sal-8',
    role: 'Promotores/as comunitarios/as (6 puestos)',
    monthlySalaryMxn: 9000,
    headcount: 6,
    months: 24,
    effortPct: 50,
    totalMxn: 648000,
    notes: 'Seis promotores para acompañamiento local, visitas, registros de adopción y seguimiento de parcelas (50% c/u).',
  },
  {
    id: 'prop-sal-9',
    role: 'Especialista en Restauración y Agua',
    monthlySalaryMxn: 25000,
    headcount: 1,
    months: 12,
    effortPct: 50,
    totalMxn: 150000,
    notes: 'Asistencia especializada temporal para diseño y supervisión de restauración, captación/infiltración y obras (50% por 12 meses).',
  },
];

export const PROPUESTA_EQUIPMENT: PropuestaEquipmentItem[] = [
  {
    id: 'prop-eq-1',
    description: 'Computadoras portátiles para coordinación, administración y MEAL',
    unitCostMxn: 22000,
    units: 4,
    totalMxn: 88000,
    notes: 'Adquisición mediante cotizaciones y resguardo patrimonial.',
  },
  {
    id: 'prop-eq-2',
    description: 'Proyectores portátiles para escuelas de campo y asambleas',
    unitCostMxn: 15000,
    units: 2,
    totalMxn: 30000,
    notes: 'Dos equipos compartidos entre Oaxaca y Chiapas para capacitación visual y devolución de resultados.',
  },
];

export const PROPUESTA_ACTIVITIES: PropuestaActivityGroup[] = [
  {
    id: 'prop-act-111',
    code: '1.1.1',
    title: 'Escuelas de campo, parcelas demostrativas y formación agroecológica',
    subtotalMxn: 1220000,
    items: [
      { id: '111-1', description: 'Escuelas de campo agroecológicas (costo participante/día)', unitCostMxn: 600, quantityLabel: '30 pers × 2 días × 12 ciclos', totalMxn: 432000, notes: '12 ciclos formativos con facilitación, práctica y materiales.' },
      { id: '111-2', description: 'Kits para parcelas demostrativas comunitarias', unitCostMxn: 8000, quantityLabel: '30 comunidades × 1 kit', totalMxn: 240000, notes: 'Herramientas menores, insumos agroecológicos básicos y medición.' },
      { id: '111-3', description: 'Materiales didácticos y cuadernos de campo', unitCostMxn: 250, quantityLabel: '600 personas × 1 kit', totalMxn: 150000, notes: 'Registro de prácticas, calendarios agrícolas y seguimiento.' },
      { id: '111-4', description: 'Traslados locales para acompañamiento de escuelas de campo', unitCostMxn: 5500, quantityLabel: '30 comunidades × 1 paquete', totalMxn: 165000, notes: 'Movilidad local con rutas compartidas sujeto a comprobación.' },
      { id: '111-5', description: 'Sedes, logística y accesibilidad para jornadas formativas', unitCostMxn: 233000, quantityLabel: '1 paquete global (24 meses)', totalMxn: 233000, notes: 'Sedes comunitarias, hidratación y accesibilidad.' },
    ],
  },
  {
    id: 'prop-act-121',
    code: '1.2.1',
    title: 'Instalación y fortalecimiento de bancos comunitarios de semillas nativas',
    subtotalMxn: 1500000,
    items: [
      { id: '121-1', description: 'Instalación de bancos comunitarios de semillas nativas', unitCostMxn: 50000, quantityLabel: '30 comunidades × 1 banco', totalMxn: 1500000, notes: 'Acondicionamiento, recipientes, inventario, germinación y custodia con acuerdo de asamblea.' },
    ],
  },
  {
    id: 'prop-act-211',
    code: '2.1.1',
    title: 'Conservación de suelo y agua: zanjas, terrazas y captación/infiltración',
    subtotalMxn: 1100000,
    items: [
      { id: '211-1', description: 'Construcción y rehabilitación de zanjas-bordo y obras de infiltración', unitCostMxn: 14000, quantityLabel: '30 comunidades', totalMxn: 420000, notes: 'Materiales, herramientas menores y asistencia técnica.' },
      { id: '211-2', description: 'Establecimiento o rehabilitación de terrazas y barreras vivas', unitCostMxn: 8000, quantityLabel: '30 comunidades', totalMxn: 240000, notes: 'Estabilización de laderas sujeto a evaluación técnica.' },
      { id: '211-3', description: 'Sistemas sencillos de captación e infiltración de agua', unitCostMxn: 5000, quantityLabel: '30 comunidades', totalMxn: 150000, notes: 'Adecuaciones menores de retención e infiltración.' },
      { id: '211-4', description: 'Herramientas y materiales de trabajo para conservación', unitCostMxn: 4000, quantityLabel: '30 comunidades', totalMxn: 120000, notes: 'Herramientas compartidas de uso comunitario con inventario.' },
      { id: '211-5', description: 'Levantamientos técnicos y priorización de sitios', unitCostMxn: 2000, quantityLabel: '30 comunidades', totalMxn: 60000, notes: 'Recorridos y mediciones de pendiente, erosión y seguridad.' },
      { id: '211-6', description: 'Movilidad y transporte de materiales para obras', unitCostMxn: 2000, quantityLabel: '30 comunidades', totalMxn: 60000, notes: 'Transporte local sujeto a rutas y cotizaciones.' },
      { id: '211-7', description: 'Mantenimiento inicial y reposición menor de materiales', unitCostMxn: 50000, quantityLabel: '1 paquete global', totalMxn: 50000, notes: 'Provisión acotada para mantenimiento preventivo.' },
    ],
  },
  {
    id: 'prop-act-221',
    code: '2.2.1',
    title: 'Restauración comunitaria con especies nativas y mantenimiento',
    subtotalMxn: 1050000,
    items: [
      { id: '221-1', description: 'Producción/adquisición y traslado de plantas nativas', unitCostMxn: 18000, quantityLabel: '30 comunidades', totalMxn: 540000, notes: 'Selección de especies nativas con conocimiento local.' },
      { id: '221-2', description: 'Protección, establecimiento y mantenimiento de áreas restauradas', unitCostMxn: 17000, quantityLabel: '30 comunidades', totalMxn: 510000, notes: 'Protección, reposición y monitoreo (meta preliminar ≥80% supervivencia).' },
    ],
  },
  {
    id: 'prop-act-2313',
    code: '2.3.1.3',
    title: 'Planes comunitarios de adaptación y preparación climática',
    subtotalMxn: 380000,
    items: [
      { id: '2313-1', description: 'Talleres participativos para planes comunitarios de adaptación', unitCostMxn: 8000, quantityLabel: '30 comunidades × 1 plan', totalMxn: 240000, notes: 'Identificación de amenazas, calendario de riesgos y medidas.' },
      { id: '2313-2', description: 'Materiales y herramientas locales para preparación climática', unitCostMxn: 140000, quantityLabel: '1 paquete global', totalMxn: 140000, notes: 'Mapas comunitarios y materiales visuales adaptados a lengua.' },
    ],
  },
  {
    id: 'prop-act-311',
    code: '3.1.1',
    title: 'Acuerdos comunitarios, comités y gobernanza territorial',
    subtotalMxn: 340000,
    items: [
      { id: '311-1', description: 'Asambleas comunitarias y validación de acuerdos', unitCostMxn: 6000, quantityLabel: '30 comunidades', totalMxn: 180000, notes: 'Asambleas de información, consentimiento y rendición de cuentas.' },
      { id: '311-2', description: 'Conformación y capacitación de comités de semillas y restauración', unitCostMxn: 160000, quantityLabel: '1 paquete global', totalMxn: 160000, notes: 'Capacitación, custodia y resolución de conflictos.' },
    ],
  },
  {
    id: 'prop-act-321',
    code: '3.2.1',
    title: 'Participación de mujeres y jóvenes, comunicación y quejas',
    subtotalMxn: 80000,
    items: [
      { id: '321-1', description: 'Sesiones de participación y liderazgo de mujeres y jóvenes', unitCostMxn: 1500, quantityLabel: '30 comunidades', totalMxn: 45000, notes: 'Participación efectiva desagregada.' },
      { id: '321-2', description: 'Materiales bilingües y comunicación comunitaria accesible', unitCostMxn: 800, quantityLabel: '30 comunidades', totalMxn: 24000, notes: 'Traducción/adaptación local y difusión de canales de quejas.' },
      { id: '321-3', description: 'Operación de mecanismo comunitario de quejas y retroalimentación', unitCostMxn: 11000, quantityLabel: '1 paquete global', totalMxn: 11000, notes: 'Canales confidenciales con protección de datos y cierre de casos.' },
    ],
  },
  {
    id: 'prop-act-331',
    code: '3.3.1',
    title: 'Monitoreo, evaluación, aprendizaje y rendición de cuentas (MEAL no salarial)',
    subtotalMxn: 456250,
    items: [
      { id: '331-1', description: 'Línea base, seguimiento, evaluación intermedia y evaluación final', unitCostMxn: 456250, quantityLabel: '1 paquete (24 meses)', totalMxn: 456250, notes: 'Costos no salariales de MEAL: levantamiento, verificación y evaluación final.' },
    ],
  },
];

export const PROPUESTA_BUDGET_SUMMARY = {
  salariesTotalMxn: 3150000,
  equipmentTotalMxn: 118000,
  activitiesTotalMxn: 6126250,
  directCostsArithmeticSumMxn: 9394250, // 3,150,000 + 118,000 + 6,126,250
  indirectCostsMxn: 1018600, // 10% de Minimis sobre base declarada $10,186,000
  arithmeticGrandTotalMxn: 10412850, // 9,394,250 + 1,018,600
  declaredMinimisBaseMxn: 10186000,
  declaredFaaTotalMxn: 11204600, // 10,186,000 + 1,018,600
  formulaDiscrepancyMxn: 791750, // 11,204,600 - 10,412,850 (base $10,186,000 vs directos $9,394,250)
  annualProratedMxn: 5602300, // 11,204,600 / 2 años (24 meses)
};

export const PROPUESTA_HISTORICAL_EXECUTION: PropuestaHistoricalYear[] = [
  { year: 2024, amountMxn: 450000, sourceRef: 'Sección 2.F · Presupuesto Anual 2024 (Pág. 7)' },
  { year: 2025, amountMxn: 560000, sourceRef: 'Sección 2.F · Presupuesto Anual 2025 (Pág. 7)' },
  { year: 2026, amountMxn: 692014, sourceRef: 'Sección 2.F · Presupuesto Anual 2026 (Pág. 7)' },
];

export const PROPUESTA_PRIOR_GRANTS: PropuestaPriorGrant[] = [
  {
    id: 'prior-kellogg',
    projectTitle:
      'Fortalecimiento de la seguridad alimentaria y capacidades agroecológicas de familias rurales mediante prácticas de producción sostenible y conservación de semillas nativas.',
    donor: 'W.K. Kellogg Foundation',
    grantType: 'DONACION',
    amountMxn: 208500,
    beneficiaries: '120 personas',
    contactInfo: '1 Michigan Ave. East, Battle Creek, MI 49017, EE. UU. · Tel: (269) 968-1611',
  },
  {
    id: 'prior-pnud',
    projectTitle:
      'Conservación de la biodiversidad agrícola y restauración comunitaria de ecosistemas mediante prácticas de manejo sostenible del suelo y agua.',
    donor: 'PPD México – PNUD/FMAM',
    grantType: 'DONACION',
    amountMxn: 208500,
    beneficiaries: '150 personas',
    contactInfo: 'ppd.mexico@undp.org · Calle 25, Núm. 187D, Col. García Ginerés, Mérida, Yucatán, México',
  },
];

export const PROPUESTA_TIMELINE = [
  { quarter: 'T1 | Ene–Mar 2027', phase: 'Instalación institucional y preparación', focus: 'Contratación prioritaria, políticas, diagnóstico territorial, línea base, mapeo y acuerdos iniciales.' },
  { quarter: 'T2 | Abr–Jun 2027', phase: 'Selección y diseño comunitario', focus: 'Validación de hasta 30 comunidades, escuelas de campo y diseño de bancos de semillas.' },
  { quarter: 'T3 | Jul–Sep 2027', phase: 'Primer ciclo de implementación', focus: 'Parcelas demostrativas, bancos de semillas, conservación de suelo/agua y restauración inicial.' },
  { quarter: 'T4 | Oct–Dic 2027', phase: 'Consolidación y revisión anual', focus: 'Inventarios, germinación, cosechas/pérdidas, revisión financiera y ajustes al POA.' },
  { quarter: 'T5 | Ene–Mar 2028', phase: 'Segundo ciclo y ampliación focalizada', focus: 'Continuidad de escuelas de campo, diversificación y mantenimiento de obras.' },
  { quarter: 'T6 | Abr–Jun 2028', phase: 'Monitoreo de resultados intermedios', focus: 'Adopción, germinación, participación, supervivencia de plantas y evaluación intermedia.' },
  { quarter: 'T7 | Jul–Sep 2028', phase: 'Transferencia y sostenibilidad', focus: 'Fortalecimiento de comités, planes climáticos, promotores y planes de continuidad.' },
  { quarter: 'T8 | Oct–Dic 2028', phase: 'Cierre y evaluación final', focus: 'Evaluación final vs línea base, cierre técnico-financiero y devolución comunitaria.' },
];
