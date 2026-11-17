import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonCard, IonIcon, IonRouterLink } from '@ionic/angular';
import { Prenda } from '../../modelos/prenda';
import { buscarPerfil, nombreCorto } from '../../datos/perfiles';
import { fotoPrincipal } from '../../datos/prendas';
import { AvatarComponent } from '../avatar/avatar.component';
import { ChipOfertaComponent } from '../chip-oferta/chip-oferta.component';

/** La tarjeta de prenda de las rejillas (Inicio, Búsqueda y Mis publicaciones). */
@Component({
  selector: 'app-tarjeta-prenda',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './tarjeta-prenda.component.html',
  styleUrls: ['./tarjeta-prenda.component.scss'],
  imports: [IonCard, IonIcon, RouterLink, IonRouterLink, AvatarComponent, ChipOfertaComponent],
})
export class TarjetaPrendaComponent {
  prenda = input.required<Prenda>();
  seccion = input('inicio');               // pestaña desde la que se abre la ficha: inicio, busqueda o perfil/prenda

  dueno = computed(() => buscarPerfil(this.prenda().perfilId));
  nombreDueno = computed(() => nombreCorto(this.dueno()));
  foto = computed(() => fotoPrincipal(this.prenda()));

  cambiarFavorita(evento: Event) {
    evento.stopPropagation();              // que el clic en el corazón no abra la ficha
    evento.preventDefault();
    this.prenda().favorita = !this.prenda().favorita;
  }
}
