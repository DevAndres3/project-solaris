import {
  Check,
  Fan,
  HandCoins,
  Leaf,
  Lightbulb,
  type LucideIcon,
  MapPin,
  MessageCircle,
  Refrigerator,
  ShieldCheck,
  Smartphone,
  Tv,
  Wifi,
  Wrench,
  Zap,
} from 'lucide-react'
import type { Metadata } from 'next'

import { CtaBanda } from '@/components/layout/CtaBanda'
import { PageHero } from '@/components/layout/PageHero'
import { FadeIn } from '@/components/motion/FadeIn'
import { Button } from '@/components/ui/button'
import { contacto, type Equipo, formatoCOP, kits, whatsappUrl } from '@/content/empresa'

export const metadata: Metadata = {
  title: 'Kits solares',
  description:
    'Kits solares con instalación incluida para tu hogar, finca o emprendimiento rural. Cobertura en el Valle del Cauca y departamentos aledaños.',
}

const iconoEquipo: Record<Equipo, LucideIcon> = {
  bombillos: Lightbulb,
  celular: Smartphone,
  modem: Wifi,
  nevera: Refrigerator,
  ventilador: Fan,
  tv: Tv,
}

const beneficios = [
  { icon: Leaf, texto: 'Energía limpia y renovable' },
  { icon: HandCoins, texto: 'Ahorro en tu factura' },
  { icon: Zap, texto: 'Independencia energética' },
  { icon: ShieldCheck, texto: 'Seguridad y respaldo' },
]

const incluye = [
  'Instalación incluida en el precio',
  'Paneles solares, controlador y equipos del kit',
  'Pruebas de funcionamiento y entrega',
  'Orientación sobre el uso del sistema',
  'Opciones de mantenimiento',
]

export default function KitsPage() {
  return (
    <>
      <PageHero
        eyebrow="Kits solares"
        titulo="Kits solares para tu hogar, finca o emprendimiento rural"
        descripcion="Elige el kit según lo que necesitas conectar. Todos los precios son finales e incluyen la instalación."
      >
        <ul className="mt-8 flex flex-wrap gap-3">
          {beneficios.map(({ icon: Icon, texto }) => (
            <li
              key={texto}
              className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium"
            >
              <Icon className="size-4 text-secondary" aria-hidden />
              {texto}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {kits.map(({ slug, icon: Icon, nombre, precio, capacidad }, i) => (
            <FadeIn
              key={slug}
              delay={(i % 3) * 0.08}
              className="flex flex-col rounded-2xl border bg-card p-8 transition-colors hover:border-primary"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-xl bg-primary/25">
                  <Icon className="size-6 text-secondary" aria-hidden />
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {capacidad.length} equipos
                </span>
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold">Kit {nombre}</h2>

              <p className="mt-6 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Capacidad · uso estimado diario
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {capacidad.map(({ equipo, nombre: equipoNombre, uso }) => {
                  const EquipoIcon = iconoEquipo[equipo]
                  return (
                    <li key={equipo} className="flex items-center gap-3">
                      <EquipoIcon className="size-4 shrink-0 text-secondary" aria-hidden />
                      <span className="flex-1">{equipoNombre}</span>
                      <span className="font-medium whitespace-nowrap">{uso}</span>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-8 flex-1 content-end">
                <div className="border-t pt-5">
                  <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    Precio final instalado
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold">{formatoCOP(precio)}</p>
                </div>
                <Button variant="outline" className="mt-5 w-full" asChild>
                  <a
                    href={whatsappUrl(`Hola, quiero cotizar el Kit ${nombre}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle aria-hidden />
                    Cotizar este kit
                  </a>
                </Button>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-muted/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
          <FadeIn>
            <Wrench className="size-8 text-secondary" aria-hidden />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">
              Instalación incluida
            </h2>
            <p className="mt-3 text-muted-foreground">
              No vendemos equipos sueltos: entregamos tu kit instalado, probado y funcionando.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
              <MapPin className="size-4 text-secondary" aria-hidden />
              Cobertura: {contacto.cobertura}
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <ul className="space-y-3">
              {incluye.map((x) => (
                <li key={x} className="flex items-center gap-3 rounded-xl border bg-card px-5 py-4">
                  <Check className="size-5 text-secondary" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <CtaBanda
        titulo="¿No sabes qué kit necesitas?"
        texto="Cuéntanos qué equipos quieres conectar y te recomendamos el kit adecuado."
        mensaje="Hola, necesito ayuda para elegir un kit solar."
      />
    </>
  )
}
