import React, { useState } from 'react';
import {
  LayoutDashboard,
  Compass,
  Layers,
  GitBranch,
  Network,
  Target,
  CalendarClock,
  Wallet,
  Scale,
  LineChart,
  ShieldAlert,
  Zap,
  ClipboardCheck,
  FileDown,
  Settings,
  Menu,
  X,
  Maximize2,
  Minimize2,
  AlertTriangle,
Sprout, Users } from 'lucide-react';
import { useInstitutional } from '../context/InstitutionalContext';
import { Logo } from './Logo';
import { NavModuleId } from '../types/institutional';

export const NAV_ITEMS: { id: NavModuleId; label: string; group: string; icon: React.ComponentType<{ className?: string }>; anchor?: string }[] = [
  { id: 'cover', label: 'Portada para financiadores', group: 'Portada', icon: Sprout }, { id: 'community', label: 'Vista para comunidades', group: 'Portada', icon: Users }, { id: 'executive', label: 'Dashboard Ejecutivo', group: 'Portada', icon: LayoutDashboard },
  { id: 'abp1', label: 'Problema', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-problema' }, { id: 'abp1', label: 'Población', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-poblacion' }, { id: 'abp1', label: 'Análisis geográfico y espacial', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-geoespacial' }, { id: 'abp1', label: 'Análisis transfronterizo', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-transfronterizo' }, { id: 'abp1', label: 'Actores existentes', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-actores' }, { id: 'abp1', label: 'Método', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-metodo' }, { id: 'abp1', label: 'Duplicaciones', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-duplicaciones' }, { id: 'abp1', label: 'Vacíos', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-vacios' }, { id: 'abp1', label: 'Barreras', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-barreras' }, { id: 'abp1', label: 'Oportunidad', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-oportunidad' }, { id: 'abp1', label: 'Diferenciador', group: '1 · Identificar el problema', icon: Compass, anchor: 'sec-diferenciador' },
  { id: 'toc', label: 'Cambio esperado', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-cambio' }, { id: 'toc', label: 'Actividades / Intervenciones', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-actividades' }, { id: 'toc', label: 'Outputs / Productos', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-outputs' }, { id: 'toc', label: 'Outcomes / Resultados', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-outcomes' }, { id: 'toc', label: 'Impacto', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-impacto' }, { id: 'toc', label: 'Justificación causal', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-justificacion' }, { id: 'toc', label: 'Supuestos', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-supuestos' }, { id: 'toc', label: 'Factores externos', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-externos' }, { id: 'toc', label: 'Riesgos de la teoría', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-riesgos' }, { id: 'toc', label: 'Indicadores de cambio', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-indicadores' }, { id: 'toc', label: 'Mapa final de la Teoría del Cambio', group: '2 · Teoría del cambio', icon: Network, anchor: 'toc-mapa' },
  { id: 'trees', label: '1.1 Árbol de soluciones', group: '3 · Árbol de soluciones', icon: GitBranch, anchor: 'arbol-soluciones' }, { id: 'trees', label: '1.2 Priorización (Impacto vs. Esfuerzo)', group: '3 · Árbol de soluciones', icon: GitBranch, anchor: 'arbol-priorizacion' },
  { id: 'abp2', label: '2.1 Identidad institucional', group: '4 · Planeación estratégica', icon: Layers, anchor: 'pe-identidad' }, { id: 'abp2', label: '2.2 Estrategia externa', group: '4 · Planeación estratégica', icon: Layers, anchor: 'pe-externa' }, { id: 'abp2', label: '2.4 Matriz estratégica', group: '4 · Planeación estratégica', icon: Layers, anchor: 'pe-matriz' },
  { id: 'objectives', label: '2.3 Estrategia interna', group: '4 · Planeación estratégica', icon: Target, anchor: 'pe-interna' }, { id: 'objectives', label: '2.5 Iniciativas estratégicas', group: '4 · Planeación estratégica', icon: Target, anchor: 'pe-iniciativas' },
  { id: 'poa', label: '3.1 POA Año 1', group: '5 · Planeación operativa anual', icon: CalendarClock, anchor: 'poa-ano1' }, { id: 'poa', label: '3.2 POA Año 2', group: '5 · Planeación operativa anual', icon: CalendarClock, anchor: 'poa-ano2' }, { id: 'poa', label: '3.3 POA Año 3', group: '5 · Planeación operativa anual', icon: CalendarClock, anchor: 'poa-ano3' },
  { id: 'meal', label: '3.4 Seguimiento', group: '5 · Planeación operativa anual', icon: LineChart, anchor: 'poa-seguimiento' },
  { id: 'governance', label: '4.1 Estructura institucional', group: '6 · Gobernanza', icon: Scale, anchor: 'gob-estructura' }, { id: 'governance', label: '4.2 Funciones', group: '6 · Gobernanza', icon: Scale, anchor: 'gob-funciones' }, { id: 'governance', label: '4.3 Separación de funciones', group: '6 · Gobernanza', icon: Scale, anchor: 'gob-separacion' }, { id: 'governance', label: '4.4 Toma de decisiones', group: '6 · Gobernanza', icon: Scale, anchor: 'gob-decisiones' }, { id: 'governance', label: '4.5 Transparencia y ética', group: '6 · Gobernanza', icon: Scale, anchor: 'gob-transparencia' },
  { id: 'risks', label: '4.6 Gestión de riesgos', group: '6 · Gobernanza', icon: ShieldAlert, anchor: 'gob-riesgos' }, { id: 'risks', label: '4.7 Continuidad', group: '6 · Gobernanza', icon: ShieldAlert, anchor: 'gob-continuidad' },
  { id: 'stress', label: 'Prueba de estrés', group: '6 · Gobernanza', icon: Zap },
  { id: 'budget', label: 'Presupuestos', group: '7 · Desarrollo institucional', icon: Wallet, anchor: 'di-presupuestos' }, { id: 'budget', label: 'Buyer persona', group: '7 · Desarrollo institucional', icon: Wallet, anchor: 'di-buyer' }, { id: 'budget', label: 'Ruta del donante', group: '7 · Desarrollo institucional', icon: Wallet, anchor: 'di-ruta' }, { id: 'budget', label: 'Plan de procuración de fondos', group: '7 · Desarrollo institucional', icon: Wallet, anchor: 'di-procuracion' },
  { id: 'audit', label: 'Auditoría y Resiliencia', group: 'Auditoría, reportes y datos', icon: ClipboardCheck },
  { id: 'reports', label: 'Centro de Reportes', group: 'Auditoría, reportes y datos', icon: FileDown },
  { id: 'settings', label: 'Configuración y Datos', group: 'Auditoría, reportes y datos', icon: Settings },
];

