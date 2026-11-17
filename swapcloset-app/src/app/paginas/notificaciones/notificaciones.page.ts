import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton, IonContent, IonSegment,
         IonSegmentButton, IonLabel, IonList, IonItem, IonIcon, IonNote, IonRouterLink } from '@ionic/angular';
import { NOTIFICACIONES } from '../../datos/notificaciones';
import { Notificacion } from '../../modelos/notificacion';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';
import { CuandoPipe } from '../../pipes/cuando.pipe';

@Component({
  selector: 'app-notificaciones',
  changeDetection: ChangeDetectionStrategy.Eager,   // las plantillas usan getters y datos compartidos
  templateUrl: './notificaciones.page.html',
  styleUrls: ['./notificaciones.page.scss'],
  imports: [FormsModule, RouterLink, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton,
            IonContent, IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonIcon, IonNote,
            IonRouterLink, EstadoVacioComponent, CuandoPipe],
})
export class NotificacionesPage {
  filtro = 'todas';
  notificaciones = NOTIFICACIONES;

  get visibles(): Notificacion[] {
    const lista = this.filtro === 'todas' ? this.notificaciones : this.notificaciones.filter(n => !n.leida);
    return [...lista].sort((a, b) => b.fecha.localeCompare(a.fecha));
  }

  /** Las de hoy y las anteriores, para pintarlas en dos grupos. */
  get hoy(): Notificacion[] {
    const hoy = new Date().toDateString();
    return this.visibles.filter(n => new Date(n.fecha).toDateString() === hoy);
  }
  get anteriores(): Notificacion[] {
    const hoy = new Date().toDateString();
    return this.visibles.filter(n => new Date(n.fecha).toDateString() !== hoy);
  }

  get grupos(): { titulo: string; lista: Notificacion[] }[] {
    return [
      { titulo: 'Hoy', lista: this.hoy },
      { titulo: 'Anteriores', lista: this.anteriores },
    ].filter(g => g.lista.length > 0);
  }

  get hayNoLeidas(): boolean {
    return this.notificaciones.some(n => !n.leida);
  }

  marcarTodas() {
    this.notificaciones.forEach(n => (n.leida = true));
  }

  abrir(n: Notificacion) {
    n.leida = true;
  }
}
