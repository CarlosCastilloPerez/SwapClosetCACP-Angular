import { TipoOferta } from './prenda';

/** Los estados que admite el backend (CambiarEstadoSolicitudService). */
export type EstadoSolicitud = 'PENDIENTE' | 'ACEPTADA' | 'RECHAZADA' | 'CANCELADA' | 'FINALIZADA';

/** Igual que SolicitudesResponse del backend. */
export interface Solicitud {
  id: number;
  tipoSolicitud: TipoOferta;
  fechaCreacion: string;
  fechaRespuesta?: string;
  fechaInicioPrestamo?: string;
  fechaFin?: string;
  estado: EstadoSolicitud;
  prendaId: number;                  // la prenda que se pide
  perfilId: number;                  // quién la pide
  prendaOfrecidaId?: number;         // solo en los intercambios
}
