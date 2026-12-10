import type { ReactNode } from "react";

type DetailFoldProps = {
  title: string;
  subtitle: string;
  kicker?: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

/**
 * Desplegable reutilizable de la segunda pasada visual: el titulo, el
 * subtitulo y la cifra clave quedan visibles; el texto completo queda
 * plegado detras del boton y no se elimina ni se acorta nada.
 * Usa el mismo estilo de acordeon (details/summary, foco verde #0F7A37)
 * que el Plan de procuracion.
 */
export function DetailFold({ title, subtitle, kicker, defaultOpen = false, children }: DetailFoldProps) {
  return (
    <details className="sr-fold rounded-xl border border-slate-200 bg-white p-4" open={defaultOpen || undefined}>
      <summary className="cursor-pointer list-none">
        <span className="flex items-start justify-between gap-3">
          <span className="min-w-0">
            <span className="block text-sm font-bold text-slate-900">{title}</span>
            <span className="mt-0.5 block text-xs text-slate-500">{subtitle}</span>
            {kicker ? <span className="mt-1 block text-xs font-semibold text-[#0F7A37]">{kicker}</span> : null}
          </span>
          <span className="sr-fold-toggle shrink-0 text-xs font-semibold text-[#0F7A37]" aria-hidden="true">
            <span className="sr-fold-more">Ver más ▾</span>
            <span className="sr-fold-less">Ver menos ▴</span>
          </span>
        </span>
      </summary>
      <div className="mt-3 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-700">{children}</div>
    </details>
  );
}
