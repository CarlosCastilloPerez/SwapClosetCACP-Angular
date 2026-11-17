import { Perfil } from '../modelos/perfil';

/** En la maqueta, la persona que ha iniciado sesión es siempre Carlos Castillo. */
export const MI_PERFIL_ID = 1;

export const PERFILES: Perfil[] = [
  {
    id: 1, username: 'carloscastillo', nombre: 'Carlos', apellido1: 'Castillo',
    email: 'ccarloscastillo@safareyes.es', ciudad: 'Sevilla',
    biografia: 'Me encanta darle una segunda vida a la ropa. Siempre abierto a intercambios.',
    tallaCamiseta: 'M', tallaPantalon: '42', tallaZapatos: '42',
    estilos: ['Casual', 'Vintage'], reputacionMedia: 4.8, numeroValoraciones: 15, intercambios: 23,
    foto: 'assets/fotos/perfiles/carlos.jpg',
  },
  { id: 2, username: 'sofiar', nombre: 'Sofía', apellido1: 'Ruiz', email: 'sofia@correo.es', ciudad: 'Sevilla',
    estilos: ['Bohemio'], reputacionMedia: 4.9, numeroValoraciones: 31, intercambios: 18,
    foto: 'assets/fotos/perfiles/sofia.jpg' },
  { id: 3, username: 'mateog', nombre: 'Mateo', apellido1: 'García', email: 'mateo@correo.es', ciudad: 'Dos Hermanas',
    estilos: ['Urbano'], reputacionMedia: 4.6, numeroValoraciones: 12, intercambios: 9,
    foto: 'assets/fotos/perfiles/mateo.jpg' },
  { id: 4, username: 'elenap', nombre: 'Elena', apellido1: 'Pérez', email: 'elena@correo.es', ciudad: 'Sevilla',
    estilos: ['Deportivo', 'Urbano'], reputacionMedia: 4.7, numeroValoraciones: 22, intercambios: 14 },
  { id: 5, username: 'laurab', nombre: 'Laura', apellido1: 'Blanco', email: 'laura@correo.es', ciudad: 'Mairena del Aljarafe',
    estilos: ['Casual'], reputacionMedia: 5, numeroValoraciones: 8, intercambios: 6,
    foto: 'assets/fotos/perfiles/laura.jpg' },
  { id: 6, username: 'claram', nombre: 'Clara', apellido1: 'Martín', email: 'clara@correo.es', ciudad: 'Sevilla',
    estilos: ['Vintage'], reputacionMedia: 4.5, numeroValoraciones: 10, intercambios: 7 },
  { id: 7, username: 'danis', nombre: 'Dani', apellido1: 'Sánchez', email: 'dani@correo.es', ciudad: 'Alcalá de Guadaíra',
    estilos: ['Deportivo'], reputacionMedia: 4.2, numeroValoraciones: 5, intercambios: 3 },
  { id: 8, username: 'paulag', nombre: 'Paula', apellido1: 'Gómez', email: 'paula@correo.es', ciudad: 'Sevilla',
    estilos: ['Formal'], reputacionMedia: 4.9, numeroValoraciones: 19, intercambios: 11 },
  { id: 9, username: 'luciaa', nombre: 'Lucía', apellido1: 'Alonso', email: 'luciaa@correo.es', ciudad: 'Sevilla',
    estilos: ['Casual'], reputacionMedia: 4.4, numeroValoraciones: 6, intercambios: 4 },
  { id: 10, username: 'luciap', nombre: 'Lucía', apellido1: 'Prieto', email: 'luciap@correo.es', ciudad: 'Sevilla',
    estilos: ['Urbano'], reputacionMedia: 4.8, numeroValoraciones: 13, intercambios: 10,
    foto: 'assets/fotos/perfiles/lucia.jpg' },
  { id: 11, username: 'alejandrom', nombre: 'Alejandro', apellido1: 'Moreno', email: 'alejandro@correo.es', ciudad: 'Sevilla',
    estilos: ['Formal'], reputacionMedia: 4.6, numeroValoraciones: 9, intercambios: 8,
    foto: 'assets/fotos/perfiles/alejandro.jpg' },
];

/** Busca un perfil por su id (en la Entrega 2 será una llamada a /api/v1/usuarios/{id}). */
export function buscarPerfil(id: number): Perfil | undefined {
  return PERFILES.find(p => p.id === id);
}

/** «Sofía Ruiz» → «Sofía R.», como en las tarjetas del Figma. */
export function nombreCorto(perfil: Perfil | undefined): string {
  return perfil ? `${perfil.nombre} ${perfil.apellido1.charAt(0)}.` : 'Usuario';
}

export function nombreCompleto(perfil: Perfil | undefined): string {
  return perfil ? `${perfil.nombre} ${perfil.apellido1}` : 'Usuario';
}
