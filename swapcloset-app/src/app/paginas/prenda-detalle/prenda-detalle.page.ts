import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon, IonSpinner,
  IonList, IonItem, IonLabel, IonNote, IonRouterLink, AlertController, NavController } from '@ionic/angular';
import { urlFoto } from '../../../environments/environment';
import { PrendaDetalle } from '../../modelos/prenda';
import { textoEstadoPrenda } from '../../modelos/constantes';
import { AuthService } from '../../servicios/auth.service';
import { AvisoService } from '../../servicios/aviso.service';
import { FavoritosService } from '../../servicios/favoritos.service';
import { PrendaService } from '../../servicios/prenda.service';
import { nombreCompleto, personaDePropietario } from '../../util/personas';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';
import { ChipOfertaComponent } from '../../componentes/chip-oferta/chip-oferta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-prenda-detalle',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './prenda-detalle.page.html',
  styleUrls: ['./prenda-detalle.page.scss'],
  imports: [DatePipe, DecimalPipe, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent,
    IonButton, IonIcon, IonSpinner, IonList, IonItem, IonLabel, IonNote, IonRouterLink, AvatarComponent,
    ChipOfertaComponent, EstadoVacioComponent],
})
export class PrendaDetallePage {
  private prendas = inject(PrendaService);
  private favoritos = inject(FavoritosService);
  private alertas = inject(AlertController);
  private aviso = inject(AvisoService);
  private nav = inject(NavController);
  auth = inject(AuthService);

  id = input<string>();                    // el ":id" de la dirección

  prenda = signal<PrendaDetalle | undefined>(undefined);
  cargando = signal(true);
  error = signal(false);

  dueno = computed(() => personaDePropietario(this.prenda()?.propietario));
  nombreDueno = computed(() => nombreCompleto(this.dueno()));
  foto = computed(() => urlFoto(this.prenda()?.fotos[0]?.url));
  esMia = computed(() => this.prenda()?.propietario?.id === this.auth.miPerfilId());
  /** La API deja retirar la prenda a su dueña y a los moderadores. */
  puedeRetirar = computed(() => this.esMia() || this.auth.tieneRol('MODERADOR'));
  favorita = computed(() => this.favoritos.ids().includes(this.prenda()?.id ?? -1));

  textoEstado = textoEstadoPrenda;

  constructor() {
    effect(() => {
      const id = Number(this.id());
      untracked(() => this.cargar(id));
    });
  }

  cargar(id = Number(this.id())) {
    if (!id) {
      return;
    }
    this.cargando.set(true);
    this.error.set(false);
    this.prendas.detalle(id).subscribe({
      next: p => { this.prenda.set(p); this.cargando.set(false); },
      error: (err: HttpErrorResponse) => {
        this.prenda.set(undefined);
        this.error.set(err.status !== 404);          // 404 = «no encontrada»; otro error = problema de red
        this.cargando.set(false);
      },
    });
  }

  cambiarFavorita() {
    const p = this.prenda();
    if (p) {
      this.favoritos.alternar(p.id);
    }
  }

  /** DELETE /prendas/{id} tras confirmar. */
  async retirar() {
    const p = this.prenda();
    if (!p) {
      return;
    }
    const alerta = await this.alertas.create({
      header: 'Retirar prenda',
      message: `«${p.titulo}» dejará de verse en la app.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Retirar', role: 'destructive',
          handler: () => {
            this.prendas.retirar(p.id).subscribe({
              next: () => { this.aviso.mostrar('Prenda retirada'); this.nav.navigateRoot('/app/inicio'); },
              error: (err: HttpErrorResponse) => this.aviso.error(err, 'No se ha podido retirar la prenda.'),
            });
          },
        },
      ],
    });
    await alerta.present();
  }
}
