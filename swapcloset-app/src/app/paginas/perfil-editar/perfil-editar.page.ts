import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavController, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton, IonContent,
         IonInput, IonTextarea, IonSelect, IonSelectOption, IonChip, ToastController } from '@ionic/angular';
import { MI_PERFIL_ID, buscarPerfil } from '../../datos/perfiles';
import { ESTILOS, TALLAS_ROPA, TALLAS_CALZADO } from '../../datos/catalogo';
import { AvatarComponent } from '../../componentes/avatar/avatar.component';

/** Editar mi perfil (ActualizarMiPerfilRequest → PUT /api/v1/usuarios/me). */
@Component({
  selector: 'app-perfil-editar',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './perfil-editar.page.html',
  styleUrls: ['./perfil-editar.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton, IonContent,
            IonInput, IonTextarea, IonSelect, IonSelectOption, IonChip, AvatarComponent],
})
export class PerfilEditarPage {
  private nav = inject(NavController);
  private toast = inject(ToastController);

  perfil = buscarPerfil(MI_PERFIL_ID)!;
  estilos = ESTILOS;
  tallasRopa = TALLAS_ROPA;
  tallasPantalon = ['36', '38', '40', '42', '44', '46', '48'];
  tallasCalzado = TALLAS_CALZADO;

  // Trabajamos sobre una copia: si sale sin guardar, no cambia nada
  nombre = this.perfil.nombre;
  apellido1 = this.perfil.apellido1;
  apellido2 = this.perfil.apellido2 ?? '';
  biografia = this.perfil.biografia ?? '';
  ciudad = this.perfil.ciudad;
  tallaCamiseta = this.perfil.tallaCamiseta ?? '';
  tallaPantalon = this.perfil.tallaPantalon ?? '';
  tallaZapatos = this.perfil.tallaZapatos ?? '';
  estilosElegidos: string[] = [...this.perfil.estilos];

  get puedeGuardar(): boolean {
    return this.nombre.trim() !== '' && this.apellido1.trim() !== '';
  }

  cambiarEstilo(nombre: string) {
    if (this.estilosElegidos.includes(nombre)) {
      this.estilosElegidos = this.estilosElegidos.filter(e => e !== nombre);
    } else if (this.estilosElegidos.length < 5) {          // máximo 5, como valida el backend
      this.estilosElegidos = [...this.estilosElegidos, nombre];
    }
  }

  async guardar() {
    if (!this.puedeGuardar) {
      return;
    }
    Object.assign(this.perfil, {
      nombre: this.nombre.trim(),
      apellido1: this.apellido1.trim(),
      apellido2: this.apellido2.trim(),
      biografia: this.biografia.trim(),
      ciudad: this.ciudad.trim(),
      tallaCamiseta: this.tallaCamiseta,
      tallaPantalon: this.tallaPantalon,
      tallaZapatos: this.tallaZapatos,
      estilos: this.estilosElegidos,
    });

    const aviso = await this.toast.create({
      message: 'Perfil actualizado', duration: 1800, position: 'top', color: 'primary', icon: 'checkmark-circle',
    });
    await aviso.present();
    this.nav.navigateBack('/app/perfil');
  }
}
