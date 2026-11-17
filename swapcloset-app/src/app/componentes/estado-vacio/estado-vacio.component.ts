import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';

/** Mensaje para listas vacías. Lo que se escriba dentro de la etiqueta aparece debajo (ng-content). */
@Component({
  selector: 'app-estado-vacio',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './estado-vacio.component.html',
  styleUrls: ['./estado-vacio.component.scss'],
  imports: [IonIcon],
})
export class EstadoVacioComponent {
  icono = input('shirt-outline');
  titulo = input.required<string>();
  texto = input('');
}
