import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../servicios/auth.service';

/** Solo con sesión iniciada; si no, al login. */
export const authGuard: CanActivateFn = () =>
  inject(AuthService).logueado() || inject(Router).createUrlTree(['/login']);

/** Pantallas de antes de entrar: si ya hay sesión, directo a la app. */
export const invitadoGuard: CanActivateFn = () =>
  !inject(AuthService).logueado() || inject(Router).createUrlTree(['/app/inicio']);
