import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonNote, IonButton,
  IonRefresher, IonRefresherContent, IonSpinner, RefresherCustomEvent, IonRouterLink } from '@ionic/angular';
import { finalize } from 'rxjs';
import { Persona } from '../../modelos/perfil';
import { ContextoSolicitudService } from '../../servicios/contexto-solicitud.service';
import { NotificacionService } from '../../servicios/notificacion.service';
import { nombreCorto } from '../../util/personas';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';
import { CuandoPipe } from '../../pipes/cuando.pipe';

/** Una fila de la lista de chats. */
interface Conversacion {
  idSolicitud: number;
  persona?: Persona;
  nombre: string;
  ultimoMensaje: string;
  fecha: string;
}

@Component({
  selector: 'app-chat',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  imports: [RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonNote,
    IonButton, IonRefresher, IonRefresherContent, IonSpinner, IonRouterLink, AvatarComponent,
    EstadoVacioComponent, CuandoPipe],
})
export class ChatPage {
  private contexto = inject(ContextoSolicitudService);
  private notis = inject(NotificacionService);

  private lista = signal<Conversacion[]>([]);
  cargando = signal(true);
  error = signal(false);

  /** Cada solicitud tiene su conversación (en la API: /api/v1/solicitudes/{id}/mensajes). Las más recientes, arriba. */
  conversaciones = computed(() => [...this.lista()].sort((a, b) => b.fecha.localeCompare(a.fecha)));

  /** Ionic llama a este método cada vez que se entra en la pantalla. */
  ionViewWillEnter() {
    this.cargar();
  }

  cargar(fin?: () => void) {
    this.error.set(false);
    this.contexto.vistas(true).pipe(
      finalize(() => { this.cargando.set(false); fin?.(); }),
    ).subscribe({
      next: vistas => this.lista.set(vistas.map(v => ({
        idSolicitud: v.solicitud.id,
        persona: v.persona,
        nombre: nombreCorto(v.persona),
        ultimoMensaje: v.ultimoMensaje?.contenido ?? 'Solicitud enviada',
        fecha: v.ultimoMensaje?.fechaEnvio ?? v.solicitud.fechaCreacion,
      }))),
      error: () => this.error.set(true),
    });
  }

  recargar(evento: RefresherCustomEvent) {
    this.notis.cargar();
    this.cargar(() => evento.target.complete());
  }

  /** ¿Hay mensajes nuevos en esta conversación? (la API los avisa con notificaciones) */
  sinLeer(idSolicitud: number): boolean {
    return this.notis.notificaciones().some(n => !n.leida && n.tipo === 'NUEVO_MENSAJE' && n.recursoId === idSolicitud);
  }
}
