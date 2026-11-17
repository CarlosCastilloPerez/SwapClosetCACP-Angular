import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TipoOferta } from '../../modelos/prenda';

/** Etiqueta pequeña «Intercambio» (menta) o «Préstamo» (rosa) de las tarjetas. */
@Component({
  selector: 'app-chip-oferta',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './chip-oferta.component.html',
  styleUrls: ['./chip-oferta.component.scss'],
})
export class ChipOfertaComponent {
  tipo = input.required<TipoOferta>();
}
