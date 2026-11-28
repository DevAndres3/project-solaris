/**
 * PostgreSQL embebido para desarrollo local.
 *
 * Descarga y ejecuta un servidor PostgreSQL dentro del proyecto (carpeta .data/),
 * sin Docker ni instalaciones. Toma el puerto, usuario, contraseña y base de datos
 * de DATABASE_URL en el archivo .env.
 *
 * Uso: pnpm db   (o pnpm dev:all para levantar base de datos + Next.js)
 */
import 'dotenv/config'
import EmbeddedPostgres from 'embedded-postgres'
import { existsSync } from 'node:fs'
import path from 'node:path'

const url = new URL(process.env.DATABASE_URL ?? '')
if (!['127.0.0.1', 'localhost'].includes(url.hostname)) {
  console.error(`DATABASE_URL apunta a ${url.hostname}: el servidor embebido solo se usa en local.`)
  process.exit(1)
}

const databaseDir = path.resolve('.data', 'postgres')
const database = url.pathname.replace(/^\//, '')

const pg = new EmbeddedPostgres({
  databaseDir,
  user: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  port: Number(url.port || 5432),
  persistent: true,
  onLog: () => {},
})

async function main() {
  if (!existsSync(path.join(databaseDir, 'PG_VERSION'))) {
    console.log('Inicializando PostgreSQL embebido en .data/postgres …')
    await pg.initialise()
  }

  await pg.start()

  try {
    await pg.createDatabase(database)
    console.log(`Base de datos "${database}" creada.`)
  } catch {
    // Ya existe
  }

  console.log(`PostgreSQL listo en ${url.hostname}:${url.port}/${database} (Ctrl+C para detener)`)
}

async function shutdown() {
  await pg.stop()
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

main().catch(async (error) => {
  console.error(error)
  await pg.stop().catch(() => {})
  process.exit(1)
})

// Mantiene el proceso vivo mientras corre el servidor.
setInterval(() => {}, 1 << 30)
