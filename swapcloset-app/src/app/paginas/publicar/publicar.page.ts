import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonSelect, IonSelectOption, IonSegment,
         IonSegmentButton, IonLabel, IonTextarea, IonButton, IonModal, IonButtons, ToastController } from '@ionic/angular';
import { PRENDAS } from '../../datos/prendas';
import { CATEGORIAS, ESTADOS_PRENDA, TALLAS_ROPA, TALLAS_CALZADO } from '../../datos/catalogo';
import { MI_PERFIL_ID } from '../../datos/perfiles';
import { EstadoPrenda } from '../../modelos/prenda';
import { CajaFotosComponent } from '../../componentes/caja-fotos/caja-fotos.component';

/** Formulario «Publicar prenda» (PrendaRequest del backend). */
@Component({
  selector: 'app-publicar',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './publicar.page.html',
  styleUrls: ['./publicar.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonSelect, IonSelectOption,
            IonSegment, IonSegmentButton, IonLabel, IonTextarea, IonButton, IonModal, IonButtons,
            CajaFotosComponent],
})
export class PublicarPage {
  private router = inject(Router);
  private toast = inject(ToastController);

  categorias = CATEGORIAS;
  estados = ESTADOS_PRENDA;

  /** La «fototeca» de la maqueta: las fotos que hay en assets. En el móvil real se usará la cámara (Capacitor). */
  fototeca = PRENDAS.map(p => p.fotos[0].url);
  fototecaAbierta = false;

  // Campos del formulario
  foto = '';
  titulo = '';
  marca = '';
  categoriaId = 1;
  talla = 'M';
  estado: EstadoPrenda = 'COMO_NUEVO';
  tipo: 'INTERCAMBIO' | 'PRESTAMO' | 'AMBOS' = 'INTERCAMBIO';
  condiciones = '';
  descripcion = '';

  /** Si la categoría es Calzado, las tallas son números. */
  get tallas(): string[] {
    return this.categoriaId === 5 ? TALLAS_CALZADO : [...TALLAS_ROPA, 'Única'];
  }

  get puedePublicar(): boolean {
    return this.titulo.trim().length > 0 && this.foto !== '';
  }

  elegirFoto(url: string) {
    this.foto = url;
    this.fototecaAbierta = false;
  }

  /** En la maqueta la añadimos a la lista de datos. En la Entrega 2: POST /api/v1/prendas + POST /api/v1/fotos. */
  async publicar() {
    if (!this.puedePublicar) {
      return;
    }
    const id = Math.max(...PRENDAS.map(p => p.id)) + 1;
    PRENDAS.unshift({
      id,
      titulo: this.titulo.trim(),
      marca: this.marca.trim() || 'Sin marca',
      descripcion: this.descripcion.trim(),
      condiciones: this.condiciones.trim() || undefined,
      talla: this.talla,
      estado: this.estado,
      permiteIntercambio: this.tipo !== 'PRESTAMO',
      permitePrestamo: this.tipo !== 'INTERCAMBIO',
      disponibilidad: true,
      fechaPublicacion: new Date().toISOString().slice(0, 19),
      categoriaId: this.categoriaId,
      categoriaNombre: this.categorias.find(c => c.id === this.categoriaId)?.nombre ?? '',
      fotos: [{ id, url: this.foto, orden: 1 }],
      perfilId: MI_PERFIL_ID,
      favorita: false,
    });

    const aviso = await this.toast.create({
      message: '¡Prenda publicada!', duration: 2000, position: 'top', color: 'primary', icon: 'checkmark-circle',
    });
    await aviso.present();

    this.limpiar();
    this.router.navigateByUrl('/app/perfil');
  }

  limpiar() {
    this.foto = '';
    this.titulo = '';
    this.marca = '';
    this.condiciones = '';
    this.descripcion = '';
  }
}
