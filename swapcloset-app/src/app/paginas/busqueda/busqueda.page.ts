import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonContent, IonSearchbar, IonSelect, IonSelectOption, IonButton } from '@ionic/angular';
import { PRENDAS } from '../../datos/prendas';
import { CATEGORIAS, TALLAS_ROPA, TALLAS_CALZADO } from '../../datos/catalogo';
import { MI_PERFIL_ID, buscarPerfil } from '../../datos/perfiles';
import { Prenda } from '../../modelos/prenda';
import { TarjetaPrendaComponent } from '../../componentes/tarjeta-prenda/tarjeta-prenda.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

/**
 * Buscador con filtros. Son los mismos parámetros que acepta GET /api/v1/prendas
 * (categoria, talla, tipoOferta…), así en la Entrega 2 solo hay que pasárselos a la API.
 */
@Component({
  selector: 'app-busqueda',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './busqueda.page.html',
  styleUrls: ['./busqueda.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonContent, IonSearchbar, IonSelect, IonSelectOption, IonButton,
            TarjetaPrendaComponent, EstadoVacioComponent],
})
export class BusquedaPage {
  categorias = CATEGORIAS;
  tallas = [...TALLAS_ROPA, ...TALLAS_CALZADO, 'Única'];

  busqueda = '';
  categoria = '';
  talla = '';
  tipoOferta = '';                          // '', 'INTERCAMBIO' o 'PRESTAMO'
  orden = 'populares';

  get hayFiltros(): boolean {
    return !!(this.busqueda || this.categoria || this.talla || this.tipoOferta);
  }

  get resultados(): Prenda[] {
    const texto = this.busqueda.trim().toLowerCase();

    const filtradas = PRENDAS.filter(p =>
      p.perfilId !== MI_PERFIL_ID &&
      p.disponibilidad &&
      (!texto || `${p.titulo} ${p.marca} ${p.categoriaNombre}`.toLowerCase().includes(texto)) &&
      (!this.categoria || p.categoriaNombre === this.categoria) &&
      (!this.talla || p.talla === this.talla) &&
      (!this.tipoOferta || (this.tipoOferta === 'INTERCAMBIO' ? p.permiteIntercambio : p.permitePrestamo))
    );

    // sort() cambia la lista, por eso ordenamos una copia
    return [...filtradas].sort((a, b) => {
      switch (this.orden) {
        case 'recientes': return b.fechaPublicacion.localeCompare(a.fechaPublicacion);
        case 'az':        return a.titulo.localeCompare(b.titulo);
        default:          return (buscarPerfil(b.perfilId)?.reputacionMedia ?? 0) - (buscarPerfil(a.perfilId)?.reputacionMedia ?? 0);
      }
    });
  }

  limpiar() {
    this.busqueda = '';
    this.categoria = '';
    this.talla = '';
    this.tipoOferta = '';
  }
}
