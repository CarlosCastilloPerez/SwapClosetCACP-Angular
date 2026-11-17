import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonTextarea, IonButton,
         ToastController } from '@ionic/angular';
import { buscarSolicitud, otraPersonaId } from '../../datos/solicitudes';
import { buscarPerfil, nombreCompleto } from '../../datos/perfiles';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { SelectorEstrellasComponent } from '../../componentes/selector-estrellas/selector-estrellas.component';

/** Valorar a la otra persona cuando la solicitud está FINALIZADA (CrearValoracionRequest). */
@Component({
  selector: 'app-valoracion',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './valoracion.page.html',
  styleUrls: ['./valoracion.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonTextarea, IonButton,
            AvatarComponent, SelectorEstrellasComponent],
})
export class ValoracionPage {
  private nav = inject(NavController);
  private toast = inject(ToastController);

  id = input<string>();                    // id de la solicitud

  solicitud = computed(() => buscarSolicitud(Number(this.id())));
  persona = computed(() => {
    const s = this.solicitud();
    return s ? buscarPerfil(otraPersonaId(s)) : undefined;
  });
  nombre = computed(() => nombreCompleto(this.persona()));

  puntuacion = 0;
  comentario = '';

  textos = ['', 'Muy mala', 'Mejorable', 'Correcta', 'Muy buena', '¡Excelente!'];

  /** En la Entrega 2: POST /api/v1/solicitudes/{id}/valoraciones */
  async enviar() {
    const aviso = await this.toast.create({
      message: '¡Gracias por tu valoración!', duration: 2000, position: 'top', color: 'primary', icon: 'star',
    });
    await aviso.present();
    this.nav.navigateBack(['/app/chat', this.id()]);
  }
}
