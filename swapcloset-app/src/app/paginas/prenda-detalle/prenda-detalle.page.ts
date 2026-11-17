import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon,
         IonList, IonItem, IonLabel, IonNote, IonRouterLink } from '@ionic/angular';
import { buscarPrenda, fotoPrincipal } from '../../datos/prendas';
import { buscarPerfil, nombreCompleto, MI_PERFIL_ID } from '../../datos/perfiles';
import { textoEstadoPrenda } from '../../datos/catalogo';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { ChipOfertaComponent } from '../../componentes/chip-oferta/chip-oferta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-prenda-detalle',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './prenda-detalle.page.html',
  styleUrls: ['./prenda-detalle.page.scss'],
  imports: [DatePipe, DecimalPipe, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent,
            IonButton, IonIcon, IonList, IonItem, IonLabel, IonNote, IonRouterLink, AvatarComponent,
            ChipOfertaComponent, EstadoVacioComponent],
})
export class PrendaDetallePage {
  id = input<string>();                    // el ":id" de la dirección

  prenda = computed(() => buscarPrenda(Number(this.id())));
  dueno = computed(() => buscarPerfil(this.prenda()?.perfilId ?? 0));
  nombreDueno = computed(() => nombreCompleto(this.dueno()));
  foto = computed(() => fotoPrincipal(this.prenda()));
  esMia = computed(() => this.prenda()?.perfilId === MI_PERFIL_ID);

  textoEstado = textoEstadoPrenda;

  cambiarFavorita() {
    const p = this.prenda();
    if (p) {
      p.favorita = !p.favorita;
    }
  }
}
