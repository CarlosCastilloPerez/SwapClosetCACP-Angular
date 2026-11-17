import { Notificacion } from '../modelos/notificacion';

export const NOTIFICACIONES: Notificacion[] = [
  { id: 1, tipo: 'SOLICITUD', leida: false, fecha: '2026-11-16T12:28:00',
    mensaje: 'Lucía P. quiere tu Cazadora Nike en préstamo', enlace: '/app/chat/1' },
  { id: 2, tipo: 'MENSAJE', leida: false, fecha: '2026-11-16T12:30:00',
    mensaje: 'Lucía P.: «¿Sigue disponible la chaqueta?»', enlace: '/app/chat/1' },
  { id: 3, tipo: 'MENSAJE', leida: false, fecha: '2026-11-15T19:12:00',
    mensaje: 'Sofía R. ha respondido sobre el Vestido midi lino', enlace: '/app/chat/3' },
  { id: 4, tipo: 'VALORACION', leida: true, fecha: '2026-11-14T11:00:00',
    mensaje: 'Laura B. te ha dado 5 estrellas', enlace: '/app/perfil' },
  { id: 5, tipo: 'SISTEMA', leida: true, fecha: '2026-11-10T09:00:00',
    mensaje: '¡Bienvenido a SwapCloset! Publica tu primera prenda' },
];
