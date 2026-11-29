# Sitio web de S.E. AGROFOT – Soluciones y Energías

**Sitio publicado:** https://project-solaris-rho.vercel.app

Sitio corporativo de soluciones fotovoltaicas, eléctricas e industriales para el campo colombiano, con catálogo de productos y kits, calculadora solar y, en una fase futura, tienda en línea con pasarela de pagos.

## Desarrollo local

Requisitos: **Node.js 22+** y **pnpm**.

```bash
pnpm install
cp .env.example .env      # y completa PAYLOAD_SECRET
pnpm dev:all              # PostgreSQL embebido + Next.js
```

- Sitio: http://localhost:3000
- Panel de administración (Payload): http://localhost:3000/admin (la primera vez pide crear el usuario administrador)

PostgreSQL corre embebido (sin Docker): `pnpm db` lo inicia en el puerto 5433 y guarda los datos en `.data/`.

### Scripts

| Script                                    | Qué hace                                            |
| ----------------------------------------- | --------------------------------------------------- |
| `pnpm dev:all`                            | Base de datos + servidor de desarrollo              |
| `pnpm db` / `pnpm dev`                    | Cada uno por separado                               |
| `pnpm build` / `pnpm start`               | Compilación y servidor de producción                |
| `pnpm lint` / `pnpm typecheck`            | ESLint y TypeScript                                 |
| `pnpm format`                             | Prettier (ordena también las clases de Tailwind)    |
| `pnpm test:unit`                          | Pruebas unitarias (`src/**/*.test.ts`)              |
| `pnpm test:int`                           | Pruebas de integración con Payload (requiere `db`)  |
| `pnpm test:e2e`                           | Pruebas de extremo a extremo con Playwright         |
| `pnpm generate:types`                     | Regenera `src/payload-types.ts` tras cambiar el CMS |
| `pnpm dlx shadcn@latest add <componente>` | Agrega un componente de shadcn/ui                   |

## Documentación

| #   | Documento                                                                 | Estado    |
| --- | ------------------------------------------------------------------------- | --------- |
| 01  | [Stack tecnológico](docs/01-stack-tecnologico.md)                         | Aprobado  |
| 02  | [Arquitectura del sistema](docs/02-arquitectura.md)                       | Borrador  |
| 03  | [Mapa del sitio](docs/03-mapa-del-sitio.md)                               | Borrador  |
| 04  | Calculadora solar                                                         | Pendiente |
| 05  | Guía de diseño                                                            | Pendiente |
| 06  | [Tecnologías en uso y planes](docs/06-tecnologias-y-planes.md)            | Vigente   |
| 07  | [Manual del panel administrativo](docs/07-manual-panel-administrativo.md) | Vigente   |
