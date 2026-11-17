import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { EstadoSolicitud } from '../../modelos/solicitud';

/** Muestra el estado de una solicitud con su color (y siempre con texto: el color nunca es la única pista). */
@Component({
  selector: 'app-chip-estado',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './chip-estado.component.html',
  styleUrls: ['./chip-estado.component.scss'],
})
export class ChipEstadoComponent {
  estado = input.required<EstadoSolicitud>();
}
