/** Igual que MensajesResponse del backend: cada mensaje pertenece a una solicitud. */
export interface Mensaje {
  id: number;
  idEmisor: number;
  idReceptor: number;
  idSolicitud: number;
  contenido: string;
  fechaEnvio: string;
  leido: boolean;                    // solo en la maqueta, para el punto rojo de «no leído»
}
