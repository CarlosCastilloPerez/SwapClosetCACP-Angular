import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonBadge, IonChip,
         IonFab, IonFabButton, IonRefresher, IonRefresherContent, RefresherCustomEvent, IonRouterLink } from '@ionic/angular';
import { PRENDAS } from '../../datos/prendas';
import { CATEGORIAS } from '../../datos/catalogo';
import { NOTIFICACIONES } from '../../datos/notificaciones';
import { MI_PERFIL_ID } from '../../datos/perfiles';
import { Prenda } from '../../modelos/prenda';
import { TarjetaPrendaComponent } from '../../componentes/tarjeta-prenda/tarjeta-prenda.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-inicio',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [RouterLink, IonRouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonBadge,
            IonChip, IonFab, IonFabButton, IonRefresher, IonRefresherContent, TarjetaPrendaComponent,
            EstadoVacioComponent],
})
export class InicioPage {
  contenido = viewChild.required(IonContent);

  categorias = CATEGORIAS;
  filtro = 'Todo';                         // 'Todo' o el nombre de una categoría
  verSubir = false;                        // ¿se ve el botón flotante de «volver arriba»?

  /** Las prendas de los demás, disponibles y de la categoría elegida. */
  get prendasVisibles(): Prenda[] {
    return PRENDAS.filter(p =>
      p.perfilId !== MI_PERFIL_ID &&
      p.disponibilidad &&
      (this.filtro === 'Todo' || p.categoriaNombre === this.filtro)
    );
  }

  get notificacionesSinLeer(): number {
    return NOTIFICACIONES.filter(n => !n.leida).length;
  }

  alHacerScroll(evento: CustomEvent) {
    this.verSubir = evento.detail.scrollTop > 400;
  }

  subir() {
    this.contenido().scrollToTop(400);
  }

  /** Tirar hacia abajo para recargar. En la maqueta solo espera un momento. */
  recargar(evento: RefresherCustomEvent) {
    setTimeout(() => evento.target.complete(), 800);
  }
}
