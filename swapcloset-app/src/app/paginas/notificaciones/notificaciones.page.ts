import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton, IonContent, IonSegment,
  IonSegmentButton, IonLabel, IonList, IonItem, IonIcon, IonNote, IonRefresher, IonRefresherContent,
  RefresherCustomEvent, IonRouterLink } from '@ionic/angular';
import { Notificacion } from '../../modelos/notificacion';
import { NotificacionService } from '../../servicios/notificacion.service';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';
import { CuandoPipe } from '../../pipes/cuando.pipe';

@Component({
  selector: 'app-notificaciones',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './notificaciones.page.html',
  styleUrls: ['./notificaciones.page.scss'],
  imports: [FormsModule, RouterLink, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton,
    IonContent, IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonIcon, IonNote, IonRefresher,
    IonRefresherContent, IonRouterLink, EstadoVacioComponent, CuandoPipe],
})
export class NotificacionesPage {
  private store = inject(NotificacionService);

  filtro = signal<'todas' | 'noLeidas'>('todas');
  hayNoLeidas = computed(() => this.store.noLeidas() > 0);

  visibles = computed<Notificacion[]>(() => {
    const todas = this.store.notificaciones();
    const lista = this.filtro() === 'todas' ? todas : todas.filter(n => !n.leida);
    return [...lista].sort((a, b) => b.creadaEn.localeCompare(a.creadaEn));
  });

  /** Las de hoy y las anteriores, para pintarlas en dos grupos. */
  grupos = computed(() => {
    const hoy = new Date().toDateString();
    const lista = this.visibles();
    return [
      { titulo: 'Hoy', lista: lista.filter(n => new Date(n.creadaEn).toDateString() === hoy) },
      { titulo: 'Anteriores', lista: lista.filter(n => new Date(n.creadaEn).toDateString() !== hoy) },
    ].filter(g => g.lista.length > 0);
  });

  ionViewWillEnter() {
    this.store.cargar();
  }

  recargar(evento: RefresherCustomEvent) {
    this.store.cargar();
    setTimeout(() => evento.target.complete(), 600);
  }

  marcarTodas() {
    this.store.marcarTodas().subscribe();
  }

  /** PATCH /notificaciones/{id}/leida y se abre la conversación a la que se refiere. */
  abrir(n: Notificacion) {
    if (!n.leida) {
      this.store.marcarLeida(n.id).subscribe({ error: () => { /* no es grave */ } });
    }
  }

  /** Solo las notificaciones de una solicitud llevan a algún sitio (su conversación). */
  enlace(n: Notificacion): string[] | null {
    return n.recurso === 'SOLICITUD' ? ['/app/chat', String(n.recursoId)] : null;
  }

  /** Clase de color del icono. */
  categoria(n: Notificacion): string {
    if (n.tipo === 'NUEVO_MENSAJE') return 'mensaje';
    if (n.tipo === 'VALORACION_RECIBIDA') return 'valoracion';
    if (n.tipo.startsWith('SOLICITUD')) return 'solicitud';
    return 'sistema';
  }
}
