/** Igual que NotificacionResponse del backend. */
export interface Notificacion {
  id: number;
  tipo: 'SOLICITUD' | 'MENSAJE' | 'VALORACION' | 'SISTEMA';
  mensaje: string;
  leida: boolean;
  fecha: string;
  enlace?: string;                   // a dónde lleva al tocarla (solo en la maqueta)
}
