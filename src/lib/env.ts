import { z } from 'zod'

/**
 * URL pública del sitio. En Vercel, si no se define NEXT_PUBLIC_SITE_URL,
 * se usa el dominio de producción o el de la vista previa.
 */
function urlPorDefecto() {
  const { VERCEL_ENV, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL } = process.env
  if (VERCEL_ENV === 'production' && VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${VERCEL_PROJECT_PRODUCTION_URL}`
  }
  if (VERCEL_URL) return `https://${VERCEL_URL}`
  return 'http://localhost:3000'
}

/**
 * Variables de entorno del servidor, validadas al arrancar.
 * Si falta alguna o es inválida, la app falla de inmediato con un mensaje claro.
 */
const serverEnvSchema = z.object({
  DATABASE_URL: z.string().url(),
  PAYLOAD_SECRET: z.string().min(32, 'PAYLOAD_SECRET debe tener al menos 32 caracteres'),
  NEXT_PUBLIC_SITE_URL: z.string().url().default(urlPorDefecto()),
  /** Token de Vercel Blob para guardar imágenes del CMS. Sin él, se guardan en disco (solo local). */
  BLOB_READ_WRITE_TOKEN: z.string().optional(),
})

export const env = serverEnvSchema.parse(process.env)
