import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bar,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, CheckCircle2, Plus, RotateCcw, ShieldAlert, Trash2, Zap } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import {
  PROPUESTA_ACTIVITIES,
  PROPUESTA_BUDGET_SUMMARY,
  PROPUESTA_EQUIPMENT,
  PROPUESTA_SALARIES,
} from '../../data/propuestaTecnicaData';

/* ============================================================================
   Consola de pruebas de estrés financiero (configurable, nada precargado)
   ----------------------------------------------------------------------------
   Modelo puro exportado para pruebas. Procedencia de las constantes:
   reparto anual aprobado del modo 'propuesta_faa_11_2m' del contexto
   institucional: 2027 $6,219,138; 2028 $4,985,462; 2029 estimado $973,500.
   Total FAA confirmado $11,204,600 = 2027 + 2028
   (PROPUESTA_BUDGET_SUMMARY.declaredFaaTotalMxn).
   Las partidas de gasto salen de src/data/propuestaTecnicaData.ts y los
   financiadores/objetivos del contexto institucional. No se inventan cifras.
   ========================================================================== */

export const APPROVED_2027_MXN = 6219138;
export const APPROVED_2028_MXN = 4985462;
export const ESTIMATED_2029_MXN = 973500;
export const HORIZON_MONTHS = 36;

const MONTH_NAMES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export function monthLabel(month: number): string {
  const year = 2027 + Math.floor((month - 1) / 12);
  return `${MONTH_NAMES[(month - 1) % 12]} ${year}`;
}

/* ------------------------------ Partidas de gasto ------------------------------ */

export type ExpenseLineKind =
  | 'salario'
  | 'equipo'
  | 'actividad'
  | 'indirectos'
  | 'sin_desglose'
  | 'continuidad2029';

export interface ExpenseLine {
  id: string;
  kind: ExpenseLineKind;
  label: string;
  detail: string;
  totalMxn: number;
  startMonth: number;
  endMonth: number;
}

export function buildExpenseLines(): ExpenseLine[] {
  const lines: ExpenseLine[] = [];
  for (const s of PROPUESTA_SALARIES) {
    lines.push({
      id: s.id,
      kind: 'salario',
      label: `Salario · ${s.role}`,
      detail: `${s.headcount} puesto(s) · ${s.effortPct}% de dedicación · $${s.monthlySalaryMxn.toLocaleString('es-MX')}/mes por puesto (${s.months} meses en la propuesta)`,
      totalMxn: s.totalMxn,
      startMonth: 1,
      endMonth: 24,
    });
  }
  lines.push({
    id: 'equipo',
    kind: 'equipo',
    label: 'Equipo',
    detail: PROPUESTA_EQUIPMENT.map((e) => `${e.units} × ${e.description}`).join(' · '),
    totalMxn: PROPUESTA_EQUIPMENT.reduce((sum, e) => sum + e.totalMxn, 0),
    startMonth: 1,
    endMonth: 24,
  });
  for (const g of PROPUESTA_ACTIVITIES) {
    lines.push({
      id: g.id,
      kind: 'actividad',
      label: `${g.code} · ${g.title}`,
      detail: g.items.map((i) => i.description).join(' · '),
      totalMxn: g.subtotalMxn,
      startMonth: 1,
      endMonth: 24,
    });
  }
  lines.push({
    id: 'indirectos',
    kind: 'indirectos',
    label: 'Costos indirectos (10% de minimis)',
    detail: `10% de minimis sobre la base declarada de $${PROPUESTA_BUDGET_SUMMARY.declaredMinimisBaseMxn.toLocaleString('es-MX')} en la propuesta aprobada.`,
    totalMxn: PROPUESTA_BUDGET_SUMMARY.indirectCostsMxn,
    startMonth: 1,
    endMonth: 24,
  });
  lines.push({
    id: 'sin-desglose',
    kind: 'sin_desglose',
    label: 'Partida sin desglose en la propuesta aprobada',
    detail: `Diferencia entre el total FAA declarado ($${PROPUESTA_BUDGET_SUMMARY.declaredFaaTotalMxn.toLocaleString('es-MX')}) y la suma aritmética de partidas ($${PROPUESTA_BUDGET_SUMMARY.arithmeticGrandTotalMxn.toLocaleString('es-MX')}); la propuesta no la desglosa.`,
    totalMxn: PROPUESTA_BUDGET_SUMMARY.formulaDiscrepancyMxn,
    startMonth: 1,
    endMonth: 24,
  });
  lines.push({
    id: 'continuidad-2029',
    kind: 'continuidad2029',
    label: 'Continuidad 2029 (estimado, sin desglose en los datos)',
    detail: 'Monto estimado 2029, sin aprobar y sin financiamiento confirmado; los datos no traen su desglose por rubro.',
    totalMxn: ESTIMATED_2029_MXN,
    startMonth: 25,
    endMonth: 36,
  });
  return lines;
}

// Pesos por año aprobado: los datos no traen reparto anual por partida, así que
// cada partida de 24 meses se reparte 2027/2028 en la proporción del presupuesto
// anual aprobado y uniforme dentro de cada año (supuesto declarado en pantalla).
const WEIGHT_2027 = APPROVED_2027_MXN / (APPROVED_2027_MXN + APPROVED_2028_MXN);
const WEIGHT_2028 = APPROVED_2028_MXN / (APPROVED_2027_MXN + APPROVED_2028_MXN);

export function baselineLineMonthly(line: ExpenseLine): number[] {
  const monthly = new Array<number>(HORIZON_MONTHS).fill(0);
  if (line.kind === 'continuidad2029') {
    for (let m = 25; m <= 36; m++) monthly[m - 1] = line.totalMxn / 12;
    return monthly;
  }
  for (let m = 1; m <= 12; m++) monthly[m - 1] = (line.totalMxn * WEIGHT_2027) / 12;
  for (let m = 13; m <= 24; m++) monthly[m - 1] = (line.totalMxn * WEIGHT_2028) / 12;
  return monthly;
}

/* ------------------------------ Ingresos (financiadores) ------------------------------ */

export interface DonorLike {
  id: string;
  donorName: string;
  classification: string;
  amountMxn: number;
}

export type DisbursementProfile = 'por_anio' | 'uniforme';

// Solo los financiadores "Confirmado" generan flujo futuro. "Ejercido" es
// histórico (sin efecto en caja 2027–2029). El calendario real de desembolsos
// está por confirmar: el perfil es un supuesto declarado y seleccionable.
export function baselineDonorMonthly(donor: DonorLike, profile: DisbursementProfile): number[] {
  const monthly = new Array<number>(HORIZON_MONTHS).fill(0);
  if (donor.classification !== 'Confirmado') return monthly;
  if (profile === 'uniforme') {
    for (let m = 1; m <= 24; m++) monthly[m - 1] = donor.amountMxn / 24;
  } else {
    for (let m = 1; m <= 12; m++) monthly[m - 1] = (donor.amountMxn * WEIGHT_2027) / 12;
    for (let m = 13; m <= 24; m++) monthly[m - 1] = (donor.amountMxn * WEIGHT_2028) / 12;
  }
  return monthly;
}

export interface Baseline {
  lines: ExpenseLine[];
  outflowByLine: Record<string, number[]>;
  inflowByDonor: Record<string, number[]>;
  inflow: number[];
  outflow: number[];
}

export function buildBaseline(donors: DonorLike[], profile: DisbursementProfile): Baseline {
  const lines = buildExpenseLines();
  const outflowByLine: Record<string, number[]> = {};
  const outflow = new Array<number>(HORIZON_MONTHS).fill(0);
  for (const line of lines) {
    const monthly = baselineLineMonthly(line);
    outflowByLine[line.id] = monthly;
    monthly.forEach((v, i) => {
      outflow[i] += v;
    });
  }
  const inflowByDonor: Record<string, number[]> = {};
  const inflow = new Array<number>(HORIZON_MONTHS).fill(0);
  for (const donor of donors) {
    const monthly = baselineDonorMonthly(donor, profile);
    inflowByDonor[donor.id] = monthly;
    monthly.forEach((v, i) => {
      inflow[i] += v;
    });
  }
  return { lines, outflowByLine, inflowByDonor, inflow, outflow };
}

/* ------------------------------ Choques y palancas ------------------------------ */

export type ShockKind =
  | 'reducir_ingreso'
  | 'retrasar_ingreso'
  | 'aumentar_gasto'
  | 'gasto_extraordinario'
  | 'aumentar_demanda';

