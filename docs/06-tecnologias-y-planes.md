# Tecnologías en uso y planes contratados

> **Proyecto:** Sitio web de S.E. AGROFOT – Soluciones y Energías
> **Estado:** Vigente
> **Fecha:** 29 de noviembre de 2026
> **Sitio publicado:** https://project-solaris-rho.vercel.app
> **Relacionado:** [01 · Stack tecnológico](01-stack-tecnologico.md) (la decisión original) y [07 · Manual del panel administrativo](07-manual-panel-administrativo.md)

Este documento describe lo que **está funcionando hoy**: qué tecnologías usa el sitio, por qué se eligieron y en qué plan (tier) está cada servicio externo, con sus límites y costos. El documento 01 explica la decisión de arquitectura; este es la foto real del sistema.

---

## 1. Panorama general

```mermaid
flowchart LR
    V[Visitante] -->|HTTPS| VC[Vercel<br/>Next.js + Payload]
    A[Administrador] -->|/admin| VC
    VC --> DB[(Neon<br/>PostgreSQL)]
    VC --> BL[(Vercel Blob<br/>imágenes)]
    GH[GitHub<br/>rama dev] -->|cada push despliega| VC
```

- **Un solo proyecto** contiene el sitio público y el panel administrativo.
- El código vive en **GitHub** (`DevAndres3/project-solaris`). Cada `git push` a la rama `dev` publica una nueva versión en **Vercel** en unos dos minutos.
- Los datos del panel (usuarios, configuración de la empresa) se guardan en **Neon** (PostgreSQL) y las imágenes subidas, en **Vercel Blob**.

---

## 2. Tecnologías del código

### 2.1 Base de la aplicación

| Tecnología     | Versión       | Para qué se usa                                               | Por qué se eligió                                                                                                                   |
| -------------- | ------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Next.js**    | 16.4          | Framework del sitio: rutas, páginas, servidor y optimización. | Genera páginas estáticas muy rápidas (buen SEO y carga en móvil) y también tiene backend, así que no hace falta un servidor aparte. |
| **React**      | 19.2          | Librería para construir la interfaz por componentes.          | Es la base de Next.js y el ecosistema más grande de la web: fácil conseguir desarrolladores y componentes.                          |
| **TypeScript** | 5.7           | Lenguaje: JavaScript con tipos.                               | Detecta errores antes de publicar y hace el código más fácil de mantener a medida que crece (tienda, calculadora).                  |
| **Node.js**    | 22 o superior | Entorno donde corre el servidor.                              | Requisito de Next.js y Payload. Vercel lo administra en producción.                                                                 |
| **pnpm**       | 12            | Gestor de paquetes.                                           | Más rápido y usa menos disco que npm.                                                                                               |

### 2.2 Panel administrativo y datos

| Tecnología                          | Versión    | Para qué se usa                                                 | Por qué se eligió                                                                                                                                                                 |
| ----------------------------------- | ---------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Payload CMS**                     | 3.94       | Panel `/admin` para editar contenido, usuarios e imágenes.      | Se instala dentro del mismo proyecto Next.js (un solo despliegue), es gratuito y de código abierto, guarda los datos en nuestra propia base de datos y tiene el panel en español. |
| **PostgreSQL**                      | 18 (local) | Base de datos.                                                  | La base de datos relacional más confiable y extendida; soporta bien la futura tienda (pedidos, pagos).                                                                            |
| **Drizzle ORM**                     | interno    | Acceso a la base de datos.                                      | Lo usa Payload por dentro; genera las migraciones automáticamente.                                                                                                                |
| **Migraciones de Payload**          | —          | Crear y modificar las tablas en producción de forma controlada. | Cada cambio de estructura queda versionado en `src/migrations/` y se aplica solo en cada despliegue (`vercel-build`).                                                             |
| **embedded-postgres**               | 18.7       | PostgreSQL local para desarrollo (`pnpm db`).                   | Evita instalar Docker o PostgreSQL en el computador del desarrollador.                                                                                                            |
| **Sharp**                           | 0.35       | Procesamiento de imágenes subidas al panel.                     | Recomendado por Payload y Next.js; es el más rápido para redimensionar imágenes.                                                                                                  |
| **@payloadcms/storage-vercel-blob** | 3.94       | Guarda las imágenes del panel en Vercel Blob.                   | Vercel no conserva archivos en su disco: sin esto, las imágenes subidas se perderían en cada despliegue.                                                                          |

### 2.3 Interfaz y diseño

