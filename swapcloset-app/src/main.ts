import { bootstrapApplication } from '@angular/platform-browser';
import { LOCALE_ID } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules,
         withComponentInputBinding } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { authInterceptor } from './app/interceptores/auth.interceptor';
import { errorInterceptor } from './app/interceptores/error.interceptor';

// Fechas en español («12 nov», «lunes»…) para el pipe date
registerLocaleData(localeEs);

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    { provide: LOCALE_ID, useValue: 'es' },
    provideIonicAngular({ mode: 'ios', backButtonText: '' }),   // mismo aspecto en todos los móviles; flecha sin texto, como en el Figma
    provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),   // HttpClient + token y errores comunes,
  ],
});
