import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonCard, IonIcon, IonRouterLink } from '@ionic/angular';
import { catchError, of, switchMap } from 'rxjs';
import { urlFoto } from '../../../environments/environment';
import { Prenda } from '../../modelos/prenda';
import { FavoritosService } from '../../servicios/favoritos.service';
import { PrendaService } from '../../servicios/prenda.service';
import { nombreCorto, personaDePropietario } from '../../util/personas';
import { AvatarComponent } from '../avatar/avatar.component';
import { ChipOfertaComponent } from '../chip-oferta/chip-oferta.component';

/**
 * La tarjeta de prenda de las rejillas (Inicio, Búsqueda y Mis publicaciones).
 * El listado de la API no trae fotos ni el nombre del dueño: se piden con GET /prendas/{id} (con caché).
 */
@Component({
  selector: 'app-tarjeta-prenda',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './tarjeta-prenda.component.html',
  styleUrls: ['./tarjeta-prenda.component.scss'],
  imports: [IonCard, IonIcon, RouterLink, IonRouterLink, AvatarComponent, ChipOfertaComponent],
})
export class TarjetaPrendaComponent {
  private prendas = inject(PrendaService);
  private favoritos = inject(FavoritosService);

  prenda = input.required<Prenda>();
  seccion = input('inicio');               // pestaña desde la que se abre la ficha: inicio, busqueda o perfil/prenda

  private detalle = toSignal(
    toObservable(this.prenda).pipe(
      switchMap(p => this.prendas.detalle(p.id).pipe(catchError(() => of(undefined)))),
    ),
  );

  dueno = computed(() => personaDePropietario(this.detalle()?.propietario));
  nombreDueno = computed(() => nombreCorto(this.dueno()));
  foto = computed(() => urlFoto(this.detalle()?.fotos[0]?.url));
  favorita = computed(() => this.favoritos.ids().includes(this.prenda().id));

  cambiarFavorita(evento: Event) {
    evento.stopPropagation();              // que el clic en el corazón no abra la ficha
    evento.preventDefault();
    this.favoritos.alternar(this.prenda().id);
  }
}
