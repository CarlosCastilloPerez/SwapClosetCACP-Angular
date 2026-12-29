import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal, viewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonFooter, IonInput, IonButton,
  IonIcon, IonSpinner, IonRouterLink } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { urlFoto } from '../../../environments/environment';
import { Mensaje } from '../../modelos/mensaje';
import { PrendaDetalle } from '../../modelos/prenda';
import { EstadoSolicitud } from '../../modelos/solicitud';
import { AuthService } from '../../servicios/auth.service';
import { AvisoService } from '../../servicios/aviso.service';
import { ContextoSolicitudService, SolicitudVista } from '../../servicios/contexto-solicitud.service';
import { NotificacionService } from '../../servicios/notificacion.service';
import { PrendaService } from '../../servicios/prenda.service';
import { SolicitudService } from '../../servicios/solicitud.service';
import { nombreCorto } from '../../util/personas';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { ChipOfertaComponent } from '../../componentes/chip-oferta/chip-oferta.component';
import { ChipEstadoComponent } from '../../componentes/chip-estado/chip-estado.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-conversacion',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './conversacion.page.html',
  styleUrls: ['./conversacion.page.scss'],
  imports: [DatePipe, FormsModule, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent,
    IonFooter, IonInput, IonButton, IonIcon, IonSpinner, IonRouterLink, AvatarComponent, ChipOfertaComponent,
    ChipEstadoComponent, EstadoVacioComponent],
})
export class ConversacionPage {
  private contexto = inject(ContextoSolicitudService);
  private solicitudesApi = inject(SolicitudService);
  private prendas = inject(PrendaService);
  private notis = inject(NotificacionService);
  private aviso = inject(AvisoService);
  private auth = inject(AuthService);

  contenido = viewChild(IonContent);

  id = input<string>();                    // id de la solicitud

  vista = signal<SolicitudVista | undefined>(undefined);
  prendaOfrecida = signal<PrendaDetalle | undefined>(undefined);
  mensajes = signal<Mensaje[]>([]);
  cargando = signal(true);
  enviando = signal(false);
  cambiando = signal(false);

  solicitud = computed(() => this.vista()?.solicitud);
  prenda = computed(() => this.vista()?.prenda);
  persona = computed(() => this.vista()?.persona);
  nombre = computed(() => nombreCorto(this.persona()));
  recibida = computed(() => this.vista()?.recibida ?? false);

  fotoPrenda = computed(() => urlFoto(this.prenda()?.fotos[0]?.url));
  miId = this.auth.miPerfilId;
  texto = '';

  /** La API solo deja escribir mientras la solicitud está PENDIENTE o ACEPTADA. */
  chatAbierto = computed(() => {
    const estado = this.solicitud()?.estado;
    return estado === 'PENDIENTE' || estado === 'ACEPTADA';
  });

  /** Ionic llama a este método cada vez que se entra en la pantalla. */
  ionViewWillEnter() {
    this.cargar();
  }

  private cargar() {
    const id = Number(this.id());
    this.contexto.buscarMia(id).subscribe({
      next: base => {
        if (!base) {
          this.vista.set(undefined);
          this.cargando.set(false);
          return;
        }
        this.contexto.completar(base).subscribe(v => {
          this.vista.set(v);
          this.cargando.set(false);
          const ofrecida = v.solicitud.prendaOfrecidaId;
          if (ofrecida) {
            this.prendas.detalle(ofrecida).pipe(catchError(() => of(undefined)))
              .subscribe(p => this.prendaOfrecida.set(p));
          }
        });
        this.solicitudesApi.mensajes(id).subscribe(p => {
          this.mensajes.set(p.content);
          this.notis.marcarLeidasDeSolicitud(id);
          setTimeout(() => this.contenido()?.scrollToBottom(0));
        });
      },
      error: () => this.cargando.set(false),
    });
  }

  /** POST /solicitudes/{id}/mensajes */
  enviar() {
    const s = this.solicitud();
    const contenido = this.texto.trim();
    if (!s || !contenido || !this.chatAbierto() || this.enviando()) {
      return;
    }
    this.enviando.set(true);
    this.solicitudesApi.enviarMensaje(s.id, contenido).subscribe({
      next: m => {
        this.mensajes.update(l => [...l, m]);
        this.texto = '';
        this.enviando.set(false);
        setTimeout(() => this.contenido()?.scrollToBottom(300));
      },
      error: (err: HttpErrorResponse) => {
        this.enviando.set(false);
        this.aviso.error(err, 'No se ha podido enviar el mensaje.');
      },
    });
  }

  /** PATCH /solicitudes/{id}/estado (la API decide quién puede hacer cada cambio) */
  cambiarEstado(estado: EstadoSolicitud) {
    const s = this.solicitud();
    if (!s || this.cambiando()) {
      return;
    }
    this.cambiando.set(true);
    this.solicitudesApi.cambiarEstado(s.id, estado).subscribe({
      next: nueva => {
        this.vista.update(v => v && { ...v, solicitud: nueva });
        this.cambiando.set(false);
        if (estado === 'FINALIZADA') {
          this.prendas.vaciarCache();           // en un intercambio las prendas cambian de dueña
        }
      },
      error: (err: HttpErrorResponse) => {
        this.cambiando.set(false);
        this.aviso.error(err, 'No se ha podido cambiar el estado.');
      },
    });
  }
}
