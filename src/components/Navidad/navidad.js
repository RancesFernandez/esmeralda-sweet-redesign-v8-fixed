/**
 * Temática navideña de Esmeralda Sweet.
 *
 * Para apagar toda la decoración (nieve, luces, adornos y Santa) cuando termine
 * la temporada, alcanza con poner NAVIDAD_ACTIVA en false.
 * Todos los estilos navideños viven bajo `html.navidad`, así que no quedan
 * restos en el diseño original.
 */
export const NAVIDAD_ACTIVA = true;

export function applyNavidad() {
  document.documentElement.classList.toggle('navidad', NAVIDAD_ACTIVA);
}
