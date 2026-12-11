import React, { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Wallet, AlertTriangle, Plus, Zap, BookOpen, CheckCircle2, FileSpreadsheet } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { DonorFundingRecord } from '../../types/institutional';
import { ProcurementPlan } from '../ProcurementPlan'; import { DetailFold } from '../DetailFold';
import { SectionArt } from '../SectionArt';
import { BuyerPersonas } from '../BuyerPersonas';
import { DonorJourney } from '../DonorJourney';
import { CampaignCards } from '../CampaignCards';
import { DonorLandings } from '../DonorLandings';
import {
  PROPUESTA_ACTIVITIES,
  PROPUESTA_BUDGET_SUMMARY,
  PROPUESTA_EQUIPMENT,
  PROPUESTA_HISTORICAL_EXECUTION,
  PROPUESTA_META,
  PROPUESTA_PRIOR_GRANTS,
  PROPUESTA_PROVENANCE,
  PROPUESTA_SALARIES,
  PROPUESTA_TIMELINE,
} from '../../data/propuestaTecnicaData';

const SeedDivider = () => (
  <div aria-hidden="true" className="flex items-center gap-3 py-0.5">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#A8C686] to-[#2E6B45]/60" />
    <svg width="132" height="20" viewBox="0 0 132 20" fill="none" className="shrink-0">
      <ellipse cx="10" cy="14" rx="5" ry="3.2" fill="#C9A227" transform="rotate(-18 10 14)" />
      <path d="M32 17v-7M32 10c-4 0-6-2.4-6.4-6C29.4 4.4 31.6 6.6 32 10Zm0 0c.4-3.4 2.6-5.6 6.4-6-.4 3.6-2.4 6-6.4 6Z" stroke="#2E6B45" strokeWidth="1.8" strokeLinecap="round" fill="#A8C686" />
      <ellipse cx="54" cy="14" rx="5" ry="3.2" fill="#2E6B45" transform="rotate(16 54 14)" />
      <path d="M66 3c3.2 3.6 4.8 6 4.8 8.2a4.8 4.8 0 1 1-9.6 0C61.2 9 62.8 6.6 66 3Z" fill="#3B82C4" />
      <ellipse cx="86" cy="14" rx="5" ry="3.2" fill="#C9A227" transform="rotate(-16 86 14)" />
      <path d="M104 17v-7M104 10c-4 0-6-2.4-6.4-6 3.8.4 6 2.6 6.4 6Zm0 0c.4-3.4 2.6-5.6 6.4-6-.4 3.6-2.4 6-6.4 6Z" stroke="#2E6B45" strokeWidth="1.8" strokeLinecap="round" fill="#A8C686" />
      <ellipse cx="124" cy="14" rx="5" ry="3.2" fill="#2E6B45" transform="rotate(18 124 14)" />
    </svg>
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#A8C686] to-[#2E6B45]/60" />
  </div>
);

