import { ChangeDetectionStrategy, Component, computed, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonBadge, IonChip,
  IonFab, IonFabButton, IonRefresher, IonRefresherContent, IonInfiniteScroll, IonInfiniteScrollContent,
  IonSkeletonText, InfiniteScrollCustomEvent, RefresherCustomEvent, IonRouterLink } from '@ionic/angular';
import { catchError, finalize, of } from 'rxjs';
import { Categoria } from '../../modelos/catalogo';
import { esUltimaPagina } from '../../modelos/pagina';
import { Prenda } from '../../modelos/prenda';
import { AuthService } from '../../servicios/auth.service';
import { CatalogoService } from '../../servicios/catalogo.service';
import { NotificacionService } from '../../servicios/notificacion.service';
import { PrendaService } from '../../servicios/prenda.service';
import { TarjetaPrendaComponent } from '../../componentes/tarjeta-prenda/tarjeta-prenda.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

const TAMANO_PAGINA = 10;

@Component({
  selector: 'app-inicio',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [RouterLink, IonRouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonBadge,
    IonChip, IonFab, IonFabButton, IonRefresher, IonRefresherContent, IonInfiniteScroll,
    IonInfiniteScrollContent, IonSkeletonText, TarjetaPrendaComponent, EstadoVacioComponent],
})
export class InicioPage {
  private prendasApi = inject(PrendaService);
  private auth = inject(AuthService);
  notis = inject(NotificacionService);

  contenido = viewChild.required(IonContent);

  categorias = toSignal(inject(CatalogoService).categorias$.pipe(catchError(() => of([] as Categoria[]))),
    { initialValue: [] as Categoria[] });

  // Los cuatro estados de una pantalla que depende de la red: cargando, error, vacía y con datos
  prendas = signal<Prenda[]>([]);
  cargando = signal(true);
  error = signal(false);
  hayMas = signal(false);
  filtro = signal('Todo');                 // 'Todo' o el nombre de una categoría
  verSubir = signal(false);                // ¿se ve el botón flotante de «volver arriba»?

  private pagina = 0;

  /** Las prendas de los demás (la API también devuelve las mías). */
  prendasVisibles = computed(() => this.prendas().filter(p => p.perfilId !== this.auth.miPerfilId()));

  constructor() {
    this.cargar(true);
  }

  elegir(nombre: string) {
    this.filtro.set(nombre);
    this.cargar(true);
  }

  /** GET /prendas?categoria=…&page=…&size=10. «reiniciar» vuelve a la primera página. */
  cargar(reiniciar: boolean, fin?: () => void) {
    if (reiniciar) {
      this.pagina = 0;
      this.cargando.set(true);
    }
    this.error.set(false);

    this.prendasApi.listar({
      categoria: this.filtro() === 'Todo' ? '' : this.filtro(),
      page: this.pagina,
      size: TAMANO_PAGINA,
    }).pipe(
      finalize(() => { this.cargando.set(false); fin?.(); }),
    ).subscribe({
      next: p => {
        this.prendas.update(lista => (reiniciar ? p.content : [...lista, ...p.content]));
        this.hayMas.set(!esUltimaPagina(p));
        this.pagina++;
      },
      error: () => this.error.set(true),
    });
  }

  alHacerScroll(evento: CustomEvent) {
    this.verSubir.set(evento.detail.scrollTop > 400);
  }

  subir() {
    this.contenido().scrollToTop(400);
  }

  /** Scroll infinito: al llegar abajo se pide la página siguiente. */
  masPrendas(evento: InfiniteScrollCustomEvent) {
    this.cargar(false, () => evento.target.complete());
  }

  /** Tirar hacia abajo para recargar. */
  recargar(evento: RefresherCustomEvent) {
    this.prendasApi.vaciarCache();
    this.notis.cargar();
    this.cargar(true, () => evento.target.complete());
  }
}
