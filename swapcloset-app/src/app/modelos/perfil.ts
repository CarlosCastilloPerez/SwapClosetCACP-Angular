import { Prenda } from './prenda';

/** Lo mínimo para pintar a una persona (avatar y nombre). Sirve para propietarios, perfiles y mi sesión. */
export interface Persona {
  id: number;
  nombre: string | null;           // la API puede devolver null en perfiles sin completar
  apellido1?: string | null;
}

/** PerfilPublicoResponse: GET /usuarios/{id} y GET /usuarios/perfil/{perfilId}. */
export interface PerfilPublico {
  usuarioId: number;
  perfilId: number;
  nombre: string | null;
  apellido1: string | null;
  apellido2: string | null;
  biografia: string | null;
  ciudad: string | null;
  tallaZapatos: string | null;
  tallaCamiseta: string | null;
  tallaPantalon: string | null;
  estilos: string[];
  reputacionMedia: number;
  numeroValoraciones: number;
  prendas: Prenda[];                 // solo las disponibles
}

/** ActualizarMiPerfilRequest: PUT /usuarios/me. */
export interface ActualizarMiPerfilRequest {
  nombre?: string;
  apellido1?: string;
  apellido2?: string;
  biografia?: string;
  ciudad?: string;
  tallaZapatos?: string;
  tallaCamiseta?: string;
  tallaPantalon?: string;
  estilosIds?: number[];
}
