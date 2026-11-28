# Stack tecnológico: decisión y justificación

> **Proyecto:** Sitio web de soluciones de energía solar y fotovoltaica
> **Estado:** Aprobado
> **Fecha:** 24 de noviembre de 2026

---

## 1. Contexto

Queremos construir un sitio web corporativo para una empresa de soluciones de energía solar y fotovoltaica con estos objetivos:

1. **Presentar la empresa:** quiénes somos, servicios, proyectos realizados y contacto.
2. **Mostrar el catálogo** de productos y kits solares.
3. **Ofrecer una calculadora** para que el visitante estime su consumo, el sistema que necesita y su ahorro.
4. **Captar clientes potenciales (leads)** a partir de la calculadora y los formularios.
5. **A futuro, vender en línea** con una pasarela de pagos.

### Requisitos no funcionales

| Requisito                | Qué significa para nosotros                                                |
| ------------------------ | -------------------------------------------------------------------------- |
| **Diseño**               | Llamativo, innovador y minimalista.                                        |
| **Escalabilidad**        | Crecer de sitio informativo a tienda en línea sin reescribir la base.      |
| **Eficiencia**           | Carga rápida en móvil, buen puntaje en Core Web Vitals y SEO sólido.       |
| **Estabilidad**          | Tecnologías maduras, con soporte a largo plazo y una comunidad grande.     |
| **Autonomía del equipo** | Personas no técnicas pueden editar textos, productos y kits sin programar. |

---

## 2. Resumen del stack

| Capa                            | Tecnología elegida                                              |
| ------------------------------- | --------------------------------------------------------------- |
| Framework web                   | **Next.js 15** (App Router)                                     |
| Lenguaje                        | **TypeScript**                                                  |
| Estilos                         | **Tailwind CSS**                                                |
| Componentes de UI               | **shadcn/ui** (basado en Radix UI)                              |
| Animaciones                     | **Motion** (antes Framer Motion)                                |
| Gestor de contenido (CMS)       | **Payload CMS** (alternativa: Sanity)                           |
| Base de datos                   | **PostgreSQL** (en Neon o Supabase)                             |
| ORM / acceso a datos            | **Drizzle ORM** (alternativa: Prisma)                           |
| Formularios y validación        | **React Hook Form** + **Zod**                                   |
| Correo transaccional            | **Resend**                                                      |
| Datos solares de la calculadora | **API de PVGIS** (alternativa: NREL PVWatts)                    |
| Pasarela de pagos (futuro)      | Según el país: **Wompi / Mercado Pago / Stripe**                |
| Hosting y despliegue            | **Vercel**                                                      |
| Analítica                       | **Vercel Analytics** o **Plausible** (más GA4 si se hace pauta) |
| Pruebas                         | **Vitest** (unitarias) + **Playwright** (de extremo a extremo)  |

---

## 3. Justificación por capa

### 3.1 Framework: Next.js 15 (App Router)

**Qué es:** un framework basado en React que genera las páginas en el servidor y también incluye backend.

**Por qué lo elegimos:**

- **SEO:** las páginas llegan a Google ya renderizadas en HTML. Para una empresa que depende de que la encuentren al buscar "paneles solares en [ciudad]", esto es decisivo.
- **Rendimiento:** se puede elegir la estrategia de renderizado por página:
  - _Estático (SSG):_ Inicio, Nosotros y Soluciones. Carga casi instantánea desde la CDN.
  - _Regeneración incremental (ISR):_ catálogo y blog. Son páginas estáticas que se actualizan solas cuando el CMS cambia.
  - _Dinámico (SSR):_ carrito, checkout y área de cliente.
- **Backend integrado:** las _Route Handlers_ y _Server Actions_ permiten crear APIs para leads, cotizaciones y webhooks de pago sin montar un servidor aparte.
- **Optimización automática:** imágenes (`next/image`), fuentes (`next/font`) y división del código.
- **Estabilidad:** mantenido por Vercel y usado en producción por miles de empresas, con un ecosistema muy amplio.

**Alternativas descartadas:**

