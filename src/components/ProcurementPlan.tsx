import React from 'react';
import { AlertTriangle, Award, BookOpen, Coins, FlaskConical, Flower2, Globe, HeartHandshake, Landmark, Leaf, Rocket, Sparkles, Sprout, Sun, Target, Trophy, Utensils, Wheat, Wind } from 'lucide-react';
import { ExampleCampaign } from './ExampleCampaign';

const motor1 = [
  { fuente: 'Extensión FAA — canal confidencial', monto: '$3,000,000', prob: '0.4', pond: '$1,200,000' },
  { fuente: 'PPD Fase 8', monto: '$850,000', prob: '0.4', pond: '$340,000' },
  { fuente: 'CFHF año 2', monto: '$875,000', prob: '0.3', pond: '$262,500' },
  { fuente: 'Reece', monto: '$345,000', prob: '0.2', pond: '$69,000' },
  { fuente: 'Renovación Kellogg — hipótesis: mismo monto', monto: '$208,500', prob: '0.3', pond: '$62,550' },
  { fuente: 'Nuevo donante grande', monto: '$340,638', prob: '0.2', pond: '$68,128' },
];

const motor2 = [
  { label: '2027 · 40 donantes', valor: '$120,000', g: 40 },
  { label: '2028 · 100 donantes', valor: '$300,000', g: 100 },
  { label: '2029 · 170 donantes', valor: '$510,000', g: 170 },
];

// Ruta de cobertura 2029, actualizada al pipeline verificado el 11 dic 2026.
// Todos los montos son solicitados, techos o hipótesis: ninguno es dinero
// confirmado (confirmado para 2029 hoy: $0). Totales y porcentajes se
// calculan desde estas constantes para que la aritmética no se desvíe.
const TIPO_CAMBIO_MXN_USD = 17.5;
const PISO_2029_MXN = 973500; // continuidad estimada, sin aprobar
const META_2029_MXN = 6219138; // = presupuesto 2027 aprobado
const DONANTES_META_2029 = 170;
const CUOTA_MENSUAL_MXN = 250;
const INDIVIDUALES_2029_MXN = DONANTES_META_2029 * CUOTA_MENSUAL_MXN * 12;

const ruta2029 = [
  { fuente: 'Extensión FAA — canal confidencial', monto: 3000000, prob: 0.4, cierre: 'Por definir', nota: 'Supuesto del plan del 26 nov 2026; monto no confirmado. Depende de resultados 2027.' },
  { fuente: 'PPD Fase 8', monto: 850000, prob: 0.4, cierre: '30 mar 2027', nota: 'Comunidades/paisaje por verificar; figura jurídica; contrapartida 1:1.' },
  { fuente: 'Premio Eugenio Garza Sada', monto: 2000000, prob: 0.2, cierre: '19 mar 2027', nota: 'Proponente externo + constancia fiscal.' },
  { fuente: 'CFHF · USD 50,000/año', monto: 50000 * TIPO_CAMBIO_MXN_USD, prob: 0.3, cierre: '22 dic 2026', nota: 'Solicitante principal por confirmar.' },
  { fuente: 'Keeling Curve Prize · USD 50,000', monto: 50000 * TIPO_CAMBIO_MXN_USD, prob: 0.2, cierre: '15 ene 2027', nota: 'Exige proyecto activo con resultados.' },
  { fuente: 'Reece Foundation · 30,000 AUD', monto: 345000, prob: 0.2, cierre: 'Permanente', nota: 'Postulación en inglés.' },
  { fuente: 'Renovación Kellogg', monto: 208500, prob: 0.3, cierre: 'Por definir', nota: 'Hipótesis: mismo monto; no confirmado.' },
  { fuente: 'MoveNow · USD 10,000', monto: 10000 * TIPO_CAMBIO_MXN_USD, prob: 0.2, cierre: '18 dic 2026', nota: 'Equipo joven 18–30 por verificar.' },
  { fuente: 'Microgrants GYCAF + UNCCD · USD 1,000 c/u', monto: 2 * 1000 * TIPO_CAMBIO_MXN_USD, prob: 0.2, cierre: '31 dic 2026 / 15 ene 2027', nota: 'Liderazgo joven por verificar.' },
];

const ponderadoRuta2029 = ruta2029.reduce((s, r) => s + r.monto * r.prob, 0);
const ponderadoSinExtensionFaa = ruta2029.slice(1).reduce((s, r) => s + r.monto * r.prob, 0);
const ponderadoConIndividuales = ponderadoRuta2029 + INDIVIDUALES_2029_MXN;
const techoRuta2029 = ruta2029.reduce((s, r) => s + r.monto, 0) + INDIVIDUALES_2029_MXN;
const coberturaPisoPct = (ponderadoRuta2029 / PISO_2029_MXN) * 100;
const coberturaPisoSinFaaPct = (ponderadoSinExtensionFaa / PISO_2029_MXN) * 100;
const coberturaMetaPct = (ponderadoConIndividuales / META_2029_MXN) * 100;
const faltanteMetaMxn = META_2029_MXN - ponderadoConIndividuales;

// Fuentes nuevas de la búsqueda profunda del 11 dic 2026. Probabilidades
// CONDICIONALES: suponen figura jurídica A.C. donataria, comunidades
// nombradas y resultados 2027 documentados; sin esos desbloqueos la
// probabilidad efectiva hoy es cercana a cero. Nada es dinero confirmado.
const TIPO_CAMBIO_MXN_EUR_APROX = 20; // aproximado, declarado donde se usa

