import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, effect, inject, OnDestroy, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonSelect, IonSelectOption, IonSegment,
  IonSegmentButton, IonLabel, IonTextarea, IonButton, NavController } from '@ionic/angular';
import { catchError, of, switchMap } from 'rxjs';
import { Categoria } from '../../modelos/catalogo';
import { ESTADOS_PRENDA, TALLAS_CALZADO, TALLAS_ROPA } from '../../modelos/constantes';
import { EstadoPrenda } from '../../modelos/prenda';
import { AvisoService, textoError } from '../../servicios/aviso.service';
import { CatalogoService } from '../../servicios/catalogo.service';
import { PerfilService } from '../../servicios/perfil.service';
import { PrendaService } from '../../servicios/prenda.service';
import { CajaFotosComponent } from '../../componentes/caja-fotos/caja-fotos.component';

const MAX_BYTES = 5 * 1024 * 1024;           // spring.servlet.multipart.max-file-size=5MB

/**
 * Formulario «Publicar prenda»: POST /prendas (PrendaRequest) y después POST /prendas/{id}/fotos.
 * La prenda queda en borrador hasta que se sube la primera foto.
 */
@Component({
  selector: 'app-publicar',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './publicar.page.html',
  styleUrls: ['./publicar.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonSelect, IonSelectOption,
    IonSegment, IonSegmentButton, IonLabel, IonTextarea, IonButton, CajaFotosComponent],
})
export class PublicarPage implements OnDestroy {
  private prendas = inject(PrendaService);
  private perfiles = inject(PerfilService);
  private aviso = inject(AvisoService);
  private nav = inject(NavController);

  categorias = toSignal(inject(CatalogoService).categorias$.pipe(catchError(() => of([] as Categoria[]))),
    { initialValue: [] as Categoria[] });
  estados = ESTADOS_PRENDA;

  // Campos del formulario
  archivo = signal<File | undefined>(undefined);
  vistaPrevia = signal('');
  titulo = '';
  marca = '';
  categoriaId = signal<number | undefined>(undefined);
  talla = 'M';
  estado: EstadoPrenda = 'COMO_NUEVA';
  tipo: 'INTERCAMBIO' | 'PRESTAMO' | 'AMBOS' = 'INTERCAMBIO';
  descripcion = '';

  publicando = signal(false);
  /** Si la prenda se creó pero la foto falló, se guarda su id para reintentar solo la foto. */
  private prendaCreadaId?: number;

  /** Si la categoría es Calzado, las tallas son números. */
  esCalzado = computed(() => this.categorias().find(c => c.id === this.categoriaId())?.nombre === 'Calzado');
  tallas = computed(() => (this.esCalzado() ? TALLAS_CALZADO : [...TALLAS_ROPA, 'Única']));

  constructor() {
    // Cuando llegan las categorías, se elige la primera
    effect(() => {
      const lista = this.categorias();
      untracked(() => { if (!this.categoriaId() && lista.length) this.categoriaId.set(lista[0].id); });
    });
  }

  get puedePublicar(): boolean {
    return this.titulo.trim().length > 0 && !!this.archivo() && !!this.categoriaId() && !this.publicando();
  }

  cambiarCategoria(id: number) {
    this.categoriaId.set(id);
    if (!this.tallas().includes(this.talla)) {
      this.talla = this.tallas()[0];
    }
  }

  /** Foto elegida en el selector de archivos (en el móvil: cámara o galería). */
  alElegir(evento: Event) {
    const entrada = evento.target as HTMLInputElement;
    const f = entrada.files?.[0];
    entrada.value = '';                      // permite elegir el mismo archivo otra vez
    if (!f) {
      return;
    }
    if (!f.type.startsWith('image/')) {
      this.aviso.mostrar('Elige una imagen (JPG, PNG…)', 'warning');
      return;
    }
    if (f.size > MAX_BYTES) {
      this.aviso.mostrar('La foto pesa más de 5 MB', 'warning');
      return;
    }
    this.liberarVistaPrevia();
    this.archivo.set(f);
    this.vistaPrevia.set(URL.createObjectURL(f));
  }

  publicar() {
    const f = this.archivo();
    const categoriaId = this.categoriaId();
    if (!this.puedePublicar || !f || !categoriaId) {
      return;
    }
    this.publicando.set(true);

    const crear$ = this.prendaCreadaId !== undefined
      ? of({ id: this.prendaCreadaId })
      : this.prendas.crear({
        titulo: this.titulo.trim(),
        marca: this.marca.trim(),
        descripcion: this.descripcion.trim(),
        talla: this.talla,
        estado: this.estado,
        permiteIntercambio: this.tipo !== 'PRESTAMO',
        permitePrestamo: this.tipo !== 'INTERCAMBIO',
        categoriaId,
      });

    crear$.pipe(
      switchMap(prenda => {
        this.prendaCreadaId = prenda.id;
        return this.prendas.subirFoto(prenda.id, f);
      }),
    ).subscribe({
      next: () => {
        this.publicando.set(false);
        this.aviso.mostrar('¡Prenda publicada!');
        this.perfiles.vaciarCache();
        this.limpiar();
        this.nav.navigateRoot('/app/perfil');
      },
      error: (err: HttpErrorResponse) => {
        this.publicando.set(false);
        const sinFoto = this.prendaCreadaId !== undefined;
        this.aviso.mostrar(
          sinFoto ? `La prenda se creó, pero la foto no se pudo subir: ${textoError(err)} Pulsa Publicar para reintentar.`
            : textoError(err, 'No se ha podido publicar la prenda.'),
          'danger');
      },
    });
  }

  limpiar() {
    this.liberarVistaPrevia();
    this.archivo.set(undefined);
    this.vistaPrevia.set('');
    this.prendaCreadaId = undefined;
    this.titulo = '';
    this.marca = '';
    this.descripcion = '';
  }

  private liberarVistaPrevia() {
    if (this.vistaPrevia()) {
      URL.revokeObjectURL(this.vistaPrevia());
    }
  }

  ngOnDestroy() {
    this.liberarVistaPrevia();
  }
}
