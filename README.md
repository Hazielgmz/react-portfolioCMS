# Portfolio CMS

Sistema de gestión de contenido (CMS) desarrollado con **React** para administrar de forma dinámica mi portafolio web. Lo creé con el objetivo de actualizar mi página con mayor facilidad y sin tener que modificar el código fuente, desacoplando el contenido de la interfaz pública y agilizando el mantenimiento del sitio.


## Arquitectura y funcionamiento

El proyecto funciona como un panel administrativo independiente que consume y actualiza la misma fuente de datos que mi portafolio web. De esta forma, cualquier cambio realizado desde el CMS se refleja automáticamente en producción sin requerir nuevos builds ni despliegues del frontend público.

- **Arquitectura basada en componentes:** Interfaz modular reutilizable (modales, formularios controlados, tarjetas y barra lateral de navegación).
- **Operaciones CRUD completas:** Comunicación asíncrona con el backend/base de datos para crear, leer, actualizar y eliminar registros de proyectos en tiempo real.
- **Formularios controlados y validación:** Manejo de estado local para edición y creación de entradas, controlando campos de texto, enlaces y listas dinámicas de herramientas/tecnologías.
- **Gestión de archivos multimedia:** Carga, previsualización instantánea, reemplazo y eliminación de imágenes asociadas a cada proyecto.



## Funcionalidades principales

- **Administración de proyectos:** Alta, edición y baja de proyectos con título, descripción, repositorio y link de preview.
- **Etiquetado de stack tecnológico:** Selección y asignación dinámica de herramientas por proyecto.
- **Interfaz en modo oscuro:** UI responsiva enfocada en claridad visual y rapidez de uso.

## Pantallas


<img width="1920" height="1080" alt="shot 1x" src="https://github.com/user-attachments/assets/12942f2f-ba8b-4538-9e3a-447a4aee94bc" />


## Estructura

```
src/
├─ app/            App y definición de rutas
├─ lib/            Cliente de Supabase y utilidades de Storage
├─ components/
│  ├─ layout/      AppLayout, Sidebar, iconos
│  └─ ui/          Componentes reutilizables (ImageUpload)
├─ features/
│  ├─ auth/        Sesión, login y ruta protegida
│  ├─ about/       Sección "Sobre mí"
│  └─ resources/   CRUD genérico (config, servicio, tabla, formulario)
└─ styles/         base, layout y componentes
```


