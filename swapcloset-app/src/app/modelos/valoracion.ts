/** CrearValoracionRequest (POST /solicitudes/{id}/valoraciones). */
export interface CrearValoracionRequest {
  puntuacion: number;                // de 1 a 5
  comentario: string;
}
