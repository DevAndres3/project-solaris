# Arquitectura del sistema

> **Proyecto:** Sitio web de S.E. AGROFOT – Soluciones y Energías
> **Estado:** Borrador
> **Fecha:** 24 de noviembre de 2026
> **Depende de:** [01 · Stack tecnológico](01-stack-tecnologico.md)

---

## 1. Visión general

La arquitectura es un **monolito modular**: una sola aplicación Next.js que contiene el sitio público, el panel de administración (Payload CMS) y el backend (API, Server Actions y webhooks), y que comparte una base de datos PostgreSQL.

**Por qué un monolito y no microservicios:**

- **Un solo repositorio, un solo despliegue, una sola base de datos:** menos costo, menos piezas que fallen y menos complejidad operativa.
- **Modular por dentro:** cada dominio (catálogo, calculadora, leads, pagos) vive en su propio módulo, con límites claros. Si algún día un módulo necesita escalar por separado, se puede extraer sin reescribir el resto.
- Es la opción recomendada para el tamaño y las fases previstas del proyecto.

```mermaid
flowchart LR
    U[Visitante / Cliente] -->|HTTPS| CDN[CDN de Vercel]
    E[Equipo de la empresa] -->|/admin| CDN

    subgraph APP[Aplicación Next.js]
        direction TB
        WEB[Sitio público<br/>páginas SSG / ISR / SSR]
        ADMIN[Panel Payload CMS]
        API[Server Actions<br/>y Route Handlers]
        DOM[Módulos de dominio<br/>catálogo · calculadora · leads · pagos]
        WEB --> DOM
        API --> DOM
        ADMIN --> DOM
    end

    CDN --> APP
    DOM --> DB[(PostgreSQL<br/>Neon / Supabase)]
    DOM --> MEDIA[(Almacenamiento de imágenes<br/>Vercel Blob / S3)]
    DOM --> PVGIS[API PVGIS<br/>radiación solar]
    DOM --> MAIL[Resend<br/>correo]
    DOM --> PAY[Pasarela de pagos<br/>fase 5]
    PAY -->|webhook firmado| API
```

---

## 2. Capas de la aplicación

| Capa                    | Responsabilidad                                                                          | Dónde vive                                 |
| ----------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------ |
| **Presentación**        | Páginas, componentes y estilos. No contiene reglas de negocio.                           | `src/app/(site)`, `src/components`         |
| **Entrada al servidor** | Server Actions y Route Handlers: reciben datos, los validan con Zod y llaman al dominio. | `src/app/api`, `actions.ts` de cada módulo |
| **Dominio**             | Reglas de negocio puras: cálculo solar, armado de cotizaciones, estados de un pedido.    | `src/modules/*/domain`                     |
| **Infraestructura**     | Acceso a la base de datos, CMS, correo, APIs externas y pasarela de pagos.               | `src/modules/*/infra`, `src/lib`           |

**Regla de dependencias:** la presentación depende del dominio, y el dominio **no** depende de la presentación ni de proveedores concretos. Por ejemplo, la calculadora no sabe que existe PVGIS: recibe los datos de radiación a través de una interfaz.

---

## 3. Estructura de carpetas

