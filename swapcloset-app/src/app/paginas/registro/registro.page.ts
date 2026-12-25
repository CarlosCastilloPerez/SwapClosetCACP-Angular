import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput, IonInputPasswordToggle,
  IonSelect, IonSelectOption, IonChip, IonButton, IonDatetime, IonDatetimeButton,
  IonModal, NavController } from '@ionic/angular';
import { catchError, finalize, of } from 'rxjs';
import { Estilo } from '../../modelos/catalogo';
import { TALLAS_ROPA } from '../../modelos/constantes';
import { ActualizarMiPerfilRequest } from '../../modelos/perfil';
import { AuthService } from '../../servicios/auth.service';
import { AvisoService, textoError } from '../../servicios/aviso.service';
import { CatalogoService } from '../../servicios/catalogo.service';
import { PerfilService } from '../../servicios/perfil.service';
import { aFechaHora } from '../../util/personas';

@Component({
  selector: 'app-registro',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput,
    IonInputPasswordToggle, IonSelect, IonSelectOption, IonChip, IonButton,
    IonDatetime, IonDatetimeButton, IonModal],
})
export class RegistroPage {
  private auth = inject(AuthService);
  private perfiles = inject(PerfilService);
  private aviso = inject(AvisoService);
  private nav = inject(NavController);

  estilos = toSignal(inject(CatalogoService).estilos$.pipe(catchError(() => of([] as Estilo[]))), { initialValue: [] as Estilo[] });
  tallas = TALLAS_ROPA;

  // RegistroRequest (username, contrasena, email, fechaNacimiento) + datos del perfil del Figma
  nombre = '';
  username = '';
  email = '';
  contrasena = '';
  fechaNacimiento = '2006-01-01';
  talla = '';
  ciudad = '';
  estilosElegidos: number[] = [];

  enviando = signal(false);
  error = signal('');

  /** Fecha máxima del calendario: hay que tener al menos 16 años (@EdadMinima(16) en el backend). */
  hace16Anios = (() => {
    const hoy = new Date();
    return new Date(hoy.getFullYear() - 16, hoy.getMonth(), hoy.getDate()).toISOString().slice(0, 10);
  })();

  cambiarEstilo(id: number) {
    if (this.estilosElegidos.includes(id)) {
      this.estilosElegidos = this.estilosElegidos.filter(e => e !== id);
    } else if (this.estilosElegidos.length < 5) {          // el backend admite como máximo 5
      this.estilosElegidos = [...this.estilosElegidos, id];
    }
  }

  get puedeEnviar(): boolean {
    return !!(this.username.trim() && this.email.trim() && this.contrasena && this.nombre.trim());
  }

  /**
   * 1) POST /auth/registro crea la cuenta y devuelve ya el token.
   * 2) PUT /usuarios/me completa el perfil (nombre, localidad, talla, estilos), porque el registro solo pide los datos de acceso.
   */
  registrar() {
    if (this.enviando() || !this.puedeEnviar) {
      return;
    }
    this.enviando.set(true);
    this.error.set('');

    this.auth.registrar({
      username: this.username.trim(),
      contrasena: this.contrasena,
      email: this.email.trim(),
      fechaNacimiento: aFechaHora(this.fechaNacimiento),
    }).subscribe({
      next: () => this.completarPerfil(),
      error: (err: HttpErrorResponse) => {
        this.enviando.set(false);
        this.error.set(textoError(err, 'No se ha podido crear la cuenta.'));
      },
    });
  }

  private completarPerfil() {
    const [nombre, apellido1, ...resto] = this.nombre.trim().split(/\s+/);
    const datos: ActualizarMiPerfilRequest = {
      nombre,
      apellido1: apellido1 || undefined,
      apellido2: resto.join(' ') || undefined,
      ciudad: this.ciudad.trim() || undefined,
      tallaCamiseta: this.talla || undefined,
      estilosIds: this.estilosElegidos.length ? this.estilosElegidos : undefined,
    };
    this.perfiles.actualizarMiPerfil(datos)
      .pipe(finalize(() => {
        this.enviando.set(false);
        this.nav.navigateRoot('/app/inicio');
      }))
      .subscribe({
        error: (err: HttpErrorResponse) =>
          this.aviso.mostrar(textoError(err, 'Cuenta creada, pero no se pudo guardar tu perfil. Edítalo desde Perfil.'), 'warning'),
      });
  }
}
