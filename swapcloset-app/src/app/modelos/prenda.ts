export type TipoOferta = 'INTERCAMBIO' | 'PRESTAMO';

export type EstadoPrenda = 'NUEVA_CON_ETIQUETA' | 'COMO_NUEVA' | 'BUEN_ESTADO' | 'USADA';

/** PrendaResponse: lo que devuelve el listado (GET /prendas). No lleva fotos ni nombre del dueño. */
export interface Prenda {
  id: number;
  titulo: string;
  descripcion: string | null;
  marca: string | null;
  talla: string;
  estado: EstadoPrenda;
  permitePrestamo: boolean;
  permiteIntercambio: boolean;
  disponibilidad: boolean;
  fechaPublicacion: string;          // ISO: '2026-11-10T18:30:00'
  perfilId: number;                  // dueño de la prenda
  categoriaId: number;
}

export interface Foto {
  id: number;
  url: string;                       // ruta relativa: '/api/v1/fotos/3' (ver urlFoto en environment.ts)
  orden: number;
}

export interface Propietario {
  id: number;                        // id del PERFIL
  nombre: string;
  ciudad: string | null;
  reputacionMedia: number;
  numeroValoraciones: number;
}

/** PrendaDetalleResponse: GET /prendas/{id}. Trae las fotos y quién es el dueño. */
export interface PrendaDetalle {
  id: number;
  titulo: string;
  descripcion: string | null;
  marca: string | null;
  talla: string;
  estado: EstadoPrenda;
  permitePrestamo: boolean;
  permiteIntercambio: boolean;
  disponibilidad: boolean;
  fechaPublicacion: string;
  categoriaId: number;
  categoriaNombre: string;
  fotos: Foto[];
  propietario: Propietario | null;
}

/** PrendaRequest: el cuerpo de POST /prendas. */
export interface PrendaRequest {
  titulo: string;
  descripcion: string;
  marca: string;
  talla: string;
  estado: EstadoPrenda;
  permitePrestamo: boolean;
  permiteIntercambio: boolean;
  categoriaId: number;
}

/** FotoSubidaResponse: POST /prendas/{id}/fotos. */
export interface FotoSubida {
  id: number;
  prendaId: number;
  orden: number;
  url: string;
  prendaPublicada: boolean;
}

/** Filtros de GET /prendas (todos opcionales). */
export interface FiltroPrendas {
  categoria?: string;
  talla?: string;
  estado?: string;
  estilo?: string;
  ciudad?: string;
  tipoOferta?: TipoOferta | '';
  page?: number;
  size?: number;
}