```text
paco/
├── docs/                          # Documentación del proyecto
├── public/                        # Archivos estáticos (favicon, robots, etc.)
├── src/
│   ├── app/
│   │   ├── (site)/                # Sitio público
│   │   │   ├── layout.tsx         # Header, footer, fuentes, analítica
│   │   │   ├── page.tsx           # Inicio
│   │   │   ├── nosotros/
│   │   │   ├── servicios/
│   │   │   │   └── [slug]/        # las 4 líneas de servicio
│   │   │   ├── sectores/
│   │   │   │   └── [slug]/        # agro y rural, industria, comercio y vivienda
│   │   │   ├── diagnostico/       # Formulario de solicitud de diagnóstico
│   │   │   ├── productos/
│   │   │   │   └── [slug]/
│   │   │   ├── kits/
│   │   │   │   └── [slug]/
│   │   │   ├── calculadora/
│   │   │   ├── proyectos/
│   │   │   │   └── [slug]/
│   │   │   ├── blog/
│   │   │   │   └── [slug]/
│   │   │   ├── contacto/
│   │   │   └── (tienda)/          # Fase 5: carrito, checkout, mi-cuenta
│   │   ├── (payload)/             # Panel de administración de Payload (/admin)
│   │   ├── api/
│   │   │   ├── revalidate/        # Revalidación ISR al publicar en el CMS
│   │   │   └── webhooks/
│   │   │       └── pagos/         # Fase 5: confirmación de pagos
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   │
│   ├── modules/                   # Módulos de dominio
│   │   ├── catalogo/
│   │   │   ├── domain/            # Tipos y reglas (precios, compatibilidad de kits)
│   │   │   ├── infra/             # Consultas al CMS / BD
│   │   │   └── components/        # Tarjetas, fichas técnicas, filtros
│   │   ├── calculadora/
│   │   │   ├── domain/            # Motor de cálculo (TypeScript puro + tests)
│   │   │   ├── infra/             # Cliente PVGIS + caché
│   │   │   ├── components/        # Formulario por pasos, resultados, gráficos
│   │   │   └── actions.ts         # Server Action: calcular y guardar el lead
│   │   ├── leads/
│   │   │   ├── domain/
│   │   │   ├── infra/
│   │   │   └── emails/            # Plantillas React Email
│   │   └── pagos/                 # Fase 5
│   │       ├── domain/            # Pedido, estados, totales
│   │       ├── infra/
│   │       │   ├── PaymentGateway.ts   # Interfaz común
│   │       │   ├── wompi.ts
│   │       │   ├── mercadopago.ts
│   │       │   └── stripe.ts
│   │       └── components/
│   │
│   ├── cms/                       # Configuración de Payload
│   │   ├── collections/           # Productos, Kits, Proyectos, Posts, Leads…
│   │   ├── globals/               # Datos de la empresa, navegación, footer
│   │   └── blocks/                # Bloques reutilizables para armar páginas
│   ├── components/
│   │   ├── ui/                    # Componentes de shadcn/ui
│   │   └── layout/                # Header, Footer, Section, Container
│   ├── lib/                       # Utilidades compartidas (env, formatos, SEO)
│   ├── styles/
│   └── payload.config.ts
│
├── tests/
│   └── e2e/                       # Pruebas Playwright
├── .env.example
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

**Convenciones:**

- Las carpetas de rutas (`app/`) quedan **delgadas**: importan de `modules/` y solo componen la página.
- Cada módulo expone lo que usa el resto desde un `index.ts`. Los demás módulos no importan sus archivos internos.
- Los tests unitarios viven junto al código que prueban (`*.test.ts`).

---

## 4. Estrategia de renderizado por página

| Página                                | Estrategia                               | Motivo                                                                           |
| ------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------- |
| Inicio, Nosotros, Servicios, Sectores | **SSG + revalidación por evento**        | Contenido que cambia poco y carga instantánea desde la CDN.                      |
| Productos, Kits, Proyectos, Blog      | **ISR + revalidación por evento**        | Se regenera solo la página editada cuando alguien publica en el CMS.             |
| Calculadora                           | **Página estática + componente cliente** | La página carga rápido; el cálculo se hace en el servidor con una Server Action. |
| Contacto                              | **Estática + Server Action**             | El formulario se envía al servidor y se valida con Zod.                          |
| Carrito, checkout, mi cuenta (fase 5) | **SSR dinámico**                         | Datos por usuario, sin caché compartida.                                         |
| `/admin`                              | **Dinámico (Payload)**                   | Panel de administración.                                                         |

**Revalidación por evento:** cada colección de Payload tiene un _hook_ `afterChange` que llama a `revalidateTag` o `revalidatePath`. Así, un cambio en el CMS aparece en el sitio en segundos, sin volver a desplegar.

---

## 5. Modelo de contenido y datos

Payload define las colecciones en TypeScript y las guarda en PostgreSQL (usa Drizzle internamente). Los datos del negocio, como leads y pedidos, también se modelan como colecciones de Payload, para tenerlos **visibles y gestionables desde el panel** sin construir un backoffice aparte. Las consultas complejas o los reportes usan Drizzle directamente.

### 5.1 Colecciones

| Colección              | Campos principales                                                                                                                                                                     | Fase |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| **Productos**          | nombre, slug, categoría (panel, inversor, batería, estructura…), marca, ficha técnica (potencia W, eficiencia, garantía, dimensiones), precio, imágenes, PDF del datasheet, activo     | 2    |
| **Kits**               | nombre, slug, tipo (on-grid, off-grid, híbrido), potencia kWp, productos incluidos con su cantidad, generación mensual de referencia, precio, imágenes                                 | 2    |
| **Líneas de servicio** | energía solar, motores y automatización, tableros eléctricos, servicios eléctricos industriales: propósito, lista de servicios, icono, imágenes, preguntas frecuentes                  | 1    |
| **Sectores**           | agropecuario y rural, empresas e industrias, comercio y vivienda: problemas típicos, servicios prioritarios, kits recomendados                                                         | 1    |
| **Proyectos**          | cliente (opcional), ubicación, potencia instalada, ahorro logrado, fotos, testimonio                                                                                                   | 1    |
| **Posts**              | título, slug, autor, contenido enriquecido, categorías, SEO                                                                                                                            | 4    |
| **Leads**              | nombre, correo, teléfono, ciudad, origen (calculadora o contacto), datos de entrada y resultado de la calculadora, kit sugerido, estado (nuevo, contactado, cotizado, ganado, perdido) | 3    |
| **Media**              | imágenes y documentos, con texto alternativo obligatorio                                                                                                                               | 1    |
| **Usuarios**           | administradores y editores, con roles                                                                                                                                                  | 1    |
| **Pedidos** (fase 5)   | cliente, items, subtotal, impuestos, envío o instalación, total, moneda, estado                                                                                                        | 5    |
| **Pagos** (fase 5)     | pedido, proveedor, referencia externa, monto, estado, payload del webhook                                                                                                              | 5    |

### 5.2 Globals (datos únicos)

- **Empresa:** razón social, NIT o identificación fiscal, teléfonos, WhatsApp, correo, dirección, horarios, redes sociales y certificaciones.
- **Navegación y footer.**
- **Parámetros de la calculadora:** tarifa eléctrica por defecto, potencia por panel, pérdidas del sistema, costo por kWp, factor de CO₂ y moneda. **El equipo los ajusta desde el panel sin tocar código.**

### 5.3 Relaciones

```mermaid
erDiagram
    PRODUCTO }o--o{ KIT : "compone (con cantidad)"
    KIT }o--o{ SECTOR : "recomendado en"
    LINEA_SERVICIO }o--o{ SECTOR : "prioritaria en"
    PROYECTO }o--|| LINEA_SERVICIO : "pertenece a"
    PROYECTO }o--|| SECTOR : "pertenece a"
    KIT ||--o{ LEAD : "sugerido a"
    LEAD ||--o| PEDIDO : "se convierte en"
    PEDIDO ||--|{ ITEM_PEDIDO : contiene
    ITEM_PEDIDO }o--|| KIT : "referencia"
    ITEM_PEDIDO }o--|| PRODUCTO : "referencia"
    PEDIDO ||--o{ PAGO : "registra"
```

---

## 6. Módulo de la calculadora

### 6.1 Flujo

```mermaid
sequenceDiagram
    actor V as Visitante
    participant UI as Formulario (cliente)
    participant SA as Server Action
    participant D as Motor de cálculo
    participant P as PVGIS (con caché)
    participant DB as PostgreSQL
    participant M as Resend

    V->>UI: Consumo o factura, ubicación, tipo de techo
    UI->>SA: Envía los datos
    SA->>SA: Valida con Zod
    SA->>P: Radiación según la ubicación
    P-->>SA: kWh/kWp por mes
    SA->>D: Calcula con los parámetros del CMS
    D-->>SA: kWp, paneles, ahorro, ROI, CO₂, kit sugerido
    SA-->>UI: Resultado
    V->>UI: "Quiero mi cotización" + datos de contacto
    UI->>SA: Envía el lead
    SA->>DB: Guarda el lead
    SA->>M: Correo al cliente y al equipo comercial
```

### 6.2 Motor de cálculo

- Son **funciones puras** en `modules/calculadora/domain`: reciben datos y devuelven resultados, sin red ni base de datos. Son 100 % testeables.
- Recibe los datos de radiación a través de una interfaz `IrradianceProvider`. Si PVGIS no responde, se usa un **valor de respaldo por región** guardado en el CMS, para que la calculadora nunca deje de funcionar.
- Las respuestas de PVGIS se guardan en caché por coordenadas redondeadas: la radiación de un lugar no cambia día a día.
- Cálculos base (a detallar en el documento de la calculadora):
  - `kWp necesarios = consumo anual kWh / (producción específica kWh/kWp·año × (1 − pérdidas))`
  - `paneles = ⌈kWp × 1000 / potencia por panel W⌉`
  - `ahorro anual = generación anual × tarifa`
  - `retorno simple (años) = inversión estimada / ahorro anual`

---

## 7. Módulo de pagos (fase 5)

Se diseña desde ahora para que agregarlo no obligue a cambiar el resto.

```ts
// src/modules/pagos/infra/PaymentGateway.ts
export interface PaymentGateway {
  createCheckout(order: Order): Promise<{ redirectUrl: string; externalId: string }>
  verifyWebhook(request: Request): Promise<PaymentEvent> // valida la firma
  refund?(payment: Payment, amount?: number): Promise<void>
}
```

**Reglas:**

1. El precio **siempre se recalcula en el servidor** a partir de la base de datos, nunca se toma del navegador.
2. Un pedido pasa a **pagado** solo cuando llega un **webhook con firma verificada**. La página de "gracias" no confirma nada por sí sola.
3. Los webhooks son **idempotentes**: si el mismo evento llega dos veces, el pago se registra una sola vez.
4. No se guardan datos de tarjeta: el checkout ocurre en la página o el widget del proveedor.

Estados del pedido: `pendiente → pagado → en preparación → instalado o entregado`, con salidas a `cancelado` o `reembolsado`.

---

## 8. Seguridad

| Área                    | Medida                                                                                                                                                           |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Entradas                | Validación con Zod en el servidor para todo formulario y API.                                                                                                    |
| Spam y bots             | Cloudflare Turnstile en formularios y calculadora, y límite de peticiones por IP.                                                                                |
| Panel de administración | Roles (admin, editor, comercial), contraseñas robustas y 2FA si está disponible.                                                                                 |
| Secretos                | Solo en variables de entorno de Vercel; nunca en el repositorio. Se documentan en `.env.example`.                                                                |
| Cabeceras               | CSP, HSTS, `X-Frame-Options` y `Referrer-Policy` configurados en `next.config.ts`.                                                                               |
| Datos personales        | Política de privacidad, consentimiento explícito en formularios y retención limitada de leads (por ejemplo, la Ley 1581 de habeas data si se opera en Colombia). |
| Dependencias            | Actualizaciones automáticas con Dependabot o Renovate.                                                                                                           |

---

## 9. Rendimiento, SEO y accesibilidad

- **Metas de Core Web Vitals:** LCP < 2,5 s, INP < 200 ms y CLS < 0,1 en móvil.
- Imágenes con `next/image` (AVIF o WebP, tamaños adaptativos y carga diferida).
- Fuentes con `next/font`, autoalojadas y sin saltos de diseño.
- JavaScript en el cliente solo donde hace falta (calculadora, carrito, animaciones). El resto son Server Components.
- **SEO:** metadatos por página desde el CMS, `sitemap.xml` y `robots.txt` generados, URLs canónicas, Open Graph, y datos estructurados JSON-LD (`LocalBusiness`, `Product`, `FAQPage`, `Article`).
- **Accesibilidad (WCAG 2.2 AA):** contraste adecuado, navegación por teclado, textos alternativos y respeto a `prefers-reduced-motion`.

---

## 10. Entornos y despliegue

| Entorno        | Rama              | Base de datos                            | Uso                                   |
| -------------- | ----------------- | ---------------------------------------- | ------------------------------------- |
| **Local**      | cualquiera        | PostgreSQL local (Docker) o rama de Neon | Desarrollo                            |
| **Preview**    | cada Pull Request | Rama de Neon por PR                      | Revisión de cambios antes de publicar |
| **Producción** | `main`            | Base de datos de producción              | Sitio público                         |

**Flujo de trabajo:**

```mermaid
flowchart LR
    A[Rama de trabajo] --> B[Pull Request]
    B --> C{CI: lint, tipos,<br/>tests unitarios, build}
    C -->|ok| D[Preview en Vercel<br/>+ tests e2e]
    D --> E[Revisión]
    E --> F[Merge a main]
    F --> G[Despliegue a producción<br/>+ migraciones]
```

- **CI con GitHub Actions:** ESLint, TypeScript (`tsc --noEmit`), Vitest y build en cada Pull Request.
- Las **migraciones** de base de datos están versionadas en el repositorio y se aplican en el despliegue.
- **Copias de seguridad:** las automáticas del proveedor de PostgreSQL, más una exportación periódica.

---

## 11. Observabilidad

- **Errores:** Sentry, en el servidor y en el cliente.
- **Rendimiento real de usuarios:** Vercel Speed Insights.
- **Analítica de negocio:** embudo visita → calculadora → lead → venta, con eventos propios (`calculadora_iniciada`, `calculadora_completada`, `lead_enviado`, `checkout_iniciado`, `pago_confirmado`).
- **Disponibilidad:** monitor externo (por ejemplo, Better Stack o UptimeRobot) sobre el sitio y la calculadora.

---

## 12. Decisiones de arquitectura (resumen)

| #      | Decisión                                        | Motivo principal                                                   |
| ------ | ----------------------------------------------- | ------------------------------------------------------------------ |
| ADR-01 | Monolito modular en Next.js                     | Simplicidad operativa y posibilidad de crecer sin reescribir.      |
| ADR-02 | Payload CMS dentro de la misma app              | Un solo despliegue y una sola base de datos, con contenido tipado. |
| ADR-03 | Leads y pedidos como colecciones de Payload     | Gestión desde el panel sin construir un backoffice propio.         |
| ADR-04 | Motor de la calculadora como funciones puras    | Precisión verificable con tests y reutilizable.                    |
| ADR-05 | Parámetros de la calculadora en el CMS          | El negocio ajusta tarifas y costos sin desarrolladores.            |
| ADR-06 | Pasarela de pagos detrás de una interfaz propia | Cambiar o sumar proveedores sin afectar el resto.                  |
| ADR-07 | Confirmación de pagos solo por webhook firmado  | Seguridad e integridad de los pedidos.                             |

---

## 13. Próximos documentos

- [`03-mapa-del-sitio.md`](03-mapa-del-sitio.md): páginas, secciones y contenido de cada una. Su sección 6 detalla más ajustes al modelo de datos.
- `04-calculadora.md`: fórmulas, supuestos, parámetros y casos de prueba.
- `05-guia-de-diseno.md`: identidad visual, paleta, tipografía y componentes.
