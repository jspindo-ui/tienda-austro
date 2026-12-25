// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// =========================================================

export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0,
    imagen: "/img/poncho.svg",
    descripcion: "Macana artesanal teñida con la tecnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: false,
  },
  {
    id: 7,
    nombre: "Café de altura de Zaruma",
    categoria: "Gastronomía",
    precio: 12.5,
    imagen: "/img/cafe.svg",
    descripcion: "Grano tostado artesanalmente en las montañas del Austro.",
    destacado: true,
  },
  {
    id: 8,
    nombre: "Queso amasado de Girón",
    categoria: "Gastronomía",
    precio: 6.5,
    imagen: "/img/queso.svg",
    descripcion: "Elaborado de forma tradicional con leche fresca de hacienda.",
    destacado: false,
  },
  {
    id: 9,
    nombre: "Poncho de lana de oveja",
    categoria: "Textiles",
    precio: 55.0,
    imagen: "/img/poncho-lana.svg",
    descripcion: "Tejido abrigado en telar tradicional de Nabón.",
    destacado: false,
  },
  {
    id: "miel-abeja-austro",
    nombre: "Miel de abeja artesanal",
    precio: 12.00,
    categoria: "Alimentos",
    imagen: "/img/miel.svg",
    destacado: false,
    descripcion: "Miel pura de abeja cosechada de forma tradicional en los valles del Austro ecuatoriano.",
  },
  {
    id: "vasija-ceramica-chordeleg",
    nombre: "Vasija de cerámica artesanal",
    precio: 22.50,
    categoria: "Cerámica",
    imagen: "/img/vasija.svg",
    destacado: true,
    descripcion: "Vasija de cerámica elaborada y pintada a mano por artesanos de Chordeleg, Azuay.",
  },
];

// Convierte texto con tildes o espacios en una ruta limpia: "Cerámica" → "ceramica"
export function crearSlug(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

// Lista única de categorías
export const categorias = [...new Set(productos.map((p) => p.categoria))];