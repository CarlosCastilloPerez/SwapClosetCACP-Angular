import { Routes } from '@angular/router';
import { authGuard, invitadoGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'bienvenida', pathMatch: 'full' },

  // ── Fuera del menú (antes de entrar) ─────────────────────────
  { path: 'bienvenida', canActivate: [invitadoGuard],
    loadComponent: () => import('./paginas/bienvenida/bienvenida.page').then(m => m.BienvenidaPage) },
  { path: 'login', canActivate: [invitadoGuard],
    loadComponent: () => import('./paginas/login/login.page').then(m => m.LoginPage) },
  { path: 'registro', canActivate: [invitadoGuard],
    loadComponent: () => import('./paginas/registro/registro.page').then(m => m.RegistroPage) },

  // ── Dentro del menú ──────────────────────────────────────────
  { path: 'app', canActivate: [authGuard],
    loadComponent: () => import('./paginas/tabs/tabs.page').then(m => m.TabsPage),
    children: [
      // Pestaña Inicio
      { path: 'inicio',
        loadComponent: () => import('./paginas/inicio/inicio.page').then(m => m.InicioPage) },
      { path: 'inicio/:id',
        loadComponent: () => import('./paginas/prenda-detalle/prenda-detalle.page').then(m => m.PrendaDetallePage) },
      { path: 'inicio/:id/solicitar',
        loadComponent: () => import('./paginas/solicitar/solicitar.page').then(m => m.SolicitarPage) },
      { path: 'inicio/:id/enviada',
        loadComponent: () => import('./paginas/solicitud-enviada/solicitud-enviada.page').then(m => m.SolicitudEnviadaPage) },

      // Pestaña Búsqueda
      { path: 'busqueda',
        loadComponent: () => import('./paginas/busqueda/busqueda.page').then(m => m.BusquedaPage) },
      { path: 'busqueda/:id',
        loadComponent: () => import('./paginas/prenda-detalle/prenda-detalle.page').then(m => m.PrendaDetallePage) },

      // Botón central «+»
      { path: 'publicar',
        loadComponent: () => import('./paginas/publicar/publicar.page').then(m => m.PublicarPage) },

      // Pestaña Chat (cada conversación pertenece a una solicitud, como en la API)
      { path: 'chat',
        loadComponent: () => import('./paginas/chat/chat.page').then(m => m.ChatPage) },
      { path: 'chat/:id',
        loadComponent: () => import('./paginas/conversacion/conversacion.page').then(m => m.ConversacionPage) },
      { path: 'chat/:id/valorar',
        loadComponent: () => import('./paginas/valoracion/valoracion.page').then(m => m.ValoracionPage) },

      // Pestaña Perfil
      { path: 'perfil',
        loadComponent: () => import('./paginas/perfil/perfil.page').then(m => m.PerfilPage) },
      { path: 'perfil/editar',
        loadComponent: () => import('./paginas/perfil-editar/perfil-editar.page').then(m => m.PerfilEditarPage) },
      { path: 'perfil/solicitudes',
        loadComponent: () => import('./paginas/solicitudes/solicitudes.page').then(m => m.SolicitudesPage) },
      { path: 'perfil/prenda/:id',
        loadComponent: () => import('./paginas/prenda-detalle/prenda-detalle.page').then(m => m.PrendaDetallePage) },

      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    ],
  },

  // ── Pantalla completa, sin menú ──────────────────────────────
  { path: 'notificaciones', canActivate: [authGuard],
    loadComponent: () => import('./paginas/notificaciones/notificaciones.page').then(m => m.NotificacionesPage) },

  // ── Cualquier otra dirección: SIEMPRE LA ÚLTIMA ──────────────
  { path: '**',
    loadComponent: () => import('./paginas/no-encontrada/no-encontrada.page').then(m => m.NoEncontradaPage) },
];
