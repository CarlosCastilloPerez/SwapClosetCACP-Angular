import { inject, Injectable } from '@angular/core';
import { catchError, forkJoin, map, Observable, of, switchMap } from 'rxjs';
import { Mensaje } from '../modelos/mensaje';
import { Persona } from '../modelos/perfil';
import { PrendaDetalle } from '../modelos/prenda';
import { Solicitud } from '../modelos/solicitud';
import { personaDePerfil, personaDePropietario } from '../util/personas';
import { PerfilService } from './perfil.service';
import { PrendaService } from './prenda.service';
import { SolicitudService } from './solicitud.service';

/** Una solicitud con todo lo que hace falta para pintarla: la prenda, la otra persona y el último mensaje. */
export interface SolicitudVista {
  solicitud: Solicitud;
  recibida: boolean;                 // true: piden una prenda mía · false: la pido yo
  prenda?: PrendaDetalle;
  persona?: Persona;                 // la otra persona
  ultimoMensaje?: Mensaje;
}

/**
 * La API solo da ids (prendaId, perfilId…). Este servicio pide lo que falta, usando las cachés de
 * PrendaService y PerfilService, para que las pantallas de chat y solicitudes no repitan este trabajo.
 */
@Injectable({ providedIn: 'root' })
export class ContextoSolicitudService {
  private solicitudes = inject(SolicitudService);
  private prendas = inject(PrendaService);
  private perfiles = inject(PerfilService);

  /** Mis solicitudes de las dos bandejas. */
  todas(): Observable<{ solicitud: Solicitud; recibida: boolean }[]> {
    return forkJoin({
      enviadas: this.solicitudes.listar('ENVIADAS'),
      recibidas: this.solicitudes.listar('RECIBIDAS'),
    }).pipe(
      map(({ enviadas, recibidas }) => [
        ...enviadas.map(solicitud => ({ solicitud, recibida: false })),
        ...recibidas.map(solicitud => ({ solicitud, recibida: true })),
      ]),
    );
  }

  /** Una solicitud mía por id (GET /solicitudes/{id} es solo para ADMIN, así que se busca en mis bandejas). */
  buscarMia(id: number): Observable<{ solicitud: Solicitud; recibida: boolean } | undefined> {
    return this.todas().pipe(map(lista => lista.find(x => x.solicitud.id === id)));
  }

  /** Añade prenda, otra persona y (si se pide) el último mensaje. */
  completar(base: { solicitud: Solicitud; recibida: boolean }, conMensaje = false): Observable<SolicitudVista> {
    const { solicitud, recibida } = base;
    return this.prendas.detalle(solicitud.prendaId).pipe(
      catchError(() => of(undefined)),
      switchMap(prenda => {
        const persona$: Observable<Persona | undefined> = recibida
          ? this.perfiles.porPerfil(solicitud.perfilId).pipe(map(personaDePerfil), catchError(() => of(undefined)))
          : of(personaDePropietario(prenda?.propietario));
        const mensaje$: Observable<Mensaje | undefined> = conMensaje
          ? this.solicitudes.mensajes(solicitud.id).pipe(
            map(p => p.content[p.content.length - 1]), catchError(() => of(undefined)))
          : of(undefined);
        return forkJoin({ persona: persona$, ultimoMensaje: mensaje$ }).pipe(
          map(({ persona, ultimoMensaje }) => ({ solicitud, recibida, prenda, persona, ultimoMensaje })),
        );
      }),
    );
  }

  /** Todas mis solicitudes ya completas. */
  vistas(conMensaje = false): Observable<SolicitudVista[]> {
    return this.todas().pipe(
      switchMap(lista => (lista.length ? forkJoin(lista.map(x => this.completar(x, conMensaje))) : of([]))),
    );
  }
}
