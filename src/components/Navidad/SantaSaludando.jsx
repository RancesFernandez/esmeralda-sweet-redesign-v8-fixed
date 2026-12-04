import { useEffect, useState } from 'react';
import { NAVIDAD_ACTIVA } from './navidad';
import './SantaSaludando.css';

const STORAGE_KEY = 'esmeralda-santa-cerrado';
const BURBUJA_MS = 9000;

function leerCerrado() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export default function SantaSaludando() {
  const [cerrado, setCerrado] = useState(leerCerrado);
  const [burbuja, setBurbuja] = useState(true);

  // La burbuja con el saludo aparece al entrar y se esconde sola.
  useEffect(() => {
    if (cerrado) return undefined;
    const timer = window.setTimeout(() => setBurbuja(false), BURBUJA_MS);
    return () => window.clearTimeout(timer);
  }, [cerrado]);

  if (!NAVIDAD_ACTIVA || cerrado) return null;

  const cerrar = () => {
    setCerrado(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {}
  };

  return (
    <aside className="santa" aria-label="Saludo navideño">
      <div className={`santa__bubble ${burbuja ? 'is-visible' : ''}`} role="note">
        <strong>¡Felices Fiestas!</strong>
        <span>Esmeralda Sweet te desea una Navidad bien dulce.</span>
      </div>

      <button
        type="button"
        className="santa__figure"
        onClick={() => setBurbuja((visible) => !visible)}
        aria-label="Santa Claus te saluda. Tocá para ver el mensaje."
      >
        <svg className="santa__svg" viewBox="0 0 220 214" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="santa-coat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#dc3c3c" />
              <stop offset="1" stopColor="#a61f2c" />
            </linearGradient>
            {/* Barba + bigote: se dibujan dos veces (borde y relleno) para que
                el contorno quede limpio sobre fondos blancos. */}
            <g id="santa-beard-shapes">
              <circle cx="82" cy="148" r="10" />
              <circle cx="100" cy="154" r="11" />
              <circle cx="118" cy="148" r="10" />
              <circle cx="70" cy="136" r="9" />
              <circle cx="130" cy="136" r="9" />
              <path d="M64 90 C62 124 78 152 100 154 C122 152 138 124 136 90 C128 106 116 110 100 110 C84 110 72 106 64 90 Z" />
              <ellipse cx="86" cy="108" rx="15" ry="8" transform="rotate(-12 86 108)" />
              <ellipse cx="114" cy="108" rx="15" ry="8" transform="rotate(12 114 108)" />
            </g>
          </defs>

          {/* Brazo que cuelga */}
          <path d="M54 150 C42 172 40 196 42 216" stroke="#b82a30" strokeWidth="26" strokeLinecap="round" fill="none" />

          {/* Cuerpo */}
          <path d="M26 216 C26 152 56 126 100 126 C144 126 174 152 174 216 Z" fill="url(#santa-coat)" />
          <rect x="91" y="128" width="18" height="88" rx="9" fill="#fff" stroke="#d3dbe3" strokeWidth="1.5" />
          <rect x="30" y="180" width="140" height="14" fill="#2a2321" />
          <rect x="87" y="176" width="26" height="22" rx="4" fill="#e3b94a" />
          <rect x="93" y="181" width="14" height="12" rx="2" fill="#2a2321" />

          {/* Cabeza */}
          <circle cx="100" cy="90" r="33" fill="#f6c9a5" />

          {/* Barba y bigote */}
          <use href="#santa-beard-shapes" fill="#d3dbe3" stroke="#d3dbe3" strokeWidth="5" strokeLinejoin="round" />
          <use href="#santa-beard-shapes" fill="#fff" />

          {/* Cara */}
          <circle cx="78" cy="99" r="6" fill="#f08c8c" opacity=".5" />
          <circle cx="122" cy="99" r="6" fill="#f08c8c" opacity=".5" />
          <circle cx="100" cy="100" r="7" fill="#f2a58e" />
          <path d="M92 116 Q100 130 108 116 Z" fill="#8a2230" />
          <ellipse cx="100" cy="123" rx="4.5" ry="2.6" fill="#e0707a" />
          <ellipse cx="87" cy="79" rx="9" ry="3.6" transform="rotate(-8 87 79)" fill="#fff" stroke="#d3dbe3" strokeWidth="1" />
          <ellipse cx="113" cy="79" rx="9" ry="3.6" transform="rotate(8 113 79)" fill="#fff" stroke="#d3dbe3" strokeWidth="1" />
          <g className="santa__eyes">
            <circle cx="87" cy="89" r="3.4" fill="#2a2321" />
            <circle cx="113" cy="89" r="3.4" fill="#2a2321" />
            <circle cx="88.2" cy="87.8" r="1" fill="#fff" />
            <circle cx="114.2" cy="87.8" r="1" fill="#fff" />
          </g>

          {/* Gorro */}
          <path
            d="M64 62 C64 32 90 12 120 14 C148 16 166 42 172 72 C160 64 148 62 138 62 Z"
            fill="url(#santa-coat)"
          />
          <rect x="58" y="52" width="84" height="22" rx="11" fill="#fff" stroke="#d3dbe3" strokeWidth="1.5" />
          <circle cx="174" cy="78" r="12" fill="#fff" stroke="#d3dbe3" strokeWidth="1.5" />

          {/* Brazo que saluda */}
          <g className="santa__arm">
            <path d="M146 154 L174 104" stroke="#c92f33" strokeWidth="26" strokeLinecap="round" fill="none" />
            <path d="M168 114 L177 99" stroke="#d3dbe3" strokeWidth="30" strokeLinecap="round" fill="none" />
            <path d="M168 114 L177 99" stroke="#fff" strokeWidth="27" strokeLinecap="round" fill="none" />
            <circle cx="181" cy="90" r="13" fill="#fff" stroke="#d3dbe3" strokeWidth="1.5" />
            <ellipse cx="168" cy="87" rx="5" ry="7" transform="rotate(-25 168 87)" fill="#fff" stroke="#d3dbe3" strokeWidth="1.5" />
            <circle cx="181" cy="90" r="11.2" fill="#fff" />
          </g>
        </svg>
      </button>

      <button type="button" className="santa__close" onClick={cerrar} aria-label="Cerrar saludo de Santa">
        ×
      </button>
    </aside>
  );
}
