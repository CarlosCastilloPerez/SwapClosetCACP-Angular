import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavController, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton, IonContent,
  IonInput, IonTextarea, IonSelect, IonSelectOption, IonChip, IonSpinner } from '@ionic/angular';
import { catchError, forkJoin, of } from 'rxjs';
import { Estilo } from '../../modelos/catalogo';
import { TALLAS_CALZADO, TALLAS_PANTALON, TALLAS_ROPA } from '../../modelos/constantes';
import { PerfilPublico } from '../../modelos/perfil';
import { AuthService } from '../../servicios/auth.service';
import { AvisoService } from '../../servicios/aviso.service';
import { CatalogoService } from '../../servicios/catalogo.service';
import { PerfilService } from '../../servicios/perfil.service';
import { personaDePerfil } from '../../util/personas';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';

/** Editar mi perfil (ActualizarMiPerfilRequest → PUT /api/v1/usuarios/me). */
@Component({
  selector: 'app-perfil-editar',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './perfil-editar.page.html',
  styleUrls: ['./perfil-editar.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton, IonContent,
    IonInput, IonTextarea, IonSelect, IonSelectOption, IonChip, IonSpinner, AvatarComponent],
})
export class PerfilEditarPage {
  private nav = inject(NavController);
  private perfiles = inject(PerfilService);
  private aviso = inject(AvisoService);
  private auth = inject(AuthService);

  cargando = signal(true);
  guardando = signal(false);
  perfil = signal<PerfilPublico | undefined>(undefined);
  persona = computed(() => personaDePerfil(this.perfil()));

  estilos = signal<Estilo[]>([]);
  tallasRopa = TALLAS_ROPA;
  tallasPantalon = TALLAS_PANTALON;
  tallasCalzado = TALLAS_CALZADO;

  // Trabajamos sobre copias: si sale sin guardar, no cambia nada
  nombre = '';
  apellido1 = '';
  apellido2 = '';
  biografia = '';
  ciudad = '';
  tallaCamiseta = '';
  tallaPantalon = '';
  tallaZapatos = '';
  estilosElegidos: number[] = [];

  constructor() {
    forkJoin({
      perfil: this.perfiles.porUsuario(this.auth.miUsuarioId()),
      estilos: inject(CatalogoService).estilos$.pipe(catchError(() => of([] as Estilo[]))),
    }).subscribe({
      next: ({ perfil, estilos }) => {
        this.nombre = perfil.nombre ?? '';
        this.apellido1 = perfil.apellido1 ?? '';
        this.apellido2 = perfil.apellido2 ?? '';
        this.biografia = perfil.biografia ?? '';
        this.ciudad = perfil.ciudad ?? '';
        this.tallaCamiseta = perfil.tallaCamiseta ?? '';
        this.tallaPantalon = perfil.tallaPantalon ?? '';
        this.tallaZapatos = perfil.tallaZapatos ?? '';
        // El perfil trae los NOMBRES de los estilos; la API pide los IDS
        this.estilosElegidos = estilos.filter(e => perfil.estilos.includes(e.nombre)).map(e => e.id);
        this.estilos.set(estilos);
        this.perfil.set(perfil);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  get puedeGuardar(): boolean {
    return this.nombre.trim() !== '' && this.apellido1.trim() !== '' && !this.guardando();
  }

  cambiarEstilo(id: number) {
    if (this.estilosElegidos.includes(id)) {
      this.estilosElegidos = this.estilosElegidos.filter(e => e !== id);
    } else if (this.estilosElegidos.length < 5) {          // máximo 5, como valida el backend
      this.estilosElegidos = [...this.estilosElegidos, id];
    }
  }

  guardar() {
    if (!this.puedeGuardar) {
      return;
    }
    this.guardando.set(true);
    this.perfiles.actualizarMiPerfil({
      nombre: this.nombre.trim(),
      apellido1: this.apellido1.trim(),
      apellido2: this.apellido2.trim(),
      biografia: this.biografia.trim(),
      ciudad: this.ciudad.trim(),
      // Las tallas vacías no pasan la validación de la API: solo se mandan las elegidas
      tallaCamiseta: this.tallaCamiseta || undefined,
      tallaPantalon: this.tallaPantalon || undefined,
      tallaZapatos: this.tallaZapatos || undefined,
      estilosIds: this.estilosElegidos.length ? this.estilosElegidos : undefined,
    }).subscribe({
      next: () => {
        this.guardando.set(false);
        this.aviso.mostrar('Perfil actualizado');
        this.nav.navigateBack('/app/perfil');
      },
      error: (err: HttpErrorResponse) => {
        this.guardando.set(false);
        this.aviso.error(err, 'No se ha podido guardar el perfil.');   // 400: tallas o estilos no válidos
      },
    });
  }
}
