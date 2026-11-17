import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonSegment, IonSegmentButton, IonLabel,
         IonList, IonItem, IonNote, IonRouterLink } from '@ionic/angular';
import { Solicitud } from '../../modelos/solicitud';
import { SOLICITUDES, esRecibida, otraPersonaId, mensajesDe } from '../../datos/solicitudes';
import { buscarPerfil, nombreCorto, MI_PERFIL_ID } from '../../datos/perfiles';
import { buscarPrenda } from '../../datos/prendas';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { ChipEstadoComponent } from '../../componentes/chip-estado/chip-estado.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';
import { CuandoPipe } from '../../pipes/cuando.pipe';

/** Mis solicitudes, separadas en las dos «bandejas» de la API: RECIBIDAS y ENVIADAS. */
@Component({
  selector: 'app-solicitudes',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './solicitudes.page.html',
  styleUrls: ['./solicitudes.page.scss'],
  imports: [FormsModule, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonSegment,
            IonSegmentButton, IonLabel, IonList, IonItem, IonNote, IonRouterLink, AvatarComponent, ChipEstadoComponent,
            EstadoVacioComponent, CuandoPipe],
})
export class SolicitudesPage {
  bandeja: 'RECIBIDAS' | 'ENVIADAS' = 'RECIBIDAS';

  get lista(): Solicitud[] {
    return SOLICITUDES
      .filter(s => (this.bandeja === 'RECIBIDAS') === esRecibida(s))
      .sort((a, b) => b.fechaCreacion.localeCompare(a.fechaCreacion));
  }

  // Pequeñas ayudas para el HTML
  persona(s: Solicitud) { return buscarPerfil(otraPersonaId(s)); }
  nombre(s: Solicitud) { return nombreCorto(this.persona(s)); }
  tituloPrenda(s: Solicitud) { return buscarPrenda(s.prendaId)?.titulo ?? 'Prenda'; }
  sinLeer(s: Solicitud) { return mensajesDe(s.id).some(m => m.idReceptor === MI_PERFIL_ID && !m.leido); }
}