export const BudgetFundingView: React.FC = () => {
  const {
    budgetMode,
    setBudgetMode,
    budgetItems,
    donors,
    addDonor,
    updateDonor,
    totalBudgetMxn,
    year1BudgetMxn,
    confirmedFundingMxn,
    receivedFundingMxn,
    executedFundingMxn,
    requestedFundingMxn,
    financialGapMxn,
    openProvenance,
    openStressTest,
  } = useInstitutional();

  // Tab para detalle de Propuesta Técnica FAA
  const [faaTab, setFaaTab] = useState<'resumen' | 'salarios' | 'actividades' | 'historico'>('resumen');

  // Simulador financiero
  const [cutPct, setCutPct] = useState(40);
  const [disbursementDelayMonths, setDisbursementDelayMonths] = useState(3);
  const [inflationPct, setInflationPct] = useState(6);

  // Form nuevo donante
  const [newDonorName, setNewDonorName] = useState('');
  const [newDonorClass, setNewDonorClass] = useState<DonorFundingRecord['classification']>('Confirmado');
  const [newDonorAmount, setNewDonorAmount] = useState('');

  const year1ItemsSum = budgetItems.filter((b) => b.year === 1).reduce((s, b) => s + b.amountMxn, 0);

  const essentialTotal = budgetItems.filter((b) => b.costType === 'Esencial').reduce((s, b) => s + b.amountMxn, 0);
  const adjustableTotal = budgetItems.filter((b) => b.costType === 'Ajustable').reduce((s, b) => s + b.amountMxn, 0);
  const deferrableTotal = budgetItems.filter((b) => b.costType === 'Inversión aplazable').reduce((s, b) => s + b.amountMxn, 0);

  const chartData = [
    { name: 'ABP2 Año 1 (Decl.)', monto: 7250000, color: '#183D2B' },
    { name: 'ABP2 Año 1 (Part.)', monto: year1ItemsSum, color: '#C94C4C' },
    { name: 'FAA Prom. Anual', monto: PROPUESTA_BUDGET_SUMMARY.annualProratedMxn, color: '#2E6B45' },
    { name: 'FAA Suma Real 24m', monto: PROPUESTA_BUDGET_SUMMARY.arithmeticGrandTotalMxn, color: '#E89B38' },
    { name: 'FAA Declarado 24m', monto: PROPUESTA_BUDGET_SUMMARY.declaredFaaTotalMxn, color: '#2E6B45' },
  ];

  const simImpact = useMemo(() => {
    const cutAmount = Math.round(totalBudgetMxn * (cutPct / 100));
    const inflationSurcharge = Math.round(totalBudgetMxn * (inflationPct / 100));
    const netAvailable = Math.max(0, totalBudgetMxn - cutAmount);
    const affectedCommunities =
      cutPct >= 35
        ? 'Reducción de 30 comunidades a 15 nodos regionales (Mes 18)'
        : 'Cobertura mantenida con ajustes de viáticos';

    return {
      cutAmount,
      inflationSurcharge,
      netAvailable,
      affectedCommunities,
      cashflowAlert:
        disbursementDelayMonths >= 3
          ? `Retraso de ${disbursementDelayMonths} meses tensiona la nómina mensual (${
              budgetMode === 'propuesta_faa_11_2m' ? '$131,250/mes promedio FAA' : '$3.2M/año técnicos ABP 2'
            }) y exige reserva operativa.`
          : 'Flujo manejable dentro de colchón trimestral.',
    };
  }, [totalBudgetMxn, cutPct, inflationPct, disbursementDelayMonths, budgetMode]);

  const handleAddDonor = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(newDonorAmount);
    if (!newDonorName.trim() || !amt || amt <= 0) return;
    addDonor({
      id: `don-${Date.now()}`,
      donorName: newDonorName.trim(),
      classification: newDonorClass,
      amountMxn: amt,
      yearScope: '2027–2028',
      dependencyPct: Number(((amt / totalBudgetMxn) * 100).toFixed(1)),
      conditions: 'Registrado manualmente desde módulo de Procuración de Fondos.',
      isDemoData: false,
      provenance: {
        documentOrigin: 'Registro operativo en sesión',
        abp: 'ABP 2',
        moduleName: 'Presupuesto y Procuración de Fondos',
        deliverableCode: 'Convenio / Pipeline registrado',
        pageRef: 'Registro local',
        validationStatus: 'Documentado y validado',
      },
    });
    setNewDonorName('');
    setNewDonorAmount('');
  };

  const historicalSum = PROPUESTA_HISTORICAL_EXECUTION.reduce((s, y) => s + y.amountMxn, 0);
  const reductionVsAbp2Declared = 18100000 - PROPUESTA_BUDGET_SUMMARY.declaredFaaTotalMxn;

  return (
    <div className="space-y-6">
      <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-[#2E6B45]/30 shadow-sm">
        <SectionArt variant="grafico" className="h-24 w-full" />
      </div>
      {/* Banner de Conciliación Presupuestaria: ABP 2 vs Propuesta Técnica FAA Subvención FAA (donante no divulgado — confidencial) */}
      <div className="bg-gradient-to-br from-white via-[#FBF9F4] to-[#EDF5EE] border border-[#2E6B45]/50 border-t-4 border-t-[#2E6B45] rounded-2xl shadow-sm p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#183D2B] text-[#A8C686] ring-2 ring-[#A8C686]/60 shadow-sm"><FileSpreadsheet className="w-5 h-5" /></span>
            <div className="text-xs space-y-1.5">
              <div className="font-extrabold tracking-tight text-[#183D2B] text-base lg:text-xl leading-snug">
                Procuración para Corregir el Presupuesto · Propuesta Técnica FAA Subvención FAA (donante no divulgado — confidencial) (24 meses · 2027–2028)
              </div>
              <DetailFold title="Detalle de la corrección presupuestaria" subtitle="Propuesta Técnica FAA, 24 meses · Toca para leer el detalle" kicker="MXN $11,204,600 solicitados"><p className="text-[#333B37]">
                La solicitud firmada el <strong className="font-mono">{PROPUESTA_META.submissionDate}</strong> por{' '}
                <strong>{PROPUESTA_META.legalRepresentative}</strong> corrige la estructura genérica del ABP 2 ($18.10M / $19.10M en 36 meses) hacia un presupuesto detallado por partidas para 24 meses (01/01/2027–31/12/2028) por{' '}
                <strong className="font-mono text-[#183D2B]">MXN $11,204,600.00</strong> (ajuste de alcance de{' '}
                <strong className="font-mono">-{reductionVsAbp2Declared.toLocaleString('es-MX')} MXN</strong> frente a ABP 2 trienal).
              </p></DetailFold>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setBudgetMode('declarado_7_25m')}
              className={`px-3 py-1.5 text-xs font-semibold rounded border ${
                budgetMode === 'declarado_7_25m'
                  ? 'bg-[#183D2B] text-white border-[#183D2B]'
                  : 'bg-white text-[#333B37] border-[#D8D3C4] hover:bg-[#F5F2E8]'
              }`}
            >
              ABP 2 Techo ($18.10M)
            </button>
            <button
              type="button"
              onClick={() => setBudgetMode('partidas_8_25m')}
              className={`px-3 py-1.5 text-xs font-semibold rounded border ${
                budgetMode === 'partidas_8_25m'
                  ? 'bg-[#C94C4C] text-white border-[#C94C4C]'
                  : 'bg-white text-[#333B37] border-[#D8D3C4] hover:bg-[#F5F2E8]'
              }`}
            >
              ABP 2 Partidas ($19.10M)
            </button>
            <button
              type="button"
              onClick={() => setBudgetMode('propuesta_faa_11_2m')}
              className={`px-3 py-1.5 text-xs font-semibold rounded border flex items-center gap-1 ${
                budgetMode === 'propuesta_faa_11_2m'
                  ? 'bg-[#2E6B45] text-white border-[#2E6B45]'
                  : 'bg-[#F5F2E8] text-[#183D2B] border-[#2E6B45]/50 hover:bg-[#EAE4D3]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Corregido FAA ($11.20M)
            </button>
          </div>
        </div>

        {/* Alerta dual de auditoría aritmética: ABP 2 ($1M) + FAA ($791,750) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
          <div className="bg-[#FFF4F4] border border-[#C94C4C]/35 rounded p-3.5 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-[#C94C4C] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-[#C94C4C]">Discrepancia ABP 2 Año 1: MXN $1,000,000 (Pág. 7, 29–30)</div>
              <DetailFold title="Detalle: discrepancia de $1,000,000" subtitle="Año 1: 6 partidas vs. total declarado · Toca para leer el detalle"><p className="text-[#333B37] mt-0.5">
                Las 6 partidas del Año 1 suman <strong className="font-mono">$8,250,000</strong> frente al techo declarado de{' '}
                <strong className="font-mono">$7,250,000</strong> ($18.1M vs. $19.1M trienal).
              </p></DetailFold>
            </div>
          </div>

          <div className="bg-[#FFF9ED] border border-[#E89B38]/50 rounded p-3.5 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-[#9C6114] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-[#9C6114]">
                Revisión de Fórmula en Hoja FAA: MXN $791,750 (Propuesta Pág. 1–4)
              </div>
              <DetailFold title="Detalle: revisión de fórmula FAA" subtitle="$791,750 de diferencia en la base · Toca para leer el detalle"><p className="text-[#333B37] mt-0.5">
                Salarios ($3,150,000) + Equipo ($118,000) + Actividades ($6,126,250) ={' '}
                <strong className="font-mono">$9,394,250</strong> directos (+ $1,018,600 indirectos 10% ={' '}
                <strong className="font-mono">$10,412,850</strong>), mientras la celda de base declarada ($10,186,000) arroja{' '}
                <strong className="font-mono">$11,204,600</strong>. Confirmar base Minimis con RSA/FHI 360.
              </p></DetailFold>
            </div>
          </div>
        </div>
      </div>

      {/* KPIs Financieros estrictamente diferenciados */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          {
            label: 'Presupuesto Activo',
            val: `MXN $${(totalBudgetMxn / 1e6).toFixed(2)}M`,
            sub:
              budgetMode === 'propuesta_faa_11_2m'
                ? 'FAA 24m ($5.60M/año prom.)'
                : `Año 1: $${(year1BudgetMxn / 1e6).toFixed(2)}M (36m)`,
            color: 'text-[#183D2B]',
          },
          {
            label: 'Confirmado (Convenios)',
            val: `MXN $${confirmedFundingMxn.toLocaleString('es-MX')}`,
            sub: confirmedFundingMxn === 0 ? 'Pendiente adjudicación 2027' : 'Cobertura aprobada en sesión',
            color: confirmedFundingMxn === 0 ? 'text-[#C94C4C]' : 'text-[#2E6B45]',
          },
          {
            label: 'Confirmado (Subvención FAA (donante no divulgado — confidencial))',
            val: `MXN $${confirmedFundingMxn.toLocaleString('es-MX')}`,
            sub: 'Propuesta FAA aprobada (17 nov 2026)',
            color: 'text-[#2E6B45]',
          },
          {
            label: 'Previo Ejercido / Caja',
            val: `MXN $${(executedFundingMxn + receivedFundingMxn).toLocaleString('es-MX')}`,
            sub: 'Kellogg + PPD/PNUD (2.G)',
            color: 'text-[#183D2B]',
          },
          {
            label: 'Brecha por Confirmar',
            val: `MXN $${(financialGapMxn / 1e6).toFixed(2)}M`,
            sub:
              budgetMode === 'propuesta_faa_11_2m' && requestedFundingMxn >= totalBudgetMxn
                ? '100% solicitada a Subvención FAA (donante no divulgado — confidencial)'
                : 'Faltante sin convenio firmado',
            color: financialGapMxn === 0 ? 'text-[#2E6B45]' : 'text-[#C94C4C]',
          },
        ].map((card) => (
          <div key={card.label} className="relative overflow-hidden bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-xl shadow-sm p-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#5A655E]">{card.label}</div>
            <div className={`text-lg font-extrabold font-mono tabular-nums mt-1 ${card.color}`}>{card.val}</div>
            <div className="text-[10px] text-[#5A655E] mt-1">{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Módulo Propuesta Técnica FAA Grant Budget (Subvención FAA (donante no divulgado — confidencial)) */}
      <SeedDivider />
      <div id="di-presupuestos" className="bg-white border border-[#D8D3C4] border-t-4 border-t-[#183D2B] rounded-2xl shadow-sm p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE4D3] pb-3">
          <div>
            <h3 className="text-base lg:text-lg font-extrabold tracking-tight text-[#183D2B]">
              Detalle del Presupuesto Corregido · Solicitud Subvención FAA (Subvención FAA (donante no divulgado — confidencial))
            </h3>
            <p className="text-xs text-[#5A655E] mt-0.5">
              {PROPUESTA_META.projectTitle} · Periodo: {PROPUESTA_META.startDate} – {PROPUESTA_META.endDate} · RFC:{' '}
              <span className="font-mono">{PROPUESTA_META.rfc}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'resumen', label: 'Resumen y Conciliación' },
                { id: 'salarios', label: 'A. Salarios + C. Equipo ($3.27M)' },
                { id: 'actividades', label: 'Actividades 1.1.1–3.3.1 ($6.13M)' },
                { id: 'historico', label: 'Historial 2024–26 y Cronograma' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFaaTab(t.id)}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded border ${
                  faaTab === t.id
                    ? 'bg-[#183D2B] text-white border-[#183D2B]'
                    : 'bg-[#FBF9F4] text-[#333B37] border-[#D8D3C4] hover:bg-[#F5F2E8]'
                }`}
              >
                {t.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => openProvenance('Propuesta Técnica FAA Subvención FAA (donante no divulgado — confidencial)', PROPUESTA_PROVENANCE)}
              className="px-2.5 py-1.5 text-xs font-semibold text-[#2E6B45] hover:underline flex items-center gap-1"
            >
              <BookOpen className="w-3.5 h-3.5" /> Procedencia
            </button>
          </div>
        </div>

        {faaTab === 'resumen' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
            <div className="lg:col-span-7 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#2E6B45]/40 bg-[#EDF5EE] text-[#183D2B]">
                    <th className="py-2 pr-3">Capítulo FAA Grant Budget</th>
                    <th className="py-2 pr-3 text-right">Monto (MXN)</th>
                    <th className="py-2 text-right">% s/ Suma Directa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4D3]">
                  <tr>
                    <td className="py-2 pr-3 font-semibold text-[#183D2B]">A. Salarios (9 categorías / 14 personas)</td>
                    <td className="py-2 pr-3 text-right font-mono tabular-nums">MXN $3,150,000.00</td>
                    <td className="py-2 text-right font-mono tabular-nums">30.25%</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-semibold text-[#183D2B]">C. Equipo (4 laptops + 2 proyectores)</td>
                    <td className="py-2 pr-3 text-right font-mono tabular-nums">MXN $118,000.00</td>
                    <td className="py-2 text-right font-mono tabular-nums">1.13%</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-semibold text-[#183D2B]">Actividades Operativas (1.1.1 a 3.3.1 · 30 com.)</td>
                    <td className="py-2 pr-3 text-right font-mono tabular-nums">MXN $6,126,250.00</td>
                    <td className="py-2 text-right font-mono tabular-nums">58.83%</td>
                  </tr>
                  <tr className="bg-[#FBF9F4] font-semibold">
                    <td className="py-2 pr-3 text-[#183D2B]">Subtotal Directos Sumados (A + C + Actividades)</td>
                    <td className="py-2 pr-3 text-right font-mono tabular-nums">MXN $9,394,250.00</td>
                    <td className="py-2 text-right font-mono tabular-nums">90.22%</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-semibold text-[#183D2B]">D. Costos Indirectos (10% de Minimis s/ base $10.19M)</td>
                    <td className="py-2 pr-3 text-right font-mono tabular-nums">MXN $1,018,600.00</td>
                    <td className="py-2 text-right font-mono tabular-nums">9.78%</td>
                  </tr>
                  <tr className="bg-[#F5F2E8] font-bold">
                    <td className="py-2 pr-3 text-[#183D2B]">Suma Aritmética Real (Directos + Indirectos)</td>
                    <td className="py-2 pr-3 text-right font-mono tabular-nums text-[#183D2B]">MXN $10,412,850.00</td>
                    <td className="py-2 text-right font-mono tabular-nums">100.00%</td>
                  </tr>
                  <tr className="bg-[#FFF9ED] font-bold">
                    <td className="py-2 pr-3 text-[#9C6114]">Total Declarado Formato FAA (Base $10,186,000 + 10%)</td>
                    <td className="py-2 pr-3 text-right font-mono tabular-nums text-[#9C6114]">MXN $11,204,600.00</td>
                    <td className="py-2 text-right font-mono tabular-nums text-[#C94C4C]">+$791,750.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-5 bg-[#FBF9F4] border border-[#EAE4D3] rounded p-4 space-y-2.5">
              <DetailFold title="Qué corrige frente al ABP 2" subtitle="Sustituye globales, elimina equipos inviables, ajusta plantilla y separa MEAL · Toca para ver el detalle">
              <ul className="space-y-1.5 text-[#333B37] list-disc pl-4">
                <li>
                  <strong>Sustituye globales opacos:</strong> Desglosa costos de Años 2 y 3 que en ABP 2 figuraban como montos únicos ($5.67M y $5.18M) mediante precios unitarios para 30 comunidades y 600 familias.
                </li>
                <li>
                  <strong>Elimina equipos inviables:</strong> Excluye la Unidad Móvil de Diagnóstico Microbiológico y maquinaria pesada, dejando solo 4 laptops ($88k) y 2 proyectores ($30k).
                </li>
                <li>
                  <strong>Ajusta plantilla y dedicación:</strong> Define % LOE por rol (20%–60%) y 6 promotores al 50% en 24 meses ($3.15M en 2 años vs. $3.80M/año en ABP 2).
                </li>
                <li>
                  <strong>Separa MEAL y Salvaguardas:</strong> Asigna $288k salarial (40% LOE) + $456,250 operativos (3.3.1) + $11k exclusivos para canal de quejas (3.2.1).
                </li>
              </ul></DetailFold>
            </div>
          </div>
        )}

        {faaTab === 'salarios' && (
          <div className="space-y-4 text-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#2E6B45]/40 bg-[#EDF5EE] text-[#183D2B]">
                    <th className="py-2 pr-3">A. Puesto / Categoría</th>
                    <th className="py-2 pr-3 text-right">Sueldo Mensual</th>
                    <th className="py-2 pr-3 text-center">#</th>
                    <th className="py-2 pr-3 text-center">Meses</th>
                    <th className="py-2 pr-3 text-center">% LOE</th>
                    <th className="py-2 pr-3 text-right">Total (MXN)</th>
                    <th className="py-2">Notas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4D3]">
                  {PROPUESTA_SALARIES.map((s) => (
                    <tr key={s.id}>
                      <td className="py-2 pr-3 font-semibold text-[#183D2B]">{s.role}</td>
                      <td className="py-2 pr-3 text-right font-mono tabular-nums">${s.monthlySalaryMxn.toLocaleString('es-MX')}</td>
                      <td className="py-2 pr-3 text-center font-mono">{s.headcount}</td>
                      <td className="py-2 pr-3 text-center font-mono">{s.months}</td>
                      <td className="py-2 pr-3 text-center font-mono">{s.effortPct}%</td>
                      <td className="py-2 pr-3 text-right font-mono tabular-nums font-bold">
                        ${s.totalMxn.toLocaleString('es-MX')}
                      </td>
                      <td className="py-2 text-[#5A655E]">{s.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-[#FBF9F4] rounded p-3.5">
              <div className="font-bold text-[#183D2B] mb-2">C. Equipo Inventariable (Total: MXN $118,000.00)</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PROPUESTA_EQUIPMENT.map((eq) => (
                  <div key={eq.id} className="bg-white border border-[#D8D3C4] rounded p-3 flex justify-between gap-3">
                    <div>
                      <div className="font-semibold text-[#183D2B]">{eq.description}</div>
                      <div className="text-[#5A655E] mt-0.5">
                        {eq.units} unidades × ${eq.unitCostMxn.toLocaleString('es-MX')} · {eq.notes}
                      </div>
                    </div>
                    <div className="font-mono font-bold tabular-nums shrink-0">
                      ${eq.totalMxn.toLocaleString('es-MX')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {faaTab === 'actividades' && (
          <div className="space-y-3 text-xs">
            {PROPUESTA_ACTIVITIES.map((group) => (
              <div key={group.id} className="border border-[#EAE4D3] rounded-lg overflow-hidden">
                <div className="bg-[#F5F2E8] px-3.5 py-2 flex items-center justify-between">
                  <div className="font-bold text-[#183D2B]">
                    Actividad {group.code} · {group.title}
                  </div>
                  <div className="font-mono font-bold tabular-nums text-[#183D2B]">
                    MXN ${group.subtotalMxn.toLocaleString('es-MX')}
                  </div>
                </div>
                <div className="divide-y divide-[#EAE4D3] px-3.5">
                  {group.items.map((item) => (
                    <div key={item.id} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="font-medium text-[#333B37]">{item.description}</div>
                        <div className="text-[11px] text-[#5A655E]">
                          {item.quantityLabel} · Unitario ${item.unitCostMxn.toLocaleString('es-MX')} · {item.notes}
                        </div>
                      </div>
                      <div className="font-mono font-semibold tabular-nums shrink-0 text-[#183D2B]">
                        ${item.totalMxn.toLocaleString('es-MX')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {faaTab === 'historico' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
            <div className="lg:col-span-6 space-y-3">
              <div className="bg-[#FBF9F4] border border-[#EAE4D3] rounded p-3.5">
                <div className="font-bold text-[#183D2B] mb-2">
                  Sección 2.F · Presupuesto Anual Ejecutado (2024–2026: MXN ${historicalSum.toLocaleString('es-MX')})
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {PROPUESTA_HISTORICAL_EXECUTION.map((h) => (
                    <div key={h.year} className="bg-white border border-[#D8D3C4] rounded p-2.5">
                      <div className="text-[11px] text-[#5A655E]">Año {h.year}</div>
                      <div className="font-mono font-bold text-sm text-[#183D2B] mt-0.5">
                        ${h.amountMxn.toLocaleString('es-MX')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FBF9F4] border border-[#EAE4D3] rounded p-3.5 space-y-2">
                <div className="font-bold text-[#183D2B]">Sección 2.G · Proyectos Previos con Donantes</div>
                {PROPUESTA_PRIOR_GRANTS.map((g) => (
                  <div key={g.id} className="bg-white border border-[#D8D3C4] rounded p-2.5 space-y-1">
                    <div className="flex justify-between gap-2 font-bold text-[#183D2B]">
                      <span>{g.donor}</span>
                      <span className="font-mono">MXN ${g.amountMxn.toLocaleString('es-MX')}</span>
                    </div>
                    <div className="text-[#333B37]">{g.projectTitle}</div>
                    <div className="text-[11px] text-[#5A655E]">
                      Cobertura: {g.beneficiaries} · {g.contactInfo}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#FFF9ED] border border-[#E89B38]/50 rounded p-3 text-[11px] text-[#333B37]">
                <strong className="text-[#9C6114]">Nota de coherencia documental:</strong> {PROPUESTA_META.coherenceNote}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#FBF9F4] border border-[#EAE4D3] rounded p-3.5">
              <div className="font-bold text-[#183D2B] mb-2">Cronograma Operativo Propuesta FAA (T1–T8 · 24 meses)</div>
              <div className="divide-y divide-[#EAE4D3]">
                {PROPUESTA_TIMELINE.map((t) => (
                  <div key={t.quarter} className="py-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-[#183D2B]">{t.quarter}</span>
                      <span className="font-semibold text-[#2E6B45]">{t.phase}</span>
                    </div>
                    <div className="text-[11px] text-[#5A655E] mt-0.5">{t.focus}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Gráfica y Clasificación Esencial vs Aplazable */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 bg-gradient-to-b from-white to-[#F2F7FB] border border-[#D8D3C4] border-t-4 border-t-[#3B82C4] rounded-2xl shadow-sm p-5">
          <h3 className="text-base lg:text-lg font-extrabold tracking-tight text-[#183D2B] flex items-center gap-2 mb-3">
            <Wallet className="w-4 h-4 text-[#2E6B45]" /> Comparativa ABP 2 vs. Propuesta Corregida FAA (MXN)
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tickFormatter={(v) => `$${(v / 1e6).toFixed(1)}M`} tick={{ fontSize: 10 }} />
                <Tooltip formatter={(val) => `MXN $${Number(val ?? 0).toLocaleString('es-MX')}`} />
                <Bar dataKey="monto" radius={[4, 4, 0, 0]}>
                  {chartData.map((c, idx) => (
                    <Cell key={idx} fill={c.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-gradient-to-b from-white to-[#FBF9F4] border border-[#D8D3C4] border-t-4 border-t-[#2E6B45] rounded-2xl shadow-sm p-5 space-y-4">
          <h3 className="text-base lg:text-lg font-extrabold tracking-tight text-[#183D2B]">Protección Financiera ante Crisis (Esencial vs. Aplazable · ABP 2 Pág. 7)</h3>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="bg-[#F5F2E8] p-3 rounded">
              <div className="text-[11px] font-semibold text-[#183D2B]">Costos Esenciales</div>
              <div className="font-mono font-bold text-sm mt-1">MXN ${(essentialTotal / 1e6).toFixed(2)}M</div>
              <div className="text-[10px] text-[#5A655E] mt-1">Técnicos, promotores, MEAL, convenios, cierre</div>
            </div>
            <div className="bg-[#FFF9ED] p-3 rounded">
              <div className="text-[11px] font-semibold text-[#9C6114]">Ajustables</div>
              <div className="font-mono font-bold text-sm mt-1">MXN ${(adjustableTotal / 1e6).toFixed(2)}M</div>
              <div className="text-[10px] text-[#5A655E] mt-1">Silos/kits y expansión Año 2</div>
            </div>
            <div className="bg-[#FFF4F4] p-3 rounded">
              <div className="text-[11px] font-semibold text-[#C94C4C]">Aplazables</div>
              <div className="font-mono font-bold text-sm mt-1">MXN ${(deferrableTotal / 1e6).toFixed(2)}M</div>
              <div className="text-[10px] text-[#5A655E] mt-1">Montaje de bancos nuevos / Unidad móvil</div>
            </div>
          </div>

          <div className="bg-[#FBF9F4] p-4 rounded space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#183D2B]">Simulador Rápido de Choque Financiero</span>
              <button
                type="button"
                onClick={() =>
                  openStressTest({
                    componentId: 'presupuesto-trienal',
                    componentLabel: 'Presupuesto y Procuración Institucional',
                    moduleName: 'Presupuesto y Procuración',
                    functionInNgo: 'Sostiene nómina técnica, promotores, bancos de semillas, MEAL y estrategia de salida.',
                    dependencies: ['Adjudicación FAA Subvención FAA (donante no divulgado — confidencial) ($11.20M)', 'Conciliación de brecha $1M en Año 1 ABP 2'],
                    associatedRisks: ['Retiro 40% de un donante en Mes 18', 'Retrasos de desembolso', 'Inflación de insumos'],
                    applicableShockTypes: ['crisis_financiera', 'crisis_operativa'],
                    contingencyMechanisms: ['Congelamiento de inversiones aplazables', 'Concentración en 15 nodos regionales'],
                  })
                }
                className="px-2.5 py-1 bg-[#E89B38] text-white rounded text-[11px] font-semibold flex items-center gap-1"
              >
                <Zap className="w-3 h-3" /> Simular en motor completo
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-[#5A655E]">Recorte donantes: <strong className="font-mono">-{cutPct}%</strong></label>
                <input type="range" min={10} max={50} step={5} value={cutPct} onChange={(e) => setCutPct(Number(e.target.value))} className="w-full accent-[#C94C4C]" />
              </div>
              <div>
                <label className="block text-[11px] text-[#5A655E]">Retraso flujo: <strong className="font-mono">{disbursementDelayMonths}m</strong></label>
                <input type="range" min={0} max={6} value={disbursementDelayMonths} onChange={(e) => setDisbursementDelayMonths(Number(e.target.value))} className="w-full accent-[#E89B38]" />
              </div>
              <div>
                <label className="block text-[11px] text-[#5A655E]">Inflación: <strong className="font-mono">+{inflationPct}%</strong></label>
                <input type="range" min={0} max={20} step={2} value={inflationPct} onChange={(e) => setInflationPct(Number(e.target.value))} className="w-full accent-[#2E6B45]" />
              </div>
            </div>
            <div className="text-[11px] space-y-1 border-t border-[#EAE4D3] pt-2">
              <div>
                <strong>Reducción proyectada:</strong> -MXN ${simImpact.cutAmount.toLocaleString('es-MX')} ·{' '}
                <strong>Sobrecosto inflacionario:</strong> +MXN ${simImpact.inflationSurcharge.toLocaleString('es-MX')}
              </div>
              <div><strong>Cobertura resultante:</strong> {simImpact.affectedCommunities}</div>
              <div className="text-[#9C6114]">{simImpact.cashflowAlert}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Procuración de Fondos y Pipeline (con cambio interactivo de estatus) */}
      <SeedDivider />
      <div className="bg-white border border-[#D8D3C4] border-t-4 border-t-[#A8C686] rounded-2xl shadow-sm p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base lg:text-lg font-extrabold tracking-tight text-[#183D2B]">Procuración de Fondos y Fuentes (Confirmado ≠ Solicitado ≠ Potencial ≠ Ejercido Previo)</h3>
            <p className="text-xs text-[#5A655E]">
              Incluye la solicitud formal FAA Subvención FAA (donante no divulgado — confidencial) ($11.20M) y los donativos previos documentados ($417k). Puedes actualizar el estatus de cualquier fuente para simular la cobertura presupuestaria.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-[#2E6B45]/40 bg-[#EDF5EE] text-[#183D2B]">
                <th className="py-2 pr-3">Fuente / Donante</th>
                <th className="py-2 pr-3">Estatus</th>
                <th className="py-2 pr-3">Monto (MXN)</th>
                <th className="py-2 pr-3">% s/ Activo</th>
                <th className="py-2 pr-3">Condiciones y estatus documental</th>
                <th className="py-2 text-right">Origen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4D3]">
              {donors.map((d) => {
                const pctOfActive = totalBudgetMxn > 0 ? ((d.amountMxn / totalBudgetMxn) * 100).toFixed(1) : '0.0';
                return (
                  <tr key={d.id}>
                    <td className="py-2.5 pr-3 font-semibold text-[#183D2B]">
                      {d.donorName}
                      {d.isDemoData && (
                        <span className="ml-2 font-mono text-[10px] uppercase text-[#C94C4C] border border-[#C94C4C]/40 px-1.5 py-0.5 rounded">
                          DATOS DEMOSTRATIVOS
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 pr-3">
                      <select
                        value={d.classification}
                        onChange={(e) =>
                          updateDonor(d.id, {
                            classification: e.target.value as DonorFundingRecord['classification'],
                          })
                        }
                        aria-label={`Estatus de ${d.donorName}`}
                        className="border border-[#D8D3C4] rounded px-2 py-1 bg-[#FBF9F4] font-mono text-[11px] font-semibold text-[#183D2B]"
                      >
                        <option value="Confirmado">Confirmado</option>
                        <option value="Solicitado">Solicitado</option>
                        <option value="Potencial">Potencial</option>
                        <option value="Recibido">Recibido</option>
                        <option value="Ejercido">Ejercido</option>
                      </select>
                    </td>
                    <td className="py-2.5 pr-3 font-mono tabular-nums font-bold">
                      MXN ${d.amountMxn.toLocaleString('es-MX')}
                    </td>
                    <td className="py-2.5 pr-3 font-mono tabular-nums">{pctOfActive}%</td>
                    <td className="py-2.5 pr-3 text-[#5A655E]">{d.conditions}</td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => openProvenance(d.donorName, d.provenance)}
                        className="text-[#2E6B45] hover:underline inline-flex items-center gap-1"
                      >
                        <BookOpen className="w-3 h-3" /> Ver
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleAddDonor} className="bg-[#FBF9F4] p-3.5 rounded flex flex-wrap items-end gap-3 text-xs">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[11px] font-medium text-[#5A655E] mb-1">Registrar nueva fuente / convenio</label>
            <input
              type="text"
              value={newDonorName}
              onChange={(e) => setNewDonorName(e.target.value)}
              placeholder="Nombre de institución o fondo..."
              className="w-full border border-[#D8D3C4] rounded px-2.5 py-1.5 bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-[#5A655E] mb-1">Clasificación</label>
            <select
              value={newDonorClass}
              onChange={(e) => setNewDonorClass(e.target.value as DonorFundingRecord['classification'])}
              className="border border-[#D8D3C4] rounded px-2.5 py-1.5 bg-white"
            >
              <option value="Confirmado">Confirmado</option>
              <option value="Solicitado">Solicitado</option>
              <option value="Potencial">Potencial</option>
              <option value="Recibido">Recibido</option>
              <option value="Ejercido">Ejercido</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-[#5A655E] mb-1">Monto (MXN)</label>
            <input
              type="number"
              min={1}
              value={newDonorAmount}
              onChange={(e) => setNewDonorAmount(e.target.value)}
              placeholder="Ej. 2500000"
              className="w-36 border border-[#D8D3C4] rounded px-2.5 py-1.5 bg-white font-mono"
            />
          </div>
          <button type="submit" className="px-3.5 py-1.5 bg-[#183D2B] hover:bg-[#2E6B45] text-white font-semibold rounded flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> Registrar
          </button>
        </form>
      </div>

      {/* Tabla de Partidas Presupuestarias Originales ABP 2 */}

      <SeedDivider />
      <ProcurementPlan />
      <BuyerPersonas />
      <DonorJourney />
      <CampaignCards />
      <DonorLandings />

      {/* Tabla de Partidas Presupuestarias Originales ABP 2 */}
      <div className="bg-white border border-[#D8D3C4] border-t-4 border-t-[#183D2B] rounded-2xl shadow-sm p-5 overflow-x-auto">
        <h3 className="text-base lg:text-lg font-extrabold tracking-tight text-[#183D2B] mb-3">
          Desglose Base ABP 2 (Año 1 Detallado · Años 2–3 Globales para Referencia Comparativa)
        </h3>
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-[#2E6B45]/40 bg-[#EDF5EE] text-[#183D2B]">
              <th className="py-2 pr-3">Año</th>
              <th className="py-2 pr-3">Partida</th>
              <th className="py-2 pr-3">Clasificación</th>
              <th className="py-2 pr-3">Monto (MXN)</th>
              <th className="py-2 pr-3">Observación documental</th>
              <th className="py-2 text-right">Origen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE4D3]">
            {budgetItems.map((b) => (
              <tr key={b.id}>
                <td className="py-2.5 pr-3 font-mono font-bold">Año {b.year}</td>
                <td className="py-2.5 pr-3 font-semibold text-[#183D2B]">{b.category}</td>
                <td className="py-2.5 pr-3 font-mono">{b.costType}</td>
                <td className="py-2.5 pr-3 font-mono tabular-nums font-bold">MXN ${b.amountMxn.toLocaleString('es-MX')}</td>
                <td className="py-2.5 pr-3 text-[#5A655E]">{b.notes}</td>
                <td className="py-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => openProvenance(b.category, b.provenance)}
                    className="text-[#2E6B45] hover:underline inline-flex items-center gap-1"
                  >
                    <BookOpen className="w-3 h-3" /> Ver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
