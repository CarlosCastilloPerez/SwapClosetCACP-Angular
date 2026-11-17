import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput, IonInputPasswordToggle,
         IonButton, IonRouterLink } from '@ionic/angular';

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [FormsModule, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput,
            IonInputPasswordToggle, IonButton, IonRouterLink],
})
export class LoginPage {
  // Los mismos campos que LoginRequest del backend
  username = '';
  contrasena = '';
}
