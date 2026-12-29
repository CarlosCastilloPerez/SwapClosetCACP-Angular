import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon,
  IonRouterLink } from '@ionic/angular';
import { urlFoto } from '../../../environments/environment';
import { PrendaService } from '../../servicios/prenda.service';

@Component({
  selector: 'app-solicitud-enviada',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './solicitud-enviada.page.html',
  styleUrls: ['./solicitud-enviada.page.scss'],
  imports: [RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon,
    IonRouterLink],
})
export class SolicitudEnviadaPage {
  private prendas = inject(PrendaService);

  id = input<string>();                    // id de la prenda (de la ruta)
  solicitud = input<string>();             // id de la solicitud creada (de ?solicitud=…)

  private url = signal<string | undefined>(undefined);
  foto = computed(() => urlFoto(this.url()));

  constructor() {
    effect(() => {
      const id = Number(this.id());
      untracked(() => {
        if (id) {
          this.prendas.detalle(id).subscribe({ next: p => this.url.set(p.fotos[0]?.url), error: () => {} });
        }
      });
    });
  }
}
