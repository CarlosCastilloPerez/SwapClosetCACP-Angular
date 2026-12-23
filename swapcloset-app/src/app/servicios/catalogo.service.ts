import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { environment } from '../../environments/environment';
import { Categoria, Estilo } from '../modelos/catalogo';

/** Categorías y estilos casi no cambian: se piden una vez y se reutilizan (shareReplay). */
@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private http = inject(HttpClient);

  readonly categorias$: Observable<Categoria[]> =
    this.http.get<Categoria[]>(`${environment.apiUrl}/categorias`).pipe(shareReplay(1));

  readonly estilos$: Observable<Estilo[]> =
    this.http.get<Estilo[]>(`${environment.apiUrl}/estilos`).pipe(shareReplay(1));
}
