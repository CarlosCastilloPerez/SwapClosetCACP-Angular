import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { IonIcon } from '@ionic/angular';

/**
 * Cinco estrellas para puntuar de 1 a 5.
 * Uso:  <app-selector-estrellas [(valor)]="puntuacion" />
 * Con soloLectura=true sirve para mostrar una media.
 */
@Component({
  selector: 'app-selector-estrellas',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './selector-estrellas.component.html',
  styleUrls: ['./selector-estrellas.component.scss'],
  imports: [IonIcon],
})
export class SelectorEstrellasComponent {
  valor = model(0);                        // model(): una entrada que también se puede cambiar desde dentro
  tamano = input(40);
  soloLectura = input(false);

  estrellas = [1, 2, 3, 4, 5];

  elegir(n: number) {
    if (!this.soloLectura()) {
      this.valor.set(n);
    }
  }
}
