import React from 'react';

export type SectionArtVariant =
  | 'milpa'
  | 'semillas'
  | 'agua'
  | 'gobernanza'
  | 'grafico'
  | 'comunidad'
  | 'clima'
  | 'documento';

/* ==========================================================================
   SectionArt — banda ilustrativa decorativa compartida.
   Dibujos SVG planos (sin fotos, personajes ni logotipos) en la paleta
   verde / azul / blanco del dashboard. Es solo decoracion: aria-hidden,
   sin texto dentro del SVG y sin datos. Las vistas la importan para
   encabezar secciones; la altura la controla quien la usa via className.
   ========================================================================== */

const VERDE_OSCURO = '#0A3D1E';
const VERDE = '#0F7A37';
const VERDE_CLARO = '#16A34A';
const VERDE_SUAVE = '#7ED491';
const AZUL_OSCURO = '#111111';
const AZUL = '#3D5A68';
const AZUL_SUAVE = '#8ACBA2';
const CREMA = '#2A3B30';
const SOL = '#16A34A';

const Sol: React.FC<{ cx: number; cy: number; r?: number }> = ({ cx, cy, r = 20 }) => (
  <g>
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i * Math.PI) / 4;
      return (
        <line
          key={i}
          x1={cx + Math.cos(a) * (r + 4)}
          y1={cy + Math.sin(a) * (r + 4)}
          x2={cx + Math.cos(a) * (r + 11)}
          y2={cy + Math.sin(a) * (r + 11)}
          stroke={SOL}
          strokeWidth={4}
          strokeLinecap="round"
        />
      );
    })}
    <circle cx={cx} cy={cy} r={r} fill={SOL} />
    <circle cx={cx} cy={cy} r={r - 6} fill="#DCEFE2" />
  </g>
);

const Nube: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({
  x,
  y,
  s = 1,
  fill = '#2A3B30',
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={0.95}>
    <ellipse cx={0} cy={0} rx={30} ry={13} />
    <ellipse cx={-20} cy={4} rx={20} ry={10} />
    <ellipse cx={20} cy={4} rx={22} ry={10} />
  </g>
);

const Colinas: React.FC = () => (
  <g>
    <path d="M0 78 Q140 38 300 66 T620 58 T800 72 V120 H0 Z" fill={VERDE_SUAVE} opacity={0.55} />
    <path d="M0 96 Q180 62 380 86 T800 88 V120 H0 Z" fill={VERDE_CLARO} opacity={0.75} />
    <path d="M0 108 Q260 84 520 100 T800 104 V120 H0 Z" fill={VERDE} />
  </g>
);

const Maiz: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 C-2 -22 2 -44 0 -66" stroke={VERDE_OSCURO} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M0 -18 Q-24 -26 -30 -46 Q-10 -40 0 -28 Z" fill={VERDE_CLARO} />
    <path d="M0 -30 Q24 -38 30 -58 Q10 -52 0 -40 Z" fill={VERDE} />
    <path d="M0 -46 Q-18 -56 -20 -72 Q-4 -64 0 -54 Z" fill={VERDE_SUAVE} />
    <ellipse cx={7} cy={-34} rx={6} ry={13} fill={SOL} transform="rotate(18 7 -34)" />
    <path d="M0 -66 q-6 -10 -12 -13 M0 -66 q0 -12 3 -16 M0 -66 q7 -9 13 -11" stroke="#0B5C2A" strokeWidth={2.5} fill="none" strokeLinecap="round" />
  </g>
);

const Brote: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 V-18" stroke={VERDE_OSCURO} strokeWidth={3.5} strokeLinecap="round" />
    <path d="M0 -14 Q-16 -16 -20 -30 Q-5 -28 0 -20 Z" fill={VERDE_CLARO} />
    <path d="M0 -18 Q16 -20 20 -34 Q5 -32 0 -24 Z" fill={VERDE} />
  </g>
);

const Persona: React.FC<{ x: number; y: number; color: string; s?: number }> = ({ x, y, color, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-26} r={7} fill="#F2F2F2" />
    <path d="M-8 0 Q-8 -18 0 -18 Q8 -18 8 0 Z" fill={color} />
  </g>
);

const Casa: React.FC<{ x: number; y: number; s?: number; techo?: string }> = ({
  x,
  y,
  s = 1,
  techo = AZUL_OSCURO,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-26} y={-34} width={52} height={34} rx={3} fill="#223128" />
    <path d="M-32 -34 L0 -56 L32 -34 Z" fill={techo} />
    <rect x={-7} y={-20} width={14} height={20} rx={2} fill={VERDE_OSCURO} />
    <rect x={-20} y={-26} width={9} height={9} fill={AZUL_SUAVE} />
    <rect x={12} y={-26} width={9} height={9} fill={AZUL_SUAVE} />
  </g>
);

