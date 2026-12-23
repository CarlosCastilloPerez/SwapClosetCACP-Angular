import { inject, Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { HttpErrorResponse } from '@angular/common/http';
import { Problema } from '../modelos/problema';

/** Mensajes emergentes (toasts) para toda la app. */
@Injectable({ providedIn: 'root' })
export class AvisoService {
  private toast = inject(ToastController);

  async mostrar(mensaje: string, color: 'primary' | 'danger' | 'warning' | 'success' = 'primary') {
    const aviso = await this.toast.create({
      message: mensaje, duration: 2500, position: 'top', color,
      icon: color === 'danger' || color === 'warning' ? 'information-circle-outline' : 'checkmark-circle',
    });
    await aviso.present();
  }

  /** Muestra el mensaje que manda la API (ProblemDetail) o uno genérico si no hubo respuesta. */
  error(err: HttpErrorResponse, porDefecto = 'Algo ha ido mal. Inténtalo de nuevo.') {
    return this.mostrar(textoError(err, porDefecto), 'danger');
  }
}

/** El texto más útil de un error HTTP. */
export function textoError(err: HttpErrorResponse, porDefecto = 'Algo ha ido mal. Inténtalo de nuevo.'): string {
  if (err.status === 0) {
    return 'No se puede conectar con el servidor.';
  }
  const p = err.error as Problema | null;
  if (p?.errores) {
    return Object.values(p.errores).join(' · ');
  }
  return p?.detail || porDefecto;
}
