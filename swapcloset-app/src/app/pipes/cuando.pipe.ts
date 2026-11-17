import { Pipe, PipeTransform } from '@angular/core';
import { formatDate } from '@angular/common';

/**
 * Convierte una fecha en el texto corto de las listas de chat del Figma:
 *   hoy → «12:30» · ayer → «Ayer» · esta semana → «3 d» · antes → «4 nov»
 * Uso en el HTML:  {{ mensaje.fechaEnvio | cuando }}
 */
@Pipe({ name: 'cuando' })
export class CuandoPipe implements PipeTransform {
  transform(fecha: string | undefined): string {
    if (!fecha) {
      return '';
    }
    const dia = new Date(fecha);
    const hoy = new Date();
    const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()).getTime();
    const inicioDia = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate()).getTime();
    const dias = Math.round((inicioHoy - inicioDia) / 86_400_000);

    if (dias <= 0) return formatDate(dia, 'HH:mm', 'es');
    if (dias === 1) return 'Ayer';
    if (dias < 7)  return `${dias} d`;
    return formatDate(dia, 'd MMM', 'es');
  }
}
