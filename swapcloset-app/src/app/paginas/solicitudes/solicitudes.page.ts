import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonSegment, IonSegmentButton, IonLabel,
  IonList, IonItem, IonNote, IonButton, IonSpinner, IonRefresher, IonRefresherContent, RefresherCustomEvent,
  IonRouterLink } from '@ionic/angular';
import { finalize } from 'rxjs';
import { Bandeja } from '../../modelos/solicitud';
import { ContextoSolicitudService, SolicitudVista } from '../../servicios/contexto-solicitud.service';
import { NotificacionService } from '../../servicios/notificacion.service';
import { nombreCorto } from '../../util/personas';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { ChipEstadoComponent } from '../../componentes/chip-estado/chip-estado.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';
import { CuandoPipe } from '../../pipes/cuando.pipe';

/** Mis solicitudes, separadas en las dos «bandejas» de la API: RECIBIDAS y ENVIADAS. */
@Component({
  selector: 'app-solicitudes',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './solicitudes.page.html',
  styleUrls: ['./solicitudes.page.scss'],
  imports: [FormsModule, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonSegment,
    IonSegmentButton, IonLabel, IonList, IonItem, IonNote, IonButton, IonSpinner, IonRefresher,
    IonRefresherContent, IonRouterLink, AvatarComponent, ChipEstadoComponent, EstadoVacioComponent, CuandoPipe],
})
export class SolicitudesPage {
  private contexto = inject(ContextoSolicitudService);
  private notis = inject(NotificacionService);

  bandeja = signal<Bandeja>('RECIBIDAS');
  private todas = signal<SolicitudVista[]>([]);
  cargando = signal(true);
  error = signal(false);

  lista = computed(() =>
    this.todas()
      .filter(v => v.recibida === (this.bandeja() === 'RECIBIDAS'))
      .sort((a, b) => b.solicitud.fechaCreacion.localeCompare(a.solicitud.fechaCreacion)));

  ionViewWillEnter() {
    this.cargar();
  }

  cargar(fin?: () => void) {
    this.error.set(false);
    this.contexto.vistas().pipe(
      finalize(() => { this.cargando.set(false); fin?.(); }),
    ).subscribe({
      next: v => this.todas.set(v),
      error: () => this.error.set(true),
    });
  }

  recargar(evento: RefresherCustomEvent) {
    this.cargar(() => evento.target.complete());
  }

  nombre(v: SolicitudVista) { return nombreCorto(v.persona); }
  tituloPrenda(v: SolicitudVista) { return v.prenda?.titulo ?? 'Prenda'; }
  sinLeer(v: SolicitudVista) {
    return this.notis.notificaciones().some(n => !n.leida && n.tipo === 'NUEVO_MENSAJE' && n.recursoId === v.solicitud.id);
  }
}
