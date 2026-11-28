import { ArrowRight, Camera } from 'lucide-react'
import type { Metadata } from 'next'

import { CtaBanda } from '@/components/layout/CtaBanda'
import { PageHero } from '@/components/layout/PageHero'
import { FadeIn } from '@/components/motion/FadeIn'
import { diferenciador, lineas, sectores } from '@/content/empresa'

export const metadata: Metadata = {
  title: 'Proyectos',
  description:
    'Proyectos de energía solar, bombeo, motores, tableros e instalaciones eléctricas para fincas, empresas, comercios y hogares.',
}

/** Cadena de una solución integrada, según el diferenciador del portafolio. */
const cadena = ['Sol', 'Paneles', 'Tablero', 'Motor o bomba', 'Riego o proceso productivo']

export default function ProyectosPage() {
  return (
    <>
      <PageHero
        eyebrow="Proyectos"
        titulo="Soluciones completas, no soluciones aisladas"
        descripcion={diferenciador}
      >
        <ol className="mt-10 flex flex-wrap items-center gap-2 text-sm font-medium">
          {cadena.map((paso, i) => (
            <li key={paso} className="flex items-center gap-2">
              <span className="rounded-full border bg-card px-4 py-2">{paso}</span>
              {i < cadena.length - 1 && (
                <ArrowRight className="size-4 text-secondary" aria-hidden />
              )}
            </li>
          ))}
        </ol>
      </PageHero>

      {/* Proyectos por sector */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <FadeIn>
          <h2 className="font-display text-3xl font-bold tracking-tight">Dónde trabajamos</h2>
          <p className="mt-2 text-muted-foreground">
            Proyectos para tres tipos de clientes, cada uno con sus servicios prioritarios.
          </p>
        </FadeIn>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {sectores.map(({ slug, icon: Icon, titulo, clientes, servicios }, i) => (
            <FadeIn
              key={slug}
              delay={i * 0.08}
              className="flex flex-col overflow-hidden rounded-2xl border bg-card"
            >
              <div className="grid h-36 place-items-center bg-gradient-to-br from-secondary to-secondary/70 text-secondary-foreground">
                <Icon className="size-12" aria-hidden />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold">{titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{clientes}</p>
                <p className="mt-5 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Servicios prioritarios
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {servicios.map((s) => (
                    <li
                      key={s}
                      className="rounded-full bg-primary/20 px-3 py-1 text-xs font-medium"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Tipos de proyecto por línea */}
      <section className="bg-muted/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <FadeIn>
            <h2 className="font-display text-3xl font-bold tracking-tight">Tipos de proyecto</h2>
          </FadeIn>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lineas.map(({ slug, icon: Icon, titulo, proposito }, i) => (
              <FadeIn key={slug} delay={i * 0.06} className="rounded-xl border bg-card p-6">
                <Icon className="size-8 text-secondary" aria-hidden />
                <h3 className="mt-4 font-semibold">{titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{proposito}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Galería: pendiente de casos reales */}
      <section className="mx-auto max-w-6xl px-6 pt-20">
        <FadeIn className="flex flex-col items-center rounded-2xl border border-dashed p-12 text-center">
          <Camera className="size-10 text-muted-foreground" aria-hidden />
          <h2 className="mt-4 font-display text-2xl font-bold">Casos de éxito, muy pronto</h2>
          <p className="mt-2 max-w-lg text-muted-foreground">
            Estamos documentando nuestros proyectos con fotos, datos técnicos y resultados para
            mostrártelos aquí.
          </p>
        </FadeIn>
      </section>

      <CtaBanda
        titulo="¿Quieres un proyecto similar?"
        mensaje="Hola, quiero información para un proyecto con S.E. AGROFOT."
      />
    </>
  )
}