export interface Shock {
  id: string;
  kind: ShockKind;
  /** Financiador (ingreso) o partida de gasto (aumentar_gasto); '' si no aplica. */
  targetId: string;
  mode: 'pct' | 'monto';
  /**
   * Magnitud según tipo: % (pct), monto total MXN en el periodo repartido en
   * partes iguales entre sus meses (monto), meses de retraso
   * (retrasar_ingreso) o monto único MXN (gasto_extraordinario).
   */
  magnitude: number;
  startMonth: number; // 1..36
  durationMonths: number | null; // null = permanente hasta el fin del horizonte
}

export interface Lever {
  id: string;
  kind: 'recortar_rubro' | 'pausar_actividad';
  targetId: string;
  pct: number; // 0..100
  startMonth: number;
  durationMonths: number | null;
}

function windowMonths(startMonth: number, durationMonths: number | null): number[] {
  const start = Math.min(Math.max(1, Math.round(startMonth) || 1), HORIZON_MONTHS);
  const end =
    durationMonths === null
      ? HORIZON_MONTHS
      : Math.min(HORIZON_MONTHS, start + Math.max(1, Math.round(durationMonths) || 1) - 1);
  const months: number[] = [];
  for (let m = start; m <= end; m++) months.push(m);
  return months;
}

export interface LeverEffect {
  leverId: string;
  freedTotalMxn: number;
  freedMonthlyAvgMxn: number;
  activeMonths: number;
  fromMonth: number;
}

export interface ScenarioResult {
  inflow: number[];
  outflow: number[];
  outflowByLine: Record<string, number[]>;
  leverEffects: LeverEffect[];
}

/**
 * Aplica choques en el orden de la lista y después las palancas.
 * Reglas declaradas en pantalla:
 * - Aumentos porcentuales de gasto y demanda se calculan sobre el gasto base
 *   de la línea y se suman (no se componen).
 * - Reducciones porcentuales de ingreso se aplican sobre el ingreso vigente
 *   en ese momento de la lista.
 * - Montos totales se reparten en partes iguales entre los meses del periodo;
 *   en gasto, solo entre meses donde la partida tiene gasto base.
 * - Un ingreso retrasado más allá de dic 2029 no entra en el horizonte.
 * - Las palancas recortan el gasto vigente (ya con choques) y nunca crean ingreso.
 */
export function applyScenario(baseline: Baseline, shocks: Shock[], levers: Lever[]): ScenarioResult {
  const inflowByDonor: Record<string, number[]> = {};
  for (const [id, series] of Object.entries(baseline.inflowByDonor)) inflowByDonor[id] = [...series];
  const outflowByLine: Record<string, number[]> = {};
  for (const [id, series] of Object.entries(baseline.outflowByLine)) outflowByLine[id] = [...series];
  const extraordinary = new Array<number>(HORIZON_MONTHS).fill(0);

  for (const shock of shocks) {
    if (shock.kind === 'reducir_ingreso') {
      const series = inflowByDonor[shock.targetId];
      if (!series) continue;
      const months = windowMonths(shock.startMonth, shock.durationMonths);
      if (shock.mode === 'pct') {
        const factor = Math.max(0, 1 - shock.magnitude / 100);
        for (const m of months) series[m - 1] *= factor;
      } else {
        const perMonth = months.length > 0 ? shock.magnitude / months.length : 0;
        for (const m of months) series[m - 1] = Math.max(0, series[m - 1] - perMonth);
      }
    } else if (shock.kind === 'retrasar_ingreso') {
      const series = inflowByDonor[shock.targetId];
      if (!series) continue;
      const delay = Math.max(0, Math.round(shock.magnitude) || 0);
      const shifted = new Array<number>(HORIZON_MONTHS).fill(0);
      series.forEach((v, i) => {
        const target = i + delay;
        if (target < HORIZON_MONTHS) shifted[target] += v;
      });
      inflowByDonor[shock.targetId] = shifted;
    } else if (shock.kind === 'aumentar_gasto') {
      const series = outflowByLine[shock.targetId];
      const base = baseline.outflowByLine[shock.targetId];
      if (!series || !base) continue;
      const months = windowMonths(shock.startMonth, shock.durationMonths).filter((m) => base[m - 1] > 0);
      if (shock.mode === 'pct') {
        for (const m of months) series[m - 1] += (base[m - 1] * shock.magnitude) / 100;
      } else {
        const perMonth = months.length > 0 ? shock.magnitude / months.length : 0;
        for (const m of months) series[m - 1] += perMonth;
      }
    } else if (shock.kind === 'gasto_extraordinario') {
      const m = Math.min(Math.max(1, Math.round(shock.startMonth) || 1), HORIZON_MONTHS);
      extraordinary[m - 1] += shock.magnitude;
    } else if (shock.kind === 'aumentar_demanda') {
      const months = windowMonths(shock.startMonth, shock.durationMonths);
      for (const line of baseline.lines) {
        if (line.kind !== 'actividad') continue;
        const series = outflowByLine[line.id];
        const base = baseline.outflowByLine[line.id];
        for (const m of months) series[m - 1] += (base[m - 1] * shock.magnitude) / 100;
      }
    }
  }

  const leverEffects: LeverEffect[] = [];
  for (const lever of levers) {
    const series = outflowByLine[lever.targetId];
    const months = windowMonths(lever.startMonth, lever.durationMonths);
    let freed = 0;
    let activeMonths = 0;
    if (series) {
      const pct = Math.min(100, Math.max(0, lever.pct));
      for (const m of months) {
        const cut = (series[m - 1] * pct) / 100;
        if (cut > 0) activeMonths += 1;
        series[m - 1] -= cut;
        freed += cut;
      }
    }
    leverEffects.push({
      leverId: lever.id,
      freedTotalMxn: freed,
      freedMonthlyAvgMxn: activeMonths > 0 ? freed / activeMonths : 0,
      activeMonths,
      fromMonth: lever.startMonth,
    });
  }

  const inflow = new Array<number>(HORIZON_MONTHS).fill(0);
  Object.values(inflowByDonor).forEach((series) =>
    series.forEach((v, i) => {
      inflow[i] += v;
    })
  );
  const outflow = [...extraordinary];
  Object.values(outflowByLine).forEach((series) =>
    series.forEach((v, i) => {
      outflow[i] += v;
    })
  );

  return { inflow, outflow, outflowByLine, leverEffects };
}

/* ------------------------------ Flujo y semáforo ------------------------------ */

export interface FlowResult {
  saldo: number[];
  criticalMonth: number | null;
  minSaldo: number;
  minSaldoMonth: number;
  finalSaldo: number;
  maxDeficit: number;
}

export function computeFlow(inflow: number[], outflow: number[]): FlowResult {
  const saldo: number[] = [];
  let acc = 0;
  let criticalMonth: number | null = null;
  let minSaldo = Infinity;
  let minSaldoMonth = 1;
  for (let i = 0; i < HORIZON_MONTHS; i++) {
    acc += inflow[i] - outflow[i];
    saldo.push(acc);
    // Tolerancia de redondeo: crítico si el saldo es negativo por más de $0.50.
    if (criticalMonth === null && acc < -0.5) criticalMonth = i + 1;
    if (acc < minSaldo) {
      minSaldo = acc;
      minSaldoMonth = i + 1;
    }
  }
  return {
    saldo,
    criticalMonth,
    minSaldo,
    minSaldoMonth,
    finalSaldo: acc,
    maxDeficit: Math.max(0, -minSaldo),
  };
}

export type Semaphore = 'verde' | 'ambar' | 'rojo';

/**
 * Regla declarada en pantalla:
 * - Rojo: mes crítico en 2027–2028 (meses 1–24) o brecha nueva mayor al 10% de lo confirmado.
 * - Verde: sin mes crítico en 2027–2028 y brecha nueva de $0 (o mejora).
 * - Ámbar: cualquier otro caso (p. ej. mes crítico en 2029 con brecha nueva positiva ≤10%).
 */
export function evaluateSemaphore(shocked: FlowResult, brechaNueva: number, confirmedMxn: number): Semaphore {
  if ((shocked.criticalMonth !== null && shocked.criticalMonth <= 24) || brechaNueva > confirmedMxn * 0.1) {
    return 'rojo';
  }
  if ((shocked.criticalMonth === null || shocked.criticalMonth >= 25) && brechaNueva <= 1) {
    return 'verde';
  }
  return 'ambar';
}

export interface ActivityExposure {
  line: ExpenseLine;
  remainingMxn: number;
  totalPlannedMxn: number;
  pctExposed: number;
}

