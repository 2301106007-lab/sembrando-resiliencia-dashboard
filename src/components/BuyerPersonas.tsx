import React from 'react';
import { Quote } from 'lucide-react';

const personas = [
  {
    nombre: 'La Evaluadora Técnica',
    rol: 'Fundación internacional',
    cita: 'Financiamos resultados que se puedan medir y replicar. La emoción abre la puerta; la evidencia firma el cheque.',
    datos: ['Decide por: evidencia medible y replicable', 'Busca: indicadores, línea base y evaluación', 'Canal: propuesta formal con anexos técnicos'],
    hipotesis: false,
  },
  {
    nombre: 'El Gestor Normativo',
    rol: 'Programa público / multilateral',
    cita: 'Si el proyecto encaja en el paisaje oficial, cumple la norma y trae contrapartida, yo puedo defenderlo dentro del programa.',
    datos: ['Decide por: encaje oficial, norma y contrapartida', 'Busca: alineación con programas y reglas', 'Canal: expediente oficial y gestión institucional'],
    hipotesis: false,
  },
  {
    nombre: 'El Hijo que Sigue Sembrando',
    rol: 'Migrante de Oaxaca / Chiapas',
    cita: 'Yo ya no vivo allá, pero mi mamá sí. Si mi dinero ayuda a que su milpa no se pierda, quiero verlo con mis propios ojos.',
    datos: ['Monto orientativo: USD 20–100 (hipótesis a validar)', 'Busca: ver que el dinero llega a su familia', 'Canal: WhatsApp y redes de migrantes'],
    hipotesis: true,
  },
  {
    nombre: 'La Aliada Cercana',
    rol: 'Solidaria local',
    cita: 'No puedo dar mucho, pero si puedo dar cada mes. Lo que necesito es conocer a alguien del equipo y saber en qué se usó.',
    datos: ['$100–$500 al mes · promedio $250 (hipótesis a validar)', 'Busca: conocer al equipo y saber en qué se usó', 'Canal: contacto personal del equipo'],
    hipotesis: true,
  },
];

const tabla = [
  { perfil: 'La Evaluadora Técnica', decide: 'Evidencia medible y replicable', tiempo: 'Ciclo de convocatoria de la fundación', canal: 'Propuesta formal con indicadores', prueba: 'Resultados medidos y evaluación', fatal: 'Prometer impacto sin evidencia' },
  { perfil: 'El Gestor Normativo', decide: 'Encaje oficial, norma y contrapartida', tiempo: 'Calendario del programa público', canal: 'Expediente oficial', prueba: 'Cumplimiento normativo y contrapartida', fatal: 'Presentar el proyecto fuera de norma' },
  { perfil: 'El Hijo que Sigue Sembrando', decide: 'Ver que el dinero llega a su familia', tiempo: 'Cuando recibe noticias o fotos de casa', canal: 'WhatsApp y redes de migrantes', prueba: 'Foto o video de la milpa y la familia', fatal: 'No mostrar nunca a dónde fue su dinero' },
  { perfil: 'La Aliada Cercana', decide: 'Conocer al equipo y saber en qué se usó', tiempo: 'Cada mes, con constancia', canal: 'Contacto personal del equipo', prueba: 'Reporte breve y trato directo', fatal: 'Tratarla como un número, sin contacto humano' },
];

export const BuyerPersonas: React.FC = () => {
  return (
    <section id="di-buyer" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Buyer persona</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">A quién le hablamos cuando pedimos</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">Cuatro perfiles con citas y montos del plan. Los perfiles 3 y 4 son hipótesis: se validan con entrevistas antes de usarlos en campaña.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {personas.map((p) => (
          <article key={p.nombre} className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-900">{p.nombre}</h3>
                <p className="text-xs text-slate-500">{p.rol}</p>
              </div>
              {p.hipotesis && (<span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">Hipótesis — validar con entrevistas</span>)}
            </div>
            <blockquote className="mt-3 flex gap-2 rounded-lg bg-emerald-50 p-3 text-sm italic text-emerald-950"><Quote className="h-4 w-4 shrink-0 text-emerald-700" />“{p.cita}”</blockquote>
            <ul className="mt-3 space-y-1 text-xs text-slate-600">
              {p.datos.map((d) => (<li key={d} className="flex gap-1.5"><span className="text-emerald-700">•</span>{d}</li>))}
            </ul>
          </article>
        ))}
      </div>
      <h3 className="mt-6 font-semibold text-slate-900">Tabla comparativa</h3>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead><tr className="border-b border-slate-200 text-slate-500"><th className="py-2 pr-3 font-medium">Perfil</th><th className="py-2 pr-3 font-medium">Decide por</th><th className="py-2 pr-3 font-medium">Tiempo</th><th className="py-2 pr-3 font-medium">Canal</th><th className="py-2 pr-3 font-medium">Prueba</th><th className="py-2 font-medium">Error fatal</th></tr></thead>
          <tbody>
            {tabla.map((r) => (<tr key={r.perfil} className="border-t border-slate-100 align-top"><td className="py-2 pr-3 font-medium text-slate-900">{r.perfil}</td><td className="py-2 pr-3">{r.decide}</td><td className="py-2 pr-3">{r.tiempo}</td><td className="py-2 pr-3">{r.canal}</td><td className="py-2 pr-3">{r.prueba}</td><td className="py-2 text-red-700">{r.fatal}</td></tr>))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
