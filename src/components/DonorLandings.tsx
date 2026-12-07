import React, { useState } from 'react';
import { CheckCircle2, Heart, ShieldCheck } from 'lucide-react';

const montos = [100, 250, 500];

const usos = [
  { monto: '$250 al mes', texto: 'sostiene el seguimiento de un banco de semillas.' },
  { monto: '$8,000', texto: 'un kit de semillas para una comunidad.' },
  { monto: '$36,000', texto: 'un ciclo completo de Escuela de Campo (ECA).' },
  { monto: '$50,000', texto: 'un banco de semillas completo para una comunidad.' },
];

export const DonorLandings: React.FC = () => {
  const [tab, setTab] = useState<'fundadores' | 'banco'>('fundadores');
  const [amount, setAmount] = useState(250);
  const [freq, setFreq] = useState<'unico' | 'recurrente'>('recurrente');
  const [nombre, setNombre] = useState('');
  const [contacto, setContacto] = useState('');
  const [enviado, setEnviado] = useState(false);
  const esBanco = tab === 'banco';
  const cambiar = (t: 'fundadores' | 'banco') => { setTab(t); setEnviado(false); };
  const enviar = (e: React.FormEvent) => { e.preventDefault(); setEnviado(true); };
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Páginas de ejemplo para captar donantes</p>
      <h2 className="mt-1 text-lg font-bold text-slate-900">Dos landings listas para usarse</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">Son ejemplos dentro del dashboard. No hay cobro real ni envío de datos: el botón solo muestra un mensaje de agradecimiento.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => cambiar('fundadores')} className={tab === 'fundadores' ? 'rounded-full bg-emerald-700 px-4 py-1.5 text-sm font-semibold text-white' : 'rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-700'}>40 fundadores</button>
        <button type="button" onClick={() => cambiar('banco')} className={tab === 'banco' ? 'rounded-full bg-emerald-700 px-4 py-1.5 text-sm font-semibold text-white' : 'rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-700'}>Un banco, una comunidad</button>
      </div>
      <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4">
        <p className="rounded-md bg-amber-600 px-2 py-1 text-center text-xs font-bold tracking-wide text-white">PÁGINA DE EJEMPLO — DEMOSTRACIÓN, SIN COBRO REAL</p>
        <h3 className="mt-3 text-center text-xl font-bold text-slate-900">{esBanco ? 'Un banco, una comunidad' : 'Sé de los 40 fundadores'}</h3>
        <p className="mx-auto mt-1 max-w-xl text-center text-sm text-slate-600">{esBanco ? 'Un banco de semillas cuesta $50,000. Entre todos lo completamos en abril.' : 'Sé de los 40 fundadores que siembran la base: $250 al mes sostienen el seguimiento de un banco de semillas.'}</p>
        <div className="mx-auto mt-4 max-w-md">
          <div className="flex justify-between text-xs text-slate-600"><span>0 donantes · $0 recaudados</span><span>{esBanco ? 'Meta: $50,000' : 'Meta: 40 fundadores'}</span></div>
          <div className="mt-1 flex h-3 overflow-hidden rounded-full bg-slate-200"><div className="bg-emerald-600" style={{ flexGrow: 0 }} /></div>
        </div>
        {esBanco && (
          <div className="mx-auto mt-4 flex max-w-xs rounded-full border border-slate-300 p-1 text-sm">
            <button type="button" onClick={() => setFreq('unico')} className={freq === 'unico' ? 'flex-1 rounded-full bg-emerald-700 py-1 font-semibold text-white' : 'flex-1 rounded-full py-1 font-medium text-slate-700'}>Único</button>
            <button type="button" onClick={() => setFreq('recurrente')} className={freq === 'recurrente' ? 'flex-1 rounded-full bg-emerald-700 py-1 font-semibold text-white' : 'flex-1 rounded-full py-1 font-medium text-slate-700'}>Recurrente</button>
          </div>
        )}
        <div className="mx-auto mt-3 flex max-w-xs gap-2">
          {montos.map((m) => (
            <button key={m} type="button" onClick={() => setAmount(m)} className={amount === m ? 'flex-1 rounded-lg bg-emerald-700 py-2 text-sm font-bold text-white' : 'flex-1 rounded-lg border border-slate-300 bg-white py-2 text-sm font-semibold text-slate-700'}>${m}{esBanco && freq === 'recurrente' ? ' / mes' : !esBanco ? ' / mes' : ''}</button>
          ))}
        </div>
        {enviado ? (
          <p className="mx-auto mt-4 flex max-w-md items-start gap-2 rounded-lg bg-emerald-100 p-3 text-sm text-emerald-900"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />¡Gracias{nombre ? `, ${nombre}` : ''}! Este es un ejemplo de demostración: no se envió ningún dato ni se realizó ningún cobro.</p>
        ) : (
          <form onSubmit={enviar} className="mx-auto mt-4 grid max-w-md gap-2">
            <label className="text-xs font-medium text-slate-700">Nombre<input value={nombre} onChange={(e) => setNombre(e.target.value)} required placeholder="Tu nombre" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label>
            <label className="text-xs font-medium text-slate-700">WhatsApp o correo<input value={contacto} onChange={(e) => setContacto(e.target.value)} required placeholder="WhatsApp o correo" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label>
            <label className="text-xs font-medium text-slate-700">Monto<select value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">{montos.map((m) => (<option key={m} value={m}>${m}{esBanco && freq === 'unico' ? ' único' : ' al mes'}</option>))}</select></label>
            <button type="submit" className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-emerald-700 py-2.5 text-sm font-bold text-white"><Heart className="h-4 w-4" />Donar (ejemplo)</button>
            <p className="text-center text-[11px] text-slate-500">Este formulario es una demostración: no envía datos ni realiza ningún cobro.</p>
          </form>
        )}
        <div className="mx-auto mt-5 max-w-md rounded-xl border border-slate-200 bg-white p-4">
          <h4 className="text-sm font-semibold text-slate-900">Qué hace tu donativo</h4>
          <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
            {usos.map((u) => (<li key={u.monto} className="flex gap-1.5"><span className="text-emerald-700">•</span><span><strong className="text-slate-900">{u.monto}</strong> {u.texto}</span></li>))}
          </ul>
        </div>
        <p className="mx-auto mt-4 flex max-w-md items-start gap-2 rounded-lg bg-white p-3 text-xs text-slate-600"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />Prueba de confianza: propuesta aprobada por $11,204,600 · 30 comunidades · 600 familias.</p>
      </div>
    </section>
  );
};
