import { ChangeDetectionStrategy, Component, computed, inject, input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonSegment, IonSegmentButton, IonLabel,
         IonInput, IonTextarea, IonDatetime, IonDatetimeButton, IonModal, IonButton, IonIcon,
         IonRouterLink } from '@ionic/angular';
import { TipoOferta } from '../../modelos/prenda';
import { PRENDAS, buscarPrenda, fotoPrincipal } from '../../datos/prendas';
import { MI_PERFIL_ID, buscarPerfil, nombreCompleto, nombreCorto } from '../../datos/perfiles';
import { SOLICITUDES, MENSAJES } from '../../datos/solicitudes';
import { ChipOfertaComponent } from '../../componentes/chip-oferta/chip-oferta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

/** Formulario para pedir una prenda: intercambio (ofreciendo una mía) o préstamo (con fechas). */
@Component({
  selector: 'app-solicitar',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './solicitar.page.html',
  styleUrls: ['./solicitar.page.scss'],
  imports: [FormsModule, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonSegment,
            IonSegmentButton, IonLabel, IonInput, IonTextarea, IonDatetime, IonDatetimeButton, IonModal, IonButton,
            IonIcon, IonRouterLink, ChipOfertaComponent, EstadoVacioComponent],
})
export class SolicitarPage implements OnInit {
  private router = inject(Router);

  id = input<string>();

  prenda = computed(() => buscarPrenda(Number(this.id())));
  foto = computed(() => fotoPrincipal(this.prenda()));
  nombreDueno = computed(() => nombreCorto(buscarPerfil(this.prenda()?.perfilId ?? 0)));

  /** Mis prendas disponibles, para ofrecer una a cambio (prendaOfrecidaId en la API). */
  misPrendas = PRENDAS.filter(p => p.perfilId === MI_PERFIL_ID && p.disponibilidad);
  fotoDe = fotoPrincipal;

  // Campos del formulario (CrearSolicitudRequest + un primer mensaje)
  tipo: TipoOferta = 'INTERCAMBIO';
  prendaOfrecidaId?: number;
  nombreSolicitante = nombreCompleto(buscarPerfil(MI_PERFIL_ID));
  fechaInicio = new Date().toISOString().slice(0, 10);
  fechaFin = new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10);
  mensaje = '';

  hoy = new Date().toISOString().slice(0, 10);

  ngOnInit() {
    // Si la prenda solo admite préstamo, empezamos por ahí
    const p = this.prenda();
    if (p && !p.permiteIntercambio) {
      this.tipo = 'PRESTAMO';
    }
  }

  /** Las fechas son textos 'AAAA-MM-DD', así que se pueden comparar directamente. */
  get fechasIncorrectas(): boolean {
    return this.fechaFin.slice(0, 10) < this.fechaInicio.slice(0, 10);
  }

  get puedeEnviar(): boolean {
    if (this.tipo === 'INTERCAMBIO') {
      return this.prendaOfrecidaId !== undefined;
    }
    return !this.fechasIncorrectas;
  }

  /**
   * En la maqueta guardamos la solicitud en la lista de datos para que aparezca en el chat.
   * En la Entrega 2 será POST /api/v1/solicitudes.
   */
  solicitar() {
    const p = this.prenda();
    if (!p || !this.puedeEnviar) {
      return;
    }
    const ahora = new Date().toISOString().slice(0, 19);
    const nuevaId = Math.max(...SOLICITUDES.map(s => s.id)) + 1;

    SOLICITUDES.push({
      id: nuevaId,
      tipoSolicitud: this.tipo,
      estado: 'PENDIENTE',
      prendaId: p.id,
      perfilId: MI_PERFIL_ID,
      fechaCreacion: ahora,
      prendaOfrecidaId: this.tipo === 'INTERCAMBIO' ? this.prendaOfrecidaId : undefined,
      fechaInicioPrestamo: this.tipo === 'PRESTAMO' ? this.fechaInicio.slice(0, 10) + 'T00:00:00' : undefined,
      fechaFin: this.tipo === 'PRESTAMO' ? this.fechaFin.slice(0, 10) + 'T00:00:00' : undefined,
    });

    if (this.mensaje.trim()) {
      MENSAJES.push({
        id: Math.max(...MENSAJES.map(m => m.id)) + 1,
        idSolicitud: nuevaId, idEmisor: MI_PERFIL_ID, idReceptor: p.perfilId,
        contenido: this.mensaje.trim(), fechaEnvio: ahora, leido: true,
      });
    }

    this.router.navigate(['/app/inicio', p.id, 'enviada'], { queryParams: { solicitud: nuevaId } });
  }
}
