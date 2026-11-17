import { ChangeDetectionStrategy, Component, computed, input, viewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonFooter, IonInput, IonButton,
         IonIcon, IonRouterLink } from '@ionic/angular';
import { EstadoSolicitud } from '../../modelos/solicitud';
import { Mensaje } from '../../modelos/mensaje';
import { MENSAJES, buscarSolicitud, esRecibida, mensajesDe, otraPersonaId } from '../../datos/solicitudes';
import { buscarPrenda, fotoPrincipal } from '../../datos/prendas';
import { MI_PERFIL_ID, buscarPerfil, nombreCorto } from '../../datos/perfiles';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { ChipOfertaComponent } from '../../componentes/chip-oferta/chip-oferta.component';
import { ChipEstadoComponent } from '../../componentes/chip-estado/chip-estado.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-conversacion',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './conversacion.page.html',
  styleUrls: ['./conversacion.page.scss'],
  imports: [DatePipe, FormsModule, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent,
            IonFooter, IonInput, IonButton, IonIcon, IonRouterLink, AvatarComponent, ChipOfertaComponent,
            ChipEstadoComponent, EstadoVacioComponent],
})
export class ConversacionPage {
  contenido = viewChild(IonContent);

  id = input<string>();                    // id de la solicitud

  solicitud = computed(() => buscarSolicitud(Number(this.id())));
  prenda = computed(() => buscarPrenda(this.solicitud()?.prendaId ?? 0));
  prendaOfrecida = computed(() => buscarPrenda(this.solicitud()?.prendaOfrecidaId ?? 0));
  persona = computed(() => {
    const s = this.solicitud();
    return s ? buscarPerfil(otraPersonaId(s)) : undefined;
  });
  nombre = computed(() => nombreCorto(this.persona()));
  recibida = computed(() => {
    const s = this.solicitud();
    return s ? esRecibida(s) : false;
  });

  fotoDe = fotoPrincipal;
  miId = MI_PERFIL_ID;
  texto = '';

  get mensajes(): Mensaje[] {
    return mensajesDe(Number(this.id()));
  }

  /** La API solo deja escribir mientras la solicitud está PENDIENTE o ACEPTADA. */
  get chatAbierto(): boolean {
    const estado = this.solicitud()?.estado;
    return estado === 'PENDIENTE' || estado === 'ACEPTADA';
  }

  /** Ionic llama a este método cada vez que se entra en la pantalla. */
  ionViewDidEnter() {
    this.mensajes.filter(m => m.idReceptor === MI_PERFIL_ID).forEach(m => (m.leido = true));
    this.contenido()?.scrollToBottom(0);
  }

  enviar() {
    const s = this.solicitud();
    const contenido = this.texto.trim();
    if (!s || !contenido || !this.chatAbierto) {
      return;
    }
    // En la Entrega 2: POST /api/v1/solicitudes/{id}/mensajes
    MENSAJES.push({
      id: Math.max(...MENSAJES.map(m => m.id)) + 1,
      idSolicitud: s.id,
      idEmisor: MI_PERFIL_ID,
      idReceptor: otraPersonaId(s),
      contenido,
      fechaEnvio: new Date().toISOString().slice(0, 19),
      leido: true,
    });
    this.texto = '';
    setTimeout(() => this.contenido()?.scrollToBottom(300));
  }

  /** En la Entrega 2: PATCH /api/v1/solicitudes/{id}/estado */
  cambiarEstado(estado: EstadoSolicitud) {
    const s = this.solicitud();
    if (s) {
      s.estado = estado;
      s.fechaRespuesta = new Date().toISOString().slice(0, 19);
    }
  }
}
