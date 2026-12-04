import { Link } from 'react-router-dom';
import { PROPUESTA_NAVIDENA_ACTIVA } from '../../Navidad/navidad';
import { imagenes } from '../../../data/imagenes';
import { MSG_NAVIDAD, whatsappUrl } from '../../../data/config';
import { DESCUENTO_PORCENTAJE } from '../../../data/menuNavidad';
import './NavidadAnuncio.css';

const TILES = [
  { id: 'saladitos', label: 'Box de saladitos', image: imagenes.productos.sandwiches },
  { id: 'picada', label: 'Picada', image: imagenes.productos.picadaPrincipal },
  { id: 'tortas', label: 'Tortas y postres', image: imagenes.productos.cheesecake },
];

export default function NavidadAnuncio() {
  if (!PROPUESTA_NAVIDENA_ACTIVA) return null;

  return (
    <section className="nv-promo" aria-labelledby="nv-promo-title">
      <div className="section-container">
        <div className="nv-promo__card">
          <div className="nv-promo__copy">
            <p className="nv-promo__tag">
              <span aria-hidden="true">✦</span> Novedad · Navidad y fin de año
            </p>

            <h2 id="nv-promo-title">Ya tenemos propuesta navideña y para fin de año.</h2>

            <p className="nv-promo__text">
              Box de saladitos, picadas, tortas y postres para tu mesa. Combiná dos propuestas y
              llevate <strong>{DESCUENTO_PORCENTAJE}% OFF</strong>.
            </p>

            <div className="nv-promo__actions">
              <Link className="nv-promo__button nv-promo__button--primary" to="/menu-navidad">
                Ver menú navideño
              </Link>
              <a
                className="nv-promo__button nv-promo__button--ghost"
                href={whatsappUrl(MSG_NAVIDAD)}
                target="_blank"
                rel="noreferrer"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>

          <div className="nv-promo__visual" aria-hidden="true">
            {TILES.map((tile) => (
              <figure key={tile.id} className={`nv-promo__tile nv-promo__tile--${tile.id}`}>
                <img src={tile.image} alt="" loading="lazy" decoding="async" />
                <figcaption>{tile.label}</figcaption>
              </figure>
            ))}

            <span className="nv-promo__badge">
              <strong>{DESCUENTO_PORCENTAJE}%</strong>
              <span>OFF</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
