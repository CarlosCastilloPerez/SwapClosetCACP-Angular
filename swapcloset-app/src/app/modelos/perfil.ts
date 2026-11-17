/**
 * Perfil de una persona usuaria. Mezcla PerfilPublicoResponse y PerfilResponse del backend.
 */
export interface Perfil {
  id: number;
  username: string;
  nombre: string;
  apellido1: string;
  apellido2?: string;
  email: string;
  biografia?: string;
  ciudad: string;
  tallaCamiseta?: string;
  tallaPantalon?: string;
  tallaZapatos?: string;
  estilos: string[];
  reputacionMedia: number;
  numeroValoraciones: number;
  intercambios: number;              // estadística del Figma («23 Intercambios»)
  foto?: string;                     // si no hay foto, el avatar muestra las iniciales
}
