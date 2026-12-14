import React from 'react';

/**
 * Logotipo original de Sembrando Resiliencia (14 dic 2026).
 * Concepto: brote de milpa con dos hojas abiertas en forma de corazon/manos
 * sobre una semilla y un surco, dentro de un circulo. Marca propia, sin
 * imitar el logotipo ni la figura de ninguna otra organizacion.
 * Variantes: color (disco verde, brote blanco), white (disco blanco,
 * brote verde oscuro, para fondos oscuros) y black (disco negro,
 * brote blanco). Sin texto dentro del SVG; legible a 24-40 px.
 */
export const Logo: React.FC<{ className?: string; variant?: 'color' | 'white' | 'black' }> = ({
  className = 'h-10 w-10',
  variant = 'color',
}) => {
  const disc = variant === 'white' ? '#FFFFFF' : variant === 'black' ? '#111111' : '#0F7A37';
  const sprout = variant === 'white' ? '#0A3D1E' : '#FFFFFF';
  const leafAlt = variant === 'white' ? '#0F7A37' : variant === 'black' ? '#7ED491' : '#BCE0C8';
  return (
    <svg viewBox="0 0 64 64" className={`${className} sr-logo`} role="img" aria-label="Sembrando Resiliencia">
      <circle cx="32" cy="32" r="30" fill={disc} />
      <circle cx="32" cy="32" r="26.5" fill="none" stroke={sprout} strokeOpacity="0.35" strokeWidth="1.6" />
      {/* Hoja izquierda */}
      <path d="M32 33 C32 23 24.5 15.5 13.5 15 C13.5 26 20.5 33.5 32 33 Z" fill={leafAlt} />
      {/* Hoja derecha */}
      <path d="M32 33 C32 23 39.5 15.5 50.5 15 C50.5 26 43.5 33.5 32 33 Z" fill={sprout} />
      {/* Tallo */}
      <path d="M32 45 V31" stroke={sprout} strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Semilla */}
      <ellipse cx="32" cy="47.5" rx="7" ry="4.4" fill={sprout} />
      {/* Surco */}
      <path d="M15 53 Q32 59.5 49 53" stroke={leafAlt} strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
};