const fuentesNuevas2029 = [
  { fuente: 'Fondo Semillas (vía colectiva de mujeres)', monto: 900000, prob: 0.3, cierre: 'Bienal, siguiente hacia inicios 2028', nota: 'Rango $600,000–$1,200,000; se suma el punto medio declarado. Liderazgo mayoritario de mujeres por confirmar; no exige donataria propia (vía aliada).' },
  { fuente: 'Actinver Apoya', monto: 500000, prob: 0.3, cierre: 'Anual, edición 2028', nota: 'Solo A.C. donataria autorizada; no IAP.' },
  { fuente: 'Laboratorios Sophia (Corporativa de Fundaciones)', monto: 500000, prob: 0.25, cierre: 'Anual, edición 2028', nota: 'Donataria + mínimo 3 años de constitución A.C.' },
  { fuente: 'Fundación Merced · Impulsa Social', monto: 1000000, prob: 0.2, cierre: 'Anual, edición 2028', nota: 'Monto en 2 años; Eco-Transforma $500,000 es la alternativa. Donataria; cupos mínimos.' },
  { fuente: 'St Andrews Prize · USD 95,000', monto: 95000 * TIPO_CAMBIO_MXN_USD, prob: 0.2, cierre: 'Anual, postular 2027 o 2028', nota: 'Impacto tangible demostrable.' },
  { fuente: 'Food Planet Prize · finalista USD 150,000', monto: 150000 * TIPO_CAMBIO_MXN_USD, prob: 0.1, cierre: 'Nominar antes de may 2028', nota: 'Ganador USD 1,500,000. Premia potencial futuro; huella pública por construir.' },
  { fuente: 'Zayed Sustainability Prize · finalista USD 100,000', monto: 100000 * TIPO_CAMBIO_MXN_USD, prob: 0.1, cierre: 'Cierre ~jun 2028', nota: 'Ganador USD 1,000,000. Resultados probados.' },
  { fuente: 'Premios Biodiversidad Fundación BBVA · €250,000', monto: 250000 * TIPO_CAMBIO_MXN_EUR_APROX, prob: 0.1, cierre: 'Anual, postular 2028/2029', nota: 'Monto aproximado en MXN con TC ~20 MXN/EUR declarado. Reconoce resultados concluidos y medidos.' },
];

const ponderadoFuentesNuevas = fuentesNuevas2029.reduce((s, r) => s + r.monto * r.prob, 0);
const ponderadoRutaAmpliada = ponderadoRuta2029 + ponderadoFuentesNuevas;
const ponderadoAmpliadaConIndividuales = ponderadoRutaAmpliada + INDIVIDUALES_2029_MXN;
const coberturaMetaAmpliadaPct = (ponderadoAmpliadaConIndividuales / META_2029_MXN) * 100;
const faltanteMetaAmpliadaMxn = META_2029_MXN - ponderadoAmpliadaConIndividuales;
const coberturaPisoAmpliadaPct = (ponderadoRutaAmpliada / PISO_2029_MXN) * 100;

const fmtMxn = (n: number) => `$${Math.round(n).toLocaleString('es-MX')}`;

// --- Decoración (solo ilustración SVG en línea; sin cifras ni texto) ---
const rutaIconos = [Coins, Sprout, Trophy, FlaskConical, Wind, Leaf, Wheat, Rocket, Sparkles];
const rutaIconoClases = [
  'bg-emerald-100 text-emerald-800',
  'bg-lime-100 text-lime-800',
  'bg-amber-100 text-amber-800',
  'bg-sky-100 text-sky-800',
  'bg-cyan-100 text-cyan-800',
  'bg-green-100 text-green-800',
  'bg-yellow-100 text-yellow-800',
  'bg-indigo-100 text-indigo-800',
  'bg-teal-100 text-teal-800',
];
const fuentesNuevasIconos = [Flower2, Landmark, BookOpen, HeartHandshake, Globe, Utensils, Sun, Award];
const fuentesNuevasIconoClases = [
  'bg-pink-100 text-pink-800',
  'bg-blue-100 text-blue-800',
  'bg-violet-100 text-violet-800',
  'bg-rose-100 text-rose-800',
  'bg-sky-100 text-sky-800',
  'bg-orange-100 text-orange-800',
  'bg-amber-100 text-amber-800',
  'bg-emerald-100 text-emerald-800',
];

const MaizeStalk: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 C1 -16 1 -34 0 -52" fill="none" stroke="#2E6B45" strokeWidth="3" strokeLinecap="round" />
    <path d="M0 -18 C-14 -22 -22 -34 -24 -46 C-12 -42 -3 -32 0 -18 Z" fill="#4C7F5B" />
    <path d="M0 -26 C14 -30 22 -42 24 -54 C12 -50 3 -40 0 -26 Z" fill="#2E6B45" />
    <path d="M0 -38 C-11 -44 -16 -54 -17 -64 C-7 -59 -1 -50 0 -38 Z" fill="#7FA968" />
    <path d="M0 -44 C11 -50 16 -60 17 -70 C7 -65 1 -56 0 -44 Z" fill="#5E8F6A" />
    <ellipse cx="5" cy="-24" rx="4.5" ry="9" fill="#E9C46A" transform="rotate(18 5 -24)" />
    <path d="M1 -16 C-3 -24 -3 -30 1 -36 C3 -29 3 -22 1 -16 Z" fill="#A8C686" />
    <path d="M0 -52 C-2 -62 -5 -68 -9 -73 M0 -52 C0 -63 1 -70 3 -76 M0 -52 C3 -61 6 -67 10 -71" fill="none" stroke="#C9A86A" strokeWidth="1.8" strokeLinecap="round" />
  </g>
);