| Alternativa                  | Motivo del descarte                                                                                                                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WordPress + WooCommerce      | Rápido al principio, pero difícil de personalizar para un diseño innovador. Más plugins significa más superficie de ataque y menos rendimiento. La calculadora y la lógica a medida terminan siendo frágiles. |
| Astro                        | Excelente para sitios de contenido, pero menos apto cuando crecen las partes interactivas y transaccionales (calculadora avanzada, carrito, área de cliente).                                                 |
| React SPA (Vite)             | No tiene renderizado en servidor de serie: peor SEO y peor primera carga.                                                                                                                                     |
| Constructores (Wix, Webflow) | Dependencia del proveedor, poca flexibilidad para lógica propia y costos que crecen con el uso.                                                                                                               |

### 3.2 Lenguaje: TypeScript

- Detecta errores **antes** de llegar a producción. Es crítico en la calculadora, donde un error de unidades (W y kW, kWh al mes y al año) daría cifras incorrectas al cliente.
- Autocompletado y documentación viva del código: facilita incorporar a nuevos desarrolladores.
- Los tipos se comparten de punta a punta: CMS, base de datos, API e interfaz.

### 3.3 Estilos y UI: Tailwind CSS + shadcn/ui + Motion

- **Tailwind CSS:** un sistema de diseño basado en tokens de colores, espaciados y tipografía. Mantiene la consistencia visual del minimalismo y solo incluye en el CSS final las clases usadas, así que el archivo es muy ligero.
- **shadcn/ui:** componentes accesibles (modales, menús, pestañas, formularios) que se **copian al proyecto**. Son nuestros: los adaptamos sin depender de una librería cerrada.
- **Motion:** aporta lo llamativo e innovador con animaciones al hacer scroll, contadores de ahorro animados y transiciones entre secciones. Respeta `prefers-reduced-motion` para no afectar la accesibilidad.

**Principio de diseño:** minimalismo como base y animación como acento. Ningún efecto debe empeorar el rendimiento ni la legibilidad.

### 3.4 Gestor de contenido: Payload CMS

**Problema que resuelve:** el equipo comercial debe poder editar textos, productos, kits, precios, proyectos y artículos del blog **sin depender de un desarrollador**.

**Por qué Payload:**

- Se instala **dentro del mismo proyecto Next.js**: un solo repositorio y un solo despliegue.
- Es **código abierto y autoalojado**, sin cuota mensual por usuario ni límites de registros.
- Las colecciones (Productos, Kits, Proyectos, Testimonios, Preguntas frecuentes) se definen en TypeScript, así que el contenido queda tipado.
- Usa la **misma base de datos PostgreSQL** del resto del sistema.
- Incluye panel de administración, roles de usuario, borradores y vista previa.

**Alternativa válida: Sanity.** Está alojado por el proveedor, tiene un editor muy pulido y un plan gratuito generoso. Conviene si se prefiere no administrar el CMS, a cambio de depender de un servicio externo.

### 3.5 Base de datos: PostgreSQL + Drizzle ORM

- **PostgreSQL** es la base de datos relacional de código abierto más robusta y adoptada. Es apta para datos transaccionales como pedidos y pagos, donde la integridad es obligatoria.
- **Neon o Supabase** ofrecen PostgreSQL administrado, con copias de seguridad, escalado y plan gratuito para empezar.
- **Drizzle ORM:** consultas tipadas, migraciones versionadas en el repositorio y muy poco peso. Prisma es una alternativa igual de válida.

**Datos que guardará:** leads de la calculadora, solicitudes de cotización, contenido del CMS y, en la fase de pagos, clientes, pedidos y transacciones.

### 3.6 Formularios y correo: React Hook Form + Zod + Resend

- **React Hook Form:** formularios rápidos, sin renderizados innecesarios.
- **Zod:** el **mismo esquema de validación** se usa en el navegador y en el servidor. Así no se duplican reglas ni se confía ciegamente en lo que envía el cliente.
- **Resend:** envía la cotización al cliente y la notificación al equipo comercial, con plantillas hechas en React (React Email).

### 3.7 Calculadora solar

**Arquitectura:**

- La lógica de cálculo vive en un **módulo TypeScript puro**, separado de la interfaz. Es fácil de probar con tests y de reutilizar en la web, en un PDF de cotización o en una futura app.
- Los datos de **radiación solar real** según la ubicación se obtienen de la **API de PVGIS** (gratuita, de la Comisión Europea, con cobertura global), con NREL PVWatts como alternativa. Las respuestas se guardan en caché para no repetir consultas.

**Flujo:**

