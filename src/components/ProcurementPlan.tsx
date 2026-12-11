import React from 'react';
import { AlertTriangle, Handshake, Megaphone, Target, Users } from 'lucide-react';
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

const fmtMxn = (n: number) => `$${Math.round(n).toLocaleString('es-MX')}`;

export const ProcurementPlan: React.FC = () => {
  return (
    <section id="di-procuracion" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Plan de procuración 2029</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">Tres motores para sostener el 2029</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">Tres motores: grandes donantes, donantes recurrentes y campañas. El ponderado es una expectativa estadística, no dinero recibido.</p>
      <p className="mt-2 text-xs font-semibold text-emerald-800">Toca cada motor para plegarlo o desplegarlo.</p>
      <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
        <div className="flex items-center gap-2"><Target className="h-5 w-5 text-emerald-700" /><h3 className="font-semibold text-slate-900">Ruta de cobertura 2029</h3></div>
        <p className="mt-1 text-xs text-slate-600">Actualizada al pipeline verificado el 11 dic 2026. Los motores de abajo son el plan original del 26 nov 2026. Ponderado = monto × probabilidad estimada; es una expectativa, no dinero confirmado. <strong className="text-slate-900">Confirmado para 2029 hoy: $0.</strong> Tipo de cambio usado: {TIPO_CAMBIO_MXN_USD.toFixed(2)} MXN/USD.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Piso · continuidad 2029</p>
            <p className="mt-0.5 text-xl font-bold text-slate-900">{fmtMxn(PISO_2029_MXN)}</p>
            <p className="text-xs text-slate-500">Estimado sin aprobar, sin financiador hoy.</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Meta · año 2029 completo</p>
            <p className="mt-0.5 text-xl font-bold text-slate-900">{fmtMxn(META_2029_MXN)}</p>
            <p className="text-xs text-slate-500">= presupuesto 2027 aprobado; decisión de Rodrigo, 26 nov 2026.</p>
          </div>
        </div>
        <div className="mt-4 space-y-3 text-xs">
          <div>
            <div className="flex flex-wrap justify-between gap-1"><span className="text-slate-600">Cobertura del piso en expectativa (ponderado de la ruta)</span><strong className="text-slate-900">{Math.round(coberturaPisoPct)}% · {fmtMxn(ponderadoRuta2029)} de {fmtMxn(PISO_2029_MXN)}</strong></div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-emerald-600" style={{ width: `${Math.min(100, coberturaPisoPct)}%` }} /></div>
            <p className="mt-1 text-slate-500">Sin extensión FAA: {Math.round(coberturaPisoSinFaaPct)}% en expectativa ({fmtMxn(ponderadoSinExtensionFaa)}). Expectativa estadística, no caja.</p>
          </div>
          <div>
            <div className="flex flex-wrap justify-between gap-1"><span className="text-slate-600">Cobertura de la meta en expectativa (ponderado + donantes individuales meta)</span><strong className="text-slate-900">{coberturaMetaPct.toFixed(1)}% · {fmtMxn(ponderadoConIndividuales)} de {fmtMxn(META_2029_MXN)}</strong></div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-emerald-600" style={{ width: `${Math.min(100, coberturaMetaPct)}%` }} /></div>
            <p className="mt-1 text-slate-500">Faltan {fmtMxn(faltanteMetaMxn)} en expectativa, por construir con aciertos grandes y más donantes.</p>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead><tr className="text-slate-500"><th className="px-3 py-2 font-medium">Fuente</th><th className="px-3 py-2 text-right font-medium">Monto solicitado/techo (MXN)</th><th className="px-3 py-2 text-right font-medium">Prob. estimada</th><th className="px-3 py-2 text-right font-medium">Ponderado (MXN)</th><th className="px-3 py-2 font-medium">Cierre</th><th className="px-3 py-2 font-medium">Bloqueador o nota</th></tr></thead>
            <tbody>
              {ruta2029.map((r) => (
                <tr key={r.fuente} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-slate-900">{r.fuente}</td>
                  <td className="px-3 py-2 text-right">{fmtMxn(r.monto)}</td>
                  <td className="px-3 py-2 text-right">{r.prob.toFixed(1)}</td>
                  <td className="px-3 py-2 text-right font-medium">{fmtMxn(r.monto * r.prob)}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{r.cierre}</td>
                  <td className="px-3 py-2 text-slate-600">{r.nota}</td>
                </tr>
              ))}
              <tr className="border-t border-slate-200 bg-slate-50 font-semibold text-slate-900">
                <td className="px-3 py-2">Total de la ruta (techos y supuestos)</td>
                <td className="px-3 py-2 text-right">{fmtMxn(ruta2029.reduce((s, r) => s + r.monto, 0))}</td>
                <td className="px-3 py-2" />
                <td className="px-3 py-2 text-right">{fmtMxn(ponderadoRuta2029)}</td>
                <td className="px-3 py-2" colSpan={2} />
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-600">Donantes individuales 2029 (meta del plan): <strong className="text-slate-900">{fmtMxn(INDIVIDUALES_2029_MXN)}</strong> = {DONANTES_META_2029} × {fmtMxn(CUOTA_MENSUAL_MXN)}/mes; hipótesis, hoy 0 donantes registrados.</p>
        <p className="mt-2 text-xs text-slate-600">Ponderado de la ruta: <strong className="text-slate-900">{fmtMxn(ponderadoRuta2029)}</strong>; con donantes individuales meta: <strong className="text-slate-900">{fmtMxn(ponderadoConIndividuales)}</strong>. Techo de la ruta si todo entrara (montos + individuales): <strong className="text-slate-900">{fmtMxn(techoRuta2029)}</strong>, mayor que la meta: la ruta puede cubrir 2029 si los aciertos se dan; no está asegurado.</p>
        <div className="mt-3 text-xs text-slate-600">
          <p className="font-semibold text-slate-900">Aciertos grandes posibles — sin probabilidad asignada, NO sumados al ponderado:</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>Seeding The Future: hasta USD 250,000 ≈ {fmtMxn(250000 * TIPO_CAMBIO_MXN_USD)}; cierra 15 feb 2027.</li>
            <li>Global EbA Fund: hasta USD 500,000 ≈ {fmtMxn(500000 * TIPO_CAMBIO_MXN_USD)}; ventana hacia sep 2027; exige entidad legalmente reconocida y trabajo existente.</li>
          </ul>
          <p className="mt-2"><span className="font-semibold text-slate-900">Bloqueado hoy — no contado en la ruta:</span> HCLTech USD 250,000–500,000, cierra 24 ene 2027, exige ONG registrada mínimo 3 años.</p>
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
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <details open className="rounded-xl border border-slate-200 p-4">
          <summary className="cursor-pointer list-none"><div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2"><Handshake className="h-5 w-5 text-emerald-700" /><h3 className="font-semibold text-slate-900">Motor 1 · Grandes donantes</h3></div><span className="text-sm font-bold text-slate-900">$5,619,138</span></div><p className="mt-1 text-xs text-slate-500">Toca para plegar o desplegar · Meta 2029 por canal</p></summary>
          <table className="mt-3 w-full text-left text-xs">
            <thead><tr className="text-slate-500"><th className="py-1 pr-2 font-medium">Fuente</th><th className="py-1 pr-2 text-right font-medium">Monto</th><th className="py-1 pr-2 text-right font-medium">Prob.</th><th className="py-1 text-right font-medium">Ponderado</th></tr></thead>
            <tbody>
              {motor1.map((r) => (<tr key={r.fuente} className="border-t border-slate-100"><td className="py-1.5 pr-2">{r.fuente}</td><td className="py-1.5 pr-2 text-right">{r.monto}</td><td className="py-1.5 pr-2 text-right">{r.prob}</td><td className="py-1.5 text-right font-medium">{r.pond}</td></tr>))}
            </tbody>
          </table>
          <div className="mt-3 flex items-baseline justify-between border-t border-slate-200 pt-2 text-sm"><span className="text-slate-600">Ponderado total</span><strong className="text-slate-900">$2,002,178</strong></div>
          <div className="mt-2 flex h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="bg-emerald-600" style={{ flexGrow: 35.6 }} /><div className="bg-slate-200" style={{ flexGrow: 64.4 }} /></div>
          <p className="mt-1 text-xs text-slate-500">Cobertura ponderada: 35.6% de la meta</p>
          <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-50 p-2 text-xs text-amber-900"><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />Regla: si la cobertura es menor de 40% en junio de 2028, se ajusta el alcance del 2029.</p>
        </details>
        <details open className="rounded-xl border border-slate-200 p-4">
          <summary className="cursor-pointer list-none"><div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2"><Users className="h-5 w-5 text-emerald-700" /><h3 className="font-semibold text-slate-900">Motor 2 · Donantes recurrentes</h3></div><span className="text-sm font-bold text-slate-900">40 → 100 → 170</span></div><p className="mt-1 text-xs text-slate-500">Toca para plegar o desplegar · $250 al mes</p></summary>
          <div className="mt-3 space-y-2 text-xs">
            {motor2.map((r) => (<div key={r.label}><div className="flex justify-between"><span className="text-slate-600">{r.label}</span><strong>{r.valor}</strong></div><div className="mt-0.5 flex h-2 overflow-hidden rounded-full bg-slate-100"><div className="bg-emerald-600" style={{ flexGrow: r.g }} /></div></div>))}
          </div>
          <div className="mt-3 flex items-baseline justify-between border-t border-slate-200 pt-2 text-sm"><span className="text-slate-600">Total del trienio</span><strong className="text-slate-900">$930,000</strong></div>
          <p className="mt-2 text-xs text-slate-600">Ingreso mensual meta 2029: <strong>$42,500</strong> (170 × $250).</p>
          <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-600"><Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />Retención meta: ≥ 75% de los donantes recurrentes.</p>
        </details>
        <details open className="rounded-xl border border-slate-200 p-4">
          <summary className="cursor-pointer list-none"><div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2"><Megaphone className="h-5 w-5 text-emerald-700" /><h3 className="font-semibold text-slate-900">Motor 3 · Campañas</h3></div><span className="text-sm font-bold text-slate-900">$270,000</span></div><p className="mt-1 text-xs text-slate-500">Toca para plegar o desplegar · Donativos únicos del trienio</p></summary>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-slate-600">Donantes nuevos</dt><dd className="font-semibold">170</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Costo total de campañas</dt><dd className="font-semibold">$36,000</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Costo por donante (CPA)</dt><dd className="font-semibold">$212</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Meta de CPA</dt><dd className="font-semibold">≤ $300</dd></div>
          </dl>
          <p className="mt-3 text-xs text-slate-600">Siete campañas entre enero de 2027 y marzo de 2029. Cada una recorre la mini-ruta completa, con seguimiento a cada donante nuevo.</p>
        </details>
      </div>
      <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">Lectura: la meta no es dinero en caja; el ponderado prioriza el esfuerzo y solo se cuenta como ingreso cuando el donante confirma.</p>
      <ExampleCampaign />
    </section>
  );
};
