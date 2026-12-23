import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, shareReplay, tap, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { Pagina } from '../modelos/pagina';
import { FiltroPrendas, FotoSubida, Prenda, PrendaDetalle, PrendaRequest } from '../modelos/prenda';

@Injectable({ providedIn: 'root' })
export class PrendaService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/prendas`;

  /** Detalles ya pedidos: las tarjetas necesitan foto y dueño de cada prenda y no hay que repetir la petición. */
  private cache = new Map<number, Observable<PrendaDetalle>>();

  /** GET /prendas?categoria=…&page=0&size=10 */
  listar(filtro: FiltroPrendas = {}): Observable<Pagina<Prenda>> {
    let params = new HttpParams();
    for (const [clave, valor] of Object.entries(filtro)) {
      if (valor !== undefined && valor !== null && valor !== '') {
        params = params.set(clave, valor);
      }
    }
    return this.http.get<Pagina<Prenda>>(this.url, { params });
  }

  /** GET /prendas/{id} (con caché) */
  detalle(id: number): Observable<PrendaDetalle> {
    let obs = this.cache.get(id);
    if (!obs) {
      obs = this.http.get<PrendaDetalle>(`${this.url}/${id}`).pipe(
        catchError(err => { this.cache.delete(id); return throwError(() => err); }),
        shareReplay(1),
      );
      this.cache.set(id, obs);
    }
    return obs;
  }

  /** POST /prendas → queda en borrador hasta subir la primera foto */
  crear(datos: PrendaRequest): Observable<Prenda> {
    return this.http.post<Prenda>(this.url, datos);
  }

  /** POST /prendas/{id}/fotos (multipart, campo «file»). Sin Content-Type: lo pone el navegador. */
  subirFoto(id: number, archivo: File): Observable<FotoSubida> {
    const datos = new FormData();
    datos.append('file', archivo);
    return this.http.post<FotoSubida>(`${this.url}/${id}/fotos`, datos)
      .pipe(tap(() => this.cache.delete(id)));
  }

  /** DELETE /prendas/{id} (baja lógica) */
  retirar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(tap(() => this.cache.delete(id)));
  }

  /** Olvida lo guardado (al recargar con el refresher o cambiar de sesión). */
  vaciarCache() {
    this.cache.clear();
  }
}
