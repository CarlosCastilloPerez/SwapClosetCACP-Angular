import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Mensaje } from '../modelos/mensaje';
import { Pagina } from '../modelos/pagina';
import { Bandeja, CrearSolicitudRequest, EstadoSolicitud, Solicitud } from '../modelos/solicitud';
import { CrearValoracionRequest } from '../modelos/valoracion';

@Injectable({ providedIn: 'root' })
export class SolicitudService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/solicitudes`;

  /** GET /solicitudes?bandeja=RECIBIDAS|ENVIADAS */
  listar(bandeja: Bandeja, estado?: EstadoSolicitud): Observable<Solicitud[]> {
    const params: Record<string, string> = { bandeja };
    if (estado) {
      params['estado'] = estado;
    }
    return this.http.get<Solicitud[]>(this.url, { params });
  }

  /** POST /solicitudes */
  crear(datos: CrearSolicitudRequest): Observable<Solicitud> {
    return this.http.post<Solicitud>(this.url, datos);
  }

  /** PATCH /solicitudes/{id}/estado */
  cambiarEstado(id: number, estado: EstadoSolicitud): Observable<Solicitud> {
    return this.http.patch<Solicitud>(`${this.url}/${id}/estado`, { estado });
  }

  /** GET /solicitudes/{id}/mensajes (del más antiguo al más reciente) */
  mensajes(id: number, size = 100): Observable<Pagina<Mensaje>> {
    return this.http.get<Pagina<Mensaje>>(`${this.url}/${id}/mensajes`, { params: { page: 0, size } });
  }

  /** POST /solicitudes/{id}/mensajes */
  enviarMensaje(id: number, contenido: string): Observable<Mensaje> {
    return this.http.post<Mensaje>(`${this.url}/${id}/mensajes`, { contenido });
  }

  /** POST /solicitudes/{id}/valoraciones */
  valorar(id: number, datos: CrearValoracionRequest) {
    return this.http.post<unknown>(`${this.url}/${id}/valoraciones`, datos);
  }
}