export const LayoutShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    activeModule,
    setActiveModule,
    workspaceMode,
    setWorkspaceMode,
    presentationMode,
    setPresentationMode,
    overallResilienceScore,
    budgetMode,
    confirmedFundingMxn,
    requestedFundingMxn,
    saveStatusMessage,
  } = useInstitutional();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentItem = NAV_ITEMS.find((n) => n.id === activeModule) ?? NAV_ITEMS[0];

  const handleNav = (id: NavModuleId, anchor?: string) => {
    setActiveModule(id); if (anchor) { setTimeout(() => { window.dispatchEvent(new CustomEvent('nav-anchor', { detail: anchor })); setTimeout(() => { document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120); }, 350); }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#F5F2E8] text-[#333B37]">
      {/* Sidebar Desktop */}
      {!presentationMode && (
        <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#183D2B] text-white border-r border-[#122F21] z-30">
          <div className="px-4 py-4 border-b border-white/10 flex items-center gap-3">
            <Logo variant="white" className="h-11 w-11 shrink-0" />
            <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#A8C686]">
              Sembrando Resiliencia A.C.
            </div>
            <div className="text-sm font-bold leading-snug mt-0.5 text-white">
              Inteligencia Institucional
            </div>
            <div className="text-[11px] text-white/70 mt-1">
              Oaxaca y Chiapas · 2026–2029
            </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-0.5" aria-label="Navegación principal">
            {NAV_ITEMS.map((item, index) => {
              const Icon = item.icon; const showGroup = index === 0 || NAV_ITEMS[index - 1].group !== item.group;
              const isActive = activeModule === item.id;
              return (<React.Fragment key={item.group + '|' + item.label}>{showGroup && (<div className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#A8C686]">{item.group}</div>)}
                <button
                  key={item.group + '|' + item.label}
                  type="button"
                  onClick={() => handleNav(item.id, item.anchor)}
                  className={`w-full flex items-start gap-2.5 px-3 py-2 text-xs font-medium rounded-md transition-colors text-left ${
                    isActive
                      ? 'bg-[#2E6B45] text-white font-semibold'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${isActive ? 'text-[#A8C686]' : 'text-white/65'}`} />
                  <span className="min-w-0 whitespace-normal leading-snug break-words">{item.label}</span>
                </button>
              </React.Fragment>);
            })}
          </nav>

          <div className="p-3 border-t border-white/10 bg-[#133223] text-[11px] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-white/70">Resiliencia base</span>
              <span className="font-mono font-bold text-[#A8C686] tabular-nums">{overallResilienceScore}/100</span>
            </div>
            <div className="text-[10px] text-white/60 truncate">{saveStatusMessage}</div>
          </div>
        </aside>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative w-72 max-w-full bg-[#183D2B] text-white flex flex-col z-10">
            <div className="px-4 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Logo variant="white" className="h-9 w-9 shrink-0" />
                <div>
                <div className="text-[10px] font-mono uppercase text-[#A8C686]">Sembrando Resiliencia</div>
                <div className="text-sm font-bold">Navegación (51 secciones)</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-2.5 space-y-0.5">
              {NAV_ITEMS.map((item, index) => {
                const Icon = item.icon; const showGroup = index === 0 || NAV_ITEMS[index - 1].group !== item.group;
                const isActive = activeModule === item.id;
                return (<React.Fragment key={item.group + '|' + item.label}>{showGroup && (<div className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#A8C686]">{item.group}</div>)}
                  <button
                    key={item.group + '|' + item.label}
                    type="button"
                    onClick={() => handleNav(item.id, item.anchor)}
                    className={`w-full flex items-start gap-2.5 px-3 py-2 text-xs rounded-md text-left ${
                      isActive ? 'bg-[#2E6B45] text-white font-semibold' : 'text-white/80 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="min-w-0 whitespace-normal leading-snug break-words">{item.label}</span>
                  </button>
                </React.Fragment>);
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 ${!presentationMode ? 'lg:pl-64' : ''}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-[#D8D3C4] px-4 lg:px-6 lg:pr-12 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {!presentationMode && (
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="lg:hidden p-1.5 rounded border border-[#D8D3C4] text-[#183D2B]"
                  aria-label="Abrir menú"
                >
                  <Menu className="w-4 h-4" />
                </button>
              )}
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-[#5A655E] uppercase tracking-wider truncate">
                  {currentItem.group} · ABP 1 + ABP 2
                </div>
                <h1 className="text-base lg:text-lg font-bold text-[#183D2B] truncate">{currentItem.label}</h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 min-w-0">
              {/* Selector de modo Ejecutivo vs Auditoría y Simulación */}
              <div className="inline-flex rounded border border-[#D8D3C4] bg-[#F5F2E8] p-0.5">
                <button
                  type="button"
                  onClick={() => setWorkspaceMode('ejecutivo')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors ${
                    workspaceMode === 'ejecutivo'
                      ? 'bg-[#183D2B] text-white'
                      : 'text-[#333B37] hover:bg-[#EAE4D3]'
                  }`}
                >
                  Modo Ejecutivo
                </button>
                <button
                  type="button"
                  onClick={() => setWorkspaceMode('auditoria')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors ${
                    workspaceMode === 'auditoria'
                      ? 'bg-[#183D2B] text-white'
                      : 'text-[#333B37] hover:bg-[#EAE4D3]'
                  }`}
                >
                  Modo Auditoría y Simulación
                </button>
              </div>

              <button
                type="button"
                onClick={() => setActiveModule('stress')}
                className="px-3 py-1.5 text-xs font-semibold bg-[#E89B38] hover:bg-[#d48827] text-white rounded flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Prueba de Estrés</span>
              </button>

              <button
                type="button"
                onClick={() => setPresentationMode(!presentationMode)}
                className="px-2.5 py-1.5 text-xs font-medium bg-white border border-[#D8D3C4] hover:bg-[#F5F2E8] text-[#333B37] rounded flex items-center gap-1.5"
                title="Alternar modo presentación"
              >
                {presentationMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                <span className="hidden md:inline">{presentationMode ? 'Salir Presentación' : 'Presentación'}</span>
              </button>
            </div>
          </div>

          {/* Barra informativa contextual en Modo Auditoría */}
          {workspaceMode === 'auditoria' && (
            <div className="mt-2.5 pt-2 border-t border-[#EAE4D3] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5A655E]">
              <div className="flex items-center gap-1.5 text-[#9C6114] min-w-0 flex-1">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Presupuesto activo:{' '}
                  <strong className="font-mono">
                    {budgetMode === 'propuesta_faa_11_2m'
                      ? 'Propuesta FAA Subvención FAA (donante no divulgado — confidencial) ($11,204,600 · 24m)'
                      : budgetMode === 'declarado_7_25m'
                      ? 'Techo declarado ABP 2 ($7,250,000 A1 / $18.10M)'
                      : 'Suma de partidas ABP 2 ($8,250,000 A1 / $19.10M)'}
                  </strong>{' '}
                  · Confirmado: MXN ${confirmedFundingMxn.toLocaleString('es-MX')} · Solicitado FAA: MXN ${(requestedFundingMxn / 1e6).toFixed(2)}M
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveModule('audit')}
                className="font-semibold text-[#183D2B] hover:underline shrink-0 whitespace-nowrap pr-4"
              >
                Ver 10 hallazgos de auditoría →
              </button>
            </div>
          )}
        </header>

        {/* Viewport Content */}
        <main className="flex-1 p-4 lg:p-6 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
