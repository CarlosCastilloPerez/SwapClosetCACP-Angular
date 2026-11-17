import { Solicitud } from '../modelos/solicitud';
import { Mensaje } from '../modelos/mensaje';
import { buscarPrenda } from './prendas';
import { MI_PERFIL_ID } from './perfiles';

export const SOLICITUDES: Solicitud[] = [
  // Recibidas (piden prendas de Carlos)
  { id: 1, tipoSolicitud: 'PRESTAMO', estado: 'PENDIENTE', prendaId: 12, perfilId: 10,
    fechaCreacion: '2026-11-16T12:28:00', fechaInicioPrestamo: '2026-11-20T00:00:00', fechaFin: '2026-12-04T00:00:00' },
  { id: 2, tipoSolicitud: 'INTERCAMBIO', estado: 'ACEPTADA', prendaId: 11, perfilId: 11, prendaOfrecidaId: 13,
    fechaCreacion: '2026-11-14T10:00:00', fechaRespuesta: '2026-11-15T09:50:00' },

  // Enviadas (Carlos pide prendas de otras personas)
  { id: 3, tipoSolicitud: 'INTERCAMBIO', estado: 'PENDIENTE', prendaId: 1, perfilId: 1, prendaOfrecidaId: 12,
    fechaCreacion: '2026-11-15T17:00:00' },
  { id: 4, tipoSolicitud: 'PRESTAMO', estado: 'FINALIZADA', prendaId: 4, perfilId: 1,
    fechaCreacion: '2026-11-01T11:00:00', fechaRespuesta: '2026-11-01T13:00:00',
    fechaInicioPrestamo: '2026-11-02T00:00:00', fechaFin: '2026-11-14T00:00:00' },
  { id: 5, tipoSolicitud: 'PRESTAMO', estado: 'RECHAZADA', prendaId: 2, perfilId: 1,
    fechaCreacion: '2026-11-11T20:00:00', fechaRespuesta: '2026-11-12T08:00:00' },
];

export const MENSAJES: Mensaje[] = [
  { id: 1, idSolicitud: 1, idEmisor: 10, idReceptor: 1, contenido: '¿Sigue disponible la chaqueta?',
    fechaEnvio: '2026-11-16T12:30:00', leido: false },

  { id: 2, idSolicitud: 2, idEmisor: 11, idReceptor: 1, contenido: 'Hola Carlos, ¿te interesa mi blazer a cambio de los Nike?',
    fechaEnvio: '2026-11-14T10:01:00', leido: true },
  { id: 3, idSolicitud: 2, idEmisor: 1, idReceptor: 11, contenido: '¡Sí! Te acepto el cambio. ¿Cuándo te viene bien?',
    fechaEnvio: '2026-11-15T09:51:00', leido: true },
  { id: 4, idSolicitud: 2, idEmisor: 11, idReceptor: 1, contenido: 'Perfecto, quedamos mañana',
    fechaEnvio: '2026-11-15T09:55:00', leido: true },

  { id: 5, idSolicitud: 3, idEmisor: 1, idReceptor: 2, contenido: 'Hola Sofía, te ofrezco mi chubasquero Nike por el vestido.',
    fechaEnvio: '2026-11-15T17:01:00', leido: true },
  { id: 6, idSolicitud: 3, idEmisor: 2, idReceptor: 1, contenido: '¡Me encanta la cazadora! Déjame pensarlo hoy.',
    fechaEnvio: '2026-11-15T19:12:00', leido: false },

  { id: 7, idSolicitud: 4, idEmisor: 1, idReceptor: 5, contenido: 'Ya te he devuelto el jersey, ¡mil gracias!',
    fechaEnvio: '2026-11-14T10:00:00', leido: true },
  { id: 8, idSolicitud: 4, idEmisor: 5, idReceptor: 1, contenido: 'Vale, te escribo cuando llegue.',
    fechaEnvio: '2026-11-14T10:30:00', leido: true },

  { id: 9, idSolicitud: 5, idEmisor: 3, idReceptor: 1, contenido: 'Lo siento, esta semana ya la tengo prestada.',
    fechaEnvio: '2026-11-12T08:00:00', leido: true },
];

export function buscarSolicitud(id: number): Solicitud | undefined {
  return SOLICITUDES.find(s => s.id === id);
}

/** ¿La solicitud la he recibido yo (piden una prenda mía)? Es la «bandeja» RECIBIDAS de la API. */
export function esRecibida(solicitud: Solicitud): boolean {
  return buscarPrenda(solicitud.prendaId)?.perfilId === MI_PERFIL_ID;
}

/** La otra persona de la conversación: si la he recibido, quien la pide; si la he enviado, el dueño de la prenda. */
export function otraPersonaId(solicitud: Solicitud): number {
  return esRecibida(solicitud)
    ? solicitud.perfilId
    : (buscarPrenda(solicitud.prendaId)?.perfilId ?? 0);
}

export function mensajesDe(idSolicitud: number): Mensaje[] {
  return MENSAJES.filter(m => m.idSolicitud === idSolicitud);
}
