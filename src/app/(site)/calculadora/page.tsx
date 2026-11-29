import { Droplets, MessageCircle, PiggyBank } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { FadeIn } from '@/components/motion/FadeIn'
import { SolarCharging } from '@/components/motion/SolarCharging'
import { Button } from '@/components/ui/button'
import { whatsappUrl } from '@/content/empresa'

export const metadata: Metadata = {
  title: 'Calculadora solar',
  description:
    'Muy pronto: calcula cuánto puedes ahorrar con energía solar o qué sistema de bombeo solar necesitas.',
}

const modos = [
  {
    icon: PiggyBank,
    titulo: 'Ahorro energético',
    texto:
      'Con el valor de tu factura y tu ubicación, estimaremos los paneles que necesitas, tu ahorro mensual y en cuánto tiempo recuperas la inversión.',
  },
  {
    icon: Droplets,
    titulo: 'Bombeo solar',
    texto:
      'Con el caudal, la altura y el uso del agua (riego, consumo o ganado), calcularemos la bomba y el arreglo solar ideal, y cuánto ahorras frente al ACPM.',
  },
]

export default function CalculadoraPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full bg-primary/25 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-16 md:grid-cols-2 md:pt-24 md:pb-20">
          <FadeIn>
            <p className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-semibold tracking-widest text-secondary uppercase">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              En construcción
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight md:text-6xl">
              Estamos cargando la calculadora con energía solar
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Nuestro equipo está dimensionando cada panel de esta herramienta. Muy pronto podrás
              estimar tu ahorro o tu sistema de bombeo solar en minutos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <a
                  href={whatsappUrl(
                    'Hola, quiero que me ayuden a calcular el sistema solar que necesito.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle aria-hidden />
                  Te lo calculamos por WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/kits">Ver kits solares</Link>
              </Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <SolarCharging className="mx-auto w-full max-w-md" />
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <FadeIn>
          <h2 className="font-display text-3xl font-bold tracking-tight">Lo que podrás calcular</h2>
          <p className="mt-2 text-muted-foreground">
            Dos modos, pensados para el hogar y para el campo.
          </p>
        </FadeIn>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {modos.map(({ icon: Icon, titulo, texto }, i) => (
            <FadeIn key={titulo} delay={i * 0.08} className="rounded-2xl border bg-card p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-xl bg-primary/25">
                  <Icon className="size-6 text-secondary" aria-hidden />
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  Próximamente
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">{titulo}</h3>
              <p className="mt-2 text-muted-foreground">{texto}</p>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  )
}
