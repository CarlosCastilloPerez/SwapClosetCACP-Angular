import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonRouterLink } from '@ionic/angular';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-no-encontrada',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './no-encontrada.page.html',
  styleUrls: ['./no-encontrada.page.scss'],
  imports: [RouterLink, IonContent, IonButton, IonRouterLink, EstadoVacioComponent],
})
export class NoEncontradaPage {}
