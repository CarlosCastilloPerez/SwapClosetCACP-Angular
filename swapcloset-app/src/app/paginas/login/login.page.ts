import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput, IonInputPasswordToggle,
  IonButton, NavController } from '@ionic/angular';
import { finalize } from 'rxjs';
import { AuthService } from '../../servicios/auth.service';

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [FormsModule, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput,
    IonInputPasswordToggle, IonButton],
})
export class LoginPage {
  private auth = inject(AuthService);
  private nav = inject(NavController);

  // Los mismos campos que LoginRequest del backend
  username = '';
  contrasena = '';

  entrando = signal(false);
  error = signal('');

  entrar() {
    if (this.entrando()) {
      return;
    }
    if (!this.username.trim() || !this.contrasena) {
      this.error.set('Escribe tu usuario y tu contraseña.');
      return;
    }
    this.entrando.set(true);
    this.error.set('');
    this.auth.login({ username: this.username.trim(), contrasena: this.contrasena })
      .pipe(finalize(() => this.entrando.set(false)))
      .subscribe({
        next: () => this.nav.navigateRoot('/app/inicio'),          // borra el historial: no se vuelve al login
        error: (err: HttpErrorResponse) => this.error.set(
          err.status === 401 ? 'Usuario o contraseña incorrectos.'
            : err.status === 0 ? 'No se puede conectar con el servidor.'
              : 'No se ha podido iniciar sesión.'),
      });
  }
}
