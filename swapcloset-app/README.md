# SwapCloset · App (Angular + Ionic)

> Renueva tu estilo, comparte tu armario.

App móvil para **intercambiar y prestar ropa** entre personas de la misma zona. Esta es la
**Entrega 1 (maqueta)**: todas las pantallas del Figma funcionando con **datos de prueba**,
sin conectar todavía con la API de Spring Boot (`SwapClosetCACP1`). Aun así, los modelos y
los datos imitan exactamente los DTO del backend, así que en la Entrega 2 solo habrá que
cambiar los datos falsos por llamadas HTTP.

Stack: **Angular (standalone) + Ionic + Capacitor**, siguiendo el manual de AquaPedia
(`@if`/`@for`/`@switch`, `input()`, nada de `NgModule` ni `*ngIf`).

---

## 1. Cómo ponerla en marcha

El proyecto viene **completo** (package.json, angular.json, Capacitor…). Solo necesitas
**Node.js 22 o superior** (Angular 22 ya no admite Node 20).

```bash
cd swapcloset-app
npm install
ionic serve          # o:  npm start   (abre en localhost:4200)
```

Con `ionic serve` se abre en `localhost:8100`. Pulsa `F12` → `Ctrl + Shift + M` y elige un móvil.

### Versiones

| Pieza | Versión |
|---|---|
| Angular | 22 (standalone, zoneless) |
| Ionic | 9 (componentes desde `@ionic/angular`) |
| Capacitor | 8 |
| TypeScript | 6.0 (la que exige Angular 22) |

> **Angular 22 y OnPush.** Desde Angular 22 los componentes son `OnPush` por defecto. Como esta
> maqueta usa propiedades normales y getters (igual que el manual), todos los componentes llevan
> `changeDetection: ChangeDetectionStrategy.Eager`, que es el comportamiento de siempre. Cuando en la
> Entrega 2 paséis los datos a *signals* se puede quitar.

### Llevarla al móvil (Android)

```bash
npx cap add android      # solo la primera vez
npm run android          # compila, sincroniza y abre Android Studio
```

## 2. Pantallas (todas las del Figma)

| Pantalla | Ruta | Menú |
|---|---|---|
| Bienvenida | `/bienvenida` | No |
| Iniciar sesión | `/login` | No |
| Crear cuenta | `/registro` | No |
| Inicio (rejilla + filtros por categoría) | `/app/inicio` | Sí |
| Ficha de prenda | `/app/inicio/:id` (también `/app/busqueda/:id` y `/app/perfil/prenda/:id`) | Sí |
| Detalles Intercambio / Préstamo | `/app/inicio/:id/solicitar` | Sí |
| Solicitud enviada | `/app/inicio/:id/enviada` | Sí |
| Búsqueda (buscador + filtros) | `/app/busqueda` | Sí |
| Publicar prenda (+ fototeca) | `/app/publicar` | Sí (botón central «+») |
| Mensajes | `/app/chat` | Sí |
| Conversación (Aceptar / Rechazar) | `/app/chat/:id` | Sí |
| Valoración | `/app/chat/:id/valorar` | Sí |
| Perfil | `/app/perfil` | Sí |
| Editar perfil | `/app/perfil/editar` | Sí |
| Solicitudes (recibidas / enviadas) | `/app/perfil/solicitudes` | Sí |
| Notificaciones | `/notificaciones` | No (pantalla completa) |
| 404 | `**` | No |

### Árbol de rutas

```
/
├── bienvenida
├── login
├── registro
├── app  (TabsPage: Inicio · Búsqueda · + · Chat · Perfil)
│   ├── inicio
│   │   ├── :id
│   │   ├── :id/solicitar
│   │   └── :id/enviada
│   ├── busqueda
│   │   └── :id
│   ├── publicar
│   ├── chat
│   │   ├── :id
│   │   └── :id/valorar
│   └── perfil
│       ├── editar
│       ├── solicitudes
│       └── prenda/:id
├── notificaciones
└── **  (404)
```

---

## 3. Estructura de carpetas

```
src/
├── app/
│   ├── app.component.ts        ← registro de TODOS los iconos (addIcons)
│   ├── app.routes.ts           ← mapa de la app
│   ├── modelos/                ← interfaces (= DTO del backend)
│   ├── datos/                  ← datos de maqueta + funciones de búsqueda
│   ├── componentes/            ← 7 componentes reutilizables
│   ├── pipes/cuando.pipe.ts    ← «12:30», «Ayer», «3 d»…
├── environments/environment.ts ← URL de la API (para la Entrega 2)
│   └── paginas/                ← 18 páginas
├── assets/fotos/               ← fotos de prendas (.jpg) y perfiles/ (avatares)
├── theme/variables.scss        ← paleta y modo oscuro
├── global.scss                 ← fuentes y estilos comunes
└── main.ts                     ← modo iOS, español, withComponentInputBinding
```

