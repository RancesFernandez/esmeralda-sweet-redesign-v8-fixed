/**
 * Temática navideña de Esmeralda Sweet.
 *
 * Para apagar toda la decoración (nieve, luces, adornos y Santa) cuando termine
 * la temporada, alcanza con poner NAVIDAD_ACTIVA en false.
 * Todos los estilos navideños viven bajo `html.navidad`, así que no quedan
 * restos en el diseño original.
 */
export const NAVIDAD_ACTIVA = true;

/**
 * Propuesta navideña y de fin de año (menú /menu-navidad, anuncio de la home,
 * y los enlaces del menú y del footer).
 *
 * Es independiente de la decoración: al terminar las fiestas se pone en false
 * y toda la propuesta desaparece del sitio (la ruta pasa a la página 404).
 */
export const PROPUESTA_NAVIDENA_ACTIVA = true;

export function applyNavidad() {
  document.documentElement.classList.toggle('navidad', NAVIDAD_ACTIVA);
}