const RutaLandscape: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 800 130" preserveAspectRatio="xMidYMid slice" className="block h-24 w-full sm:h-28">
    <defs>
      <linearGradient id="ruta-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#DCEFF7" />
        <stop offset="70%" stopColor="#FBF9F4" />
      </linearGradient>
      <linearGradient id="ruta-field" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#B9D29A" />
        <stop offset="100%" stopColor="#7FA968" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="800" height="130" fill="url(#ruta-sky)" />
    <g stroke="#E9C46A" strokeWidth="3" strokeLinecap="round">
      <path d="M690 4 V12 M658 14 L664 20 M722 14 L716 20 M650 38 H658 M722 38 H730" />
    </g>
    <circle cx="690" cy="38" r="19" fill="#F2C14E" />
    <circle cx="690" cy="38" r="14" fill="#F7D67C" />
    <g fill="#FFFFFF" opacity="0.92">
      <ellipse cx="120" cy="30" rx="42" ry="12" />
      <ellipse cx="150" cy="22" rx="30" ry="11" />
      <ellipse cx="470" cy="24" rx="36" ry="10" />
      <ellipse cx="496" cy="17" rx="24" ry="9" />
    </g>
    <g fill="none" stroke="#183D2B" strokeWidth="2" strokeLinecap="round" opacity="0.55">
      <path d="M300 34 q6 -6 12 0 q6 -6 12 0" />
      <path d="M348 24 q5 -5 10 0 q5 -5 10 0" />
    </g>
    <path d="M0 82 L110 44 L205 76 L320 38 L440 78 L560 46 L680 80 L800 52 L800 130 L0 130 Z" fill="#8FAE9B" opacity="0.75" />
    <path d="M0 96 C140 70 260 88 400 78 C540 68 660 88 800 74 L800 130 L0 130 Z" fill="#5E8F6A" />
    <path d="M0 108 C180 92 420 100 800 94 L800 130 L0 130 Z" fill="url(#ruta-field)" />
    <g stroke="#2E6B45" strokeWidth="2" opacity="0.3">
      <path d="M60 130 L330 102 M210 130 L390 102 M370 130 L450 102 M540 130 L510 102 M700 130 L575 102" />
    </g>
    <path d="M596 130 C640 118 700 122 800 110" fill="none" stroke="#7FB3D5" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
    <path d="M596 130 C640 118 700 122 800 110" fill="none" stroke="#BFE0F2" strokeWidth="2.5" strokeLinecap="round" />
    {/* Banco comunitario de semillas y silo */}
    <g>
      <rect x="96" y="82" width="52" height="34" rx="2" fill="#FBF9F4" stroke="#183D2B" strokeWidth="2" />
      <path d="M90 84 L122 64 L154 84 Z" fill="#183D2B" />
      <rect x="116" y="96" width="12" height="20" rx="5" fill="#2E6B45" />
      <rect x="102" y="90" width="9" height="9" fill="#BFE0F2" stroke="#183D2B" />
      <rect x="133" y="90" width="9" height="9" fill="#BFE0F2" stroke="#183D2B" />
      <path d="M160 116 V84 a11 11 0 0 1 22 0 V116 Z" fill="#E8E2D2" stroke="#183D2B" strokeWidth="2" />
      <path d="M160 94 H182 M160 104 H182" stroke="#A8C686" strokeWidth="3" />
    </g>
    <MaizeStalk x={238} y={122} s={0.72} />
    <MaizeStalk x={308} y={126} s={0.9} />
    <MaizeStalk x={386} y={121} s={0.66} />
    <MaizeStalk x={452} y={127} s={0.95} />
    <MaizeStalk x={528} y={122} s={0.7} />
    <MaizeStalk x={612} y={118} s={0.58} />
    <g fill="#2563EB" opacity="0.75">
      <path d="M560 66 c4 6 6 9 6 12 a6 6 0 1 1 -12 0 c0 -3 2 -6 6 -12 Z" />
      <path d="M584 52 c3 5 5 7 5 10 a5 5 0 1 1 -10 0 c0 -3 2 -5 5 -10 Z" />
    </g>
  </svg>
);

const SeedlingBadge: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" className="h-12 w-12 shrink-0">
    <circle cx="24" cy="24" r="22" fill="#EAF3E2" stroke="#A8C686" strokeWidth="2" />
    <path d="M10 36 C16 32 32 32 38 36 C34 40 14 40 10 36 Z" fill="#8A6B4A" />
    <ellipse cx="24" cy="34" rx="5" ry="3.4" fill="#C9A86A" />
    <path d="M24 33 C24 27 24 22 24 17" fill="none" stroke="#2E6B45" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M24 20 C17 20 12 15 11 8 C18 9 23 13 24 20 Z" fill="#4C7F5B" />
    <path d="M24 17 C31 17 36 12 37 5 C30 6 25 10 24 17 Z" fill="#2E6B45" />
  </svg>
);

