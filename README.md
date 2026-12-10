# Portfolio CMS

Panel de administración para editar los datos de mi portfolio ([hazielgmz.vercel.app](https://hazielgmz.vercel.app)). Con React y Supabase.

## Stack

- React 19 + TypeScript + Vite
- React Router (rutas protegidas)
- Supabase: autenticación, base de datos (Postgres) y Storage

## Cómo funciona

1. **Login:** el acceso es con correo y contraseña de **Supabase Auth**. Sin sesión, todas las rutas redirigen a `/login`.
2. **Secciones:** cada una lee y escribe directamente en Supabase desde el navegador.

   | Sección | Tabla | Notas |
   | --- | --- | --- |
   | Sobre mí | `about_me` | Una sola fila; la foto se sube al bucket de Storage |
   | Proyectos | `projects` | Relación con herramientas (`project_tool`) |
   | Certificados | `certificates` | Relación con herramientas (`certificate_tool`) |
   | Herramientas | `tools` | |
   | Experiencia | `careers` | |

3. **Visibilidad:** proyectos, certificados, herramientas y experiencia tienen un interruptor `visible`. El portfolio público solo debe mostrar lo que esté activo.
4. **Foto de perfil:** al subirla se guarda en el bucket de Storage y en `about_me.profile_image` queda la URL pública. Al guardar, se borra la foto anterior del bucket.

## Requisitos de Supabase

- Un usuario creado en **Authentication → Users**. Conviene desactivar el registro público.
- Políticas RLS que permitan leer y escribir a `authenticated` en las tablas anteriores.
- Un bucket público para la foto de perfil (por defecto `profile photo`), con políticas de `INSERT` y `DELETE` para `authenticated`.

## Configuración

```bash
pnpm install
cp .env.example .env   # y rellena los valores
pnpm dev
```

Variables de entorno (`.env`, ignorado por git):

| Variable | Descripción |
| --- | --- |
| `VITE_SUPABASE_URL` | URL del proyecto de Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clave `anon` (pública; la seguridad la dan las políticas RLS) |
| `VITE_PROFILE_BUCKET` | Opcional. Nombre del bucket de la foto (por defecto `profile photo`) |

> Nunca pongas la clave `service_role` en este proyecto.

## Scripts

| Comando | Acción |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Comprobación de tipos y build de producción |
| `pnpm lint` | ESLint |
| `pnpm preview` | Previsualiza el build |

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

## Añadir o cambiar una sección

Proyectos, certificados, herramientas y experiencia comparten la misma página genérica. Para añadir un campo o una sección nueva, edita [`src/features/resources/config.ts`](src/features/resources/config.ts): define la tabla, los campos y, si aplica, la relación con herramientas. La ruta y el menú se generan solos.


