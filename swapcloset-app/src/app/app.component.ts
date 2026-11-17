import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  add, addCircleOutline, arrowUp, cameraOutline, chatbubble, chatbubbleOutline, chatbubblesOutline, checkmark,
  checkmarkCircle, checkmarkDoneOutline, eye, eyeOff, heart, heartOutline, home, homeOutline,
  informationCircleOutline, locationOutline, logOutOutline, mailUnreadOutline, moonOutline, notificationsOutline,
  person, personOutline, search, searchOutline, send, shirtOutline, sparklesOutline, star, starOutline,
  swapHorizontalOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {
    // Todos los iconos de la app, registrados en un único sitio
    addIcons({
      add, addCircleOutline, arrowUp, cameraOutline, chatbubble, chatbubbleOutline, chatbubblesOutline, checkmark,
      checkmarkCircle, checkmarkDoneOutline, eye, eyeOff, heart, heartOutline, home, homeOutline,
      informationCircleOutline, locationOutline, logOutOutline, mailUnreadOutline, moonOutline, notificationsOutline,
      person, personOutline, search, searchOutline, send, shirtOutline, sparklesOutline, star, starOutline,
      swapHorizontalOutline,
    });
  }
}
