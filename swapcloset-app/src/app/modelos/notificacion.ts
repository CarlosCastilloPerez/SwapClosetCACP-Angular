export type TipoNotificacion =
  | 'SOLICITUD_RECIBIDA' | 'SOLICITUD_ACEPTADA' | 'SOLICITUD_RECHAZADA' | 'NUEVO_MENSAJE'
  | 'PRESTAMO_VENCE_MANANA' | 'PRESTAMO_RETRASADO' | 'VALORACION_RECIBIDA';

/** NotificacionResponse. */
export interface Notificacion {
  id: number;
  tipo: TipoNotificacion;
  mensaje: string;
  recurso: string;                   // 'SOLICITUD'
  recursoId: number;
  leida: boolean;
  creadaEn: string;
}
