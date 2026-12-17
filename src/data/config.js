// wa.me requires the international number with digits only (without +, spaces or dashes).
export const WHATSAPP_NUMBER = '598099123926';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const MSG_PEDIDO_GENERAL = `Hola Esmeralda Sweet 😊

Quisiera hacer una consulta para realizar un pedido.

Me gustaría conocer las opciones disponibles y recibir asesoramiento para elegir la propuesta que mejor se adapte a lo que necesito.

¡Gracias! 💚`;

export const MSG_EVENTO = `Hola Esmeralda Sweet 😊

Estoy organizando un evento y me gustaría consultar por una propuesta.

Quisiera contarles algunos detalles para que puedan orientarme con las opciones disponibles y, si es posible, preparar una propuesta acorde a lo que estoy buscando.

¡Gracias! 💚`;

export const MSG_NAVIDAD = `Hola Esmeralda Sweet 😊

Quisiera consultar por la propuesta navideña y de fin de año.

Me gustaría conocer la disponibilidad y armar mi pedido, aprovechando el descuento por combinar propuestas.

¡Gracias! 🎄`;

export const MSG_ANIO_NUEVO = `Hola Esmeralda Sweet 😊

Quisiera agendar un pedido para Año Nuevo.

¿Me podrían contar las opciones y la disponibilidad?

¡Gracias! 🥂`;

export function msgNavidadProducto(nombre) {
  return `Hola Esmeralda Sweet 😊

Quisiera consultar por la propuesta navideña: ${nombre}.

¡Gracias! 🎄`;
}

export function whatsappUrl(message = '') {
  return `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
}

