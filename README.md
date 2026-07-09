# RapidoCourier — Frontend

Panel web para la gestión de envíos de la empresa de courier RapidoCourier: registro y seguimiento de paquetes, clientes, categorías de embalaje y rastreo público por código.

Construido con **React 19 + Vite**, consume un backend propio (microservicios detrás de un API Gateway) vía **axios**, y usa **Tailwind CSS v4** para los estilos.

## Stack

- **Vite** — bundler y servidor de desarrollo
- **React 19** — componentes funcionales + hooks
- **react-router v8** — enrutamiento (`createBrowserRouter`), rutas protegidas y dinámicas
- **axios** — cliente HTTP con interceptores (JWT automático, manejo de 401)
- **Context API** — estado global de autenticación (`AuthContext`)
- **Tailwind CSS v4** — estilos (`@tailwindcss/vite`, tokens de diseño en `@theme`)
- **Yarn** — gestor de paquetes

## Requisitos previos

- Node.js 18+
- Yarn
- El backend de RapidoCourier corriendo (API Gateway en `http://localhost:8080` por defecto)

## Instalación y arranque

```bash
yarn install
cp .env.example .env   # déjalo tal cual (vacío); ver la sección "Variables de entorno"
yarn dev                # http://localhost:5173
```

Otros scripts:

```bash
yarn build      # build de producción en dist/
yarn preview    # sirve el build de producción localmente
yarn lint       # ESLint
```

## Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_BASE_URL` | URL base del API Gateway del backend. **Se deja vacía intencionalmente** (no es un descuido): `vite.config.js` ya redirige `/api` hacia `http://localhost:8080` mediante proxy, y el API Gateway del backend **no tiene CORS configurado**. Si esta variable apuntara directo a `http://localhost:8080`, el navegador haría una petición cross-origin real desde `http://localhost:5173` y el Gateway la bloquearía por falta de cabeceras CORS. El proxy evita el problema porque, desde el punto de vista del navegador, la petición es same-origin. En producción, solo tendría sentido ponerle un valor si el backend estuviera desplegado públicamente **y** con CORS habilitado para el origen del frontend. |

Ver `.env.example` para la plantilla.

## Estructura del proyecto

```
src/
├── app/          # Páginas de ruta (una carpeta por vista: dashboard, paquetes, clientes, categorias, rastreo, auth)
├── features/     # Lógica de negocio por dominio: componentes + hooks específicos (paquetes, clientes, categorias, auth)
├── common/       # Compartido entre features: componentes de UI (Button, Modal, DataTable...), layouts, hooks genéricos
├── context/       # Estado global (AuthContext: sesión, rol, token)
├── services/      # Capa de acceso a la API (axios) por dominio
├── router/        # Definición de rutas y guards (PrivateRoute)
└── utils/         # Utilidades (decodificación de JWT, etc.)
```

## Autenticación y roles

El login devuelve un JWT (claim `rol`, no `role`) que se decodifica en el cliente y se persiste en `localStorage`. Roles soportados:

| Rol | Puede |
|---|---|
| `ROLE_ADMIN` | Todo, incluyendo eliminar registros |
| `ROLE_OPERADOR` | Crear/editar paquetes, clientes y categorías. No puede eliminar |
| `ROLE_CLIENTE` | Solo ver sus propios paquetes; el resto de vistas son de solo lectura |

Las rutas bajo `/app` requieren sesión iniciada (`PrivateRoute`); las acciones de creación/edición/eliminación dentro de cada página se restringen según el rol usando los helpers `isAdmin` / `isOperador` del `AuthContext`.

## Deploy

El backend (microservicios en Docker: API Gateway, Eureka, Config Server, servicios de auth/cliente/paquete, Postgres) corre **solo en local** y no está expuesto públicamente. El deploy del frontend sirve para demostrar el build de producción y la navegación de la UI; para probar funcionalidad real contra la API, el backend debe levantarse localmente (`docker compose up` en su repo) y el frontend debe apuntar a él.

### Vercel (recomendado)

1. Sube el repo a GitHub (ya lo está).
2. En [vercel.com](https://vercel.com) → **Add New Project** → importa el repo.
3. Framework preset: **Vite** (se detecta solo). Build command: `yarn build`. Output directory: `dist`.
4. En **Environment Variables** deja `VITE_API_BASE_URL` vacío (el backend no es público ni tiene CORS habilitado, así que apuntarlo a `localhost:8080` no funcionaría desde el sitio desplegado de todas formas). La app cargará y navegará, pero las peticiones a la API solo funcionan corriendo el proyecto en local.
5. Deploy. `vercel.json` ya incluye el rewrite necesario para que las rutas de `react-router` (ej. `/app/paquetes/:id`) no den 404 al recargar la página.

### Netlify (alternativa)

Mismo flujo desde [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**. `netlify.toml` ya define el build command, la carpeta `dist` y el redirect SPA.

### Rollback a solo-local

Si la evaluación requiere que el backend también esté accesible (no solo el frontend), la alternativa es hacer la demo completamente en local: `docker compose up` en el repo del backend + `yarn dev` aquí, sin depender del deploy. `vercel.json`/`netlify.toml` no afectan el entorno local, así que no hace falta revertir nada para volver a este modo.

## Rutas principales

| Ruta | Descripción |
|---|---|
| `/login`, `/register` | Autenticación (públicas) |
| `/rastreo` | Rastreo público de paquetes por código (pública) |
| `/app` | Dashboard con métricas y accesos rápidos |
| `/app/clientes` | Búsqueda y registro de clientes (validados por RENIEC) |
| `/app/paquetes` | Listado, filtros y registro de envíos |
| `/app/paquetes/:id` | Detalle de un envío y su línea de trazabilidad |
| `/app/categorias` | Gestión de categorías de embalaje |
