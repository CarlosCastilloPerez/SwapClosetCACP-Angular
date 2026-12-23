/** AuthResponse del backend (login y registro). */
export interface AuthRespuesta {
  token: string;
  tipo: string;
  username: string;
  rol: 'USUARIO' | 'MODERADOR' | 'ADMIN';
  usuarioId: number;
  perfilId: number | null;
}

export interface LoginRequest {
  username: string;
  contrasena: string;
}

export interface RegistroRequest {
  username: string;
  contrasena: string;
  email: string;
  fechaNacimiento: string;           // LocalDateTime: '2006-01-01T00:00:00'
}

/** La sesión guardada en el móvil: la respuesta del login + cuándo caduca el token. */
export interface Sesion extends AuthRespuesta {
  exp: number;                       // segundos desde 1970 (claim «exp» del JWT)
}
