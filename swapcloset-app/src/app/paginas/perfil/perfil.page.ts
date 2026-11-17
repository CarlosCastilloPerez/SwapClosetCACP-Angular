import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel, IonToggle, IonBadge, IonRouterLink,
         ToggleCustomEvent } from '@ionic/angular';
import { MI_PERFIL_ID, buscarPerfil, nombreCompleto } from '../../datos/perfiles';
import { PRENDAS } from '../../datos/prendas';
import { SOLICITUDES, esRecibida } from '../../datos/solicitudes';
import { Prenda } from '../../modelos/prenda';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { TarjetaPrendaComponent } from '../../componentes/tarjeta-prenda/tarjeta-prenda.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-perfil',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [DecimalPipe, RouterLink, IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel, IonToggle, IonBadge,
            IonRouterLink, AvatarComponent, TarjetaPrendaComponent, EstadoVacioComponent],
})
export class PerfilPage {
  perfil = buscarPerfil(MI_PERFIL_ID)!;     // el «!» dice: «sé que existe»

  modoOscuro = document.documentElement.classList.contains('ion-palette-dark');

  get nombre(): string {
    return nombreCompleto(this.perfil);
  }

  get misPrendas(): Prenda[] {
    return PRENDAS.filter(p => p.perfilId === MI_PERFIL_ID);
  }

  /** Solicitudes recibidas que esperan respuesta. */
  get pendientes(): number {
    return SOLICITUDES.filter(s => s.estado === 'PENDIENTE' && esRecibida(s)).length;
  }

  cambiarTema(evento: ToggleCustomEvent) {
    this.modoOscuro = evento.detail.checked;
    document.documentElement.classList.toggle('ion-palette-dark', this.modoOscuro);
  }

  /** Clase de color para cada estilo (como los chips «Casual» y «Vintage» del Figma). */
  claseEstilo(estilo: string): string {
    return estilo === 'Vintage' ? 'estilo vintage' : 'estilo menta';
  }
}
