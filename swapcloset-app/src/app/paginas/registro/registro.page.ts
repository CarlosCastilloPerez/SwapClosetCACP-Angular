import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput, IonInputPasswordToggle,
         IonSelect, IonSelectOption, IonChip, IonButton, IonRouterLink, IonDatetime, IonDatetimeButton,
         IonModal } from '@ionic/angular';
import { ESTILOS, TALLAS_ROPA } from '../../datos/catalogo';

@Component({
  selector: 'app-registro',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  imports: [FormsModule, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput,
            IonInputPasswordToggle, IonSelect, IonSelectOption, IonChip, IonButton, IonRouterLink,
            IonDatetime, IonDatetimeButton, IonModal],
})
export class RegistroPage {
  estilos = ESTILOS;
  tallas = TALLAS_ROPA;

  // Lo que pide RegistroRequest (username, contrasena, email, fechaNacimiento) + datos del perfil del Figma
  nombre = '';
  username = '';
  email = '';
  contrasena = '';
  fechaNacimiento = '2006-01-01';
  talla = '';
  ciudad = '';
  estilosElegidos: number[] = [];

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
}
