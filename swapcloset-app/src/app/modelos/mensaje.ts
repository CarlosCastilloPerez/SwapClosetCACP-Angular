/** MensajesResponse: cada mensaje pertenece a una solicitud (ids de PERFIL). */
export interface Mensaje {
  id: number;
  idEmisor: number;
  idReceptor: number;
  idSolicitud: number;
  contenido: string;
  fechaEnvio: string;
  horaEnvio?: string;
}
