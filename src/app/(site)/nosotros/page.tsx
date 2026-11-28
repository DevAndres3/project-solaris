import { CheckCircle2, Eye, Target, UserRound } from 'lucide-react'
import type { Metadata } from 'next'

import { CtaBanda } from '@/components/layout/CtaBanda'
import { PageHero } from '@/components/layout/PageHero'
import { FadeIn } from '@/components/motion/FadeIn'
import {
  contacto,
  diferenciador,
  lema,
  lineas,
  mision,
  pasos,
  porQueElegirnos,
  propuestaDeValor,
  quienesSomos,
  valores,
  vision,
} from '@/content/empresa'

export const metadata: Metadata = {
  title: 'Nosotros',
  description: quienesSomos,
}

export default function NosotrosPage() {
  return (
    <>
      <PageHero eyebrow="Quiénes somos" titulo={lema} descripcion={quienesSomos} />

      {/* Propuesta de valor y diferenciador */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2">
        <FadeIn className="rounded-2xl bg-secondary p-8 text-secondary-foreground">
          <p className="text-sm font-semibold tracking-widest uppercase opacity-80">
            Propuesta de valor
          </p>
          <p className="mt-4 font-display text-2xl leading-snug font-bold">{propuestaDeValor}</p>
        </FadeIn>
        <FadeIn delay={0.1} className="rounded-2xl border bg-card p-8">
          <p className="text-sm font-semibold tracking-widest text-secondary uppercase">
            Nuestro diferenciador
          </p>
          <p className="mt-4 text-muted-foreground">{diferenciador}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {lineas.map(({ slug, icon: Icon, titulo }) => (
              <li
                key={slug}
                className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium"
              >
                <Icon className="size-3.5 text-secondary" aria-hidden />
                {titulo}
              </li>
            ))}
          </ul>
        </FadeIn>
      </section>

      {/* Misión, visión y valores */}
      <section className="bg-muted/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-6 lg:grid-cols-2">
            <FadeIn className="rounded-2xl border bg-card p-8">
              <Target className="size-8 text-secondary" aria-hidden />
              <h2 className="mt-4 font-display text-2xl font-bold">Misión</h2>
              <p className="mt-3 text-muted-foreground">{mision}</p>
            </FadeIn>
            <FadeIn delay={0.1} className="rounded-2xl border bg-card p-8">
              <Eye className="size-8 text-secondary" aria-hidden />
              <h2 className="mt-4 font-display text-2xl font-bold">Visión 2031</h2>
              <p className="mt-3 text-muted-foreground">{vision}</p>
            </FadeIn>
          </div>
          <FadeIn className="mt-12">
            <h2 className="font-display text-2xl font-bold">Nuestros valores</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {valores.map((v) => (
                <li
                  key={v}
                  className="rounded-full border border-secondary/30 bg-card px-4 py-2 text-sm font-medium"
                >
                  {v}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <FadeIn>
          <h2 className="font-display text-3xl font-bold tracking-tight">Cómo trabajamos</h2>
          <p className="mt-2 text-muted-foreground">
            Un proceso transparente, desde la necesidad hasta la puesta en marcha.
          </p>
        </FadeIn>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pasos.map(({ icon: Icon, titulo, texto }, i) => (
            <li key={titulo}>
              <FadeIn delay={i * 0.06} className="relative h-full rounded-xl border bg-card p-6">
                <span className="absolute top-5 right-6 font-display text-4xl font-bold text-primary/40">
                  {i + 1}
                </span>
                <Icon className="size-7 text-secondary" aria-hidden />
                <h3 className="mt-4 font-semibold">{titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{texto}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </section>

      {/* Por qué elegirnos + equipo */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-4 lg:grid-cols-[1.4fr_1fr]">
        <FadeIn>
          <h2 className="font-display text-3xl font-bold tracking-tight">
            ¿Por qué elegir S.E. AGROFOT?
          </h2>
          <ul className="mt-8 space-y-4">
            {porQueElegirnos.map((r) => (
              <li key={r} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-secondary" aria-hidden />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </FadeIn>
        <FadeIn delay={0.1} className="self-start rounded-2xl border bg-card p-8">
          <p className="text-sm font-semibold tracking-widest text-secondary uppercase">Equipo</p>
          <div className="mt-5 flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-full bg-primary/30">
              <UserRound className="size-7" aria-hidden />
            </span>
            <div>
              <p className="font-semibold">{contacto.representante}</p>
              <p className="text-sm text-muted-foreground">{contacto.cargo}</p>
            </div>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            Junto a un equipo técnico con experiencia en energía solar, motores, tableros e
            instalaciones eléctricas.
          </p>
        </FadeIn>
      </section>

      <CtaBanda />
    </>
  )
}
