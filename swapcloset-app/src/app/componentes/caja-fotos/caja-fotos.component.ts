import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';

/**
 * El recuadro discontinuo «Añadir fotos» del Figma.
 * Si ya hay foto, la muestra grande. El clic lo gestiona la página que lo usa: (click)="…".
 */
@Component({
  selector: 'app-caja-fotos',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './caja-fotos.component.html',
  styleUrls: ['./caja-fotos.component.scss'],
  imports: [IonIcon],
})
export class CajaFotosComponent {
  foto = input<string>();
  texto = input('Añadir fotos');
}
