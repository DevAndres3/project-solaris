'use client'

import { motion, useReducedMotion } from 'motion/react'

/**
 * Ilustración animada: el sol carga un panel solar y la energía llena una batería.
 * Se usa para indicar que una funcionalidad está "cargándose" (en construcción).
 */
export function SolarCharging({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const infinito = { repeat: Infinity, ease: 'linear' as const }

  return (
    <svg
      viewBox="0 0 420 260"
      role="img"
      aria-label="El sol carga un panel solar que llena una batería"
      className={className}
    >
      {/* Sol */}
      <g transform="translate(80 70)">
        <motion.g
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 18, ...infinito }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              x1="0"
              y1="-44"
              x2="0"
              y2="-58"
              stroke="var(--primary)"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${i * 30})`}
            />
          ))}
        </motion.g>
        <motion.circle
          r="34"
          fill="var(--primary)"
          animate={reduce ? undefined : { scale: [1, 1.06, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* Rayos de luz hacia el panel */}
      {[0, 1, 2].map((i) => (
        <motion.line
          key={i}
          x1={110 + i * 10}
          y1={100 + i * 4}
          x2={150 + i * 22}
          y2={150 - i * 2}
          stroke="var(--primary)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="6 10"
          animate={reduce ? undefined : { strokeDashoffset: [0, -32] }}
          transition={{ duration: 1, ...infinito, delay: i * 0.2 }}
        />
      ))}

      {/* Panel solar */}
      <g transform="translate(140 140) skewX(-12)">
        <rect width="150" height="70" rx="6" fill="var(--secondary)" />
        {[1, 2, 3, 4].map((c) => (
          <line
            key={`c${c}`}
            x1={c * 30}
            y1="4"
            x2={c * 30}
            y2="66"
            stroke="var(--secondary-foreground)"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
        ))}
        <line
          x1="4"
          y1="35"
          x2="146"
          y2="35"
          stroke="var(--secondary-foreground)"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <motion.rect
          width="40"
          height="70"
          rx="6"
          fill="white"
          opacity="0.18"
          animate={reduce ? undefined : { x: [-40, 150] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.8 }}
        />
      </g>
      <rect x="205" y="210" width="8" height="30" rx="2" fill="var(--muted-foreground)" />
      <rect x="180" y="238" width="60" height="6" rx="3" fill="var(--muted-foreground)" />

      {/* Cable con energía hacia la batería */}
      <path
        d="M 290 175 C 320 175 320 130 345 130"
        fill="none"
        stroke="var(--border)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <motion.path
        d="M 290 175 C 320 175 320 130 345 130"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="4 12"
        animate={reduce ? undefined : { strokeDashoffset: [0, -32] }}
        transition={{ duration: 0.8, ...infinito }}
      />

      {/* Batería */}
      <g transform="translate(345 80)">
        <rect x="18" y="-8" width="24" height="10" rx="3" fill="var(--foreground)" />
        <rect
          width="60"
          height="110"
          rx="10"
          fill="var(--card)"
          stroke="var(--foreground)"
          strokeWidth="4"
        />
        <clipPath id="bateria-interior">
          <rect x="7" y="7" width="46" height="96" rx="5" />
        </clipPath>
        <g clipPath="url(#bateria-interior)">
          <motion.rect
            x="7"
            width="46"
            height="96"
            fill="var(--secondary)"
            initial={{ y: 103 }}
            animate={reduce ? { y: 40 } : { y: [103, 10, 10] }}
            transition={{ duration: 4, times: [0, 0.85, 1], repeat: Infinity, ease: 'easeInOut' }}
          />
        </g>
        <path
          d="M 34 32 L 22 58 L 32 58 L 26 80 L 40 50 L 30 50 Z"
          fill="var(--primary)"
          stroke="var(--foreground)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
