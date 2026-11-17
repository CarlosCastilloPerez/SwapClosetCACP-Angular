import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonBadge } from '@ionic/angular';
import { MENSAJES } from '../../datos/solicitudes';
import { MI_PERFIL_ID } from '../../datos/perfiles';

@Component({
  selector: 'app-tabs',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonBadge],
})
export class TabsPage {
  pestanaActiva = 'inicio';

  cambiarPestana(evento: { tab: string }) {
    this.pestanaActiva = evento.tab;
  }

  /** Mensajes sin leer para el globo rojo de la pestaña Chat. */
  get sinLeer(): number {
    return MENSAJES.filter(m => m.idReceptor === MI_PERFIL_ID && !m.leido).length;
  }
}
