import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal, untracked } from '@angular/core';
import { forkJoin, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Notificacion } from '../modelos/notificacion';
import { Pagina } from '../modelos/pagina';
import { AuthService } from './auth.service';

/**
 * Store de notificaciones: la campana de Inicio, el globo de la pestaña Chat y la pantalla de
 * notificaciones leen los mismos signals, así que al marcar una como leída todo se actualiza solo.
 */
@Injectable({ providedIn: 'root' })
export class NotificacionService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private url = `${environment.apiUrl}/notificaciones`;

  private readonly _lista = signal<Notificacion[]>([]);
  readonly notificaciones = this._lista.asReadonly();
  readonly noLeidas = computed(() => this._lista().filter(n => !n.leida).length);
  /** Mensajes de chat sin leer (globo rojo de la pestaña Chat). */
  readonly mensajesSinLeer = computed(() => this._lista().filter(n => !n.leida && n.tipo === 'NUEVO_MENSAJE').length);

  constructor() {
    // Al entrar se cargan; al salir se vacían para que la siguiente persona no vea las de la anterior
    effect(() => {
      if (this.auth.logueado()) {
        untracked(() => this.cargar());
      } else {
        untracked(() => this._lista.set([]));
      }
    });
  }

  /** GET /notificaciones (primera página) */
  cargar() {
    this.http.get<Pagina<Notificacion>>(this.url, { params: { size: 50 } })
      .subscribe({ next: p => this._lista.set(p.content), error: () => { /* la campana se queda a 0 */ } });
  }

  /** PATCH /notificaciones/{id}/leida */
  marcarLeida(id: number) {
    return this.http.patch<Notificacion>(`${this.url}/${id}/leida`, {}).pipe(
      tap(() => this._lista.update(l => l.map(n => (n.id === id ? { ...n, leida: true } : n)))),
    );
  }

  /** La API solo marca de una en una: se hace un PATCH por cada no leída. */
  marcarTodas() {
    const pendientes = this._lista().filter(n => !n.leida);
    return pendientes.length ? forkJoin(pendientes.map(n => this.marcarLeida(n.id))) : of([]);
  }

  /** Marca como leídas las de mensajes de una conversación (al abrirla). */
  marcarLeidasDeSolicitud(solicitudId: number) {
    this._lista().filter(n => !n.leida && n.recurso === 'SOLICITUD' && n.recursoId === solicitudId)
      .forEach(n => this.marcarLeida(n.id).subscribe({ error: () => { /* no es grave */ } }));
  }
}
