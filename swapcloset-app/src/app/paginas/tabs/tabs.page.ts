import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonBadge } from '@ionic/angular';
import { NotificacionService } from '../../servicios/notificacion.service';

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

  private notis = inject(NotificacionService);

  /** Mensajes sin leer para el globo rojo de la pestaña Chat (salen de las notificaciones de la API). */
  sinLeer = this.notis.mensajesSinLeer;
}
