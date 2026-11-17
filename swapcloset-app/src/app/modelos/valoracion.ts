/** Igual que ValoracionesResponse del backend. Se valora una solicitud FINALIZADA. */
export interface Valoracion {
  id: number;
  idSolicitud: number;
  idPerfil: number;                  // quién valora
  puntuacion: number;                // de 1 a 5
  comentario: string;
  fecha: string;
}
