import React from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Globe, Info, Layers, ShieldAlert, Sprout, Target, TrendingUp, Users } from 'lucide-react';
import { useInstitutional } from '../../context/InstitutionalContext';
import { TerritorialMapSvg } from '../TerritorialMapSvg'; import { DetailFold } from '../DetailFold';

const GLOSSARY: { term: string; plain: string }[] = [
  { term: 'ABP', plain: 'Los dos documentos del proyecto: ABP 1 es el diagnóstico (qué pasa en el territorio) y ABP 2 es el plan (qué vamos a hacer).' },
  { term: 'Teoría del cambio', plain: 'El mapa que explica cómo el trabajo de hoy produce cambios mañana: lo que ponemos, lo que hacemos, lo que se logra y lo que cambia en la vida de las familias.' },
  { term: 'MEAL', plain: 'La forma de medir si el proyecto funciona: seguimiento, evaluación y aprendizaje. Son 11 medidas que revisamos con semáforo verde, ámbar o rojo.' },
  { term: 'POA', plain: 'El plan de trabajo de cada año: qué se hace, quién lo hace y en qué mes. Hay un plan para el Año 1, otro para el Año 2 y otro para el Año 3.' },
  { term: 'RACI', plain: 'Una tabla que dice, para cada tarea, quién la hace, quién la aprueba, a quién se le pregunta y a quién se le avisa. Así nadie se confunde.' },
  { term: 'BCP', plain: 'El plan para seguir trabajando aunque pase una crisis: qué se protege primero y quién decide.' },
  { term: 'FAA', plain: 'La propuesta de fondos presentada a Subvención FAA (donante no divulgado — confidencial), que fue aprobada por el donante.' },
  { term: 'SEFADER', plain: 'La Secretaría de Fomento Agroalimentario y Desarrollo Rural de Oaxaca, contraparte estatal del proyecto.' },
];