### Componentes propios

| Componente | Entradas | Dónde se usa |
|---|---|---|
| `app-tarjeta-prenda` | `prenda` (required), `seccion` | Inicio, Búsqueda, Perfil |
| `app-chip-oferta` | `tipo` (required) · usa `@switch` | Tarjetas, ficha, solicitar, chat |
| `app-chip-estado` | `estado` (required) · usa `@switch` | Conversación, Solicitudes |
| `app-avatar` | `perfil`, `tamano`, `borde` | En toda la app (iniciales si no hay foto) |
| `app-estado-vacio` | `icono`, `titulo` (required), `texto` · **con `ng-content`** | Todas las listas |
| `app-selector-estrellas` | `valor` (`model()`, admite `[(valor)]`), `tamano`, `soloLectura` | Valoración |
| `app-caja-fotos` | `foto`, `texto` | Publicar prenda |

---

## 4. Identidad visual

| Token | Color | Uso |
|---|---|---|
| primary · Menta | `#14B8A6` | Botones, marca, pestaña activa, «+» |
| secondary | `#0F766E` | Texto sobre menta claro |
| tertiary · Rosa | `#DB2777` | Chips «Préstamo» |
| success | `#22C55E` | «Aceptar» |
| danger | `#EF4444` | Corazón, no leído, «Rechazar» |
| warning | `#EAB308` | Estrellas, «Vintage» |
| fondo | `#F8F7F3` | Crema suave (no blanco puro) |
| texto | `#1F2A37` | Casi negro azulado |

**Tipografías:** *Outfit* (títulos y marca) + *DM Sans* (textos).
**Modo oscuro:** interruptor en Perfil → Preferencias (`.ion-palette-dark`).

---

## 5. Requisitos de la entrega (manual)

- [x] Proyecto Ionic + Angular standalone (estructura y configuración del CLI de Ionic).
- [x] Login fuera del menú; entrar y salir con `routerDirection="root"`.
- [x] Menú inferior personalizado (5 pestañas, botón central redondo, icono relleno en la activa, globo de no leídos).
- [x] Páginas de detalle con `:id` (prenda, conversación, solicitud).
- [x] Pantalla completa sin menú (Notificaciones) y página 404.
- [x] Modelos (`interface`) y datos de maqueta en carpetas propias.
- [x] 7 componentes propios con `input()`; `estado-vacio` con `ng-content`.
- [x] `@for`, `@if` y `@switch`.
- [x] Lista, tarjeta, chip, segmento, buscador, formulario con 6 tipos de campo (input, select, segment, textarea, datetime, toggle), modal (Fototeca y calendarios), botón flotante (volver arriba en Inicio).
- [x] Tema propio, dos tipografías, componentes Ionic modificados, modo oscuro.
- [x] Estados vacíos en todas las listas.
- [x] Fotos reales de prendas y perfiles (falta apuntar su origen y cambiar las 2 con marca de agua → ver `CREDITOS.md`).
- [ ] Capturas, vídeo y prueba en Android (`npx cap add android`).

---

## 6. Decisiones respecto al Figma (para que encaje con el backend)

- **Venta** no existe en el backend (solo `permitePrestamo` / `permiteIntercambio`), así que el
  tipo de una prenda es *Intercambio*, *Préstamo* o *Ambos*.
- **Detalles Intercambio**: en vez de describir una prenda nueva, eliges una de **tus prendas
  publicadas** (es lo que espera la API: `prendaOfrecidaId`). Hay un enlace para publicar una
  nueva si no tienes ninguna.
- **Login** con nombre de usuario (`LoginRequest.username`). **Registro** pide además usuario y
  fecha de nacimiento (`RegistroRequest`, mínimo 16 años); «Sexo» se ha cambiado por la fecha.
- **Chat**: cada conversación pertenece a una solicitud (`/solicitudes/{id}/mensajes`). Solo se
  puede escribir con la solicitud PENDIENTE o ACEPTADA, como valida el backend.
- **Valorar** solo se puede cuando la solicitud está FINALIZADA (regla del backend). Por eso la
  pantalla «Solicitud enviada» lleva a la conversación en lugar de a «Dejar valoración».
- Con «Aceptar» / «Rechazar» / «Finalizar» el estado cambia en la maqueta (en la Entrega 2 será
  `PATCH /api/v1/solicitudes/{id}/estado`).

## 7. Qué cambiará en la Entrega 2

Cada sitio donde se toca un dato tiene un comentario `// En la Entrega 2: …` con el endpoint
exacto de la API. La idea es crear un servicio por recurso (`PrendasService`,
`SolicitudesService`…) que use `HttpClient` y signals, y sustituir los imports de `datos/`.
