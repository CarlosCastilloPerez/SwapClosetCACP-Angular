import { effect, inject, Injectable, signal } from '@angular/core';
import { AuthService } from './auth.service';

/** La API aún no guarda favoritos: se guardan en el móvil, una lista por persona. */
@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private auth = inject(AuthService);
  private readonly _ids = signal<number[]>([]);
  readonly ids = this._ids.asReadonly();

  constructor() {
    effect(() => this._ids.set(leer(this.clave())));
  }

  private clave(): string {
    return `swapcloset.favoritas.${this.auth.miUsuarioId()}`;
  }

  esFavorita(id: number): boolean {
    return this._ids().includes(id);
  }

  alternar(id: number) {
    const nuevas = this.esFavorita(id) ? this._ids().filter(i => i !== id) : [...this._ids(), id];
    this._ids.set(nuevas);
    try { localStorage.setItem(this.clave(), JSON.stringify(nuevas)); } catch { /* sin almacenamiento */ }
  }
}

function leer(clave: string): number[] {
  try {
    return JSON.parse(localStorage.getItem(clave) ?? '[]');
  } catch {
    return [];
  }
}
