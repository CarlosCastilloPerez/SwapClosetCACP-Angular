import { TipoOferta } from './prenda';

/** Estados de la API (los dos últimos los pone la tarea programada). */
export type EstadoSolicitud = 'PENDIENTE' | 'ACEPTADA' | 'RECHAZADA' | 'CANCELADA' | 'FINALIZADA' | 'CADUCADA' | 'RETRASADA';

/** SolicitudesResponse. */
export interface Solicitud {
  id: number;
  tipoSolicitud: TipoOferta;
  fechaCreacion: string;
  fechaRespuesta?: string | null;
  fechaInicioPrestamo?: string | null;
  fechaFin?: string | null;
  estado: EstadoSolicitud;
  prendaId: number;                  // la prenda que se pide
  perfilId: number;                  // quién la pide
  prendaOfrecidaId?: number | null;  // solo en los intercambios
}

/** CrearSolicitudRequest. */
export interface CrearSolicitudRequest {
  tipoSolicitud: TipoOferta;
  prendaId: number;
  prendaOfrecidaId?: number;
  fechaInicioPrestamo?: string;
  fechaFin?: string;
}

export type Bandeja = 'RECIBIDAS' | 'ENVIADAS';
