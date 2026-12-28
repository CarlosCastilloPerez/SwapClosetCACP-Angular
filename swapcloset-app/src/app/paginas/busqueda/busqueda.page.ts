import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonContent, IonSearchbar, IonSelect, IonSelectOption, IonButton,
  IonInfiniteScroll, IonInfiniteScrollContent, InfiniteScrollCustomEvent } from '@ionic/angular';
import { catchError, finalize, of } from 'rxjs';
import { Categoria } from '../../modelos/catalogo';
import { TALLAS_CALZADO, TALLAS_ROPA } from '../../modelos/constantes';
import { esUltimaPagina } from '../../modelos/pagina';
import { Prenda, TipoOferta } from '../../modelos/prenda';
import { AuthService } from '../../servicios/auth.service';
import { CatalogoService } from '../../servicios/catalogo.service';
import { PrendaService } from '../../servicios/prenda.service';
import { TarjetaPrendaComponent } from '../../componentes/tarjeta-prenda/tarjeta-prenda.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

const TAMANO_PAGINA = 20;

/**
 * Buscador con filtros. Categoría, talla y tipo se los pasamos a GET /api/v1/prendas.
 * La API no tiene búsqueda por texto, así que lo escrito en la barra filtra por título o marca
 * entre las prendas ya cargadas (el scroll infinito va trayendo más).
 */
@Component({
  selector: 'app-busqueda',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './busqueda.page.html',
  styleUrls: ['./busqueda.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonContent, IonSearchbar, IonSelect, IonSelectOption, IonButton,
    IonInfiniteScroll, IonInfiniteScrollContent, TarjetaPrendaComponent, EstadoVacioComponent],
})
export class BusquedaPage {
  private prendasApi = inject(PrendaService);
  private auth = inject(AuthService);

  categorias = toSignal(inject(CatalogoService).categorias$.pipe(catchError(() => of([] as Categoria[]))),
    { initialValue: [] as Categoria[] });
  tallas = [...TALLAS_ROPA, ...TALLAS_CALZADO, 'Única'];

  // Filtros (signals: al cambiarlos se recalcula lo que se ve)
  busqueda = signal('');
  categoria = signal('');
  talla = signal('');
  tipoOferta = signal<TipoOferta | ''>('');
  orden = signal<'recientes' | 'az'>('recientes');

  prendas = signal<Prenda[]>([]);
  cargando = signal(true);
  error = signal(false);
  hayMas = signal(false);
  private pagina = 0;

  hayFiltros = computed(() => !!(this.busqueda() || this.categoria() || this.talla() || this.tipoOferta()));

  resultados = computed<Prenda[]>(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const filtradas = this.prendas().filter(p =>
      p.perfilId !== this.auth.miPerfilId() &&
      (!texto || `${p.titulo} ${p.marca ?? ''}`.toLowerCase().includes(texto)),
    );
    // sort() cambia la lista, por eso ordenamos una copia. La API ya las manda de la más reciente a la más antigua.
    return this.orden() === 'az' ? [...filtradas].sort((a, b) => a.titulo.localeCompare(b.titulo)) : filtradas;
  });

  constructor() {
    this.cargar(true);
  }

  /** Cada vez que cambia un filtro del servidor se vuelve a pedir desde la primera página. */
  cambiar(filtro: 'categoria' | 'talla' | 'tipoOferta', valor: string) {
    if (filtro === 'categoria') this.categoria.set(valor);
    if (filtro === 'talla') this.talla.set(valor);
    if (filtro === 'tipoOferta') this.tipoOferta.set(valor as TipoOferta | '');
    this.cargar(true);
  }

  cargar(reiniciar: boolean, fin?: () => void) {
    if (reiniciar) {
      this.pagina = 0;
      this.cargando.set(true);
    }
    this.error.set(false);

    this.prendasApi.listar({
      categoria: this.categoria(), talla: this.talla(), tipoOferta: this.tipoOferta(),
      page: this.pagina, size: TAMANO_PAGINA,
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

  masPrendas(evento: InfiniteScrollCustomEvent) {
    this.cargar(false, () => evento.target.complete());
  }

  limpiar() {
    this.busqueda.set('');
    this.categoria.set('');
    this.talla.set('');
    this.tipoOferta.set('');
    this.cargar(true);
  }
}
