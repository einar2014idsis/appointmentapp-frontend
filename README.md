# Appointment App | Frontend

Interfaz web para consultar y gestionar información de pacientes y productos, y consultar médicos. Está construida con Angular y consume servicios HTTP de un backend independiente.

## Funcionalidades

- Listado de pacientes con filtro, paginación y ordenamiento; creación, edición y eliminación.
- Catálogo de productos con filtro, paginación, ordenamiento y confirmación de eliminación; formularios de creación y edición.
- Consulta de médicos.
- Formularios de productos asociados a categorías, familias y laboratorios mediante servicios HTTP.
- Navegación por rutas y componentes de Angular Material.

Las rutas disponibles son `/patients`, `/patients/new`, `/patients/edit/:id`, `/medics`, `/products`, `/products/new` y `/products/edit/:id`. La aplicación redirige las rutas desconocidas a pacientes.

## Tecnologías y organización

Angular 20, TypeScript, Angular Material, RxJS y Angular Router. El proyecto utiliza Angular CLI; incluye Karma y Jasmine para pruebas.

- `src/app/pages/`: componentes de presentación y formularios.
- `src/app/services/`: llamadas HTTP para pacientes, médicos, productos, categorías, familias y laboratorios.
- `src/app/model/`: tipos de pacientes, médicos y productos.
- `src/app/app.routes.ts`: rutas de la interfaz.
- `src/environments/`: dirección del servicio backend.

## Instalación y ejecución

Necesitas Node.js y npm compatibles con Angular 20 y un backend accesible. En la raíz del proyecto:

```bash
npm ci
npm start
```

Abre la dirección que muestre Angular CLI. La configuración actual define `http://localhost:9090` como servidor y `http://localhost:9090/api` como URL base: revisa los archivos de `src/environments/` y las URL utilizadas por cada servicio para adaptarlas al backend. La interfaz necesita que sus rutas HTTP y las del servidor coincidan y que CORS permita el origen de desarrollo.

Para generar una compilación de producción ejecuta `npm run build`; para las pruebas configuradas, `npm test`.

## Alcance

Este repositorio contiene la interfaz; no incluye la base de datos ni implementa por sí mismo el servidor. Los controladores de la API deben ejecutarse por separado.