| Tecnología                | Versión | Para qué se usa                                                           | Por qué se eligió                                                                                                      |
| ------------------------- | ------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Tailwind CSS**          | 4.3     | Estilos del sitio.                                                        | Diseño consistente y rápido de construir; solo envía al navegador el CSS que se usa, lo que mantiene el sitio liviano. |
| **shadcn/ui**             | —       | Componentes base (botones y, más adelante, formularios, menús, diálogos). | El código de cada componente queda en el proyecto (`src/components/ui`), sin depender de un proveedor, y es accesible. |
| **Radix UI**              | 1.8     | Comportamiento accesible de los componentes.                              | Es la base de shadcn/ui: teclado, lectores de pantalla y foco resueltos.                                               |
| **Motion**                | 14      | Animaciones (aparición al hacer scroll, menú móvil, indicador del menú).  | Animaciones suaves que respetan la preferencia de "reducir movimiento" del usuario.                                    |
| **Lucide**                | 1.78    | Iconos.                                                                   | Gran catálogo, estilo uniforme y solo se cargan los iconos usados.                                                     |
| **Inter y Space Grotesk** | —       | Tipografías (texto y títulos).                                            | Se sirven desde el mismo sitio con `next/font`, sin pedir nada a Google en cada visita.                                |

### 2.4 Formularios y validación

| Tecnología          | Versión | Para qué se usa                                                             | Por qué se eligió                                                        |
| ------------------- | ------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Zod**             | 4.6     | Validar datos: variables de entorno hoy; formularios y calculadora después. | Una sola definición sirve para validar en el navegador y en el servidor. |
| **React Hook Form** | 7.92    | Formularios (diagnóstico, contacto, calculadora; aún no se usan).           | Formularios rápidos y con buena validación, integrados con Zod.          |

### 2.5 Calidad

| Tecnología     | Versión | Para qué se usa                                                  |
| -------------- | ------- | ---------------------------------------------------------------- |
| **ESLint**     | 9       | Detecta errores y malas prácticas en el código.                  |
| **Prettier**   | 3.4     | Da formato uniforme al código (y ordena las clases de Tailwind). |
| **Vitest**     | 4.0     | Pruebas unitarias y de integración.                              |
| **Playwright** | 1.63    | Pruebas de extremo a extremo en un navegador real.               |

> **Diferencia con el documento 01:** allí se planeó Next.js 15. Al instalar se usó la versión estable vigente, **Next.js 16**, que es compatible con Payload 3.94. Aún no se han integrado Resend (correo), PVGIS (calculadora) ni la pasarela de pagos: llegan en fases posteriores.

---

## 3. Servicios externos y planes (tiers)

Todos los servicios están hoy en su **plan gratuito**. El costo mensual actual es **$0**.

| Servicio        | Para qué                             | Plan actual                   | Cuenta / recurso                                                            |
| --------------- | ------------------------------------ | ----------------------------- | --------------------------------------------------------------------------- |
| **Vercel**      | Hosting del sitio y del panel        | **Hobby** (gratis)            | Equipo "Carlos' projects", usuario `devandres3`, proyecto `project-solaris` |
| **Neon**        | Base de datos PostgreSQL             | **Free** (gratis)             | Base de datos `agrofot-db`, región Washington D.C. (iad1)                   |
| **Vercel Blob** | Almacenamiento de imágenes del panel | Incluido en **Hobby**         | Store `project-solaris-blob`, acceso público                                |
| **GitHub**      | Repositorio del código               | **Free**, repositorio público | `DevAndres3/project-solaris`                                                |
| **Dominio**     | Dirección web                        | Subdominio gratuito de Vercel | `project-solaris-rho.vercel.app`                                            |

### 3.1 Vercel — plan Hobby

Límites mensuales que muestra el panel de Vercel para este equipo:

| Recurso                                              | Límite del plan Hobby                 |
| ---------------------------------------------------- | ------------------------------------- |
| Transferencia de datos (Fast Data Transfer)          | 100 GB                                |
| Transferencia desde el origen (Fast Origin Transfer) | 10 GB                                 |
| Almacenamiento de despliegues                        | 10 GB                                 |
| Proyectos en el equipo                               | Incluye este y `smart-volley-next-js` |

Para un sitio corporativo con este tráfico esperado, esos límites alcanzan con amplitud.

