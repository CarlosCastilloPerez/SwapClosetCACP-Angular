import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon,
         IonRouterLink } from '@ionic/angular';
import { buscarPrenda, fotoPrincipal } from '../../datos/prendas';

@Component({
  selector: 'app-solicitud-enviada',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './solicitud-enviada.page.html',
  styleUrls: ['./solicitud-enviada.page.scss'],
  imports: [RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon,
            IonRouterLink],
})
export class SolicitudEnviadaPage {
  id = input<string>();                    // id de la prenda (de la ruta)
  solicitud = input<string>();             // id de la solicitud creada (de ?solicitud=…)

  foto = computed(() => fotoPrincipal(buscarPrenda(Number(this.id()))));
}
