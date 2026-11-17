import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Perfil } from '../../modelos/perfil';

/**
 * Foto redonda de una persona. Si no tiene foto, muestra sus iniciales
 * sobre un color que depende de su id (siempre el mismo para la misma persona).
 */
@Component({
  selector: 'app-avatar',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.scss'],
})
export class AvatarComponent {
  perfil = input<Perfil>();
  tamano = input(40);                       // en píxeles
  borde = input(false);                     // aro de color, como en la foto grande del perfil

  private colores = ['#14b8a6', '#f59e0b', '#ec4899', '#6366f1', '#0ea5e9', '#84cc16', '#ef4444', '#8b5cf6'];

  iniciales = computed(() => {
    const p = this.perfil();
    return p ? (p.nombre.charAt(0) + p.apellido1.charAt(0)).toUpperCase() : '?';
  });

  color = computed(() => this.colores[(this.perfil()?.id ?? 0) % this.colores.length]);
}
