'use client'

import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { whatsappUrl } from '@/content/empresa'
import { navegacion } from '@/content/navegacion'
import { cn } from '@/lib/utils'

const ctaUrl = whatsappUrl('Hola, quiero solicitar un diagnóstico con S.E. AGROFOT.')

function esActivo(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [abierto, setAbierto] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-colors',
        scrolled || abierto
          ? 'border-b bg-background/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6"
      >
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-lg bg-primary text-sm text-primary-foreground"
          >
            SE
          </span>
          AGROFOT
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navegacion.map(({ href, label }) => {
            const activo = esActivo(pathname, href)
            return (
              <li key={href} className="relative">
                <Link
                  href={href}
                  aria-current={activo ? 'page' : undefined}
                  className={cn(
                    'relative block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground',
                    activo ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {label}
                  {activo && (
                    <motion.span
                      layoutId="nav-activo"
                      className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary"
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="hidden md:block">
          <Button size="sm" asChild>
            <a href={ctaUrl} target="_blank" rel="noopener noreferrer">
              Solicitar diagnóstico
            </a>
          </Button>
        </div>

        <button
          type="button"
          className="-mr-2 rounded-md p-2 md:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto((v) => !v)}
        >
          {abierto ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {abierto && (
          <motion.div
            id="menu-movil"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="space-y-1 px-6 pb-6">
              {navegacion.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={esActivo(pathname, href) ? 'page' : undefined}
                    onClick={() => setAbierto(false)}
                    className={cn(
                      'block rounded-lg px-3 py-3 text-base font-medium',
                      esActivo(pathname, href) ? 'bg-accent' : 'hover:bg-muted',
                    )}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Button className="w-full" asChild>
                  <a href={ctaUrl} target="_blank" rel="noopener noreferrer">
                    Solicitar diagnóstico
                  </a>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
