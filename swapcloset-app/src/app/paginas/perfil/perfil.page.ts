import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel, IonToggle, IonBadge, IonRouterLink,
  IonSpinner, NavController, ToggleCustomEvent } from '@ionic/angular';
import { PerfilPublico } from '../../modelos/perfil';
import { AuthService } from '../../servicios/auth.service';
import { PerfilService } from '../../servicios/perfil.service';
import { PrendaService } from '../../servicios/prenda.service';
import { SolicitudService } from '../../servicios/solicitud.service';
import { nombreCompleto, personaDePerfil } from '../../util/personas';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { TarjetaPrendaComponent } from '../../componentes/tarjeta-prenda/tarjeta-prenda.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-perfil',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [DecimalPipe, RouterLink, IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel, IonToggle, IonBadge,
    IonRouterLink, IonSpinner, AvatarComponent, TarjetaPrendaComponent, EstadoVacioComponent],
})
export class PerfilPage {
  private perfiles = inject(PerfilService);
  private prendas = inject(PrendaService);
  private solicitudes = inject(SolicitudService);
  private auth = inject(AuthService);
  private nav = inject(NavController);

  perfil = signal<PerfilPublico | undefined>(undefined);
  cargando = signal(true);
  error = signal(false);
  /** Solicitudes recibidas que esperan respuesta. */
  pendientes = signal(0);

  persona = computed(() => personaDePerfil(this.perfil()));
  nombre = computed(() => nombreCompleto(this.persona()));
  rol = this.auth.rol;

  modoOscuro = document.documentElement.classList.contains('ion-palette-dark');

  /** Ionic llama a este método cada vez que se entra en la pantalla (así se ve lo último que he publicado). */
  ionViewWillEnter() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(!this.perfil());
    this.error.set(false);
    this.perfiles.porUsuario(this.auth.miUsuarioId()).subscribe({
      next: p => { this.perfil.set(p); this.cargando.set(false); },
      error: () => { this.error.set(true); this.cargando.set(false); },
    });
    this.solicitudes.listar('RECIBIDAS', 'PENDIENTE').subscribe({
      next: l => this.pendientes.set(l.length),
      error: () => this.pendientes.set(0),
    });
  }

  cambiarTema(evento: ToggleCustomEvent) {
    this.modoOscuro = evento.detail.checked;
    document.documentElement.classList.toggle('ion-palette-dark', this.modoOscuro);
  }

  /** Cierra la sesión y borra lo guardado de esta persona. */
  salir() {
    this.auth.logout();
    this.prendas.vaciarCache();
    this.perfiles.vaciarCache();
    this.nav.navigateRoot('/bienvenida');
  }

  /** Clase de color para cada estilo (como los chips «Casual» y «Vintage» del Figma). */
  claseEstilo(estilo: string): string {
    return estilo === 'Vintage' ? 'estilo vintage' : 'estilo menta';
  }
}