/** Gasto planeado restante por grupo de actividad desde un mes, mayor a menor. */
export function activityExposure(baseline: Baseline, scenario: ScenarioResult, fromMonth: number): ActivityExposure[] {
  return baseline.lines
    .filter((l) => l.kind === 'actividad')
    .map((line) => {
      const series = scenario.outflowByLine[line.id];
      let remaining = 0;
      for (let m = fromMonth; m <= HORIZON_MONTHS; m++) remaining += series[m - 1];
      const totalPlanned = baseline.outflowByLine[line.id].reduce((a, b) => a + b, 0);
      return {
        line,
        remainingMxn: remaining,
        totalPlannedMxn: totalPlanned,
        pctExposed: totalPlanned > 0 ? (remaining / totalPlanned) * 100 : 0,
      };
    })
    .sort((a, b) => b.remainingMxn - a.remainingMxn);
}

export interface Evaluation {
  baseline: Baseline;
  baselineFlow: FlowResult;
  scenario: ScenarioResult;
  shockedFlow: FlowResult;
  brechaNueva: number;
  semaphore: Semaphore;
}

export function evaluateScenario(
  donors: DonorLike[],
  profile: DisbursementProfile,
  shocks: Shock[],
  levers: Lever[]
): Evaluation {
  const baseline = buildBaseline(donors, profile);
  const baselineFlow = computeFlow(baseline.inflow, baseline.outflow);
  const scenario = applyScenario(baseline, shocks, levers);
  const shockedFlow = computeFlow(scenario.inflow, scenario.outflow);
  const brechaNueva = baselineFlow.finalSaldo - shockedFlow.finalSaldo;
  const confirmedMxn = donors
    .filter((d) => d.classification === 'Confirmado')
    .reduce((s, d) => s + d.amountMxn, 0);
  return {
    baseline,
    baselineFlow,
    scenario,
    shockedFlow,
    brechaNueva,
    semaphore: evaluateSemaphore(shockedFlow, brechaNueva, confirmedMxn),
  };
}

/* ------------------------------ Interfaz ------------------------------ */

const fmtMxn = (v: number) => `$${Math.round(v).toLocaleString('es-MX')}`;
const fmtSignedMxn = (v: number) => (v < -0.5 ? `-${fmtMxn(Math.abs(v))}` : fmtMxn(v));

const SHOCK_KIND_OPTIONS: { kind: ShockKind; label: string }[] = [
  { kind: 'reducir_ingreso', label: 'Reducir o eliminar un ingreso confirmado' },
  { kind: 'retrasar_ingreso', label: 'Retrasar un ingreso confirmado' },
  { kind: 'aumentar_gasto', label: 'Aumentar un rubro de gasto' },
  { kind: 'gasto_extraordinario', label: 'Gasto extraordinario único' },
  { kind: 'aumentar_demanda', label: 'Aumentar demanda de beneficiarios' },
];

const MAX_SHOCKS = 6;
const MAX_LEVERS = 6;

function durationText(durationMonths: number | null): string {
  return durationMonths === null ? 'permanente' : `durante ${durationMonths} mes(es)`;
}

function describeShock(shock: Shock, donors: DonorLike[], lines: ExpenseLine[]): string {
  const donorName = donors.find((d) => d.id === shock.targetId)?.donorName ?? 'financiador';
  const lineLabel = lines.find((l) => l.id === shock.targetId)?.label ?? 'rubro';
  const from = `desde mes ${shock.startMonth} (${monthLabel(shock.startMonth)})`;
  switch (shock.kind) {
    case 'reducir_ingreso':
      return shock.mode === 'pct'
        ? `Reducir ${shock.magnitude}% el ingreso de ${donorName}, ${from}, ${durationText(shock.durationMonths)}`
        : `Reducir ${fmtMxn(shock.magnitude)} en total el ingreso de ${donorName}, ${from}, ${durationText(shock.durationMonths)}`;
    case 'retrasar_ingreso':
      return `Retrasar ${shock.magnitude} mes(es) el ingreso de ${donorName}`;
    case 'aumentar_gasto':
      return shock.mode === 'pct'
        ? `Aumentar ${shock.magnitude}% el gasto de ${lineLabel}, ${from}, ${durationText(shock.durationMonths)}`
        : `Aumentar ${fmtMxn(shock.magnitude)} en total el gasto de ${lineLabel}, ${from}, ${durationText(shock.durationMonths)}`;
    case 'gasto_extraordinario':
      return `Gasto extraordinario único de ${fmtMxn(shock.magnitude)} en mes ${shock.startMonth} (${monthLabel(shock.startMonth)})`;
    case 'aumentar_demanda':
      return `Aumentar demanda ${shock.magnitude}% (sobre hasta 600 familias / 30 comunidades), ${from}, ${durationText(shock.durationMonths)}`;
  }
}

function describeLever(lever: Lever, lines: ExpenseLine[]): string {
  const lineLabel = lines.find((l) => l.id === lever.targetId)?.label ?? 'rubro';
  const verb = lever.kind === 'pausar_actividad' ? 'Pausar/reducir' : 'Recortar';
  return `${verb} ${lever.pct}% de ${lineLabel}, desde mes ${lever.startMonth} (${monthLabel(lever.startMonth)}), ${durationText(lever.durationMonths)}`;
}

const inputClass =
  'w-full border border-[#D8D3C4] rounded px-2 py-1.5 text-xs bg-white text-[#333B37] focus:outline-none focus:border-[#2E6B45]';
const labelClass = 'block text-[11px] font-semibold text-[#5A655E] mb-1';

const SHOCK_KIND_HELP: Record<ShockKind, string> = {
  reducir_ingreso: 'En palabras simples: el financiador entrega menos dinero.',
  retrasar_ingreso: 'En palabras simples: el dinero llega meses después, pero el gasto no espera.',
  aumentar_gasto: 'En palabras simples: ese gasto cuesta más cada mes.',
  gasto_extraordinario: 'En palabras simples: un pago único imprevisto en un mes.',
  aumentar_demanda:
    'En palabras simples: hay más familias o comunidades que atender con el mismo presupuesto.',
};

function PercentChips({
  value,
  onSelect,
}: {
  value: number;
  onSelect: (pct: number) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5 mt-1.5" aria-label="Porcentajes rápidos">
      {[10, 25, 50, 100].map((pct) => (
        <button
          key={pct}
          type="button"
          onClick={() => onSelect(pct)}
          className={`px-2 py-1 rounded-full border text-[11px] font-bold transition-colors ${
            value === pct
              ? 'bg-[#183D2B] border-[#183D2B] text-white'
              : 'bg-white border-[#D8D3C4] text-[#183D2B] hover:border-[#2E6B45] hover:bg-[#EDF5EE]'
          }`}
          aria-pressed={value === pct}
        >
          {pct}%
        </button>
      ))}
    </div>
  );
}

function MonthSelect({
  value,
  onChange,
}: {
  value: number;
  onChange: (month: number) => void;
}) {
  return (
    <select className={inputClass} value={value} onChange={(e) => onChange(Number(e.target.value))}>
      {Array.from({ length: HORIZON_MONTHS }, (_, i) => i + 1).map((m) => (
        <option key={m} value={m}>
          Mes {m} · {monthLabel(m)}
        </option>
      ))}
    </select>
  );
}

function DurationControl({
  durationMonths,
  onChange,
}: {
  durationMonths: number | null;
  onChange: (durationMonths: number | null) => void;
}) {
  const permanent = durationMonths === null;
  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        min={1}
        max={36}
        disabled={permanent}
        value={permanent ? '' : durationMonths}
        placeholder="—"
        onChange={(e) => onChange(Math.max(1, Math.min(36, Number(e.target.value) || 1)))}
        className={`${inputClass} disabled:opacity-40`}
      />
      <label className="flex items-center gap-1.5 whitespace-nowrap cursor-pointer">
        <input
          type="checkbox"
          checked={permanent}
          onChange={(e) => onChange(e.target.checked ? null : 12)}
          className="accent-[#2E6B45]"
        />
        <span>Permanente</span>
      </label>
    </div>
  );
}

function ExpenseLineOptions({ lines }: { lines: ExpenseLine[] }) {
  const groups: { label: string; kinds: ExpenseLineKind[] }[] = [
    { label: 'Salarios', kinds: ['salario'] },
    { label: 'Actividades', kinds: ['actividad'] },
    { label: 'Equipo, indirectos y sin desglose', kinds: ['equipo', 'indirectos', 'sin_desglose'] },
    { label: 'Continuidad 2029', kinds: ['continuidad2029'] },
  ];
  return (
    <>
      {groups.map((group) => (
        <optgroup key={group.label} label={group.label}>
          {lines
            .filter((l) => group.kinds.includes(l.kind))
            .map((l) => (
              <option key={l.id} value={l.id}>
                {l.label} — {fmtMxn(l.totalMxn)}
                {l.kind === 'continuidad2029' ? ' (2029)' : ' (24 meses)'}
              </option>
            ))}
        </optgroup>
      ))}
    </>
  );
}

