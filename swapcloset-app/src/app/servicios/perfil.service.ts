import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, shareReplay, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { ActualizarMiPerfilRequest, PerfilPublico } from '../modelos/perfil';

@Injectable({ providedIn: 'root' })
export class PerfilService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/usuarios`;
  private cache = new Map<number, Observable<PerfilPublico>>();

  /** GET /usuarios/perfil/{perfilId} (con caché): quién es la otra persona de una prenda, solicitud o chat */
  porPerfil(perfilId: number): Observable<PerfilPublico> {
    let obs = this.cache.get(perfilId);
    if (!obs) {
      obs = this.http.get<PerfilPublico>(`${this.url}/perfil/${perfilId}`).pipe(
        catchError(err => { this.cache.delete(perfilId); return throwError(() => err); }),
        shareReplay(1),
      );
      this.cache.set(perfilId, obs);
    }
    return obs;
  }

  /** GET /usuarios/{usuarioId}: mi propio perfil (sin caché, para ver siempre lo último) */
  porUsuario(usuarioId: number): Observable<PerfilPublico> {
    return this.http.get<PerfilPublico>(`${this.url}/${usuarioId}`);
  }

  /** PUT /usuarios/me */
  actualizarMiPerfil(datos: ActualizarMiPerfilRequest) {
    this.cache.clear();
    return this.http.put<unknown>(`${this.url}/me`, datos);
  }

  vaciarCache() {
    this.cache.clear();
  }
}
