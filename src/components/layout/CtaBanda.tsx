import { MessageCircle } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { whatsappUrl } from '@/content/empresa'

type CtaBandaProps = {
  titulo?: string
  texto?: string
  mensaje?: string
  boton?: string
}

/** Banda de llamado a la acción antes del footer. */
export function CtaBanda({
  titulo = '¿Tienes un proyecto? Agenda un diagnóstico',
  texto = 'Visitamos tu finca, empresa u hogar, revisamos tus consumos y te entregamos una propuesta con alcance definido.',
  mensaje = 'Hola, quiero agendar un diagnóstico con S.E. AGROFOT.',
  boton = 'Escribir por WhatsApp',
}: CtaBandaProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col items-start gap-6 rounded-2xl bg-primary px-8 py-10 text-primary-foreground md:flex-row md:items-center md:justify-between md:px-12">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-bold md:text-3xl">{titulo}</h2>
          <p className="mt-2 opacity-80">{texto}</p>
        </div>
        <Button size="lg" variant="secondary" asChild>
          <a href={whatsappUrl(mensaje)} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden />
            {boton}
          </a>
        </Button>
      </div>
    </section>
  )
}