export const StressSimulatorView: React.FC = () => {
  const {
    donors,
    budgetMode,
    totalBudgetMxn,
    confirmedFundingMxn,
    receivedFundingMxn,
    executedFundingMxn,
    requestedFundingMxn,
    financialGapMxn,
    objectives,
  } = useInstitutional();

  const [profile, setProfile] = useState<DisbursementProfile>('por_anio');
  const [shocks, setShocks] = useState<Shock[]>([]);
  const [levers, setLevers] = useState<Lever[]>([]);
  const [exampleStep, setExampleStep] = useState<0 | 1 | 2>(0);
  const idCounter = useRef(1);
  const nextId = (prefix: string) => `${prefix}-${idCounter.current++}`;

  // La barra de resumen se pega debajo del encabezado fijo del LayoutShell
  // (sticky top-0 z-20), cuya altura cambia cuando envuelve en pantallas
  // chicas; se mide en vivo para que nunca tape el título de la sección.
  const [stickyTop, setStickyTop] = useState(76);
  useEffect(() => {
    const header = document.querySelector('header');
    if (!header) return;
    const measure = () => setStickyTop(header.offsetHeight + 8);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const donorLikes: DonorLike[] = useMemo(
    () =>
      donors.map((d) => ({
        id: d.id,
        donorName: d.donorName,
        classification: d.classification,
        amountMxn: d.amountMxn,
      })),
    [donors]
  );
  const confirmedDonors = donorLikes.filter((d) => d.classification === 'Confirmado');
  const historicalDonors = donorLikes.filter((d) => d.classification === 'Ejercido');

  const evaluation = useMemo(
    () => evaluateScenario(donorLikes, profile, shocks, levers),
    [donorLikes, profile, shocks, levers]
  );
  const { baseline, baselineFlow, scenario, shockedFlow, brechaNueva, semaphore } = evaluation;
  const lines = baseline.lines;
  const activityLines = lines.filter((l) => l.kind === 'actividad');

  const exposureFromMonth = shockedFlow.criticalMonth ?? 25;
  const exposure = useMemo(
    () => activityExposure(baseline, scenario, exposureFromMonth),
    [baseline, scenario, exposureFromMonth]
  );
  const sortedObjectives = useMemo(
    () => [...objectives].sort((a, b) => b.linkedBudgetMxn - a.linkedBudgetMxn),
    [objectives]
  );

  const chartData = useMemo(
    () =>
      Array.from({ length: HORIZON_MONTHS }, (_, i) => ({
        mes: monthLabel(i + 1),
        Ingreso: Math.round(scenario.inflow[i]),
        Gasto: Math.round(scenario.outflow[i]),
        'Saldo antes': Math.round(baselineFlow.saldo[i]),
        'Saldo después': Math.round(shockedFlow.saldo[i]),
      })),
    [scenario, baselineFlow, shockedFlow]
  );

  const resetAll = () => {
    setShocks([]);
    setLevers([]);
    setProfile('por_anio');
    setExampleStep(0);
  };

  const makeExampleShocks = (): Shock[] => [
    {
      id: nextId('ejemplo-choque'),
      kind: 'reducir_ingreso',
      targetId: confirmedDonors[0]?.id ?? '',
      mode: 'pct',
      magnitude: 15,
      startMonth: 13,
      durationMonths: null,
    },
    {
      id: nextId('ejemplo-choque'),
      kind: 'aumentar_gasto',
      targetId: 'prop-act-121',
      mode: 'pct',
      magnitude: 20,
      startMonth: 13,
      durationMonths: null,
    },
    {
      id: nextId('ejemplo-choque'),
      kind: 'gasto_extraordinario',
      targetId: '',
      mode: 'monto',
      magnitude: 350000,
      startMonth: 16,
      durationMonths: 1,
    },
  ];

  const makeExampleLever = (): Lever => ({
    id: nextId('ejemplo-palanca'),
    kind: 'pausar_actividad',
    targetId: 'prop-act-221',
    pct: 50,
    startMonth: 17,
    durationMonths: null,
  });

  const loadExampleStep1 = () => {
    setProfile('por_anio');
    setShocks(makeExampleShocks());
    setLevers([]);
    setExampleStep(1);
  };

  const loadExampleStep2 = () => {
    if (exampleStep === 1) {
      setLevers([makeExampleLever()]);
    } else {
      // Si se presiona primero, carga también el Paso 1 para que el ejemplo
      // siempre se pueda seguir en orden sin callejones sin salida.
      setProfile('por_anio');
      setShocks(makeExampleShocks());
      setLevers([makeExampleLever()]);
    }
    setExampleStep(2);
  };

  const addShock = () => {
    if (shocks.length >= MAX_SHOCKS) return;
    setExampleStep(0);
    setShocks((prev) => [
      ...prev,
      {
        id: nextId('choque'),
        kind: 'reducir_ingreso',
        targetId: confirmedDonors[0]?.id ?? '',
        mode: 'pct',
        magnitude: 0,
        startMonth: 1,
        durationMonths: null,
      },
    ]);
  };

  const updateShock = (id: string, patch: Partial<Shock>) => {
    setExampleStep(0);
    setShocks((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const changeShockKind = (shock: Shock, kind: ShockKind) => {
    const targetId =
      kind === 'reducir_ingreso' || kind === 'retrasar_ingreso'
        ? confirmedDonors[0]?.id ?? ''
        : kind === 'aumentar_gasto'
          ? lines[0]?.id ?? ''
          : '';
    updateShock(shock.id, {
      kind,
      targetId,
      mode: kind === 'gasto_extraordinario' ? 'monto' : 'pct',
      magnitude: 0,
    });
  };

  const addLever = () => {
    if (levers.length >= MAX_LEVERS) return;
    setExampleStep(0);
    setLevers((prev) => [
      ...prev,
      {
        id: nextId('palanca'),
        kind: 'recortar_rubro',
        targetId: lines[0]?.id ?? '',
        pct: 0,
        startMonth: 1,
        durationMonths: null,
      },
    ]);
  };

  const updateLever = (id: string, patch: Partial<Lever>) => {
    setExampleStep(0);
    setLevers((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  };

  const changeLeverKind = (lever: Lever, kind: Lever['kind']) => {
    const validLines = kind === 'pausar_actividad' ? activityLines : lines;
    const targetId = validLines.some((l) => l.id === lever.targetId)
      ? lever.targetId
      : validLines[0]?.id ?? '';
    updateLever(lever.id, { kind, targetId });
  };

  const semaphoreStyle: Record<Semaphore, { dot: string; text: string; label: string }> = {
    verde: { dot: 'bg-[#2E6B45]', text: 'text-[#2E6B45]', label: 'Verde' },
    ambar: { dot: 'bg-[#E89B38]', text: 'text-[#9C6114]', label: 'Ámbar' },
    rojo: { dot: 'bg-[#C94C4C]', text: 'text-[#C94C4C]', label: 'Rojo' },
  };
  const sem = semaphoreStyle[semaphore];

  const criticalText = (flow: FlowResult) =>
    flow.criticalMonth === null
      ? 'Sin mes crítico'
      : `Mes ${flow.criticalMonth} · ${monthLabel(flow.criticalMonth)}`;

  const plainResultSentence = (() => {
    if (shocks.length === 0 && levers.length === 0) {
      return baselineFlow.criticalMonth === null
        ? `Sin choques: estás viendo la línea base. El dinero alcanza durante todo el horizonte y el saldo al cierre sería ${fmtSignedMxn(baselineFlow.finalSaldo)}.`
        : `Sin choques: estás viendo la línea base. El primer saldo negativo aparece en ${monthLabel(baselineFlow.criticalMonth)} (mes ${baselineFlow.criticalMonth}) y el saldo al cierre sería ${fmtSignedMxn(baselineFlow.finalSaldo)}.`;
    }

    const subject =
      shocks.length > 0 && levers.length > 0
        ? 'Con estos choques y palancas'
        : shocks.length > 0
          ? 'Con estos choques'
          : 'Con estas palancas';
    const liquidity =
      shockedFlow.criticalMonth === null
        ? 'el dinero alcanza durante todo el horizonte'
        : `el dinero deja de alcanzar en ${monthLabel(shockedFlow.criticalMonth)} (mes ${shockedFlow.criticalMonth})`;
    const gap =
      brechaNueva > 1
        ? `la brecha crece ${fmtMxn(brechaNueva)}`
        : brechaNueva < -1
          ? `la brecha se reduce ${fmtMxn(Math.abs(brechaNueva))} frente a la línea base`
          : 'la brecha no cambia frente a la línea base';
    return `${subject} ${liquidity} y ${gap}; el saldo al cierre sería ${fmtSignedMxn(shockedFlow.finalSaldo)}.`;
  })();

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="bg-[#183D2B] text-white rounded-lg p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#A8C686]">
            Prueba de estrés financiero · Configurable · Nada precargado
          </div>
          <h2 className="text-lg font-bold mt-0.5 flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#E89B38]" />
            Consola de estrés: choques combinables y palancas de respuesta
          </h2>
          <p className="text-xs text-white/80 mt-1 max-w-3xl">
            Todos los controles parten de cero o de la situación actual. Configura choques sobre los
            financiadores, rubros y actividades reales del dashboard y observa el flujo mensual
            2027–2029 antes y después, en vivo.
          </p>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded text-xs font-semibold flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Regresar a la situación original
        </button>
      </div>

      {budgetMode !== 'propuesta_faa_11_2m' && (
        <div className="bg-[#FFF9ED] border border-[#E89B38] text-[#9C6114] rounded-lg px-4 py-3 text-xs flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Estás viendo el dashboard en otro modo presupuestario. Esta consola siempre modela el
            presupuesto FAA aprobado (2027–2028, $11,204,600) más la continuidad estimada 2029,
            sin importar el modo de visualización.
          </span>
        </div>
      )}

      {/* Ayuda breve de uso */}
      <details className="bg-white border border-[#D8D3C4] rounded-lg px-5 py-4 text-xs text-[#333B37]">
        <summary className="cursor-pointer font-bold text-[#183D2B]">
          ¿Cómo se usa? Ver más
        </summary>
        <ol className="list-decimal pl-5 mt-3 space-y-1.5">
          <li>
            <strong>Mira la línea base:</strong> es la situación actual, con caja inicial $0 y la
            continuidad 2029 todavía sin financiamiento.
          </li>
          <li>
            <strong>Agrega choques:</strong> elige qué se mueve, sobre qué financiador o rubro, cuánto,
            desde qué mes y por cuánto tiempo. Puedes combinar varios.
          </li>
          <li>
            <strong>Activa palancas:</strong> prueba respuestas que recorten o pausen gasto planeado y
            revisa cuánto liberan y qué se pierde.
          </li>
          <li>
            <strong>Lee el resultado:</strong> mes crítico, brecha nueva y semáforo se recalculan en
            vivo. El botón Reset vuelve todo a cero.
          </li>
        </ol>
      </details>

      {/* Ejemplo guiado: solo se carga con un clic explícito */}
      <section
        aria-labelledby="ejemplo-guiado-titulo"
        className="bg-[#FFF9ED] border-2 border-[#E89B38] rounded-lg p-5 space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#9C6114]">
              Ejemplo guiado · No se carga solo
            </div>
            <h3 id="ejemplo-guiado-titulo" className="text-base font-bold text-[#183D2B] mt-0.5">
              2028, el año en que todo se junta
            </h3>
          </div>
          <span className="px-2 py-1 rounded bg-[#E89B38] text-white text-[11px] font-bold">
            EJEMPLO
          </span>
        </div>

        <p className="text-xs leading-relaxed text-[#333B37] max-w-4xl">
          En enero de 2028, el donante confidencial recorta 15% el tramo de ese año. Al mismo
          tiempo, los materiales encarecen 20% los bancos comunitarios de semillas y una tormenta
          en abril obliga a una reparación urgente de $350,000. La pregunta es: ¿cuándo se queda
          sin liquidez el proyecto y alcanza con pausar la mitad de la restauración?
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={loadExampleStep1}
            className="px-3 py-2 bg-[#C94C4C] hover:bg-[#A93E3E] text-white text-xs font-bold rounded"
          >
            Paso 1 · Cargar los tres choques
          </button>
          <button
            type="button"
            onClick={loadExampleStep2}
            disabled={exampleStep === 2}
            className="px-3 py-2 bg-[#2E6B45] hover:bg-[#183D2B] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold rounded"
          >
            Paso 2 · Agregar la palanca de respuesta
          </button>
        </div>
        <p className="text-[11px] text-[#5A655E]">
          {exampleStep === 0 &&
            'Al cargar el ejemplo se reemplaza la configuración actual y se usa el perfil de desembolso por año aprobado. Si presionas primero el Paso 2, también se carga el Paso 1.'}
          {exampleStep === 1 &&
            'Paso 1 cargado. Revisa el resultado y después presiona el Paso 2 para probar la respuesta.'}
          {exampleStep === 2 &&
            'Ejemplo completo cargado. Puedes modificar cualquier control o presionar Reset para volver a cero.'}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
          <div className="bg-white border border-[#EAE4D3] rounded p-3.5">
            <div className="font-bold text-[#183D2B] mb-2">
              {exampleStep >= 1 ? '✓ ' : ''}Acto 1 · Resultado esperado
            </div>
            <ul className="space-y-1 text-[#333B37]">
              <li>Mes crítico: <strong>ene 2028</strong></li>
              <li>Brecha nueva: <strong className="font-mono tabular-nums">$1,231,304</strong></li>
              <li>
                Saldo al cierre: <strong className="font-mono tabular-nums">-$2,204,804</strong>
              </li>
              <li>Semáforo: <strong className="text-[#C94C4C]">rojo</strong></li>
            </ul>
          </div>
          <div className="bg-white border border-[#EAE4D3] rounded p-3.5">
            <div className="font-bold text-[#183D2B] mb-2">
              {exampleStep === 2 ? '✓ ' : ''}Acto 2 · Resultado esperado
            </div>
            <ul className="space-y-1 text-[#333B37]">
              <li>
                La palanca libera: <strong className="font-mono tabular-nums">$155,732</strong>
              </li>
              <li>Brecha nueva: <strong className="font-mono tabular-nums">$1,075,572</strong></li>
              <li>
                Saldo al cierre: <strong className="font-mono tabular-nums">-$2,049,072</strong>
              </li>
              <li>Semáforo: <strong className="text-[#C94C4C]">sigue rojo</strong></li>
            </ul>
          </div>
        </div>

        <p className="text-xs font-semibold text-[#183D2B] bg-white/70 border border-[#EAE4D3] rounded p-3">
          Lectura: la palanca ayuda, pero no alcanza; haría falta una segunda decisión.
        </p>
      </section>

      {/* Línea base y supuestos */}
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 space-y-4">
        <div className="text-xs font-bold uppercase tracking-wide text-[#183D2B]">
          1. Situación actual (línea base) y supuestos declarados
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          <div className="bg-[#F5F2E8] p-3.5 rounded">
            <div className="text-[11px] text-[#5A655E]">Presupuesto total 2027–2029</div>
            <div className="text-lg font-bold font-mono text-[#183D2B] tabular-nums">{fmtMxn(totalBudgetMxn)}</div>
            <div className="text-[11px] text-[#5A655E]">2029 estimado, sin aprobar</div>
          </div>
          <div className="bg-[#F5F2E8] p-3.5 rounded">
            <div className="text-[11px] text-[#5A655E]">Confirmado (no recibido)</div>
            <div className="text-lg font-bold font-mono text-[#183D2B] tabular-nums">{fmtMxn(confirmedFundingMxn)}</div>
            <div className="text-[11px] text-[#5A655E]">FAA 2027–2028; no es dinero en caja</div>
          </div>
          <div className="bg-[#F5F2E8] p-3.5 rounded">
            <div className="text-[11px] text-[#5A655E]">Recibido registrado</div>
            <div className="text-lg font-bold font-mono text-[#183D2B] tabular-nums">{fmtMxn(receivedFundingMxn)}</div>
            <div className="text-[11px] text-[#5A655E]">Caja inicial del modelo: $0</div>
          </div>
          <div className="bg-[#F5F2E8] p-3.5 rounded">
            <div className="text-[11px] text-[#5A655E]">Brecha actual</div>
            <div className="text-lg font-bold font-mono text-[#C94C4C] tabular-nums">{fmtMxn(financialGapMxn)}</div>
            <div className="text-[11px] text-[#5A655E]">Continuidad 2029 sin financiamiento</div>
          </div>
          <div className="bg-[#F5F2E8] p-3.5 rounded col-span-2 lg:col-span-1">
            <label className={labelClass} htmlFor="perfil-desembolso">
              Perfil de desembolso supuesto
            </label>
            <select
              id="perfil-desembolso"
              className={inputClass}
              value={profile}
              onChange={(e) => {
                setExampleStep(0);
                setProfile(e.target.value as DisbursementProfile);
              }}
            >
              <option value="por_anio">Por año aprobado (2027 / 2028)</option>
              <option value="uniforme">Uniforme en 24 meses</option>
            </select>
            <div className="text-[11px] text-[#5A655E] mt-1">Calendario real: por confirmar</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="bg-[#FBF9F4] border border-[#EAE4D3] rounded p-3.5 space-y-1.5">
            <div className="font-bold text-[#183D2B]">Financiadores en los datos</div>
            {donorLikes.map((d) => (
              <div key={d.id} className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[#333B37]">{d.donorName}</span>
                <span className="font-mono tabular-nums">
                  {fmtMxn(d.amountMxn)}{' '}
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      d.classification === 'Confirmado'
                        ? 'bg-[#EDF5EE] text-[#2E6B45]'
                        : 'bg-[#F5F2E8] text-[#5A655E]'
                    }`}
                  >
                    {d.classification}
                  </span>
                </span>
              </div>
            ))}
            <p className="text-[11px] text-[#5A655E] pt-1">
              Solicitado registrado: {fmtMxn(requestedFundingMxn)}. Ejercido histórico:{' '}
              {fmtMxn(executedFundingMxn)}
              {historicalDonors.length > 0
                ? ` (${historicalDonors.map((d) => d.donorName.split('(')[0].trim()).join(' y ')})`
                : ''}
              : es histórico previo, sin efecto en la caja 2027–2029 y no es blanco de choques.
              Confirmado, recibido y ejercido no son lo mismo.
            </p>
          </div>
          <div className="bg-[#FBF9F4] border border-[#EAE4D3] rounded p-3.5">
            <div className="font-bold text-[#183D2B] mb-1.5">Supuestos del modelo (declarados)</div>
            <ul className="list-disc pl-4 space-y-1 text-[#333B37]">
              <li>
                Horizonte de 36 meses (ene 2027–dic 2029), caja inicial $0 porque lo recibido
                registrado es $0. Sin reserva en los datos, cualquier gasto extra vuelve negativo el
                saldo el mismo mes: el mes crítico mide liquidez.
              </li>
              <li>
                Gasto base: partidas aprobadas de 24 meses repartidas entre 2027 y 2028 en la
                proporción del presupuesto anual aprobado (55.5% / 44.5%), uniforme dentro de cada
                año. Los datos no traen reparto anual por partida. Gasto mensual base:{' '}
                {fmtMxn(baseline.outflow[0])} en 2027, {fmtMxn(baseline.outflow[12])} en 2028,{' '}
                {fmtMxn(baseline.outflow[24])} en 2029.
              </li>
              <li>
                2029 es estimado, sin aprobar y sin financiamiento confirmado: en la línea base el
                saldo se vuelve negativo en ene 2029 (mes 25) y cierra en{' '}
                {fmtSignedMxn(baselineFlow.finalSaldo)}.
              </li>
              <li>
                Incluye la partida de {fmtMxn(PROPUESTA_BUDGET_SUMMARY.formulaDiscrepancyMxn)} sin
                desglose en la propuesta aprobada, etiquetada como tal.
              </li>
              <li>
                Sin choque de tipo de cambio: los datos del dashboard están 100% en MXN. Los choques
                se aplican en el orden de la lista; los aumentos porcentuales de gasto y demanda se
                calculan sobre el gasto base y se suman.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Resumen siempre visible de parámetros */}
      <div
        className="sticky z-10 bg-[#183D2B] text-white rounded-lg px-4 py-3 shadow-md"
        style={{ top: stickyTop }}
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <span className="flex items-center gap-2 font-bold">
            <span className={`w-3 h-3 rounded-full ${sem.dot}`} />
            Semáforo: {sem.label}
          </span>
          <span>
            Brecha nueva:{' '}
            <strong className="font-mono tabular-nums">{fmtSignedMxn(brechaNueva)}</strong>
          </span>
          <span>
            Mes crítico: <strong>{criticalText(shockedFlow)}</strong>
          </span>
          <button
            type="button"
            onClick={resetAll}
            className="ml-auto px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded font-semibold flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {shocks.length === 0 && levers.length === 0 && (
            <span className="text-[11px] text-white/70">
              Sin choques ni palancas: estás viendo la línea base.
            </span>
          )}
          {shocks.map((s, i) => (
            <span key={s.id} className="text-[11px] bg-[#C94C4C]/25 border border-[#C94C4C]/50 rounded px-2 py-0.5">
              Choque {i + 1}: {describeShock(s, donorLikes, lines)}
            </span>
          ))}
          {levers.map((l, i) => (
            <span key={l.id} className="text-[11px] bg-[#2E6B45]/40 border border-[#A8C686]/50 rounded px-2 py-0.5">
              Palanca {i + 1}: {describeLever(l, lines)}
            </span>
          ))}
        </div>
      </div>

      {/* Motor de choques */}
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-bold uppercase tracking-wide text-[#183D2B]">
            2. Motor de choques ({shocks.length} de {MAX_SHOCKS}; combinables, nada precargado)
          </div>
          <button
            type="button"
            onClick={addShock}
            disabled={shocks.length >= MAX_SHOCKS}
            className="px-3 py-1.5 bg-[#183D2B] hover:bg-[#2E6B45] disabled:opacity-40 text-white text-xs font-bold rounded flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" /> Agregar choque
          </button>
        </div>

        {shocks.length === 0 && (
          <p className="text-xs text-[#5A655E] bg-[#F5F2E8] rounded p-3">
            Agrega tu primer choque o carga el ejemplo guiado de arriba. Puedes combinar dos o más
            choques al mismo tiempo; cada uno parte de magnitud cero: nada viene resuelto.
          </p>
        )}

        <div className="space-y-3">
          {shocks.map((shock, idx) => (
            <div key={shock.id} className="bg-[#FBF9F4] border border-[#EAE4D3] rounded-lg p-4 space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#183D2B]">Choque {idx + 1}</span>
                <button
                  type="button"
                  onClick={() => {
                    setExampleStep(0);
                    setShocks((prev) => prev.filter((s) => s.id !== shock.id));
                  }}
                  className="px-2 py-1 bg-white border border-[#D8D3C4] hover:bg-[#FFF4F4] rounded font-semibold flex items-center gap-1 text-[#C94C4C]"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Quitar
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div>
                  <label className={labelClass}>Qué se mueve</label>
                  <select
                    className={inputClass}
                    value={shock.kind}
                    onChange={(e) => changeShockKind(shock, e.target.value as ShockKind)}
                  >
                    {SHOCK_KIND_OPTIONS.map((o) => (
                      <option key={o.kind} value={o.kind}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-[#5A655E] mt-1.5">{SHOCK_KIND_HELP[shock.kind]}</p>
                </div>

                {(shock.kind === 'reducir_ingreso' || shock.kind === 'retrasar_ingreso') && (
                  <div>
                    <label className={labelClass}>Financiador confirmado</label>
                    <select
                      className={inputClass}
                      value={shock.targetId}
                      onChange={(e) => updateShock(shock.id, { targetId: e.target.value })}
                    >
                      {confirmedDonors.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.donorName} — {fmtMxn(d.amountMxn)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {shock.kind === 'aumentar_gasto' && (
                  <div>
                    <label className={labelClass}>Rubro de gasto</label>
                    <select
                      className={inputClass}
                      value={shock.targetId}
                      onChange={(e) => updateShock(shock.id, { targetId: e.target.value })}
                    >
                      <ExpenseLineOptions lines={lines} />
                    </select>
                  </div>
                )}

                {shock.kind === 'aumentar_demanda' && (
                  <div className="text-[11px] text-[#5A655E] self-end pb-1">
                    Escala los 8 grupos de actividades. Supuesto declarado: salarios, equipo e
                    indirectos se mantienen fijos.
                  </div>
                )}

                {(shock.kind === 'reducir_ingreso' || shock.kind === 'aumentar_gasto') && (
                  <div>
                    <label className={labelClass}>Cómo se mide</label>
                    <select
                      className={inputClass}
                      value={shock.mode}
                      onChange={(e) => updateShock(shock.id, { mode: e.target.value as 'pct' | 'monto' })}
                    >
                      <option value="pct">Porcentaje (%)</option>
                      <option value="monto">Monto total en el periodo (MXN)</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className={labelClass}>
                    {shock.kind === 'retrasar_ingreso'
                      ? 'Meses de retraso'
                      : shock.kind === 'gasto_extraordinario'
                        ? 'Monto único (MXN)'
                        : shock.mode === 'pct'
                          ? 'Magnitud (%)'
                          : 'Monto total en el periodo (MXN)'}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={shock.kind === 'retrasar_ingreso' ? 36 : shock.mode === 'pct' ? 300 : undefined}
                    step={shock.mode === 'pct' || shock.kind === 'retrasar_ingreso' ? 1 : 1000}
                    value={shock.magnitude}
                    onChange={(e) =>
                      updateShock(shock.id, { magnitude: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className={inputClass}
                  />
                  {shock.mode === 'pct' && shock.kind !== 'retrasar_ingreso' && (
                    <PercentChips
                      value={shock.magnitude}
                      onSelect={(pct) => updateShock(shock.id, { magnitude: pct })}
                    />
                  )}
                  {shock.mode === 'monto' &&
                    (shock.kind === 'reducir_ingreso' || shock.kind === 'aumentar_gasto') && (
                      <div className="text-[11px] text-[#5A655E] mt-1">
                        Se reparte en partes iguales entre los meses del periodo.
                      </div>
                    )}
                </div>

                {shock.kind !== 'retrasar_ingreso' && (
                  <div>
                    <label className={labelClass}>
                      {shock.kind === 'gasto_extraordinario' ? 'Mes del gasto' : 'Desde qué mes'}
                    </label>
                    <MonthSelect
                      value={shock.startMonth}
                      onChange={(m) => updateShock(shock.id, { startMonth: m })}
                    />
                  </div>
                )}

                {shock.kind !== 'retrasar_ingreso' && shock.kind !== 'gasto_extraordinario' && (
                  <div>
                    <label className={labelClass}>Duración (meses)</label>
                    <DurationControl
                      durationMonths={shock.durationMonths}
                      onChange={(d) => updateShock(shock.id, { durationMonths: d })}
                    />
                  </div>
                )}
              </div>
              <p className="text-[11px] text-[#5A655E]">{describeShock(shock, donorLikes, lines)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Palancas de respuesta */}
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-bold uppercase tracking-wide text-[#183D2B]">
            3. Palancas de respuesta ({levers.length} de {MAX_LEVERS}; solo reducen gasto planeado)
          </div>
          <button
            type="button"
            onClick={addLever}
            disabled={levers.length >= MAX_LEVERS}
            className="px-3 py-1.5 bg-[#2E6B45] hover:bg-[#183D2B] disabled:opacity-40 text-white text-xs font-bold rounded flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" /> Agregar palanca
          </button>
        </div>

        <p className="text-xs text-[#5A655E] bg-[#F5F2E8] rounded p-3">
          Regla estricta: ninguna palanca inventa dinero. No hay palanca de reserva porque no existe
          un fondo de reserva en los datos, ni palanca de acelerar procuración porque no hay ingresos
          Solicitado/Potencial en los datos del dashboard (las cifras del plan de procuración viven
          en otra sección). Las palancas solo recortan gasto ya planeado, mostrando su costo.
        </p>

        <div className="space-y-3">
          {levers.map((lever, idx) => {
            const effect = scenario.leverEffects.find((e) => e.leverId === lever.id);
            const line = lines.find((l) => l.id === lever.targetId);
            return (
              <div key={lever.id} className="bg-[#FBF9F4] border border-[#EAE4D3] rounded-lg p-4 space-y-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#183D2B]">Palanca {idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => {
                    setExampleStep(0);
                    setLevers((prev) => prev.filter((l) => l.id !== lever.id));
                  }}
                    className="px-2 py-1 bg-white border border-[#D8D3C4] hover:bg-[#FFF4F4] rounded font-semibold flex items-center gap-1 text-[#C94C4C]"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Quitar
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className={labelClass}>Tipo de palanca</label>
                    <select
                      className={inputClass}
                      value={lever.kind}
                      onChange={(e) => changeLeverKind(lever, e.target.value as Lever['kind'])}
                    >
                      <option value="recortar_rubro">Recortar un rubro</option>
                      <option value="pausar_actividad">Pausar o reducir una actividad</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>
                      {lever.kind === 'pausar_actividad' ? 'Actividad' : 'Rubro'}
                    </label>
                    <select
                      className={inputClass}
                      value={lever.targetId}
                      onChange={(e) => updateLever(lever.id, { targetId: e.target.value })}
                    >
                      {lever.kind === 'pausar_actividad' ? (
                        activityLines.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.label} — {fmtMxn(l.totalMxn)} (24 meses)
                          </option>
                        ))
                      ) : (
                        <ExpenseLineOptions lines={lines} />
                      )}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Recorte (%)</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      step={5}
                      value={lever.pct}
                      onChange={(e) =>
                        updateLever(lever.id, {
                          pct: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                        })
                      }
                      className={inputClass}
                    />
                    <PercentChips
                      value={lever.pct}
                      onSelect={(pct) => updateLever(lever.id, { pct })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Desde qué mes</label>
                    <MonthSelect
                      value={lever.startMonth}
                      onChange={(m) => updateLever(lever.id, { startMonth: m })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Duración (meses)</label>
                    <DurationControl
                      durationMonths={lever.durationMonths}
                      onChange={(d) => updateLever(lever.id, { durationMonths: d })}
                    />
                  </div>
                </div>
                {effect && line && (
                  <div className="bg-[#EDF5EE] border border-[#2E6B45]/30 rounded p-3 space-y-1">
                    <div>
                      <strong className="text-[#2E6B45]">Libera:</strong>{' '}
                      <span className="font-mono tabular-nums">{fmtMxn(effect.freedTotalMxn)}</span> en
                      total
                      {effect.activeMonths > 0 && (
                        <>
                          {' '}
                          (promedio{' '}
                          <span className="font-mono tabular-nums">
                            {fmtMxn(effect.freedMonthlyAvgMxn)}/mes
                          </span>{' '}
                          durante {effect.activeMonths} mes(es), desde mes {effect.fromMonth} ·{' '}
                          {monthLabel(effect.fromMonth)})
                        </>
                      )}
                      .
                    </div>
                    <div className="text-[#333B37]">
                      <strong>Costo:</strong> se pierde o reduce el {lever.pct}% de {line.label}.{' '}
                      {line.detail}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Resultados antes / después */}
      <div className="bg-white border border-[#D8D3C4] rounded-lg p-5 space-y-5">
        <div className="text-xs font-bold uppercase tracking-wide text-[#183D2B]">
          4. Resultado antes y después (recalculo en vivo)
        </div>

        <p className="bg-[#EDF5EE] border border-[#2E6B45]/30 rounded-lg px-4 py-3 text-sm font-semibold leading-relaxed text-[#183D2B]">
          {plainResultSentence}
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div className="bg-[#F5F2E8] p-3.5 rounded">
            <div className="text-[11px] text-[#5A655E]">Mes crítico (primer saldo negativo)</div>
            <div className="mt-1 space-y-0.5">
              <div>
                Antes: <strong>{criticalText(baselineFlow)}</strong>
              </div>
              <div className={shockedFlow.criticalMonth !== null && shockedFlow.criticalMonth <= 24 ? 'text-[#C94C4C] font-bold' : ''}>
                Después: <strong>{criticalText(shockedFlow)}</strong>
              </div>
            </div>
          </div>
          <div className="bg-[#F5F2E8] p-3.5 rounded">
            <div className="text-[11px] text-[#5A655E]">Saldo al cierre (dic 2029)</div>
            <div className="mt-1 space-y-0.5 font-mono tabular-nums">
              <div>Antes: {fmtSignedMxn(baselineFlow.finalSaldo)}</div>
              <div className={shockedFlow.finalSaldo < -0.5 ? 'text-[#C94C4C] font-bold' : 'text-[#2E6B45] font-bold'}>
                Después: {fmtSignedMxn(shockedFlow.finalSaldo)}
              </div>
            </div>
          </div>
          <div className="bg-[#F5F2E8] p-3.5 rounded">
            <div className="text-[11px] text-[#5A655E]">Brecha nueva que genera el escenario</div>
            <div
              className={`text-xl font-bold font-mono tabular-nums mt-1 ${
                brechaNueva > 1 ? 'text-[#C94C4C]' : brechaNueva < -1 ? 'text-[#2E6B45]' : 'text-[#183D2B]'
              }`}
            >
              {fmtSignedMxn(brechaNueva)}
            </div>
            <div className="text-[11px] text-[#5A655E]">
              {brechaNueva < -1
                ? 'Mejora frente a la línea base (las palancas liberan más de lo que quitan los choques).'
                : 'Saldo final antes menos saldo final después.'}
            </div>
          </div>
          <div className="bg-[#F5F2E8] p-3.5 rounded">
            <div className="text-[11px] text-[#5A655E]">Déficit máximo</div>
            <div className="mt-1 space-y-0.5 font-mono tabular-nums">
              <div>Antes: {fmtMxn(baselineFlow.maxDeficit)}</div>
              <div className={shockedFlow.maxDeficit > baselineFlow.maxDeficit + 1 ? 'text-[#C94C4C] font-bold' : ''}>
                Después: {fmtMxn(shockedFlow.maxDeficit)}
              </div>
            </div>
          </div>
          <div className="bg-[#F5F2E8] p-3.5 rounded">
            <div className="text-[11px] text-[#5A655E]">Saldo mínimo (y su mes)</div>
            <div className="mt-1 space-y-0.5 font-mono tabular-nums">
              <div>
                Antes: {fmtSignedMxn(baselineFlow.minSaldo)} · mes {baselineFlow.minSaldoMonth} (
                {monthLabel(baselineFlow.minSaldoMonth)})
              </div>
              <div>
                Después: {fmtSignedMxn(shockedFlow.minSaldo)} · mes {shockedFlow.minSaldoMonth} (
                {monthLabel(shockedFlow.minSaldoMonth)})
              </div>
            </div>
          </div>
          <div className="bg-[#F5F2E8] p-3.5 rounded">
            <div className="text-[11px] text-[#5A655E]">Semáforo del escenario</div>
            <div className={`flex items-center gap-2 mt-1 font-bold ${sem.text}`}>
              {semaphore === 'verde' ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : semaphore === 'ambar' ? (
                <AlertTriangle className="w-5 h-5" />
              ) : (
                <ShieldAlert className="w-5 h-5" />
              )}
              <span className="text-lg">{sem.label}</span>
            </div>
            <div className="text-[11px] text-[#5A655E] mt-1">
              Regla: rojo si el mes crítico cae en 2027–2028 o la brecha nueva supera el 10% de lo
              confirmado ({fmtMxn(confirmedFundingMxn * 0.1)}); verde si no hay mes crítico en
              2027–2028 y la brecha nueva es $0 o mejora; ámbar en cualquier otro caso.
            </div>
          </div>
        </div>

        {/* Gráfica de flujo mensual */}
        <div>
          <div className="text-xs font-bold text-[#183D2B] mb-2">
            Flujo mensual 2027–2029: ingreso y gasto del escenario, saldo antes y después
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 8, right: 12, left: 4, bottom: 0 }}>
                <XAxis dataKey="mes" tick={{ fontSize: 9 }} interval={2} angle={-35} textAnchor="end" height={48} />
                <YAxis
                  tick={{ fontSize: 10 }}
                  tickFormatter={(v: number) =>
                    Math.abs(v) >= 1000000 ? `$${(v / 1000000).toFixed(1)}M` : `$${Math.round(v / 1000)}k`
                  }
                />
                <Tooltip formatter={(value, name) => [fmtSignedMxn(Number(value ?? 0)), String(name)]} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <ReferenceLine y={0} stroke="#5A655E" strokeDasharray="4 4" />
                <Bar dataKey="Ingreso" fill="#2E6B45" />
                <Bar dataKey="Gasto" fill="#C94C4C" />
                <Line type="monotone" dataKey="Saldo antes" stroke="#5A655E" strokeDasharray="6 4" dot={false} strokeWidth={2} />
                <Line type="monotone" dataKey="Saldo después" stroke="#183D2B" dot={false} strokeWidth={2.5} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabla mensual */}
        <div>
          <div className="text-xs font-bold text-[#183D2B] mb-2">
            Tabla mensual (ingreso y gasto del escenario; saldo antes y después)
          </div>
          <div className="overflow-x-auto border border-[#EAE4D3] rounded">
            <table className="w-full min-w-[640px] text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#F5F2E8] text-[#5A655E] border-b border-[#D8D3C4]">
                  <th className="py-2 px-3">Mes</th>
                  <th className="py-2 px-3 text-right">Ingreso</th>
                  <th className="py-2 px-3 text-right">Gasto</th>
                  <th className="py-2 px-3 text-right">Saldo antes</th>
                  <th className="py-2 px-3 text-right">Saldo después</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D3]">
                {Array.from({ length: HORIZON_MONTHS }, (_, i) => i + 1).map((m) => {
                  const isCritical = shockedFlow.criticalMonth === m;
                  const isBaselineCritical = baselineFlow.criticalMonth === m && !isCritical;
                  return (
                    <tr
                      key={m}
                      className={
                        isCritical
                          ? 'bg-[#FFF4F4] font-bold'
                          : isBaselineCritical
                            ? 'bg-[#FFF9ED]'
                            : m >= 25
                              ? 'bg-[#FBF9F4]'
                              : ''
                      }
                    >
                      <td className="py-1.5 px-3 whitespace-nowrap">
                        Mes {m} · {monthLabel(m)}
                        {m >= 25 ? ' (estimado)' : ''}
                        {isCritical ? ' · mes crítico' : ''}
                      </td>
                      <td className="py-1.5 px-3 text-right font-mono tabular-nums">
                        {fmtMxn(scenario.inflow[m - 1])}
                      </td>
                      <td className="py-1.5 px-3 text-right font-mono tabular-nums">
                        {fmtMxn(scenario.outflow[m - 1])}
                      </td>
                      <td className="py-1.5 px-3 text-right font-mono tabular-nums">
                        {fmtSignedMxn(baselineFlow.saldo[m - 1])}
                      </td>
                      <td
                        className={`py-1.5 px-3 text-right font-mono tabular-nums ${
                          shockedFlow.saldo[m - 1] < -0.5 ? 'text-[#C94C4C]' : ''
                        }`}
                      >
                        {fmtSignedMxn(shockedFlow.saldo[m - 1])}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-[#5A655E] mt-1.5">
            Fila roja: mes crítico del escenario. Fila ámbar: mes crítico de la línea base. Meses
            25–36 (2029) son estimado sin aprobar.
          </p>
        </div>

        {/* Actividades expuestas */}
        <div>
          <div className="text-xs font-bold text-[#183D2B] mb-1">
            Grupos de actividades que quedan sin financiamiento
          </div>
          <p className="text-[11px] text-[#5A655E] mb-2">
            Gasto planeado restante de cada grupo desde{' '}
            {shockedFlow.criticalMonth !== null
              ? `el mes crítico del escenario (mes ${exposureFromMonth} · ${monthLabel(exposureFromMonth)})`
              : `ene 2029 (mes 25), porque el escenario no tiene mes crítico`}
            , ordenado de mayor a menor monto expuesto. El orden es solo por monto: la priorización
            real de qué se protege o se pausa es una decisión de gobernanza, no de esta consola.
          </p>
          <div className="overflow-x-auto border border-[#EAE4D3] rounded">
            <table className="w-full min-w-[560px] text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#F5F2E8] text-[#5A655E] border-b border-[#D8D3C4]">
                  <th className="py-2 px-3">Grupo de actividad</th>
                  <th className="py-2 px-3 text-right">Restante expuesto</th>
                  <th className="py-2 px-3 text-right">% del grupo</th>
                  <th className="py-2 px-3 text-right">Total planeado (24 meses)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D3]">
                {exposure.map((e) => (
                  <tr key={e.line.id}>
                    <td className="py-2 px-3 font-semibold text-[#183D2B]">{e.line.label}</td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums">{fmtMxn(e.remainingMxn)}</td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums">
                      {e.pctExposed.toFixed(0)}%
                    </td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums">
                      {fmtMxn(e.totalPlannedMxn)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Objetivos */}
        <div>
          <div className="text-xs font-bold text-[#183D2B] mb-1">Objetivos y metas en riesgo</div>
          <p className="text-[11px] text-[#5A655E] mb-2">
            Objetivos ordenados por presupuesto vinculado (escala ABP 2, no es el presupuesto FAA).
            Los datos del dashboard no vinculan los grupos de actividades FAA con los objetivos, así
            que esta consola no inventa esa relación: el riesgo por objetivo se lee junto a la tabla
            de grupos expuestos de arriba.
          </p>
          <div className="overflow-x-auto border border-[#EAE4D3] rounded">
            <table className="w-full min-w-[640px] text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#F5F2E8] text-[#5A655E] border-b border-[#D8D3C4]">
                  <th className="py-2 px-3">Objetivo</th>
                  <th className="py-2 px-3">Meta al cierre</th>
                  <th className="py-2 px-3 text-right">Presupuesto vinculado (escala ABP 2)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D3]">
                {sortedObjectives.map((o) => (
                  <tr key={o.id}>
                    <td className="py-2 px-3 font-semibold text-[#183D2B] whitespace-nowrap">
                      {o.code} · {o.title}
                    </td>
                    <td className="py-2 px-3 text-[#333B37]">{o.targetAtClosure}</td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums">
                      {fmtMxn(o.linkedBudgetMxn)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
