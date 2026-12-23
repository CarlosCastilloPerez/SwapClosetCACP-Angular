import { Persona, PerfilPublico } from '../modelos/perfil';
import { Propietario } from '../modelos/prenda';

/** «Sofía Ruiz» → «Sofía R.», como en las tarjetas del Figma. */
export function nombreCorto(p: Persona | undefined | null): string {
  if (!p) {
    return 'Usuario';
  }
  const nombre = p.nombre?.trim() || 'Usuario';
  return p.apellido1 ? `${nombre} ${p.apellido1.charAt(0)}.` : nombre;
}

export function nombreCompleto(p: Persona | undefined | null): string {
  if (!p) {
    return 'Usuario';
  }
  const nombre = p.nombre?.trim() || 'Usuario';
  return p.apellido1 ? `${nombre} ${p.apellido1}` : nombre;
}

export function personaDePerfil(p: PerfilPublico | undefined | null): Persona | undefined {
  return p ? { id: p.perfilId, nombre: p.nombre, apellido1: p.apellido1 } : undefined;
}

export function personaDePropietario(p: Propietario | undefined | null): Persona | undefined {
  return p ? { id: p.id, nombre: p.nombre } : undefined;
}

/** «2006-01-01» → «2006-01-01T00:00:00» (LocalDateTime de Java no admite solo la fecha). */
export function aFechaHora(fecha: string): string {
  return fecha.slice(0, 10) + 'T00:00:00';
}
