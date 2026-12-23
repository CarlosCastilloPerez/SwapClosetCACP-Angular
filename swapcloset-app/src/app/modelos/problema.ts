/** Error ProblemDetail que devuelve el GlobalExceptionHandler de la API. */
export interface Problema {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  /** Solo en los 400 de validación: campo → mensaje */
  errores?: Record<string, string>;
}
