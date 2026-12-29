import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonTextarea, IonButton,
  IonSpinner } from '@ionic/angular';
import { SolicitudVista, ContextoSolicitudService } from '../../servicios/contexto-solicitud.service';
import { AvisoService } from '../../servicios/aviso.service';
import { PerfilService } from '../../servicios/perfil.service';
import { SolicitudService } from '../../servicios/solicitud.service';
import { nombreCompleto } from '../../util/personas';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { SelectorEstrellasComponent } from '../../componentes/selector-estrellas/selector-estrellas.component';

/** Valorar a la otra persona cuando la solicitud está FINALIZADA (CrearValoracionRequest). */
@Component({
  selector: 'app-valoracion',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './valoracion.page.html',
  styleUrls: ['./valoracion.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonTextarea, IonButton,
    IonSpinner, AvatarComponent, SelectorEstrellasComponent],
})
export class ValoracionPage {
  private nav = inject(NavController);
  private contexto = inject(ContextoSolicitudService);
  private solicitudes = inject(SolicitudService);
  private perfiles = inject(PerfilService);
  private aviso = inject(AvisoService);

  id = input<string>();                    // id de la solicitud

  vista = signal<SolicitudVista | undefined>(undefined);
  cargando = signal(true);
  enviando = signal(false);

  persona = computed(() => this.vista()?.persona);
  nombre = computed(() => nombreCompleto(this.persona()));
  finalizada = computed(() => this.vista()?.solicitud.estado === 'FINALIZADA');

  puntuacion = 0;
  comentario = '';
  textos = ['', 'Muy mala', 'Mejorable', 'Correcta', 'Muy buena', '¡Excelente!'];

  ionViewWillEnter() {
    this.contexto.buscarMia(Number(this.id())).subscribe({
      next: base => {
        if (!base) {
          this.cargando.set(false);
          return;
        }
        this.contexto.completar(base).subscribe(v => { this.vista.set(v); this.cargando.set(false); });
      },
      error: () => this.cargando.set(false),
    });
  }

  /** POST /api/v1/solicitudes/{id}/valoraciones */
  enviar() {
    if (this.enviando() || this.puntuacion === 0) {
      return;
    }
    this.enviando.set(true);
    this.solicitudes.valorar(Number(this.id()), {
      puntuacion: this.puntuacion,
      comentario: this.comentario.trim(),
    }).subscribe({
      next: () => {
        this.enviando.set(false);
        this.perfiles.vaciarCache();           // la reputación de esa persona ha cambiado
        this.aviso.mostrar('¡Gracias por tu valoración!');
        this.nav.navigateBack(['/app/chat', this.id()]);
      },
      error: (err: HttpErrorResponse) => {
        this.enviando.set(false);
        this.aviso.error(err, 'No se ha podido enviar la valoración.');   // p. ej. ya la habías enviado
      },
    });
  }
}
