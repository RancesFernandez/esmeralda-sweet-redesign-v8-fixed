import { useEffect, useRef, useState } from 'react';
import { MSG_ANIO_NUEVO, whatsappUrl } from '../../data/config';
import { AVISO_AGENDA_ACTIVO, AVISO_AGENDA_HASTA } from './navidad';
import './AvisoAgenda.css';

const STORAGE_KEY = 'esmeralda-aviso-agenda-2026';

function debeMostrarse() {
  if (!AVISO_AGENDA_ACTIVO || Date.now() > Date.parse(AVISO_AGENDA_HASTA)) return false;
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}

export default function AvisoAgenda() {
  const [visible, setVisible] = useState(debeMostrarse);
  const dialogRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!visible || !dialog) return undefined;

    if (!dialog.open) dialog.showModal();
    titleRef.current?.focus();

    const overflowPrevio = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = overflowPrevio;
      if (dialog.open) dialog.close();
    };
  }, [visible]);

  if (!visible) return null;

  const cerrar = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Sin almacenamiento disponible: el aviso vuelve a salir al recargar.
    }
    setVisible(false);
  };

  return (
    <dialog
      ref={dialogRef}
      className="aviso"
      aria-labelledby="aviso-titulo"
      aria-describedby="aviso-texto"
      onCancel={cerrar}
    >
      <button type="button" className="aviso__close" onClick={cerrar} aria-label="Cerrar aviso">
        ×
      </button>

      <div className="aviso__scroll">
        <header className="aviso__header">
          <span className="aviso__icon" aria-hidden="true">🎄</span>
          <p className="aviso__kicker">Un mensajito navideño</p>
          <h2 id="aviso-titulo" ref={titleRef} tabIndex={-1}>¡Gracias por tanto cariño!</h2>
        </header>

        <div className="aviso__body">
          <div id="aviso-texto">
            <p className="aviso__cerrada">
              Agenda para Navidad <strong>ya cerrada <span aria-hidden="true">💔</span></strong>
            </p>
            <p className="aviso__abierta">
              ¡Pero seguimos tomando pedidos para
              <strong><span aria-hidden="true">🥂 </span>Año Nuevo!</strong>
            </p>
            <p className="aviso__saludo">
              ¡Felices Fiestas! <span aria-hidden="true">✨</span>
            </p>
          </div>

          <a
            className="aviso__button aviso__button--primary"
            href={whatsappUrl(MSG_ANIO_NUEVO)}
            target="_blank"
            rel="noreferrer"
            onClick={cerrar}
          >
            Agendar para Año Nuevo
          </a>
          <button type="button" className="aviso__button aviso__button--ghost" onClick={cerrar}>
            Seguir mirando la página
          </button>
        </div>
      </div>
    </dialog>
  );
}
