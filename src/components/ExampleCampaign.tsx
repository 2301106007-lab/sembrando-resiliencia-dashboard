import { useState } from 'react';
import { Heart, Instagram, Facebook, MessageCircle, Check, X, Megaphone, Users, Target, Wallet, ChevronDown, ChevronUp } from 'lucide-react';

export function ExampleCampaign() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [abierto, setAbierto] = useState(true);
  const [verCifras, setVerCifras] = useState(true);
  return (
    <section aria-label="Ejemplo de campana publicitaria" className="mt-10 rounded-3xl border-2 border-dashed border-emerald-700/60 bg-white p-5 sm:p-7 shadow-sm">
      <p className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold tracking-wide text-amber-900">EJEMPLO — DEMOSTRACIÓN, SIN COBRO REAL, SIN DONANTES REALES</p>
      <h3 className="mt-3 text-2xl font-black text-slate-900">Campaña ejemplo: «Tu milpa sigue en pie»</h3>
      <p className="mt-1 max-w-2xl text-sm text-slate-600">Anuncio realista, listo para lanzar. Basado en el plan: 7 campañas, $270,000 en donativos únicos, 170 donantes nuevos y $250/mes promedio.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" aria-expanded={abierto} onClick={() => setAbierto(!abierto)} className="inline-flex items-center gap-1 rounded-full border border-emerald-700 px-3 py-1.5 text-xs font-bold text-emerald-800">{abierto ? <ChevronUp size={14} /> : <ChevronDown size={14} />}{abierto ? 'Contraer ejemplo' : 'Ver ejemplo completo'}</button>
        <button type="button" aria-expanded={verCifras} onClick={() => setVerCifras(!verCifras)} className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700">{verCifras ? <ChevronUp size={14} /> : <ChevronDown size={14} />}{verCifras ? 'Ocultar cifras del plan' : 'Ver cifras del plan'}</button>
      </div>
      {abierto && (
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <article className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <div className="bg-emerald-800 px-5 pt-5 pb-4 text-white">
            <p className="text-xs font-bold tracking-widest text-emerald-200">INSTAGRAM / FACEBOOK · ANUNCIO</p>
            <h4 className="mt-2 text-3xl font-black leading-tight">Tu milpa sigue en pie, aunque estés lejos.</h4>
            <p className="mt-2 text-sm text-emerald-100">Cada mes, $250 siembran maíz, frijol y agua limpia en el campo que te vio crecer.</p>
          </div>
          <svg viewBox="0 0 400 120" className="block w-full bg-emerald-50" role="img" aria-label="Gráfica: milpa con sol y gotas de agua">
            <circle cx="330" cy="28" r="20" fill="#facc15" />
            <path d="M20 108 Q60 55 100 108 M120 108 Q160 45 200 108 M220 108 Q260 55 300 108 M320 108 Q360 65 390 108" stroke="#166534" strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="70" cy="30" r="6" fill="#0ea5e9" /><circle cx="110" cy="18" r="5" fill="#0ea5e9" /><circle cx="150" cy="32" r="6" fill="#0ea5e9" />
          </svg>
          <div className="flex flex-wrap items-center gap-2 px-5 py-4">
            <button type="button" onClick={() => setDemoOpen(true)} className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800">Quiero sembrar cada mes</button>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"><Instagram size={13} /> Instagram</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"><Facebook size={13} /> Facebook</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"><MessageCircle size={13} /> WhatsApp</span>
          </div>
          <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">Para «El Hijo que Sigue Sembrando» y «La Aliada Cercana». Botón de demostración: no cobra ni envía datos.</p>
        </article>
        <article className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between bg-slate-900 px-5 py-3 text-white"><span className="text-sm font-bold">Vista previa · Página de destino</span><span className="text-xs text-slate-300">sembrandoresiliencia.org/siembra</span></div>
          <div className="px-5 py-4">
            <h4 className="text-xl font-black text-slate-900">Siembra desde lejos, cosecha cerca.</h4>
            <p className="mt-1 text-sm text-slate-600">Únete con $250 al mes. Recibe en cada cosecha un reporte corto del campo.</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-emerald-50 p-3"><p className="text-lg font-black text-emerald-800">$250</p><p className="text-[11px] font-semibold text-slate-600">al mes</p></div>
              <div className="rounded-xl bg-emerald-50 p-3"><p className="text-lg font-black text-emerald-800">10</p><p className="text-[11px] font-semibold text-slate-600">donantes, meta</p></div>
              <div className="rounded-xl bg-emerald-50 p-3"><p className="text-lg font-black text-emerald-800">$0</p><p className="text-[11px] font-semibold text-slate-600">recaudado aún</p></div>
            </div>
            <div className="mt-4"><div className="flex justify-between text-xs font-bold text-slate-600"><span>Avance</span><span>$0 · 0%</span></div><div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-200"><div className="h-full w-0 bg-emerald-600" /></div><p className="mt-1 text-xs text-slate-500">La campaña no ha iniciado. No hay donantes ni testimonios reales.</p></div>
            <details className="mt-4 rounded-xl border border-slate-200 p-3">
              <summary className="cursor-pointer text-sm font-bold text-slate-800">¿Cómo funciona? Ver 3 pasos</summary>
              <ol className="mt-3 space-y-2 text-sm text-slate-700">
                <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-emerald-700" /> Elige $250 al mes (demo).</li>
                <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-emerald-700" /> Te escribimos por WhatsApp.</li>
                <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-emerald-700" /> Recibes tu reporte de cosecha.</li>
              </ol>
            </details>
            <button type="button" onClick={() => setDemoOpen(true)} className="mt-4 w-full rounded-full bg-slate-900 px-4 py-2.5 text-sm font-bold text-white">Empezar mi siembra mensual (demo)</button>
          </div>
        </article>
      </div>
      )}
      {verCifras && (
      <div className="mt-5 grid gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-slate-50 p-3"><p className="flex items-center gap-1 text-xs font-bold text-slate-500"><Target size={13} /> META DEL PLAN</p><p className="mt-1 font-black text-slate-900">7 campañas</p></div>
        <div className="rounded-xl bg-slate-50 p-3"><p className="flex items-center gap-1 text-xs font-bold text-slate-500"><Wallet size={13} /> DONATIVOS ÚNICOS</p><p className="mt-1 font-black text-slate-900">$270,000</p></div>
        <div className="rounded-xl bg-slate-50 p-3"><p className="flex items-center gap-1 text-xs font-bold text-slate-500"><Users size={13} /> DONANTES NUEVOS</p><p className="mt-1 font-black text-slate-900">170</p></div>
        <div className="rounded-xl bg-slate-50 p-3"><p className="flex items-center gap-1 text-xs font-bold text-slate-500"><Megaphone size={13} /> COSTO DEL PLAN</p><p className="mt-1 font-black text-slate-900">$36,000</p></div>
      </div>
      )}
      {demoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="dialog" aria-modal="true" aria-label="Demostración">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3"><h4 className="text-lg font-black text-slate-900">Esto es solo una demostración</h4><button type="button" onClick={() => setDemoOpen(false)} aria-label="Cerrar" className="rounded-full bg-slate-100 p-1.5 text-slate-600"><X size={16} /></button></div>
            <p className="mt-2 text-sm text-slate-600">No se cobró nada, no se envió ningún dato y no se registró ningún donante. Cuando la campaña real inicie, aquí aparecerá el formulario oficial.</p>
            <p className="mt-3 flex items-center gap-2 text-sm font-bold text-emerald-800"><Heart size={16} /> Gracias por imaginar esta siembra con nosotros.</p>
            <button type="button" onClick={() => setDemoOpen(false)} className="mt-4 w-full rounded-full bg-emerald-700 px-4 py-2 text-sm font-bold text-white">Entendido</button>
          </div>
        </div>
      )}
    </section>
  );
}
