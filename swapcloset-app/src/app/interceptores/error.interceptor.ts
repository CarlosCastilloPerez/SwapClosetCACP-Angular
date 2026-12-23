import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NavController } from '@ionic/angular';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from '../servicios/auth.service';
import { AvisoService } from '../servicios/aviso.service';

/** Trata en un solo sitio lo común: sesión caducada (401) y servidor sin respuesta (0). */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const nav = inject(NavController);
  const aviso = inject(AvisoService);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const esLogin = req.url.startsWith(`${environment.apiUrl}/auth/`);
      if (err.status === 401 && !esLogin && auth.logueado()) {
        auth.logout();
        aviso.mostrar('Tu sesión ha caducado. Vuelve a entrar.', 'warning');
        nav.navigateRoot('/login');
      }
      return throwError(() => err);        // el componente decide lo demás
    }),
  );
};