1. Entradas: consumo mensual (kWh) o valor de la factura, tarifa eléctrica, ubicación y tipo de instalación o techo.
2. Cálculo: potencia necesaria (kWp), número de paneles, área requerida, generación estimada, ahorro mensual y anual, retorno de la inversión y CO₂ evitado.
3. Resultado: resumen visual y recomendación del **kit** del catálogo que mejor se ajusta.
4. Conversión: botón "Solicitar cotización", que guarda el lead en la base de datos y lo notifica por correo.

### 3.8 Pasarela de pagos (fase futura)

Se elige según el país de operación:

| Mercado                         | Opción recomendada           |
| ------------------------------- | ---------------------------- |
| Colombia                        | Wompi, ePayco o Mercado Pago |
| México, Argentina, Chile, Perú  | Mercado Pago                 |
| España, EE. UU. o internacional | Stripe                       |

**Decisión de arquitectura desde hoy:** aunque los pagos llegarán después, el modelo de datos (`Producto`, `Kit`, `Pedido`, `Pago`) se diseña desde el inicio y la pasarela se integra detrás de una **interfaz propia**. Así se puede agregar o cambiar de proveedor sin rehacer el sistema. Los pagos se confirman **solo por webhooks verificados en el servidor**, nunca por lo que reporte el navegador.

### 3.9 Hosting y despliegue: Vercel

- Lo mantiene el mismo equipo que crea Next.js, así que la compatibilidad es total.
- **Despliegue automático** en cada `git push`, con **URL de vista previa** por cada rama para revisar cambios antes de publicarlos.
- **CDN global**, HTTPS y escalado automático sin administrar servidores.
- Plan gratuito para empezar y plan Pro cuando el tráfico lo justifique.

**Salida si hace falta:** Next.js también corre en un VPS propio, Railway, AWS o Docker. No hay dependencia irreversible del proveedor.

### 3.10 Calidad, analítica y pruebas

- **Vitest:** pruebas unitarias, con prioridad en la lógica de la calculadora.
- **Playwright:** pruebas de extremo a extremo de los flujos clave (calculadora, cotización y, más adelante, compra).
- **ESLint + Prettier:** estilo de código consistente.
- **Analítica:** Vercel Analytics o Plausible, que respetan la privacidad y no requieren banner de cookies. Se suma GA4 o Meta Pixel solo si se hacen campañas pagas.

---

## 4. Cómo responde el stack a los requisitos

| Requisito                          | Cómo se cumple                                                                                                                                                                               |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Escalable**                      | Next.js permite crecer de páginas estáticas a una tienda completa en el mismo proyecto. PostgreSQL y Vercel escalan con el tráfico. Los pagos se agregan detrás de una interfaz ya prevista. |
| **Eficiente**                      | Renderizado estático o ISR, CDN global, imágenes optimizadas y CSS mínimo con Tailwind.                                                                                                      |
| **Estable**                        | Tecnologías maduras y ampliamente adoptadas, TypeScript de punta a punta, pruebas automatizadas y vistas previas antes de publicar.                                                          |
| **Diseño llamativo y minimalista** | Tailwind para consistencia, shadcn/ui para componentes accesibles y Motion para animaciones con propósito.                                                                                   |
| **Autonomía del equipo**           | Payload CMS permite editar el contenido sin programar.                                                                                                                                       |

---

## 5. Hoja de ruta por fases

| Fase                           | Alcance                                                                  |
| ------------------------------ | ------------------------------------------------------------------------ |
| **1. Sitio corporativo**       | Inicio, Nosotros, Soluciones, Proyectos, Contacto, CMS y SEO base.       |
| **2. Catálogo**                | Productos y kits con fichas técnicas, filtros y comparación.             |
| **3. Calculadora**             | Estimación de consumo y ahorro, recomendación de kit y captura de leads. |
| **4. Contenido y crecimiento** | Blog, testimonios y analítica de conversión.                             |
| **5. Comercio electrónico**    | Carrito, checkout, pasarela de pagos, pedidos y área de cliente.         |

---

## 6. Decisiones pendientes

- [ ] **País o países de operación**, que definen la pasarela de pagos y la moneda.
- [ ] **CMS definitivo:** Payload (autoalojado) o Sanity (administrado).
- [ ] **Proveedor de PostgreSQL:** Neon o Supabase.
- [ ] **Dominio** y cuentas corporativas de correo.
- [ ] **Identidad visual:** logo, paleta de colores y tipografías.
