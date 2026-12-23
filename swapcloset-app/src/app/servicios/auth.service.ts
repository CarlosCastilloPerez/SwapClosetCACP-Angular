import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthRespuesta, LoginRequest, RegistroRequest, Sesion } from '../modelos/auth';

const CLAVE = 'swapcloset.sesion';

/** Quién ha iniciado sesión. Todo se expone con signals: al entrar o salir, la app entera se entera. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  private readonly _sesion = signal<Sesion | null>(recuperar());

  /** La sesión, o null si no hay o el token ha caducado. */
  readonly usuario = computed<Sesion | null>(() => {
    const s = this._sesion();
    return s && s.exp * 1000 > Date.now() ? s : null;
  });
  readonly token = computed(() => this.usuario()?.token ?? null);
  readonly logueado = computed(() => this.usuario() !== null);
  readonly rol = computed(() => this.usuario()?.rol ?? null);
  readonly miUsuarioId = computed(() => this.usuario()?.usuarioId ?? 0);
  readonly miPerfilId = computed(() => this.usuario()?.perfilId ?? 0);

  tieneRol(...roles: string[]): boolean {
    const r = this.rol();
    return !!r && roles.includes(r);
  }

  /** POST /auth/login */
  login(datos: LoginRequest): Observable<AuthRespuesta> {
    return this.http.post<AuthRespuesta>(`${environment.apiUrl}/auth/login`, datos)
      .pipe(tap(r => this.guardar(r)));
  }

  /** POST /auth/registro (devuelve ya el token: se entra directamente) */
  registrar(datos: RegistroRequest): Observable<AuthRespuesta> {
    return this.http.post<AuthRespuesta>(`${environment.apiUrl}/auth/registro`, datos)
      .pipe(tap(r => this.guardar(r)));
  }

  logout() {
    try { localStorage.removeItem(CLAVE); } catch { /* sin almacenamiento */ }
    this._sesion.set(null);
  }

  private guardar(r: AuthRespuesta) {
    const sesion: Sesion = { ...r, exp: leerExp(r.token) };
    try { localStorage.setItem(CLAVE, JSON.stringify(sesion)); } catch { /* sin almacenamiento */ }
    this._sesion.set(sesion);
  }
}

function recuperar(): Sesion | null {
  try {
    const texto = localStorage.getItem(CLAVE);
    return texto ? (JSON.parse(texto) as Sesion) : null;
  } catch {
    return null;
  }
}

/** Lee el «exp» (caducidad) de la parte central del JWT (Base64URL → JSON). */
function leerExp(token: string): number {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64)).exp ?? 0;
  } catch {
    return 0;
  }
}
