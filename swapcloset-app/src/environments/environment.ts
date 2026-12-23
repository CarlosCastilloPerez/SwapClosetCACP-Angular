/**
 * Configuración de la app. La API de Spring Boot (proyecto SwapClosetCACP1) escucha en el puerto 8080.
 *
 * ¿Dónde se ejecuta la app?            apiUrl
 *   Navegador del PC (ng/ionic serve)  http://localhost:8080/api/v1
 *   Emulador de Android                http://10.0.2.2:8080/api/v1
 *   Móvil real en la misma wifi        http://<IP-de-tu-PC>:8080/api/v1   (y añade ese origen a CORS si hace falta)
 */
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api/v1',
};

/** Las fotos llegan como ruta relativa ('/api/v1/fotos/3'): se le pone delante el servidor de la API. */
export function urlFoto(ruta: string | undefined | null): string {
  if (!ruta) {
    return 'assets/fotos/sin-foto.svg';
  }
  if (/^https?:\/\//.test(ruta)) {
    return ruta;
  }
  return new URL(environment.apiUrl).origin + ruta;
}
