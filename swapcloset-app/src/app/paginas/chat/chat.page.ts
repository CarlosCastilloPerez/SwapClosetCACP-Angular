import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonNote,
         IonButton, IonRouterLink } from '@ionic/angular';
import { SOLICITUDES, mensajesDe, otraPersonaId } from '../../datos/solicitudes';
import { MI_PERFIL_ID, buscarPerfil, nombreCorto } from '../../datos/perfiles';
import { Perfil } from '../../modelos/perfil';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';
import { CuandoPipe } from '../../pipes/cuando.pipe';

/** Una fila de la lista de chats. */
interface Conversacion {
  idSolicitud: number;
  persona?: Perfil;
  nombre: string;
  ultimoMensaje: string;
  fecha: string;
  sinLeer: boolean;
}

@Component({
  selector: 'app-chat',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  imports: [RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonNote,
            IonButton, IonRouterLink, AvatarComponent, EstadoVacioComponent, CuandoPipe],
})
export class ChatPage {
  /** Cada solicitud tiene su conversación (en la API: /api/v1/solicitudes/{id}/mensajes). */
  get conversaciones(): Conversacion[] {
    return SOLICITUDES
      .map(s => {
        const mensajes = mensajesDe(s.id);
        const ultimo = mensajes[mensajes.length - 1];
        const persona = buscarPerfil(otraPersonaId(s));
        return {
          idSolicitud: s.id,
          persona,
          nombre: nombreCorto(persona),
          ultimoMensaje: ultimo?.contenido ?? 'Solicitud enviada',
          fecha: ultimo?.fechaEnvio ?? s.fechaCreacion,
          sinLeer: mensajes.some(m => m.idReceptor === MI_PERFIL_ID && !m.leido),
        };
      })
      .sort((a, b) => b.fecha.localeCompare(a.fecha));     // las más recientes, arriba
  }
}
