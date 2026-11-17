/**
 * Así es una prenda. Los campos coinciden con PrendaDetalleResponse del backend
 * (Spring Boot), para que en la Entrega 2 los datos de la API encajen sin tocar nada.
 */

export type TipoOferta = 'INTERCAMBIO' | 'PRESTAMO';

export type EstadoPrenda = 'NUEVO' | 'COMO_NUEVO' | 'BUENO' | 'USADO';

export interface Foto {
  id: number;
  url: string;
  orden: number;
}

export interface Prenda {
  id: number;
  titulo: string;
  descripcion: string;
  marca: string;
  talla: string;
  estado: EstadoPrenda;
  permitePrestamo: boolean;
  permiteIntercambio: boolean;
  disponibilidad: boolean;
  fechaPublicacion: string;          // en la API llega como texto ISO: '2026-11-10T18:30:00'
  categoriaId: number;
  categoriaNombre: string;
  fotos: Foto[];
  perfilId: number;                  // dueño de la prenda
  condiciones?: string;              // texto destacado de la ficha («Se requiere intercambio por…»)
  favorita: boolean;                 // solo en la maqueta (el backend aún no guarda favoritos)
}
