import { Prenda } from '../modelos/prenda';

/**
 * Prendas de maqueta. Las fotos están en src/assets/fotos (origen en CREDITOS.md).
 */
export const PRENDAS: Prenda[] = [
  {
    id: 1, titulo: 'Vestido midi lino', marca: 'Zara', talla: 'S', estado: 'COMO_NUEVO',
    descripcion: 'Vestido largo de tirantes color teja, tejido fluido y muy fresco. Lo he usado dos veces.',
    condiciones: 'Se requiere intercambio por otra prenda de la talla M',
    permitePrestamo: false, permiteIntercambio: true, disponibilidad: true,
    fechaPublicacion: '2026-11-15T10:20:00', categoriaId: 1, categoriaNombre: 'Casual',
    fotos: [{ id: 1, url: 'assets/fotos/vestido-midi.jpg', orden: 1 }], perfilId: 2, favorita: false,
  },
  {
    id: 2, titulo: 'Chaqueta denim', marca: "Levi's", talla: 'L', estado: 'BUENO',
    descripcion: 'Chaqueta vaquera con cuello de borreguito. Abriga y queda genial con todo.',
    condiciones: 'Préstamo máximo de dos semanas',
    permitePrestamo: true, permiteIntercambio: false, disponibilidad: true,
    fechaPublicacion: '2026-11-14T18:00:00', categoriaId: 1, categoriaNombre: 'Casual',
    fotos: [{ id: 2, url: 'assets/fotos/chaqueta-denim.jpg', orden: 1 }], perfilId: 3, favorita: true,
  },
  {
    id: 3, titulo: 'Zapatillas Nike retro', marca: 'Nike', talla: '39', estado: 'COMO_NUEVO',
    descripcion: 'Zapatillas blancas de piel, estilo clásico. La suela está impecable.',
    condiciones: 'Busco intercambio por calzado del 40',
    permitePrestamo: false, permiteIntercambio: true, disponibilidad: true,
    fechaPublicacion: '2026-11-13T12:45:00', categoriaId: 5, categoriaNombre: 'Calzado',
    fotos: [{ id: 3, url: 'assets/fotos/zapatillas-retro.jpg', orden: 1 }], perfilId: 4, favorita: false,
  },
  {
    id: 4, titulo: 'Jersey de punto', marca: 'Mango', talla: 'M', estado: 'BUENO',
    descripcion: 'Jersey de punto grueso gris marengo, abriga muchísimo.',
    condiciones: 'Préstamo para este invierno',
    permitePrestamo: true, permiteIntercambio: false, disponibilidad: true,
    fechaPublicacion: '2026-11-12T09:10:00', categoriaId: 1, categoriaNombre: 'Casual',
    fotos: [{ id: 4, url: 'assets/fotos/jersey-punto.jpg', orden: 1 }], perfilId: 5, favorita: false,
  },
  {
    id: 5, titulo: 'Zapatos de fútbol', marca: 'Adidas', talla: '38', estado: 'USADO',
    descripcion: 'Botas azules para césped artificial. Una temporada de uso.',
    condiciones: 'Préstamo para partidos puntuales',
    permitePrestamo: true, permiteIntercambio: false, disponibilidad: true,
    fechaPublicacion: '2026-11-11T20:30:00', categoriaId: 4, categoriaNombre: 'Deportivo',
    fotos: [{ id: 5, url: 'assets/fotos/botas-futbol.jpg', orden: 1 }], perfilId: 5, favorita: false,
  },
  {
    id: 6, titulo: 'Cazadora Nike retro', marca: 'Nike', talla: 'L', estado: 'BUENO',
    descripcion: 'Chaqueta azul estilo años 90, con cremallera completa.',
    condiciones: 'Se requiere intercambio por otra prenda deportiva',
    permitePrestamo: false, permiteIntercambio: true, disponibilidad: true,
    fechaPublicacion: '2026-11-10T16:00:00', categoriaId: 4, categoriaNombre: 'Deportivo',
    fotos: [{ id: 6, url: 'assets/fotos/cazadora-retro.jpg', orden: 1 }], perfilId: 4, favorita: false,
  },
  {
    id: 7, titulo: 'Bolso baguette vintage', marca: 'Sin marca', talla: 'Única', estado: 'BUENO',
    descripcion: 'Bolso de hombro negro, alargado y con asas finas. De segunda mano pero precioso.',
    condiciones: 'Se requiere intercambio por otro accesorio',
    permitePrestamo: false, permiteIntercambio: true, disponibilidad: true,
    fechaPublicacion: '2026-11-09T11:00:00', categoriaId: 3, categoriaNombre: 'Accesorios',
    fotos: [{ id: 7, url: 'assets/fotos/bolso-baguette.jpg', orden: 1 }], perfilId: 6, favorita: true,
  },
  {
    id: 8, titulo: 'Cortavientos deportivo', marca: 'Ellesse', talla: 'L', estado: 'COMO_NUEVO',
    descripcion: 'Cortavientos azul cielo con capucha, ligero y perfecto para correr.',
    condiciones: 'Préstamo para fines de semana',
    permitePrestamo: true, permiteIntercambio: false, disponibilidad: true,
    fechaPublicacion: '2026-11-08T13:15:00', categoriaId: 4, categoriaNombre: 'Deportivo',
    fotos: [{ id: 8, url: 'assets/fotos/cortavientos.jpg', orden: 1 }], perfilId: 7, favorita: false,
  },
  {
    id: 9, titulo: 'Falda de tablas negra', marca: 'Massimo Dutti', talla: 'XS', estado: 'NUEVO',
    descripcion: 'Falda plisada de polipiel negra, con etiqueta. Nunca la he llegado a poner.',
    condiciones: 'Se requiere intercambio por una prenda formal',
    permitePrestamo: false, permiteIntercambio: true, disponibilidad: true,
    fechaPublicacion: '2026-11-07T17:40:00', categoriaId: 2, categoriaNombre: 'Formal',
    fotos: [{ id: 9, url: 'assets/fotos/falda-tablas.jpg', orden: 1 }], perfilId: 8, favorita: false,
  },
  {
    id: 10, titulo: 'Top asimétrico rib', marca: 'Bershka', talla: 'M', estado: 'COMO_NUEVO',
    descripcion: 'Top negro de un solo hombro, tejido elástico.',
    condiciones: 'Se requiere intercambio por otra prenda de la talla M',
    permitePrestamo: false, permiteIntercambio: true, disponibilidad: true,
    fechaPublicacion: '2026-11-06T10:05:00', categoriaId: 1, categoriaNombre: 'Casual',
    fotos: [{ id: 10, url: 'assets/fotos/top-asimetrico.jpg', orden: 1 }], perfilId: 9, favorita: false,
  },
  {
    id: 11, titulo: 'Zapatos Nike', marca: 'Nike', talla: '42', estado: 'BUENO',
    descripcion: 'Zapatillas negras con cámara de aire. Me las compré por error y me quedan grandes (precio original 50 €).',
    condiciones: 'Se requiere intercambio por otra prenda de la talla M',
    permitePrestamo: false, permiteIntercambio: true, disponibilidad: true,
    fechaPublicacion: '2026-11-05T19:20:00', categoriaId: 5, categoriaNombre: 'Calzado',
    fotos: [{ id: 11, url: 'assets/fotos/zapatos-nike.jpg', orden: 1 }], perfilId: 1, favorita: false,
  },
  {
    id: 12, titulo: 'Cazadora Nike', marca: 'Nike', talla: 'M', estado: 'COMO_NUEVO',
    descripcion: 'Chubasquero azul con capucha, impermeable y muy ligero.',
    condiciones: 'Préstamo de hasta un mes',
    permitePrestamo: true, permiteIntercambio: false, disponibilidad: true,
    fechaPublicacion: '2026-11-04T08:50:00', categoriaId: 1, categoriaNombre: 'Casual',
    fotos: [{ id: 12, url: 'assets/fotos/cazadora-nike.jpg', orden: 1 }], perfilId: 1, favorita: false,
  },
  {
    id: 13, titulo: 'Blazer negro', marca: 'H&M', talla: 'M', estado: 'BUENO',
    descripcion: 'Americana negra de corte recto, para eventos o el día a día.',
    condiciones: 'Intercambio o préstamo, lo que mejor te venga',
    permitePrestamo: true, permiteIntercambio: true, disponibilidad: true,
    fechaPublicacion: '2026-11-03T15:30:00', categoriaId: 2, categoriaNombre: 'Formal',
    fotos: [{ id: 13, url: 'assets/fotos/blazer.jpg', orden: 1 }], perfilId: 11, favorita: false,
  },
];

/** Busca una prenda por su id (en la Entrega 2: GET /api/v1/prendas/{id}). */
export function buscarPrenda(id: number): Prenda | undefined {
  return PRENDAS.find(p => p.id === id);
}

/** La foto principal (la de orden más bajo). */
export function fotoPrincipal(prenda: Prenda | undefined): string {
  return prenda?.fotos[0]?.url ?? 'assets/fotos/sin-foto.svg';
}