const MilpaSunBadge: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" className="h-12 w-12 shrink-0">
    <circle cx="24" cy="24" r="22" fill="#FFF6DE" stroke="#E9C46A" strokeWidth="2" />
    <circle cx="24" cy="13" r="6" fill="#F2C14E" />
    <g stroke="#E9C46A" strokeWidth="2" strokeLinecap="round">
      <path d="M24 3 V5 M13 6 L15 8 M35 6 L33 8 M11 13 H13 M35 13 H37" />
    </g>
    <path d="M9 40 C17 37 31 37 39 40 L39 43 L9 43 Z" fill="#7FA968" />
    <g transform="translate(15 40) scale(0.34)"><path d="M0 0 C1 -16 1 -34 0 -52" fill="none" stroke="#2E6B45" strokeWidth="4" strokeLinecap="round" /><path d="M0 -20 C-14 -24 -22 -36 -24 -48 C-12 -44 -3 -34 0 -20 Z" fill="#4C7F5B" /><path d="M0 -30 C14 -34 22 -46 24 -58 C12 -54 3 -44 0 -30 Z" fill="#2E6B45" /><ellipse cx="5" cy="-26" rx="5" ry="10" fill="#E9C46A" transform="rotate(18 5 -26)" /></g>
    <g transform="translate(24 41) scale(0.42)"><path d="M0 0 C1 -16 1 -34 0 -52" fill="none" stroke="#2E6B45" strokeWidth="4" strokeLinecap="round" /><path d="M0 -20 C-14 -24 -22 -36 -24 -48 C-12 -44 -3 -34 0 -20 Z" fill="#4C7F5B" /><path d="M0 -30 C14 -34 22 -46 24 -58 C12 -54 3 -44 0 -30 Z" fill="#2E6B45" /><ellipse cx="5" cy="-26" rx="5" ry="10" fill="#E9C46A" transform="rotate(18 5 -26)" /></g>
    <g transform="translate(33 40) scale(0.34)"><path d="M0 0 C1 -16 1 -34 0 -52" fill="none" stroke="#2E6B45" strokeWidth="4" strokeLinecap="round" /><path d="M0 -20 C-14 -24 -22 -36 -24 -48 C-12 -44 -3 -34 0 -20 Z" fill="#4C7F5B" /><path d="M0 -30 C14 -34 22 -46 24 -58 C12 -54 3 -44 0 -30 Z" fill="#2E6B45" /><ellipse cx="5" cy="-26" rx="5" ry="10" fill="#E9C46A" transform="rotate(18 5 -26)" /></g>
  </svg>
);

const TreeCoinsBadge: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" className="h-11 w-11 shrink-0">
    <circle cx="24" cy="24" r="22" fill="#E3EFE0" stroke="#2E6B45" strokeWidth="2" />
    <path d="M22 42 C23 34 23 28 21 22 L27 22 C25 28 25 34 26 42 Z" fill="#8A6B4A" />
    <circle cx="24" cy="16" r="11" fill="#2E6B45" />
    <circle cx="15" cy="21" r="7" fill="#4C7F5B" />
    <circle cx="33" cy="21" r="7" fill="#5E8F6A" />
    <g fill="#F2C14E" stroke="#C9A86A">
      <circle cx="19" cy="13" r="3" /><circle cx="29" cy="11" r="3" /><circle cx="24" cy="20" r="3" /><circle cx="14" cy="22" r="2.6" /><circle cx="34" cy="22" r="2.6" />
    </g>
  </svg>
);

const PeopleBadge: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" className="h-11 w-11 shrink-0">
    <circle cx="24" cy="24" r="22" fill="#EAF4FB" stroke="#2563EB" strokeWidth="2" />
    <circle cx="14" cy="19" r="4.5" fill="#7FB3D5" />
    <path d="M6 36 C7 29 21 29 22 36 Z" fill="#2563EB" opacity="0.65" />
    <circle cx="34" cy="19" r="4.5" fill="#A8C686" />
    <path d="M26 36 C27 29 41 29 42 36 Z" fill="#2E6B45" opacity="0.65" />
    <circle cx="24" cy="15" r="5.5" fill="#2E6B45" />
    <path d="M14 38 C15 29 33 29 34 38 Z" fill="#183D2B" />
    <path d="M24 30 c-1.6 -2.4 -6 -1 -6 1.6 c0 2.2 3 3.6 6 5.4 c3 -1.8 6 -3.2 6 -5.4 c0 -2.6 -4.4 -4 -6 -1.6 Z" fill="#F2C14E" />
  </svg>
);

const MegaphoneLeavesBadge: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" className="h-11 w-11 shrink-0">
    <circle cx="24" cy="24" r="22" fill="#F5F2E8" stroke="#A8C686" strokeWidth="2" />
    <path d="M10 20 L32 11 V33 L10 26 Z" fill="#183D2B" />
    <path d="M32 11 L36 9 V35 L32 33 Z" fill="#2563EB" />
    <path d="M14 27 L17 38 H22 L20 28 Z" fill="#2E6B45" />
    <g fill="none" stroke="#2E6B45" strokeWidth="2.2" strokeLinecap="round">
      <path d="M40 16 C42 19 42 25 40 28" />
    </g>
    <path d="M12 14 C8 12 5 12 3 13 C5 16 9 17 12 14 Z" fill="#7FA968" />
    <path d="M16 10 C13 6 10 5 7 5 C8 9 12 11 16 10 Z" fill="#A8C686" />
  </svg>
);

const SeedDivider: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 800 24" preserveAspectRatio="none" className="mt-4 block h-6 w-full">
    <path d="M0 15 H800" stroke="#D8D3C4" strokeWidth="2" />
    {Array.from({ length: 16 }, (_, i) => 25 + i * 50).map((x, i) =>
      i % 2 === 0 ? (
        <g key={x}>
          <path d={`M${x} 16 C${x} 12 ${x} 9 ${x} 7`} fill="none" stroke="#2E6B45" strokeWidth="2" strokeLinecap="round" />
          <path d={`M${x} 10 C${x - 7} 10 ${x - 10} 6 ${x - 11} 2 C${x - 5} 3 ${x - 1} 6 ${x} 10 Z`} fill="#4C7F5B" />
          <path d={`M${x} 8 C${x + 7} 8 ${x + 10} 4 ${x + 11} 0 C${x + 5} 1 ${x + 1} 4 ${x} 8 Z`} fill="#7FA968" />
          <ellipse cx={x} cy="17" rx="4" ry="2.6" fill="#C9A86A" />
        </g>
      ) : (
        <ellipse key={x} cx={x} cy="15" rx="5" ry="3.2" fill="#E9C46A" stroke="#C9A86A" />
      ),
    )}
  </svg>
);

