import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { whatsappUrl, MSG_PEDIDO_GENERAL } from "../../data/config";
import CotizacionRapida from "../CotizacionRapida/CotizacionRapida";
import { imagenes } from "../../data/imagenes";
import "./Navbar.css";
import { applyTheme, getInitialTheme } from "../../theme.js";
import { PROPUESTA_NAVIDENA_ACTIVA } from "../Navidad/navidad";

const menuItems = [
  { label: "Menú dulce", to: "/menu-dulce" },
  { label: "Menú salado", to: "/menu-salado" },
  { label: "Desayunos", to: "/desayunos" },
  ...(PROPUESTA_NAVIDENA_ACTIVA
    ? [{ label: "Menú navideño", to: "/menu-navidad" }]
    : []),
];

const navItems = [
  ["¿Cómo funciona?", "como-funciona"],
  ["Preguntas frecuentes", "preguntas"],
  ["Nosotros", "nuestra-historia"],
  ["Testimonios", "testimonios"],
];

export default function Navbar() {
  const [theme, setTheme] = useState(() => getInitialTheme());

  const handleThemeToggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
  };

  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const menuRef = useRef(null);
  const isMenuSectionActive = menuItems.some(
    ({ to }) => location.pathname === to,
  );

  const closeMenus = () => {
    setOpen(false);
    setMenuOpen(false);
  };

  const goToSection = (id) => {
    closeMenus();
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `/#${id}`);
  };

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const id = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    closeMenus();
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const openQuote = () => setQuoteOpen(true);
    window.addEventListener("open-esmeralda-quote", openQuote);
    return () => window.removeEventListener("open-esmeralda-quote", openQuote);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", quoteOpen);
    return () => document.body.classList.remove("modal-open");
  }, [quoteOpen]);

  return (
    <>
      <header className="site-header">
        <nav className="site-nav" aria-label="Navegación principal">
          <Link
            to="/"
            className="brand"
            aria-label="Esmeralda Sweet - inicio"
            onClick={closeMenus}
          >
            <img src={imagenes.logo} alt="Esmeralda Sweet" />
            <span className="brand-copy">
              <span className="brand-name">
                Esmeralda <strong>sweet</strong> <br />
              </span>
              <span className="brand-tagline">
                Algo rico para alegrar el corazón
              </span>
            </span>
          </Link>

          <div
            id="site-navigation-links"
            className={`nav-links ${open ? "nav-links--open" : ""}`}
          >
            <div
              className={`nav-dropdown ${menuOpen ? "nav-dropdown--open" : ""}`}
              ref={menuRef}
            >
              <button
                className={`nav-dropdown__trigger ${isMenuSectionActive ? "is-active" : ""}`}
                type="button"
                aria-expanded={menuOpen}
                aria-controls="site-menu-panel"
                onClick={() => setMenuOpen((value) => !value)}
              >
                <span>Menú</span>
              </button>

              <div id="site-menu-panel" className="nav-dropdown__panel">
                {menuItems.map(({ label, to }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={closeMenus}
                    aria-current={location.pathname === to ? "page" : undefined}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {navItems.map(([label, id]) => (
              <a
                href={`/#${id}`}
                key={id}
                onClick={(e) => {
                  e.preventDefault();
                  goToSection(id);
                }}
              >
                {label}
              </a>
            ))}

            <button
              className="nav-quote-mobile"
              type="button"
              onClick={() => {
                closeMenus();
                setQuoteOpen(true);
              }}
            >
              Cotización rápida
            </button>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="navbar-theme-toggle"
              onClick={handleThemeToggle}
              aria-label={
                theme === "dark"
                  ? "Cambiar a modo claro"
                  : "Cambiar a modo oscuro"
              }
              title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
            >
              <span className="navbar-theme-toggle-icon" aria-hidden="true">
                {theme === "dark" ? "☀" : "☾"}
              </span>
            </button>
            <button
              className="nav-quote"
              type="button"
              onClick={() => setQuoteOpen(true)}
            >
              Cotización rápida <span aria-hidden="true"></span>
            </button>
            <a
              className="nav-cta"
              href={whatsappUrl(MSG_PEDIDO_GENERAL)}
              target="_blank"
              rel="noreferrer"
            >
              Hacer pedido <span aria-hidden="true"></span>
            </a>
          </div>

          <div className="nav-mobile-actions">
            <button
              type="button"
              className="navbar-theme-toggle navbar-theme-toggle--mobile"
              onClick={handleThemeToggle}
              aria-label={
                theme === "dark"
                  ? "Cambiar a modo claro"
                  : "Cambiar a modo oscuro"
              }
              title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
            >
              <span className="navbar-theme-toggle-icon" aria-hidden="true">
                {theme === "dark" ? "☀" : "☾"}
              </span>
            </button>

            <button
              className="nav-menu-button"
              type="button"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="site-navigation-links"
              onClick={() => setOpen((value) => !value)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      </header>

      <CotizacionRapida
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
      />
    </>
  );
}
