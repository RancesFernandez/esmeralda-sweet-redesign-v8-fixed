import { imagenes } from './imagenes';

// ============================================================
// PROPUESTA NAVIDEÑA Y DE FIN DE AÑO
// Los datos salen de las cartas de Navidad (box de saladitos,
// picada y tortas y postres). Para cambiar un precio o una opción
// alcanza con editar este archivo.
// ============================================================

export const DESCUENTO_PORCENTAJE = 10;

export const menuNavidad = {
  saladitos: {
    id: 'saladitos',
    nombre: 'Box de saladitos',
    descripcion:
      'Bocados salados artesanales para brindar y compartir en la mesa de Navidad y fin de año.',
    imagen: imagenes.productos.sandwiches,
    imagenAlt: 'Box de saladitos artesanales con variedad de panes y rellenos',
    precios: [
      { etiqueta: '24 unidades', precio: 1440 },
      { etiqueta: '30 unidades', precio: 1800 },
      { etiqueta: '40 unidades', precio: 2400 },
      { etiqueta: '60 unidades', precio: 3600 },
      { etiqueta: '100 unidades', precio: 5900 },
      { etiqueta: '200 unidades', precio: 11600 },
    ],
    secciones: [
      {
        titulo: 'Opciones',
        items: [
          'Pan de nuez',
          'Scones',
          'Bagels',
          'Pan de pita',
          'Focaccia',
          'Medialunas',
          'Pebetes',
        ],
      },
      {
        titulo: 'Rellenos',
        items: [
          'Jamón y queso',
          'Bondiola y queso crema',
          'Bondiola y rúcula',
          'Queso y rúcula',
          'Lomito y queso cheddar',
          'Caprese',
          'Salame y queso',
        ],
      },
    ],
  },

  picada: {
    id: 'picada',
    nombre: 'Picada',
    descripcion:
      'Picada artesanal para compartir, con quesos, fiambres, hummus, aceitunas, maní y panes.',
    imagen: imagenes.productos.picadaPrincipal,
    imagenAlt: 'Picada artesanal con quesos, fiambres, aceitunas y maní',
    precios: [
      { etiqueta: 'Comen 4, pican 6', precio: 2300 },
      { etiqueta: 'Comen 8, pican 12', precio: 4500 },
    ],
    secciones: [
      {
        titulo: 'Contiene',
        items: [
          'Maní',
          'Aceitunas',
          'Pan de molde o pan de nuez',
          'Queso colonia',
          'Queso dambo',
          'Hummus',
          'Jamón',
          'Lomito',
          'Bondiola',
          'Salame',
        ],
      },
    ],
    nota: 'Se pueden adaptar a más o menos personas.',
  },

  tortas: {
    id: 'tortas',
    nombre: 'Tortas y postres',
    descripcion:
      'Tortas y postres artesanales para cerrar la cena con algo dulce.',
    imagen: imagenes.productos.cheesecake,
    imagenAlt: 'Cheesecake artesanal con frutos rojos',
    // En la carta de Navidad las tortas y postres no tienen precio publicado.
    precios: [],
    precioNota: 'El precio depende del sabor y de la presentación. Consultanos por WhatsApp.',
    secciones: [
      {
        titulo: 'Sabores',
        items: [
          'Cheesecake',
          'Chocotorta',
          'Red velvet',
          'Merengue',
          'Brownie',
          'Carrot cake',
          'Matilda',
          'Chaja',
          'Oreo helada',
        ],
      },
      {
        titulo: 'Presentación de',
        items: [
          '16 cm: rinde 8-10 porciones',
          '18 cm: rinde 12-15 porciones',
          '22 cm: rinde 20-22 porciones',
        ],
      },
    ],
  },
};

export const propuestasNavidad = [
  menuNavidad.saladitos,
  menuNavidad.picada,
  menuNavidad.tortas,
];

// ------------------------------------------------------------
// Utilidades de precio
// ------------------------------------------------------------
export function formatPrecio(valor) {
  return `$${Math.round(valor)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

/**
 * Ejemplo del descuento armado con precios reales de la carta:
 * picada (comen 4, pican 6) + box de 24 saladitos.
 * El 10% se aplica al producto de menor valor.
 */
export function calcularEjemploDescuento() {
  const picada = menuNavidad.picada.precios[0];
  const box = menuNavidad.saladitos.precios[0];

  const items = [
    { nombre: `${menuNavidad.picada.nombre} (${picada.etiqueta.toLowerCase()})`, precio: picada.precio },
    { nombre: `${menuNavidad.saladitos.nombre} (${box.etiqueta})`, precio: box.precio },
  ];

  const menor = items.reduce((a, b) => (b.precio < a.precio ? b : a));
  const descuento = (menor.precio * DESCUENTO_PORCENTAJE) / 100;
  const subtotal = items.reduce((total, item) => total + item.precio, 0);

  return {
    items,
    menor,
    descuento,
    subtotal,
    total: subtotal - descuento,
  };
}