export const ProcurementPlan: React.FC = () => {
  return (
    <section id="di-procuracion" className="rounded-2xl border border-slate-200 border-t-4 border-t-emerald-800 bg-gradient-to-b from-[#FBF9F4] to-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Plan de procuración 2029</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">Tres motores para sostener el 2029</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">Tres motores: grandes donantes, donantes recurrentes y campañas. El ponderado es una expectativa estadística, no dinero recibido.</p>
      <p className="mt-2 text-xs font-semibold text-emerald-800">Toca cada motor para plegarlo o desplegarlo.</p>
      <div className="mt-4 overflow-hidden rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50/70 to-white shadow-sm">
        <div className="border-b border-emerald-100">
          <RutaLandscape />
        </div>
        <div className="p-4">
        <div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#183D2B]"><Target className="h-5 w-5 text-[#A8C686]" /></span><h3 className="text-base font-bold text-[#183D2B]">Ruta de cobertura 2029</h3></div>
        <p className="mt-1 text-xs text-slate-600">Actualizada al pipeline verificado el 11 dic 2026. Los motores de abajo son el plan original del 26 nov 2026. Ponderado = monto × probabilidad estimada; es una expectativa, no dinero confirmado. <strong className="text-slate-900">Confirmado para 2029 hoy: $0.</strong> Tipo de cambio usado: {TIPO_CAMBIO_MXN_USD.toFixed(2)} MXN/USD.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-lg border border-slate-200 border-l-4 border-l-[#A8C686] bg-gradient-to-r from-[#F3F8EC] to-white p-3 shadow-sm">
            <SeedlingBadge />
            <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Piso · continuidad 2029</p>
            <p className="mt-0.5 text-xl font-bold text-slate-900">{fmtMxn(PISO_2029_MXN)}</p>
            <p className="text-xs text-slate-500">Estimado sin aprobar, sin financiador hoy.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-slate-200 border-l-4 border-l-[#2E6B45] bg-gradient-to-r from-[#FFF8E6] to-white p-3 shadow-sm">
            <MilpaSunBadge />
            <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Meta · año 2029 completo</p>
            <p className="mt-0.5 text-xl font-bold text-slate-900">{fmtMxn(META_2029_MXN)}</p>
            <p className="text-xs text-slate-500">= presupuesto 2027 aprobado; decisión de Rodrigo, 26 nov 2026.</p>
            </div>
          </div>
        </div>
        <div className="mt-4 space-y-3 text-xs">
          <div>
            <div className="flex flex-wrap justify-between gap-1"><span className="text-slate-600">Cobertura del piso en expectativa (ponderado de la ruta)</span><strong className="text-slate-900">{Math.round(coberturaPisoPct)}% · {fmtMxn(ponderadoRuta2029)} de {fmtMxn(PISO_2029_MXN)}</strong></div>
            <div className="relative mt-1 h-3.5 overflow-hidden rounded-full bg-slate-200 shadow-inner"><div className="h-full rounded-full bg-gradient-to-r from-[#183D2B] via-[#2E6B45] to-[#A8C686]" style={{ width: `${Math.min(100, coberturaPisoPct)}%`, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0 8px, rgba(255,255,255,0) 8px 16px), linear-gradient(to right, #183D2B, #2E6B45, #A8C686)' }} /><span aria-hidden="true" className="absolute inset-y-0 right-0 w-0.5 bg-[#183D2B]" /></div>
            <p className="mt-1 text-slate-500">Sin extensión FAA: {Math.round(coberturaPisoSinFaaPct)}% en expectativa ({fmtMxn(ponderadoSinExtensionFaa)}). Expectativa estadística, no caja.</p>
          </div>
          <div>
            <div className="flex flex-wrap justify-between gap-1"><span className="text-slate-600">Cobertura de la meta en expectativa (ponderado + donantes individuales meta)</span><strong className="text-slate-900">{coberturaMetaPct.toFixed(1)}% · {fmtMxn(ponderadoConIndividuales)} de {fmtMxn(META_2029_MXN)}</strong></div>
            <div className="relative mt-1 h-3.5 overflow-hidden rounded-full bg-slate-200 shadow-inner"><div className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#2E7D6B] to-[#2E6B45]" style={{ width: `${Math.min(100, coberturaMetaPct)}%`, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0 8px, rgba(255,255,255,0) 8px 16px), linear-gradient(to right, #2563EB, #2E7D6B, #2E6B45)' }} /><span aria-hidden="true" className="absolute inset-y-0 right-0 w-0.5 bg-[#183D2B]" /></div>
            <p className="mt-1 text-slate-500">Faltan {fmtMxn(faltanteMetaMxn)} en expectativa, por construir con aciertos grandes y más donantes.</p>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead><tr className="bg-[#183D2B] text-white"><th className="px-3 py-2 font-medium">Fuente</th><th className="px-3 py-2 text-right font-medium">Monto solicitado/techo (MXN)</th><th className="px-3 py-2 text-right font-medium">Prob. estimada</th><th className="px-3 py-2 text-right font-medium">Ponderado (MXN)</th><th className="px-3 py-2 font-medium">Cierre</th><th className="px-3 py-2 font-medium">Bloqueador o nota</th></tr></thead>
            <tbody>
              {ruta2029.map((r, i) => {
                const Icono = rutaIconos[i];
                return (
                <tr key={r.fuente} className={`border-t border-slate-100 transition-colors hover:bg-emerald-50 ${i % 2 === 1 ? 'bg-[#FBF9F4]' : 'bg-white'}`}>
                  <td className="px-3 py-2 font-medium text-slate-900"><span className="flex items-center gap-2"><span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${rutaIconoClases[i]}`}><Icono className="h-4 w-4" /></span>{r.fuente}</span></td>
                  <td className="px-3 py-2 text-right">{fmtMxn(r.monto)}</td>
                  <td className="px-3 py-2 text-right">{r.prob.toFixed(1)}</td>
                  <td className="px-3 py-2 text-right font-medium">{fmtMxn(r.monto * r.prob)}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{r.cierre}</td>
                  <td className="px-3 py-2 text-slate-600">{r.nota}</td>
                </tr>
                );
              })}
              <tr className="border-t-2 border-emerald-800 bg-emerald-100/70 font-semibold text-slate-900">
                <td className="px-3 py-2">Total de la ruta (techos y supuestos)</td>
                <td className="px-3 py-2 text-right">{fmtMxn(ruta2029.reduce((s, r) => s + r.monto, 0))}</td>
                <td className="px-3 py-2" />
                <td className="px-3 py-2 text-right">{fmtMxn(ponderadoRuta2029)}</td>
                <td className="px-3 py-2" colSpan={2} />
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 flex items-start gap-2 rounded-lg border border-sky-100 bg-sky-50/70 p-2.5 text-xs text-slate-600"><Sprout aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" /><span>Donantes individuales 2029 (meta del plan): <strong className="text-slate-900">{fmtMxn(INDIVIDUALES_2029_MXN)}</strong> = {DONANTES_META_2029} × {fmtMxn(CUOTA_MENSUAL_MXN)}/mes; hipótesis, hoy 0 donantes registrados.</span></p>
        <p className="mt-2 flex items-start gap-2 rounded-lg border border-emerald-100 bg-emerald-50/70 p-2.5 text-xs text-slate-600"><Coins aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6B45]" /><span>Ponderado de la ruta: <strong className="text-slate-900">{fmtMxn(ponderadoRuta2029)}</strong>; con donantes individuales meta: <strong className="text-slate-900">{fmtMxn(ponderadoConIndividuales)}</strong>. Techo de la ruta si todo entrara (montos + individuales): <strong className="text-slate-900">{fmtMxn(techoRuta2029)}</strong>, mayor que la meta: la ruta puede cubrir 2029 si los aciertos se dan; no está asegurado.</span></p>
        <div className="mt-3 rounded-lg border border-sky-200 border-l-4 border-l-[#2563EB] bg-gradient-to-r from-sky-50 to-white p-3 text-xs text-slate-600">
          <p className="flex items-center gap-1.5 font-semibold text-slate-900"><Sparkles aria-hidden="true" className="h-4 w-4 text-[#2563EB]" />Aciertos grandes posibles — sin probabilidad asignada, NO sumados al ponderado:</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>Seeding The Future: hasta USD 250,000 ≈ {fmtMxn(250000 * TIPO_CAMBIO_MXN_USD)}; cierra 15 feb 2027.</li>
            <li>Global EbA Fund: hasta USD 500,000 ≈ {fmtMxn(500000 * TIPO_CAMBIO_MXN_USD)}; ventana hacia sep 2027; exige entidad legalmente reconocida y trabajo existente.</li>
          </ul>
          <p className="mt-2 flex items-start gap-1.5 rounded-md bg-amber-50 p-2"><AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" /><span><span className="font-semibold text-slate-900">Bloqueado hoy — no contado en la ruta:</span> HCLTech USD 250,000–500,000, cierra 24 ene 2027, exige ONG registrada mínimo 3 años.</span></p>
        </div>
        <div className="mt-4">
          <h4 className="text-sm font-bold text-[#183D2B]">Fuentes nuevas · búsqueda profunda 11 dic 2026</h4>
          <p className="mt-1 flex items-start gap-1.5 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900"><AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" /><span>Probabilidades <strong>condicionales</strong>: suponen figura jurídica A.C. donataria, comunidades nombradas y resultados 2027 documentados. Sin esos desbloqueos, la probabilidad efectiva hoy es cercana a cero. Nada de esto es dinero confirmado; confirmado para 2029 sigue en $0.</span></p>
          <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead><tr className="bg-[#1D4ED8] text-white"><th className="px-3 py-2 font-medium">Fuente</th><th className="px-3 py-2 text-right font-medium">Monto solicitado/techo (MXN)</th><th className="px-3 py-2 text-right font-medium">Prob. condicional</th><th className="px-3 py-2 text-right font-medium">Ponderado (MXN)</th><th className="px-3 py-2 font-medium">Ciclo/cierre</th><th className="px-3 py-2 font-medium">Bloqueador o nota</th></tr></thead>
              <tbody>
                {fuentesNuevas2029.map((r, i) => {
                  const Icono = fuentesNuevasIconos[i];
                  return (
                  <tr key={r.fuente} className={`border-t border-slate-100 transition-colors hover:bg-sky-50 ${i % 2 === 1 ? 'bg-[#FBF9F4]' : 'bg-white'}`}>
                    <td className="px-3 py-2 font-medium text-slate-900"><span className="flex items-center gap-2"><span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${fuentesNuevasIconoClases[i]}`}><Icono className="h-4 w-4" /></span>{r.fuente}</span></td>
                    <td className="px-3 py-2 text-right">{fmtMxn(r.monto)}</td>
                    <td className="px-3 py-2 text-right">{r.prob.toFixed(2)}</td>
                    <td className="px-3 py-2 text-right font-medium">{fmtMxn(r.monto * r.prob)}</td>
                    <td className="px-3 py-2">{r.cierre}</td>
                    <td className="px-3 py-2 text-slate-600">{r.nota}</td>
                  </tr>
                  );
                })}
                <tr className="border-t-2 border-[#1D4ED8] bg-sky-100/70 font-semibold text-slate-900">
                  <td className="px-3 py-2">Subtotal fuentes nuevas</td>
                  <td className="px-3 py-2 text-right">{fmtMxn(fuentesNuevas2029.reduce((s, r) => s + r.monto, 0))}</td>
                  <td className="px-3 py-2" />
                  <td className="px-3 py-2 text-right">{fmtMxn(ponderadoFuentesNuevas)}</td>
                  <td className="px-3 py-2" colSpan={2} />
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-3 rounded-lg border border-slate-200 border-l-4 border-l-[#2E6B45] bg-gradient-to-r from-[#F3F8EC] to-white p-3 text-xs text-slate-600">
            <p className="flex items-center gap-1.5 font-semibold text-slate-900"><Sprout aria-hidden="true" className="h-4 w-4 text-[#2E6B45]" />Cultivo relacional / monto no publicado — NO sumados al ponderado:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li><strong className="text-slate-900">Brot für die Welt y Misereor</strong> (Alemania): socios nuevos en Latinoamérica, seguridad alimentaria y semillas; monto no publicado; figura legal y cofinanciamiento.</li>
              <li><strong className="text-slate-900">Thousand Currents y Christensen Fund:</strong> encaje temático exacto (soberanía de semillas en México; pueblos indígenas); acceso relacional, sin convocatoria abierta.</li>
              <li><strong className="text-slate-900">Bosch Community Fund México:</strong> solo por invitación; acepta patrocinador fiscal donatario.</li>
              <li><strong className="text-slate-900">Japón APC</strong> (Embajada): hasta ¥20,000,000 para infraestructura/equipamiento (no salarios); exige figura jurídica; sin conversión a MXN en esta ruta.</li>
              <li><strong className="text-slate-900">Whitley Awards:</strong> £50,000; México elegible; exige éxito previo medible; sin conversión a MXN en esta ruta.</li>
            </ul>
          </div>
          <div className="mt-3 rounded-lg border border-emerald-200 bg-gradient-to-b from-emerald-50/70 to-white p-3 text-xs">
            <p className="font-semibold text-slate-900">Cobertura con la ruta ampliada (expectativa condicional a los desbloqueos)</p>
            <p className="mt-1 text-slate-600">Ponderado ruta original: <strong className="text-slate-900">{fmtMxn(ponderadoRuta2029)}</strong> · + fuentes nuevas: <strong className="text-slate-900">{fmtMxn(ponderadoFuentesNuevas)}</strong> = ponderado ruta ampliada: <strong className="text-slate-900">{fmtMxn(ponderadoRutaAmpliada)}</strong>; con donantes individuales meta ({fmtMxn(INDIVIDUALES_2029_MXN)}): <strong className="text-slate-900">{fmtMxn(ponderadoAmpliadaConIndividuales)}</strong>.</p>
            <div className="mt-3">
              <div className="flex flex-wrap justify-between gap-1"><span className="text-slate-600">Cobertura de la meta · ruta ampliada condicional (ponderado ampliado + individuales)</span><strong className="text-slate-900">{coberturaMetaAmpliadaPct.toFixed(1)}% · {fmtMxn(ponderadoAmpliadaConIndividuales)} de {fmtMxn(META_2029_MXN)}</strong></div>
              <div className="relative mt-1 h-3.5 overflow-hidden rounded-full bg-slate-200 shadow-inner"><div className="h-full rounded-full" style={{ width: `${Math.min(100, coberturaMetaAmpliadaPct)}%`, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0 8px, rgba(255,255,255,0) 8px 16px), linear-gradient(to right, #1D4ED8, #2E7D6B, #A8C686)' }} /><span aria-hidden="true" className="absolute inset-y-0 right-0 w-0.5 bg-[#183D2B]" /></div>
              <p className="mt-1 text-slate-500">Faltan {fmtMxn(faltanteMetaAmpliadaMxn)} en expectativa condicional. Lectura original sin fuentes nuevas: {coberturaMetaPct.toFixed(1)}% de la meta. Expectativa estadística condicionada a figura jurídica, comunidades nombradas y resultados 2027; no caja.</p>
            </div>
            <p className="mt-2 text-slate-600">Cobertura del piso · ruta ampliada condicional: <strong className="text-slate-900">{Math.round(coberturaPisoAmpliadaPct)}%</strong> ({fmtMxn(ponderadoRutaAmpliada)} de {fmtMxn(PISO_2029_MXN)}), frente a {Math.round(coberturaPisoPct)}% de la ruta original.</p>
          </div>
        </div>
        <details className="mt-3 rounded-lg border border-slate-200 bg-white p-3">
          <summary className="cursor-pointer list-none text-xs font-semibold text-emerald-800">Ver más · Los tres desbloqueos de la ruta</summary>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs text-slate-600">
            <li><strong className="text-slate-900">Figura jurídica:</strong> desbloquea HCLTech, Global EbA Fund, la constancia fiscal del Premio Garza Sada y la postulación a PPD Fase 8.</li>
            <li><strong className="text-slate-900">Comunidades nombradas:</strong> necesarias para verificar el paisaje de PPD y para el piloto de CFHF.</li>
            <li><strong className="text-slate-900">Resultados 2027 medidos:</strong> son la base para pedir la extensión FAA, renovar Kellogg y postular al Keeling Curve Prize.</li>
          </ul>
          <p className="mt-2 text-xs text-slate-600">Las probabilidades son estimaciones del pipeline al 11 dic 2026 y los montos son techos o montos solicitados, no adjudicaciones. La regla de decisión de junio de 2028 está en el Motor 1, abajo.</p>
        </details>
        </div>
      </div>
      <SeedDivider />
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <details open className="overflow-hidden rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50/60 to-white p-4 shadow-sm">
          <summary className="cursor-pointer list-none"><div className="-m-4 mb-0 bg-gradient-to-r from-[#183D2B] to-[#2E6B45] p-4"><div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2.5"><TreeCoinsBadge /><h3 className="font-semibold text-white">Motor 1 · Grandes donantes</h3></div><span className="text-sm font-bold text-white">$5,619,138</span></div><p className="mt-1 text-xs text-[#A8C686]">Toca para plegar o desplegar · Meta 2029 por canal</p></div></summary>
          <table className="mt-3 w-full text-left text-xs">
            <thead><tr className="text-slate-500"><th className="py-1 pr-2 font-medium">Fuente</th><th className="py-1 pr-2 text-right font-medium">Monto</th><th className="py-1 pr-2 text-right font-medium">Prob.</th><th className="py-1 text-right font-medium">Ponderado</th></tr></thead>
            <tbody>
              {motor1.map((r) => (<tr key={r.fuente} className="border-t border-slate-100"><td className="py-1.5 pr-2">{r.fuente}</td><td className="py-1.5 pr-2 text-right">{r.monto}</td><td className="py-1.5 pr-2 text-right">{r.prob}</td><td className="py-1.5 text-right font-medium">{r.pond}</td></tr>))}
            </tbody>
          </table>
          <div className="mt-3 flex items-baseline justify-between border-t border-slate-200 pt-2 text-sm"><span className="text-slate-600">Ponderado total</span><strong className="text-slate-900">$2,002,178</strong></div>
          <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-slate-100 shadow-inner"><div className="bg-gradient-to-r from-[#183D2B] to-[#A8C686]" style={{ flexGrow: 35.6, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0 8px, rgba(255,255,255,0) 8px 16px), linear-gradient(to right, #183D2B, #A8C686)' }} /><div className="bg-slate-200" style={{ flexGrow: 64.4 }} /></div>
          <p className="mt-1 text-xs text-slate-500">Cobertura ponderada: 35.6% de la meta</p>
          <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-50 p-2 text-xs text-amber-900"><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />Regla: si la cobertura es menor de 40% en junio de 2028, se ajusta el alcance del 2029.</p>
        </details>
        <details open className="overflow-hidden rounded-xl border border-sky-200 bg-gradient-to-b from-sky-50/70 to-white p-4 shadow-sm">
          <summary className="cursor-pointer list-none"><div className="-m-4 mb-0 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] p-4"><div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2.5"><PeopleBadge /><h3 className="font-semibold text-white">Motor 2 · Donantes recurrentes</h3></div><span className="text-sm font-bold text-white">40 → 100 → 170</span></div><p className="mt-1 text-xs text-sky-100">Toca para plegar o desplegar · $250 al mes</p></div></summary>
          <div className="mt-3 space-y-2 text-xs">
            {motor2.map((r) => (<div key={r.label}><div className="flex justify-between"><span className="text-slate-600">{r.label}</span><strong>{r.valor}</strong></div><div className="mt-0.5 flex h-2.5 overflow-hidden rounded-full bg-slate-100 shadow-inner"><div className="bg-gradient-to-r from-[#2563EB] to-[#2E6B45]" style={{ flexGrow: r.g }} /></div></div>))}
          </div>
          <div className="mt-3 flex items-baseline justify-between border-t border-slate-200 pt-2 text-sm"><span className="text-slate-600">Total del trienio</span><strong className="text-slate-900">$930,000</strong></div>
          <p className="mt-2 text-xs text-slate-600">Ingreso mensual meta 2029: <strong>$42,500</strong> (170 × $250).</p>
          <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-600"><Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />Retención meta: ≥ 75% de los donantes recurrentes.</p>
        </details>
        <details open className="overflow-hidden rounded-xl border border-lime-200 bg-gradient-to-b from-[#F7F3E8] to-white p-4 shadow-sm">
          <summary className="cursor-pointer list-none"><div className="-m-4 mb-0 bg-gradient-to-r from-[#3F6212] to-[#65A30D] p-4"><div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2.5"><MegaphoneLeavesBadge /><h3 className="font-semibold text-white">Motor 3 · Campañas</h3></div><span className="text-sm font-bold text-white">$270,000</span></div><p className="mt-1 text-xs text-lime-100">Toca para plegar o desplegar · Donativos únicos del trienio</p></div></summary>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-slate-600">Donantes nuevos</dt><dd className="font-semibold">170</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Costo total de campañas</dt><dd className="font-semibold">$36,000</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Costo por donante (CPA)</dt><dd className="font-semibold">$212</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Meta de CPA</dt><dd className="font-semibold">≤ $300</dd></div>
          </dl>
          <p className="mt-3 text-xs text-slate-600">Siete campañas entre enero de 2027 y marzo de 2029. Cada una recorre la mini-ruta completa, con seguimiento a cada donante nuevo.</p>
        </details>
      </div>
      <p className="mt-4 rounded-lg border border-slate-200 border-l-4 border-l-[#2E6B45] bg-[#FBF9F4] p-3 text-xs text-slate-600">Lectura: la meta no es dinero en caja; el ponderado prioriza el esfuerzo y solo se cuenta como ingreso cuando el donante confirma.</p>
      <SeedDivider />
      <ExampleCampaign />
    </section>
  );
};
