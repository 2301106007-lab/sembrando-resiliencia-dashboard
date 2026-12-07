import React from 'react';
import { AlertTriangle, ArrowRight, CalendarDays } from 'lucide-react';

const etapas = [
  { n: '1', nombre: 'Atracción', accion: 'Publicar historias y campañas que lleguen a contactos nuevos.', tiempo: 'Contactos nuevos cada mes.', indicador: 'Contactos nuevos por mes.', extra: '' },
  { n: '2', nombre: 'Convencimiento', accion: 'Enviar propuesta con 3 pruebas: emocional, racional con costos con nombre, y social.', tiempo: 'Propuesta en 24–72 h.', indicador: 'Conversión ≥ 20% (orientativa).', extra: '' },
  { n: '3', nombre: 'Retención', accion: 'Agradecer, mostrar la primera prueba y reportar cada trimestre.', tiempo: 'Gracias 24–48 h · primera prueba 7–15 días · reporte trimestral · resumen anual.', indicador: 'Retención ≥ 75%.', extra: '' },
  { n: '4', nombre: 'Incremento', accion: 'Ofrecer el siguiente paso solo tras ≥ 1 reporte visto.', tiempo: 'Después del primer reporte.', indicador: 'Avance en la escalera: único → recurrente → incremento → donante mayor → financiador recurrente.', extra: 'Destinos: kit $8,000 · mes de seguimiento · ciclo ECA $36,000 · banco $50,000.' },
  { n: '5', nombre: 'Recomendación', accion: 'Pedir explícitamente que recomiende, con kit reenviable.', tiempo: '48 h tras un buen reporte.', indicador: 'Recomendaciones recibidas.', extra: '' },
  { n: '6', nombre: 'Ciclo virtuoso', accion: 'Reinvertir lo aprendido: cada donante que recomienda baja el costo de captar al siguiente.', tiempo: 'Revisión continua.', indicador: 'CPA ≤ $300 y valor de vida del donante.', extra: '' },
];

const fugas = [
  { titulo: 'Silencio tras el primer donativo', texto: 'Si no hay gracias en 24–48 h ni prueba en 7–15 días, el donante no vuelve.' },
  { titulo: 'Reporte que nunca llega', texto: 'Sin reporte trimestral, el donante recurrente no sabe en qué se usó y cancela.' },
  { titulo: 'Pedir más antes de mostrar', texto: 'Pedir un incremento antes de que el donante vea un reporte rompe la confianza.' },
];

const traduccion = [
  { donante: 'Atracción', institucional: 'Convocatoria' },
  { donante: 'Convencimiento', institucional: 'Expediente' },
  { donante: 'Retención', institucional: 'Informe' },
  { donante: 'Incremento', institucional: 'Renovación' },
  { donante: 'Recomendación', institucional: 'Referencia' },
];

const rutas = [
  { perfil: 'La Evaluadora Técnica', ruta: 'Convencimiento con prueba racional (costos con nombre) → Retención con informe medible.' },
  { perfil: 'El Gestor Normativo', ruta: 'Convencimiento con expediente → Retención con informe oficial → Renovación.' },
  { perfil: 'El Hijo que Sigue Sembrando', ruta: 'Atracción por WhatsApp → Convencimiento con prueba emocional → Retención con foto o video de la milpa.' },
  { perfil: 'La Aliada Cercana', ruta: 'Atracción por contacto personal → Retención con reporte breve → Incremento tras el primer reporte.' },
];

const plan90 = [
  { dias: 'Días 1–30 · Base', texto: 'Lista de contactos, materiales de las 3 pruebas, página de ejemplo «40 fundadores» y primer mensaje de gracias.' },
  { dias: 'Días 31–60 · Lanzamiento', texto: 'Campaña «40 fundadores», primeras propuestas en 24–72 h y primeras pruebas en 7–15 días.' },
  { dias: 'Días 61–90 · Primer reporte', texto: 'Resumen de lo logrado, petición de recomendación con kit reenviable y ajuste del plan según la retención.' },
];

export const DonorJourney: React.FC = () => {
  return (
    <section id="di-ruta" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Ruta del donante</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">El procedimiento, en 6 etapas</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">Cada donante recorre la misma ruta. Cada etapa tiene una acción, un tiempo exacto y un indicador. Si una etapa se salta, la siguiente no funciona.</p>
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {etapas.map((e, i) => (
          <React.Fragment key={e.n}>
            <span className="rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white">{e.n} · {e.nombre}</span>
            {i < etapas.length - 1 && (<ArrowRight className="h-4 w-4 text-emerald-700" />)}
          </React.Fragment>
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {etapas.map((e) => (
          <article key={e.n} className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">{e.n}</span><h3 className="font-semibold text-slate-900">{e.nombre}</h3></div>
            <dl className="mt-3 space-y-2 text-xs">
              <div><dt className="font-semibold text-slate-500">Acción</dt><dd className="text-slate-700">{e.accion}</dd></div>
              <div><dt className="font-semibold text-slate-500">Tiempo</dt><dd className="text-slate-700">{e.tiempo}</dd></div>
              <div><dt className="font-semibold text-slate-500">Indicador</dt><dd className="text-slate-700">{e.indicador}</dd></div>
              {e.extra && (<div><dt className="font-semibold text-slate-500">Destinos</dt><dd className="text-slate-700">{e.extra}</dd></div>)}
            </dl>
          </article>
        ))}
      </div>
      <h3 className="mt-6 font-semibold text-slate-900">Tres puntos de fuga</h3>
      <div className="mt-2 grid gap-3 md:grid-cols-3">
        {fugas.map((f) => (
          <div key={f.titulo} className="flex gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" /><div><p className="font-semibold text-red-900">{f.titulo}</p><p className="mt-0.5 text-red-800">{f.texto}</p></div></div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="font-semibold text-slate-900">Traducción institucional</h3>
          <p className="mt-0.5 text-xs text-slate-500">El mismo procedimiento, en el lenguaje que usan las instituciones.</p>
          <table className="mt-2 w-full text-left text-xs">
            <thead><tr className="border-b border-slate-200 text-slate-500"><th className="py-1.5 pr-3 font-medium">Lenguaje del donante</th><th className="py-1.5 font-medium">Lenguaje institucional</th></tr></thead>
            <tbody>
              {traduccion.map((t) => (<tr key={t.donante} className="border-t border-slate-100"><td className="py-1.5 pr-3">{t.donante}</td><td className="py-1.5 font-medium text-slate-900">{t.institucional}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">Ruta por perfil</h3>
          <p className="mt-0.5 text-xs text-slate-500">Cada perfil entra por donde más confía y avanza a su ritmo.</p>
          <ul className="mt-2 space-y-2 text-xs">
            {rutas.map((r) => (<li key={r.perfil} className="rounded-lg bg-slate-50 p-2.5"><span className="font-semibold text-slate-900">{r.perfil}: </span><span className="text-slate-700">{r.ruta}</span></li>))}
          </ul>
        </div>
      </div>
      <h3 className="mt-6 flex items-center gap-1.5 font-semibold text-slate-900"><CalendarDays className="h-4 w-4 text-emerald-700" />Plan de 90 días</h3>
      <div className="mt-2 grid gap-3 md:grid-cols-3">
        {plan90.map((p) => (
          <div key={p.dias} className="rounded-xl border border-slate-200 p-3 text-xs"><p className="font-semibold text-slate-900">{p.dias}</p><p className="mt-1 text-slate-600">{p.texto}</p></div>
        ))}
      </div>
    </section>
  );
};
