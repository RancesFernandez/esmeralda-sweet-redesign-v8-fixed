import { useMemo } from 'react';
import { NAVIDAD_ACTIVA } from './navidad';
import './navidad.css';

const COPOS = 34;

// Generador pseudo-aleatorio determinista: los copos son siempre los mismos
// y el render es estable entre recargas.
function rand(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export default function NavidadDecor() {
  const copos = useMemo(
    () =>
      Array.from({ length: COPOS }, (_, i) => {
        const size = 3 + rand(i + 1) * 6;
        return {
          id: i,
          style: {
            '--x': `${(rand(i + 11) * 100).toFixed(2)}%`,
            '--s': `${size.toFixed(1)}px`,
            '--o': (0.55 + rand(i + 23) * 0.4).toFixed(2),
            '--d': `${(11 + rand(i + 37) * 14).toFixed(1)}s`,
            '--dl': `${(-rand(i + 53) * 25).toFixed(1)}s`,
            '--dr': `${((rand(i + 71) - 0.5) * 90).toFixed(0)}px`,
          },
        };
      }),
    [],
  );

  if (!NAVIDAD_ACTIVA) return null;

  return (
    <div className="nv-snow" aria-hidden="true">
      {copos.map((copo) => (
        <span key={copo.id} className="nv-flake" style={copo.style} />
      ))}
    </div>
  );
}
