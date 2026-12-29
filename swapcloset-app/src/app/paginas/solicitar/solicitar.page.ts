import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonSegment, IonSegmentButton, IonLabel,
  IonTextarea, IonDatetime, IonDatetimeButton, IonModal, IonButton, IonIcon, IonSpinner,
  IonRouterLink } from '@ionic/angular';
import { catchError, forkJoin, of, switchMap } from 'rxjs';
import { urlFoto } from '../../../environments/environment';
import { PrendaDetalle, TipoOferta } from '../../modelos/prenda';
import { AuthService } from '../../servicios/auth.service';
import { AvisoService } from '../../servicios/aviso.service';
import { PerfilService } from '../../servicios/perfil.service';
import { PrendaService } from '../../servicios/prenda.service';
import { SolicitudService } from '../../servicios/solicitud.service';
import { aFechaHora, nombreCorto, personaDePropietario } from '../../util/personas';
import { ChipOfertaComponent } from '../../componentes/chip-oferta/chip-oferta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

/** Formulario para pedir una prenda: intercambio (ofreciendo una mía) o préstamo (con fechas). */
@Component({
  selector: 'app-solicitar',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './solicitar.page.html',
  styleUrls: ['./solicitar.page.scss'],
  imports: [FormsModule, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonSegment,
    IonSegmentButton, IonLabel, IonTextarea, IonDatetime, IonDatetimeButton, IonModal, IonButton,
    IonIcon, IonSpinner, IonRouterLink, ChipOfertaComponent, EstadoVacioComponent],
})
export class SolicitarPage {
  private router = inject(Router);
  private prendas = inject(PrendaService);
  private perfiles = inject(PerfilService);
  private solicitudes = inject(SolicitudService);
  private aviso = inject(AvisoService);
  private auth = inject(AuthService);

  id = input<string>();

  prenda = signal<PrendaDetalle | undefined>(undefined);
  cargando = signal(true);
  /** Mis prendas disponibles, para ofrecer una a cambio (prendaOfrecidaId en la API). */
  misPrendas = signal<PrendaDetalle[]>([]);
  enviando = signal(false);

  foto = computed(() => urlFoto(this.prenda()?.fotos[0]?.url));
  nombreDueno = computed(() => nombreCorto(personaDePropietario(this.prenda()?.propietario)));
  fotoDe = (p: PrendaDetalle) => urlFoto(p.fotos[0]?.url);

  // Campos del formulario (CrearSolicitudRequest + un primer mensaje)
  tipo: TipoOferta = 'INTERCAMBIO';
  prendaOfrecidaId?: number;
  fechaInicio = new Date().toISOString().slice(0, 10);
  fechaFin = new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10);
  mensaje = '';

  hoy = new Date().toISOString().slice(0, 10);

  constructor() {
    effect(() => {
      const id = Number(this.id());
      untracked(() => this.cargar(id));
    });
  }

  private cargar(id: number) {
    if (!id) {
      return;
    }
    this.cargando.set(true);
    this.prendas.detalle(id).pipe(
      // Mis prendas disponibles, con su foto (el perfil público solo trae lo básico)
      switchMap(prenda => this.perfiles.porUsuario(this.auth.miUsuarioId()).pipe(
        switchMap(perfil => perfil.prendas.length
          ? forkJoin(perfil.prendas.map(p => this.prendas.detalle(p.id).pipe(catchError(() => of(undefined)))))
          : of([])),
        catchError(() => of([])),
        switchMap(mias => of({ prenda, mias: (mias as (PrendaDetalle | undefined)[]).filter((m): m is PrendaDetalle => !!m) })),
      )),
    ).subscribe({
      next: ({ prenda, mias }) => {
        this.prenda.set(prenda);
        this.misPrendas.set(mias);
        // Si la prenda solo admite préstamo, empezamos por ahí
        this.tipo = prenda.permiteIntercambio ? 'INTERCAMBIO' : 'PRESTAMO';
        this.cargando.set(false);
      },
      error: () => { this.prenda.set(undefined); this.cargando.set(false); },
    });
  }

  /** Las fechas son textos 'AAAA-MM-DD', así que se pueden comparar directamente. */
  get fechasIncorrectas(): boolean {
    return this.fechaFin.slice(0, 10) < this.fechaInicio.slice(0, 10);
  }

  get puedeEnviar(): boolean {
    if (this.enviando()) {
      return false;
    }
    if (this.tipo === 'INTERCAMBIO') {
      return this.prendaOfrecidaId !== undefined;
    }
    return !this.fechasIncorrectas;
  }

  /** POST /solicitudes y, si has escrito algo, POST /solicitudes/{id}/mensajes. */
  solicitar() {
    const p = this.prenda();
    if (!p || !this.puedeEnviar) {
      return;
    }
    this.enviando.set(true);

    this.solicitudes.crear({
      tipoSolicitud: this.tipo,
      prendaId: p.id,
      prendaOfrecidaId: this.tipo === 'INTERCAMBIO' ? this.prendaOfrecidaId : undefined,
      fechaInicioPrestamo: this.tipo === 'PRESTAMO' ? aFechaHora(this.fechaInicio) : undefined,
      fechaFin: this.tipo === 'PRESTAMO' ? aFechaHora(this.fechaFin) : undefined,
    }).pipe(
      switchMap(creada => {
        const texto = this.mensaje.trim();
        const envio$ = texto
          ? this.solicitudes.enviarMensaje(creada.id, texto).pipe(catchError(() => of(undefined)))
          : of(undefined);
        return envio$.pipe(switchMap(() => of(creada)));
      }),
    ).subscribe({
      next: creada => {
        this.enviando.set(false);
        this.router.navigate(['/app/inicio', p.id, 'enviada'], { queryParams: { solicitud: creada.id } });
      },
      error: (err: HttpErrorResponse) => {
        this.enviando.set(false);
        this.aviso.error(err, 'No se ha podido enviar la solicitud.');     // 409, 422… con el motivo de la API
      },
    });
  }
}