> ⚠️ **Importante: uso comercial.** Según los términos de Vercel, el plan **Hobby es para uso personal y no comercial**. El sitio de una empresa es uso comercial, así que **antes de anunciar el sitio públicamente** se recomienda pasar al plan **Pro** (cobro mensual por miembro del equipo; consultar el precio vigente en vercel.com/pricing). Pro además da compilaciones más rápidas, más límites, protección con contraseña de vistas previas y soporte.

### 3.2 Neon — plan Free

| Recurso            | Límite del plan Free             |
| ------------------ | -------------------------------- |
| Almacenamiento     | 1 GB por proyecto                |
| Tiempo de cómputo  | 100 CU-horas por proyecto al mes |
| Tamaño de cómputo  | Hasta 2 CU y 8 GB de RAM         |
| Tarjeta de crédito | No requerida                     |

- **1 GB** alcanza para miles de registros de contenido, kits, proyectos y leads. Las imágenes **no** ocupan este espacio (van a Vercel Blob).
- En el plan gratuito la base de datos **se suspende cuando no se usa** y despierta con la siguiente visita al panel o al API. Por eso la primera petición después de un rato puede tardar uno o dos segundos más. Las páginas públicas son estáticas y no se ven afectadas.
- Los despliegues de **vista previa** usan la **misma base de datos** que producción. Cuando haya más personas trabajando en el código conviene activar ramas de base de datos por vista previa (Neon lo permite).

### 3.3 Vercel Blob

Límites que muestra Vercel para el store `project-solaris-blob`:

| Recurso                         | Límite mensual |
| ------------------------------- | -------------- |
| Almacenamiento                  | 1 GB           |
| Operaciones simples (lecturas)  | 10.000         |
| Operaciones avanzadas (subidas) | 2.000          |
| Transferencia de datos          | 10 GB          |

- El store es **público**: cualquiera con la URL de una imagen puede verla. Es lo correcto para fotos del sitio, pero **no se deben subir documentos privados** (facturas de clientes, cédulas, contratos).

### 3.4 GitHub

- Repositorio **público**: cualquiera puede ver el código. Se revisó el historial y **no contiene contraseñas ni claves**; los secretos viven solo en Vercel y en el archivo local `.env` (excluido de git).
- Se puede volver privado en cualquier momento sin afectar el despliegue.

### 3.5 Variables de entorno en Vercel

| Variable                              | Origen                  | Para qué                                                                         |
| ------------------------------------- | ----------------------- | -------------------------------------------------------------------------------- |
| `DATABASE_URL` (y otras `DATABASE_*`) | Integración de Neon     | Conexión a la base de datos                                                      |
| `PAYLOAD_SECRET`                      | Creada a mano (secreta) | Firma las sesiones del panel. Si se cambia, todos deben volver a iniciar sesión. |
| `BLOB_READ_WRITE_TOKEN`               | Store de Vercel Blob    | Subir y borrar imágenes                                                          |
| `NEXT_PUBLIC_SITE_URL`                | Opcional                | URL del sitio; si no existe, se usa el dominio de Vercel                         |

---

## 4. Cuándo subir de plan

| Señal                                                         | Acción                                                                                                 |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Se va a anunciar el sitio o usar en campañas                  | Vercel **Pro** (uso comercial)                                                                         |
| Se conecta un dominio propio (ej. `seagrofot.com`)            | Comprar el dominio (~USD 10–20 al año) y conectarlo en _Settings → Domains_; funciona también en Hobby |
| La base de datos se acerca a 1 GB o el cómputo a 100 CU-horas | Neon **Launch**                                                                                        |
| Se activa la tienda en línea con pagos                        | Vercel Pro y Neon de pago: más disponibilidad y copias de seguridad con mayor retención                |
| Las imágenes superan 1 GB                                     | Revisar el uso de Blob; en Pro los límites son mayores                                                 |

El uso real se revisa en Vercel (_Usage_) y en Neon (sección _Storage → agrofot-db_).

---

## 5. Pendientes técnicos conocidos

- **Correo del panel:** no hay proveedor de correo configurado. La opción "¿Olvidaste tu contraseña?" del panel **no envía correos** todavía. Se resuelve integrando **Resend** (plan gratuito: 3.000 correos al mes).
- **Contenido desde el CMS:** el sitio público aún toma los textos de `src/content/empresa.ts`. Falta conectar las páginas al global _Empresa_ y crear las colecciones de Kits, Proyectos y Leads.
- **Rama de producción:** Vercel publica la rama `dev` porque es la única en GitHub. Cuando se suba `main`, se recomienda usarla como producción y dejar `dev` para vistas previas.
