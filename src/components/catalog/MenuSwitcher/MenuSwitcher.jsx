import { Link } from 'react-router-dom';
import { PROPUESTA_NAVIDENA_ACTIVA } from '../../Navidad/navidad';
// Los estilos de .menu-switcher viven en CatalogResults.css.
import '../CatalogResults/CatalogResults.css';

const MENUS = [
  { id: 'dulce', to: '/menu-dulce', label: 'Menú dulce' },
  { id: 'salado', to: '/menu-salado', label: 'Menú salado' },
  { id: 'desayunos', to: '/desayunos', label: 'Desayunos' },
  { id: 'navidad', to: '/menu-navidad', label: 'Menú navideño', navidad: true },
];

export default function MenuSwitcher({ active }) {
  const links = MENUS.filter((menu) => !menu.navidad || PROPUESTA_NAVIDENA_ACTIVA);

  return (
    <nav className="menu-switcher" aria-label="Navegación entre menús">
      <div className="section-container">
        <div className="menu-switcher__links">
          {links.map((menu) => (
            <Link
              key={menu.id}
              to={menu.to}
              className={`menu-switcher__link ${active === menu.id ? 'is-active' : ''} ${
                menu.navidad ? 'menu-switcher__link--navidad' : ''
              }`}
              aria-current={active === menu.id ? 'page' : undefined}
            >
              {menu.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
