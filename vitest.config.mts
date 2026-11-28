import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: [
      // Unitarias: junto al código (sin base de datos)
      'src/**/*.test.{ts,tsx}',
      // Integración: contra Payload y la base de datos
      'tests/int/**/*.int.spec.ts',
    ],
  },
})
