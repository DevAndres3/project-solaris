import { z } from 'zod'

/**
 * Variables de entorno del servidor, validadas al arrancar.
 * Si falta alguna o es inválida, la app falla de inmediato con un mensaje claro.
 */
const serverEnvSchema = z.object({
  DATABASE_URL: z.string().url(),
  PAYLOAD_SECRET: z.string().min(32, 'PAYLOAD_SECRET debe tener al menos 32 caracteres'),
  NEXT_PUBLIC_SITE_URL: z.string().url().default('http://localhost:3000'),
})

export const env = serverEnvSchema.parse(process.env)