export const CommunityView: React.FC = () => {
  const { overallResilienceScore, deliverables, objectives, activities, indicators, setActiveModule } = useInstitutional();
  const go = (m: 'cover' | 'executive' | 'toc' | 'meal' | 'governance' | 'abp1') => () => setActiveModule(m);
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-[#f0fdf4] border border-[#bbf7d0] p-6 md:p-10">
        <div className="flex items-center gap-2 text-[#166534] text-xs font-bold uppercase tracking-widest"><Sprout className="w-4 h-4" /> Para las comunidades · Oaxaca y Chiapas</div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0b3d1e] mt-3 leading-tight">Sembrando Resiliencia, explicado en palabras sencillas</h1>
        <p className="text-gray-700 mt-3 max-w-2xl text-base md:text-lg"><DetailFold title="Qué es Sembrando Resiliencia" subtitle="Más comida, más semillas guardadas y más fuerza frente a la sequía · Toca para leer el detalle">Somos una organización que trabaja con familias campesinas para que haya más comida, más semillas guardadas y más fuerza frente a la sequía. Esta página explica el proyecto sin palabras difíciles.</DetailFold></p>
        <div className="flex flex-wrap gap-3 mt-6">
          <button onClick={go('cover')} className="bg-[#0b3d1e] text-white font-bold px-4 py-2 rounded-lg text-sm flex items-center gap-2">Ver la portada para financiadores <ArrowRight className="w-4 h-4" /></button>
          <button onClick={go('executive')} className="bg-white border border-[#166534] text-[#0b3d1e] font-bold px-4 py-2 rounded-lg text-sm flex items-center gap-2">Ver el tablero general</button>
        </div>
      </section>

      <section>
        <h2 className="font-bold text-[#0b3d1e] text-xl flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-[#b45309]" /> ¿Cuál es el problema?</h2>
        <p className="text-sm text-gray-600 mt-1">Lo que encontramos al escuchar y medir en el territorio:</p>
        <div className="grid md:grid-cols-3 gap-4 mt-3">
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"><div className="text-3xl font-extrabold text-[#0b3d1e]">1.1 t/ha</div><h3 className="font-bold text-[#0b3d1e] mt-2">Poco maíz por hectárea</h3><p className="text-sm text-gray-600 mt-1">Hoy una familia cosecha en promedio 1.1 toneladas de maíz por hectárea. Queremos llegar a 1.43.</p></div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"><div className="text-3xl font-extrabold text-[#0b3d1e]">4.5 meses</div><h3 className="font-bold text-[#0b3d1e] mt-2">Meses sin comida suficiente</h3><p className="text-sm text-gray-600 mt-1">En el año hay 4.5 meses en los que la comida no alcanza. La meta es bajar a 2 meses.</p></div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"><div className="text-3xl font-extrabold text-[#0b3d1e]">55%</div><h3 className="font-bold text-[#0b3d1e] mt-2">La canícula se lleva la cosecha</h3><p className="text-sm text-gray-600 mt-1">Más de la mitad de la cosecha puede perderse por la sequía de mitad de año. La meta es bajar la pérdida a 25%.</p></div>
        </div>
      </section>

      <section>
        <h2 className="font-bold text-[#0b3d1e] text-xl flex items-center gap-2"><Target className="w-5 h-5 text-[#166534]" /> ¿Qué vamos a hacer?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"><div className="w-10 h-10 rounded-full bg-[#0b3d1e] text-white flex items-center justify-center font-extrabold">1</div><h3 className="font-bold text-[#0b3d1e] mt-3">Escuchar y planear</h3><p className="text-sm text-gray-600 mt-1">Estudiamos el territorio con las comunidades. Son {deliverables.length} estudios y diagnósticos.</p></div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"><div className="w-10 h-10 rounded-full bg-[#0b3d1e] text-white flex items-center justify-center font-extrabold">2</div><h3 className="font-bold text-[#0b3d1e] mt-3">Talleres con promotoras y promotores</h3><p className="text-sm text-gray-600 mt-1">10 personas técnicas acompañan a 60 promotoras y promotores de las comunidades.</p></div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"><div className="w-10 h-10 rounded-full bg-[#0b3d1e] text-white flex items-center justify-center font-extrabold">3</div><h3 className="font-bold text-[#0b3d1e] mt-3">Guardar semillas</h3><p className="text-sm text-gray-600 mt-1">Empezamos con 10 bancos de semillas y llegaremos a 30, para no depender de nadie.</p></div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"><div className="w-10 h-10 rounded-full bg-[#0b3d1e] text-white flex items-center justify-center font-extrabold">4</div><h3 className="font-bold text-[#0b3d1e] mt-3">Acompañar y medir</h3><p className="text-sm text-gray-600 mt-1">Revisamos {indicators.length} medidas y decidimos en asamblea. El plan tiene {activities.length} actividades en 3 años y {objectives.length} objetivos.</p></div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="font-bold text-[#0b3d1e] flex items-center gap-2"><Globe className="w-5 h-5" /> ¿Dónde trabajamos?</h2>
          <TerritorialMapSvg compact />
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm space-y-3">
          <h2 className="font-bold text-[#0b3d1e] flex items-center gap-2"><Users className="w-5 h-5" /> ¿A quiénes?</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-[#f0fdf4] border border-[#bbf7d0] p-3"><div className="text-xs font-bold text-gray-500 uppercase">Comunidades</div><div className="text-xl font-extrabold text-[#0b3d1e]">20 → 30</div><div className="text-xs text-gray-600">10 en el primer año</div></div>
            <div className="rounded-lg bg-[#f0fdf4] border border-[#bbf7d0] p-3"><div className="text-xs font-bold text-gray-500 uppercase">Familias</div><div className="text-xl font-extrabold text-[#0b3d1e]">600</div><div className="text-xs text-gray-600">Meta por confirmar en campo</div></div>
          </div>
          <div className="rounded-lg bg-[#f0fdf4] border border-[#bbf7d0] p-3 text-sm flex gap-2"><CheckCircle2 className="w-5 h-5 text-[#15803d] shrink-0" /><span><strong>Las decisiones se toman en asamblea.</strong> Las comunidades participan en el diagnóstico, en los talleres y en la revisión de resultados.</span></div>
          <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm flex gap-2"><ShieldAlert className="w-5 h-5 text-[#b45309] shrink-0" /><span><strong>Resiliencia de la organización: {overallResilienceScore} de 100.</strong> Estamos trabajando para ser más fuertes frente a cualquier crisis.</span></div>
          <button onClick={go('governance')} className="w-full bg-[#0b3d1e] text-white font-bold px-4 py-2 rounded-lg text-sm">Ver quién decide y cómo se cuida el dinero</button>
        </div>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="font-bold text-[#0b3d1e] flex items-center gap-2"><TrendingUp className="w-5 h-5" /> ¿Cómo sabremos si está funcionando?</h2>
        <div className="grid md:grid-cols-3 gap-3 mt-3">
          <div className="rounded-lg bg-[#f0fdf4] border border-[#bbf7d0] p-4"><div className="font-bold text-[#0b3d1e]">Más maíz por hectárea</div><p className="text-sm text-gray-600 mt-1">De 1.1 a 1.43 toneladas por hectárea.</p></div>
          <div className="rounded-lg bg-[#f0fdf4] border border-[#bbf7d0] p-4"><div className="font-bold text-[#0b3d1e]">Menos meses sin comida</div><p className="text-sm text-gray-600 mt-1">De 4.5 a 2 meses de escasez al año.</p></div>
          <div className="rounded-lg bg-[#f0fdf4] border border-[#bbf7d0] p-4"><div className="font-bold text-[#0b3d1e]">Más semillas guardadas</div><p className="text-sm text-gray-600 mt-1">De 10 a 30 bancos comunitarios de semillas.</p></div>
        </div>
        <p className="text-sm text-gray-600 mt-3">Medimos {indicators.length} cosas con un semáforo: verde cuando vamos bien, ámbar cuando hay que poner atención y rojo cuando hay que actuar.</p>
        <button onClick={go('meal')} className="mt-3 bg-white border border-[#166534] text-[#0b3d1e] font-bold px-4 py-2 rounded-lg text-sm">Ver las medidas y el semáforo</button>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="font-bold text-[#0b3d1e] flex items-center gap-2"><Info className="w-5 h-5" /> Palabras que usamos aquí</h2>
        <p className="text-sm text-gray-600 mt-1">Si una palabra no se entiende, aquí está en sencillo:</p>
        <div className="grid md:grid-cols-2 gap-3 mt-3">
          {GLOSSARY.map(g => (
            <div key={g.term} className="rounded-lg border border-gray-200 p-4"><div className="font-bold text-[#0b3d1e]">{g.term}</div><p className="text-sm text-gray-600 mt-1">{g.plain}</p></div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="font-bold text-[#0b3d1e] flex items-center gap-2"><Layers className="w-5 h-5" /> ¿Quieres ver el detalle?</h2>
        <div className="flex flex-wrap gap-3 mt-3">
          <button onClick={go('abp1')} className="bg-[#0b3d1e] text-white font-bold px-4 py-2 rounded-lg text-sm">Ver el diagnóstico completo</button>
          <button onClick={go('toc')} className="bg-white border border-[#166534] text-[#0b3d1e] font-bold px-4 py-2 rounded-lg text-sm">Ver el mapa de la teoría del cambio</button>
        </div>
      </section>
    </div>
  );
};