const Arbol: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-5 0 L-2 -34 H3 L6 0 Z" fill="#333333" />
    <circle cx={0} cy={-52} r={26} fill={VERDE} />
    <circle cx={-24} cy={-40} r={18} fill={VERDE_CLARO} />
    <circle cx={24} cy={-40} r={18} fill={VERDE_OSCURO} />
    <circle cx={-12} cy={-56} r={4} fill={SOL} />
    <circle cx={14} cy={-48} r={4} fill={SOL} />
    <circle cx={2} cy={-38} r={4} fill="#DCEFE2" />
  </g>
);

const Gota: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path
    d="M0 -12 C6 -2 9 3 9 8 A9 9 0 1 1 -9 8 C-9 3 -6 -2 0 -12 Z"
    transform={`translate(${x} ${y}) scale(${s})`}
    fill={AZUL}
    opacity={0.9}
  />
);

const ESCENAS: Record<SectionArtVariant, React.ReactNode> = {
  milpa: (
    <g>
      <Sol cx={690} cy={34} />
      <Nube x={130} y={26} />
      <Nube x={430} y={18} s={0.8} />
      <Colinas />
      {[70, 150, 240, 340, 450, 560, 660, 740].map((x, i) => (
        <Maiz key={x} x={x} y={116} s={i % 2 ? 0.72 : 0.9} />
      ))}
    </g>
  ),
  semillas: (
    <g>
      <Sol cx={110} cy={32} r={17} />
      <Nube x={620} y={24} />
      <Colinas />
      <Casa x={330} y={112} s={1.25} techo={VERDE_OSCURO} />
      <g>
        <rect x={392} y={44} width={34} height={68} rx={6} fill={AZUL_SUAVE} />
        <path d="M392 52 Q409 30 426 52 Z" fill={AZUL_OSCURO} />
        <rect x={392} y={66} width={34} height={5} fill={AZUL} opacity={0.6} />
        <rect x={392} y={84} width={34} height={5} fill={AZUL} opacity={0.6} />
      </g>
      {[250, 282, 452, 486].map((x) => (
        <g key={x}>
          <path d={`M${x} 112 q-14 -4 -12 -20 q2 -12 12 -12 q10 0 12 12 q2 16 -12 20 Z`} fill={CREMA} stroke="#7ED491" strokeWidth={2} />
          <path d={`M${x - 8} 88 q8 -6 16 0`} stroke="#7ED491" strokeWidth={3} fill="none" />
        </g>
      ))}
      {[90, 150, 560, 630, 700].map((x, i) => (
        <Brote key={x} x={x} y={114} s={i % 2 ? 0.9 : 1.15} />
      ))}
    </g>
  ),
  agua: (
    <g>
      <Nube x={180} y={24} />
      <Sol cx={700} cy={32} r={17} />
      <path d="M0 62 Q200 30 420 52 T800 48 V120 H0 Z" fill={VERDE_SUAVE} opacity={0.6} />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${-20 + i * 30} ${84 + i * 13} Q240 ${66 + i * 13} 480 ${80 + i * 13} T820 ${76 + i * 13} V120 H-20 Z`}
          fill={i === 2 ? VERDE : VERDE_CLARO}
          opacity={0.55 + i * 0.2}
        />
      ))}
      <path
        d="M60 120 C180 96 240 108 360 92 C480 76 560 96 740 74 L760 88 C580 112 500 94 380 108 C260 122 190 112 90 120 Z"
        fill={AZUL}
        opacity={0.85}
      />
      <path d="M150 108 q30 -8 60 -4 M430 92 q34 -8 66 -3" stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
      <Gota x={300} y={44} />
      <Gota x={345} y={58} s={0.75} />
      <Gota x={520} y={40} s={0.85} />
      {[110, 640, 710].map((x) => (
        <Brote key={x} x={x} y={104} />
      ))}
    </g>
  ),
  gobernanza: (
    <g>
      <Sol cx={120} cy={32} r={17} />
      <Nube x={650} y={24} />
      <Colinas />
      <Arbol x={400} y={112} s={1.25} />
      <ellipse cx={400} cy={112} rx={150} ry={10} fill={VERDE_OSCURO} opacity={0.18} />
      <Persona x={300} y={112} color={AZUL_OSCURO} />
      <Persona x={340} y={116} color={VERDE} s={0.92} />
      <Persona x={462} y={116} color={AZUL} s={0.92} />
      <Persona x={502} y={112} color={VERDE_OSCURO} />
      <Persona x={400} y={118} color="#D97706" s={0.85} />
      {[90, 170, 620, 700].map((x) => (
        <Brote key={x} x={x} y={114} />
      ))}
    </g>
  ),
  grafico: (
    <g>
      <Sol cx={716} cy={30} r={16} />
      <Nube x={140} y={24} s={0.85} />
      <Colinas />
      {[
        { x: 220, h: 30, c: AZUL_SUAVE },
        { x: 300, h: 46, c: AZUL },
        { x: 380, h: 62, c: VERDE_CLARO },
        { x: 460, h: 80, c: VERDE },
      ].map((b) => (
        <rect key={b.x} x={b.x} y={112 - b.h} width={52} height={b.h} rx={6} fill={b.c} />
      ))}
      <path d="M246 74 L326 58 L406 42 L560 18" stroke={VERDE_OSCURO} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M536 14 L564 16 L556 42 Z" fill={VERDE_OSCURO} />
      <Brote x={600} y={112} s={1.5} />
      <Maiz x={120} y={116} s={0.8} />
      <Maiz x={680} y={116} s={0.8} />
    </g>
  ),
  comunidad: (
    <g>
      <Sol cx={700} cy={32} r={17} />
      <Nube x={150} y={24} />
      <path d="M0 84 L150 34 L280 84 L420 26 L560 84 L680 40 L800 84 V120 H0 Z" fill={AZUL_SUAVE} opacity={0.45} />
      <Colinas />
      <Casa x={210} y={112} />
      <Casa x={330} y={114} s={0.85} techo={VERDE_OSCURO} />
      <Casa x={560} y={112} s={1.05} />
      <Arbol x={450} y={112} s={0.85} />
      <Persona x={272} y={114} color={AZUL_OSCURO} s={0.9} />
      <Persona x={500} y={115} color={VERDE} s={0.9} />
      <Persona x={622} y={114} color="#D97706" s={0.85} />
      {[80, 120, 700, 745].map((x, i) => (
        <Maiz key={x} x={x} y={116} s={i % 2 ? 0.65 : 0.8} />
      ))}
    </g>
  ),
  clima: (
    <g>
      <Sol cx={150} cy={36} r={21} />
      <Nube x={560} y={34} s={1.25} fill="#33473A" />
      <Nube x={660} y={26} s={0.9} />
      <Colinas />
      {[520, 560, 600, 640].map((x, i) => (
        <g key={x} stroke={AZUL} strokeWidth={4} strokeLinecap="round">
          <line x1={x} y1={58 + (i % 2) * 8} x2={x - 8} y2={76 + (i % 2) * 8} />
        </g>
      ))}
      <path d="M270 44 q44 -20 84 0 q-42 10 -84 0 M300 66 q36 -16 68 0 q-34 8 -68 0" stroke={AZUL_SUAVE} strokeWidth={5} fill="none" strokeLinecap="round" />
      {[80, 180, 300, 430, 700].map((x, i) => (
        <Maiz key={x} x={x} y={116} s={i % 2 ? 0.7 : 0.88} />
      ))}
      <Gota x={580} y={96} s={0.8} />
    </g>
  ),
  documento: (
    <g>
      <Nube x={130} y={24} s={0.85} />
      <Sol cx={692} cy={32} r={16} />
      <Colinas />
      <g>
        <path d="M400 34 C350 20 300 22 258 34 V104 C300 92 350 90 400 104 Z" fill="#1C1C1C" stroke="#3A3A3A" strokeWidth={2} />
        <path d="M400 34 C450 20 500 22 542 34 V104 C500 92 450 90 400 104 Z" fill="#222222" stroke="#3A3A3A" strokeWidth={2} />
        <path d="M400 34 V104" stroke="#3A3A3A" strokeWidth={2} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={282} y={48 + i * 15} width={92 - i * 14} height={6} rx={3} fill={AZUL_SUAVE} />
        ))}
        <rect x={430} y={78} width={16} height={16} rx={3} fill={AZUL} />
        <rect x={454} y={66} width={16} height={28} rx={3} fill={VERDE_CLARO} />
        <rect x={478} y={54} width={16} height={40} rx={3} fill={VERDE} />
        <path d="M430 72 L462 58 L512 40" stroke={VERDE_OSCURO} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(586 96) rotate(38)">
        <rect x={-7} y={-52} width={14} height={52} rx={3} fill={SOL} />
        <path d="M-7 0 L0 16 L7 0 Z" fill="#E8E8E8" />
        <path d="M-2.5 10 L0 16 L2.5 10 Z" fill="#0B0F0E" />
        <rect x={-7} y={-60} width={14} height={9} rx={3} fill={AZUL} />
      </g>
      <Brote x={180} y={114} s={1.2} />
      <Brote x={650} y={114} s={1.05} />
    </g>
  ),
};

export const SectionArt: React.FC<{ variant: SectionArtVariant; className?: string }> = ({
  variant,
  className,
}) => (
  <svg
    viewBox="0 0 800 120"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    role="presentation"
    focusable="false"
    className={className ? `${className} block sr-art` : 'block h-24 w-full sr-art'}
  >
    <defs>
      <linearGradient id={`section-art-sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0B1F13" />
        <stop offset="62%" stopColor="#08170E" />
        <stop offset="100%" stopColor="#050505" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={800} height={120} fill={`url(#section-art-sky-${variant})`} />
    {ESCENAS[variant]}
  </svg>
);
