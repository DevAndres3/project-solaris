import { Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'

import { contacto, lema, lineas, propuestaDeValor } from '@/content/empresa'
import { navegacion } from '@/content/navegacion'

export function SiteFooter() {
  return (
    <footer className="border-t bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-xl font-bold">S.E. AGROFOT</p>
          <p className="text-sm opacity-80">Soluciones y Energías</p>
          <p className="mt-4 max-w-sm text-sm italic opacity-90">“{lema}”</p>
          <p className="mt-2 max-w-sm text-sm opacity-75">{propuestaDeValor}</p>
        </div>

        <div>
          <p className="text-sm font-semibold">Servicios</p>
          <ul className="mt-3 space-y-2 text-sm opacity-80">
            {lineas.map((l) => (
              <li key={l.slug}>{l.titulo}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Empresa</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navegacion.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="opacity-80 hover:underline hover:opacity-100">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm font-semibold">Contacto</p>
          <ul className="mt-3 space-y-2 text-sm">
            {contacto.telefonos.map((t) => (
              <li key={t}>
                <a
                  href={`tel:+57${t.replaceAll(' ', '')}`}
                  className="inline-flex items-center gap-2 opacity-80 hover:opacity-100"
                >
                  <Phone className="size-4" aria-hidden />
                  {t}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${contacto.correo}`}
                className="inline-flex items-center gap-2 opacity-80 hover:opacity-100"
              >
                <Mail className="size-4" aria-hidden />
                {contacto.correo}
              </a>
            </li>
            <li className="flex gap-2 opacity-80">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
              {contacto.cobertura}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-6 py-5 text-xs opacity-70">
          © {new Date().getFullYear()} S.E. AGROFOT – Soluciones y Energías. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  )
}
