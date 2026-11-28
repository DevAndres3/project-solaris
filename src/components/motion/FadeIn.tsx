'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'

type FadeInProps = HTMLMotionProps<'div'> & {
  delay?: number
}

/** Aparece con un desplazamiento suave al entrar en pantalla. Respeta prefers-reduced-motion. */
export function FadeIn({ delay = 0, children, ...props }: FadeInProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
