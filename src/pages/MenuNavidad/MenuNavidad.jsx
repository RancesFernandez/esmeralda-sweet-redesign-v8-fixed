import { Link } from 'react-router-dom';
import SEO, { buildWebPageSchema } from '../../components/SEO/SEO';
import CatalogHero from '../../components/catalog/CatalogHero/CatalogHero';
import MenuSwitcher from '../../components/catalog/MenuSwitcher/MenuSwitcher';
import { MSG_NAVIDAD, msgNavidadProducto, whatsappUrl } from '../../data/config';
import {
  DESCUENTO_PORCENTAJE,
  calcularEjemploDescuento,
  formatPrecio,
  propuestasNavidad,
} from '../../data/menuNavidad';
import '../../components/catalog/CatalogResults/CatalogResults.css';
import './MenuNavidad.css';

const PASOS = [
  {
    titulo: 'Elegí dos propuestas',
    texto: 'Combiná dos de las tres opciones de esta carta: box de saladitos, picada o torta y postres.',
  },
  {
    titulo: 'Pedilas juntas',
    texto: 'Escribinos por WhatsApp con las dos propuestas que elegiste y armamos tu pedido.',
  },
  {
    titulo: `${DESCUENTO_PORCENTAJE}% OFF en la de menor valor`,
    texto: 'El descuento se aplica al producto de menor valor de los dos.',
  },
];

const COMBINACIONES = [
  'Box de saladitos + Picada',
  'Box de saladitos + Torta o postre',
  'Picada + Torta o postre',
];

function DescuentoPanel() {
  const ejemplo = calcularEjemploDescuento();

  return (
    <section className="nv-deal" aria-labelledby="nv-deal-title">
      <div className="nv-deal__head">
        <span className="nv-deal__badge" aria-hidden="true">
          <strong>{DESCUENTO_PORCENTAJE}%</strong>
          <span>OFF</span>
        </span>

        <div>
          <p className="nv-kicker">Descuento navideño</p>
          <h2 id="nv-deal-title">Cómo funciona el descuento</h2>
          <p className="nv-deal__lead">
            Si llevás dos propuestas de esta carta, tenés {DESCUENTO_PORCENTAJE}% OFF. Es muy
            simple:
          </p>
        </div>
      </div>

      <ol className="nv-deal__steps">
        {PASOS.map((paso, index) => (
          <li key={paso.titulo}>
            <span className="nv-deal__step-number" aria-hidden="true">
              {index + 1}
            </span>
            <div>
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="nv-deal__bottom">
        <div className="nv-deal__combos">
          <h3>Combinaciones que tienen descuento</h3>
          <ul>
            {COMBINACIONES.map((combo) => (
              <li key={combo}>{combo}</li>
            ))}
          </ul>
        </div>

        <div className="nv-deal__example">
          <h3>Ejemplo</h3>
          <dl>
            {ejemplo.items.map((item) => (
              <div key={item.nombre}>
                <dt>{item.nombre}</dt>
                <dd>{formatPrecio(item.precio)}</dd>
              </div>
            ))}
            <div className="is-discount">
              <dt>
                {DESCUENTO_PORCENTAJE}% OFF sobre el de menor valor
              </dt>
              <dd>−{formatPrecio(ejemplo.descuento)}</dd>
            </div>
            <div className="is-total">
              <dt>Total</dt>
              <dd>{formatPrecio(ejemplo.total)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function PropuestaCard({ propuesta }) {
  return (
    <article className={`nv-card nv-card--${propuesta.id}`}>
      <div className="nv-card__media">
        <img
          src={propuesta.imagen}
          alt={propuesta.imagenAlt}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="nv-card__body">
        <h3>{propuesta.nombre}</h3>
        <p className="nv-card__description">{propuesta.descripcion}</p>

        {propuesta.precios.length > 0 ? (
          <dl className="nv-card__prices">
            {propuesta.precios.map((item) => (
              <div key={item.etiqueta}>
                <dt>{item.etiqueta}</dt>
                <dd>{formatPrecio(item.precio)}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="nv-card__price-note">{propuesta.precioNota}</p>
        )}

        {propuesta.secciones.map((seccion) => (
          <div className="nv-card__section" key={seccion.titulo}>
            <h4>{seccion.titulo}</h4>
            <ul>
              {seccion.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}

        {propuesta.nota && <p className="nv-card__note">{propuesta.nota}</p>}

        <a
          className="btn-primary nv-card__cta"
          href={whatsappUrl(msgNavidadProducto(propuesta.nombre))}
          target="_blank"
          rel="noreferrer"
        >
          Consultar por WhatsApp
        </a>
      </div>
    </article>
  );
}

export default function MenuNavidad() {
  const title = 'Menú navideño y de fin de año | Esmeralda Sweet';
  const description =
    'Propuesta navideña y de fin de año de Esmeralda Sweet en Montevideo: box de saladitos, picadas, tortas y postres, con 10% OFF al combinar dos propuestas.';

  return (
    <>
      <SEO
        title={title}
        description={description}
        path="/menu-navidad"
        jsonLd={buildWebPageSchema({ title, description, path: '/menu-navidad' })}
      />

      <main id="main-content" tabIndex={-1} className="catalog-page nv-page">
        <CatalogHero
          categoria="navidad"
          titulo="Menú navideño"
          subtitulo="Propuestas para Navidad y fin de año: saladitos, picadas, tortas y postres para compartir en la mesa."
        />

        <MenuSwitcher active="navidad" />

        <section className="section nv-menu">
          <div className="section-container">
            <DescuentoPanel />

            <div className="nv-menu__intro">
              <p className="nv-kicker">Navidad y fin de año</p>
              <h2 className="section-title">Nuestras propuestas</h2>
            </div>

            <div className="nv-menu__grid">
              {propuestasNavidad.map((propuesta) => (
                <PropuestaCard key={propuesta.id} propuesta={propuesta} />
              ))}
            </div>

            <div className="nv-menu__cta">
              <a
                className="btn-primary"
                href={whatsappUrl(MSG_NAVIDAD)}
                target="_blank"
                rel="noreferrer"
              >
                Hacer mi pedido navideño
              </a>
            </div>

            <div className="catalog-bottom-links">
              <Link to="/menu-dulce" className="text-link">
                Explorar menú dulce →
              </Link>
              <Link to="/" className="text-link">
                Volver al inicio →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
