import { FadeIn } from '@/components/motion/FadeIn'

type PageHeroProps = {
  eyebrow: string
  titulo: string
  descripcion: string
  children?: React.ReactNode
}

/** Encabezado común de las páginas internas. */
export function PageHero({ eyebrow, titulo, descripcion, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full bg-primary/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-16 md:pt-24 md:pb-20">
        <FadeIn>
          <p className="text-sm font-semibold tracking-widest text-secondary uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-bold tracking-tight md:text-6xl">
            {titulo}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{descripcion}</p>
          {children}
        </FadeIn>
      </div>
    </section>
  )
}
