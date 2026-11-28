import Link from 'next/link'

import { FadeIn } from '@/components/motion/FadeIn'
import { Button } from '@/components/ui/button'
import { lineas } from '@/content/empresa'

/**
 * Inicio provisional: valida el stack (Tailwind, shadcn/ui, Motion, fuentes).
 * La versión completa sigue docs/03-mapa-del-sitio.md, sección 4.1.
 */
export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-primary/30 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-24 md:pt-28">
          <FadeIn>
            <p className="text-sm font-semibold tracking-widest text-secondary uppercase">
              S.E. AGROFOT · Soluciones y Energías
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] font-bold tracking-tight md:text-7xl">
              Energía y control para el campo y la industria
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Diseñamos, instalamos, modernizamos y mantenemos sistemas energéticos para hogares,
              empresas, industrias, fincas y unidades productivas.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href="/calculadora">Calcular mi ahorro</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/diagnostico">Solicitar diagnóstico</Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <h2 className="font-display text-3xl font-bold tracking-tight">
          Una sola solución, no soluciones aisladas
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lineas.map(({ icon: Icon, titulo, proposito }, i) => (
            <FadeIn
              key={titulo}
              delay={i * 0.08}
              className="rounded-xl border bg-card p-6 transition-colors hover:border-primary"
            >
              <Icon className="size-8 text-secondary" aria-hidden />
              <h3 className="mt-4 font-semibold">{titulo}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{proposito}</p>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  )
}
