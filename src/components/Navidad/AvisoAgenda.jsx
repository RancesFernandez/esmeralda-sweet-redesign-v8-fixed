import { useEffect, useRef, useState } from 'react';
import { MSG_PEDIDO_ENERO, whatsappUrl } from '../../data/config';
import { AVISO_AGENDA_ACTIVO, AVISO_AGENDA_HASTA } from './navidad';
import './AvisoAgenda.css';

const STORAGE_KEY = 'esmeralda-aviso-agenda-2027';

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
          <span className="aviso__icon" aria-hidden="true">✨🥂🎉</span>
          <h2 id="aviso-titulo" ref={titleRef} tabIndex={-1}>
            Feliz <span className="aviso__anio">2027</span>
          </h2>
        </header>

        <div className="aviso__body">
          <div id="aviso-texto">
            <p className="aviso__gracias">
              Gracias por la confianza de siempre <span aria-hidden="true">💖</span>
            </p>
            <p className="aviso__descanso">
              Nos tomamos unos días para descansar. <strong>Volvemos el 7 de enero.</strong>
            </p>
          </div>

          <a
            className="aviso__button aviso__button--primary"
            href={whatsappUrl(MSG_PEDIDO_ENERO)}
            target="_blank"
            rel="noreferrer"
            onClick={cerrar}
          >
            Agendar mi pedido de enero
          </a>
          <button type="button" className="aviso__button aviso__button--ghost" onClick={cerrar}>
            Seguir mirando la página
          </button>
        </div>
      </div>
    </dialog>
  );
}
