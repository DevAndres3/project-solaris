import {
  Cable,
  ClipboardCheck,
  Cog,
  Ear,
  Factory,
  HardHat,
  Handshake,
  Home,
  Leaf,
  type LucideIcon,
  PanelsTopLeft,
  Mountain,
  Search,
  Sprout,
  Sun,
  Wifi,
  FileText,
} from 'lucide-react'

/**
 * Contenido tomado del portafolio corporativo (PDF).
 * Es estático mientras se migra al global `Empresa` y a las colecciones de Payload.
 */

export const contacto = {
  representante: 'Daniel Francisco Trujillo',
  cargo: 'Representante legal · Automatizador industrial',
  telefonos: ['322 536 6717', '320 952 4462', '311 593 4344'],
  whatsapp: '573225366717',
  correo: 'seagrofot@gmail.com',
  cobertura: 'Valle del Cauca y departamentos aledaños',
}

export const whatsappUrl = (mensaje: string) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`

export const lema = 'Ingeniería, energía y productividad al servicio del territorio.'

export const quienesSomos =
  'S.E. AGROFOT es una iniciativa empresarial especializada en soluciones de energía solar fotovoltaica, instalaciones eléctricas, motores, automatización y fabricación de tableros. Nuestro enfoque integra tecnología, seguridad, eficiencia y acompañamiento técnico para responder a las necesidades del campo colombiano y de los sectores residencial, comercial e industrial.'

export const propuestaDeValor =
  'Integramos diagnóstico, diseño, suministro, instalación, puesta en marcha y mantenimiento en una sola solución.'

export const diferenciador =
  'Nuestro principal diferenciador es la capacidad de integrar en un solo proyecto la generación solar, el bombeo, los motores, los tableros y las instalaciones eléctricas. Así ofrecemos respuestas completas y no soluciones aisladas.'

export const mision =
  'Brindamos soluciones integrales en energía solar fotovoltaica, instalaciones eléctricas, automatización, montaje de motores, sistemas de bombeo y fabricación de tableros eléctricos, orientadas al fortalecimiento de los sectores agropecuario, residencial, comercial e industrial. Trabajamos con responsabilidad, calidad técnica y compromiso ambiental, ofreciendo servicios de diseño, instalación, mantenimiento, diagnóstico y asesoría que contribuyan al uso eficiente de la energía, la reducción de costos operativos y el mejoramiento de los procesos productivos de nuestros clientes.'

export const vision =
  'Para el año 2031, S.E. AGROFOT será reconocida en Colombia como una empresa confiable, innovadora y competitiva en el desarrollo de soluciones eléctricas, fotovoltaicas e industriales, con especial presencia en el sector rural y agropecuario. Buscamos consolidarnos como un aliado estratégico de hogares, fincas, empresas, asociaciones productivas e instituciones, promoviendo las energías renovables, la modernización de los sistemas eléctricos y el crecimiento sostenible del campo colombiano.'

export const valores = [
  'Seguridad',
  'Responsabilidad',
  'Calidad',
  'Honestidad',
  'Cumplimiento',
  'Innovación',
  'Sostenibilidad',
  'Trabajo en equipo',
  'Mejora continua',
]

export type Linea = {
  slug: string
  icon: LucideIcon
  titulo: string
  proposito: string
}

export const lineas: Linea[] = [
  {
    slug: 'energia-solar',
    icon: Sun,
    titulo: 'Energía solar fotovoltaica',
    proposito: 'Convertir la radiación solar en ahorro, autonomía y continuidad.',
  },
  {
    slug: 'motores-y-automatizacion',
    icon: Cog,
    titulo: 'Motores y automatización',
    proposito: 'Mantener los procesos en movimiento con control, eficiencia y protección.',
  },
  {
    slug: 'tableros-electricos',
    icon: PanelsTopLeft,
    titulo: 'Tableros eléctricos',
    proposito: 'Centralizar el control y la protección con soluciones claras y seguras.',
  },
  {
    slug: 'servicios-electricos',
    icon: Cable,
    titulo: 'Servicios eléctricos industriales',
    proposito: 'Proteger la operación y reducir paradas, pérdidas y riesgos eléctricos.',
  },
]

export const pasos: { icon: LucideIcon; titulo: string; texto: string }[] = [
  {
    icon: Ear,
    titulo: 'Escucha y visita',
    texto:
      'Conocemos la necesidad, las condiciones del lugar, los equipos existentes y las prioridades del cliente.',
  },
  {
    icon: Search,
    titulo: 'Diagnóstico',
    texto:
      'Revisamos consumos, cargas, riesgos, estado de los componentes y oportunidades de mejora.',
  },
  {
    icon: FileText,
    titulo: 'Propuesta técnica',
    texto:
      'Definimos el alcance, los materiales, la solución recomendada, el cronograma y el presupuesto.',
  },
  {
    icon: HardHat,
    titulo: 'Ejecución',
    texto:
      'Realizamos instalación, montaje, fabricación, adecuación o mantenimiento según lo acordado.',
  },
  {
    icon: ClipboardCheck,
    titulo: 'Pruebas y entrega',
    texto:
      'Verificamos el funcionamiento, organizamos la información técnica y orientamos al usuario.',
  },
  {
    icon: Handshake,
    titulo: 'Posventa',
    texto: 'Ofrecemos mantenimiento, seguimiento y apoyo para ampliaciones o ajustes posteriores.',
  },
]

export const porQueElegirnos = [
  'Atención integral: energía solar, motores, tableros e instalaciones.',
  'Soluciones ajustadas al entorno rural, productivo e industrial.',
  'Diagnósticos claros y propuestas con alcance definido.',
  'Orden técnico, pruebas de funcionamiento y acompañamiento.',
  'Opciones de mantenimiento para proteger la inversión.',
]

export type Sector = {
  slug: string
  icon: LucideIcon
  titulo: string
  clientes: string
  servicios: string[]
}

export const sectores: Sector[] = [
  {
    slug: 'agropecuario-y-rural',
    icon: Sprout,
    titulo: 'Agropecuario y rural',
    clientes:
      'Fincas, cultivos, granjas, asociaciones, viveros, sistemas de riego, unidades productivas y proyectos en zonas apartadas.',
    servicios: [
      'Bombeo solar',
      'Electrificación',
      'Motores',
      'Tableros',
      'Iluminación',
      'Mantenimiento',
    ],
  },
  {
    slug: 'empresas-e-industrias',
    icon: Factory,
    titulo: 'Empresas e industrias',
    clientes:
      'Plantas productivas, talleres, bodegas, centros de acopio, agroindustrias y pequeñas fábricas.',
    servicios: [
      'Mantenimiento',
      'Automatización básica',
      'Motores',
      'Tableros',
      'Redes',
      'Eficiencia energética',
    ],
  },
  {
    slug: 'comercio-y-vivienda',
    icon: Home,
    titulo: 'Comercio y vivienda',
    clientes: 'Locales, oficinas, restaurantes, hoteles, propiedades rurales y hogares.',
    servicios: [
      'Sistemas solares',
      'Adecuaciones eléctricas',
      'Iluminación',
      'Respaldo energético',
    ],
  },
]

export type Equipo = 'bombillos' | 'celular' | 'modem' | 'nevera' | 'ventilador' | 'tv'

export type Kit = {
  slug: string
  icon: LucideIcon
  nombre: string
  /** Precio final instalado, en pesos colombianos. */
  precio: number
  capacidad: { equipo: Equipo; nombre: string; uso: string }[]
}

const bombillos = { equipo: 'bombillos', nombre: '2 bombillos LED', uso: '6 horas' } as const
const celular = { equipo: 'celular', nombre: 'Carga de celular', uso: '4 horas' } as const
const modem = { equipo: 'modem', nombre: 'Módem para internet', uso: '24 horas' } as const
const nevera = { equipo: 'nevera', nombre: 'Nevera (390 L)', uso: '24 horas' } as const
const ventilador = { equipo: 'ventilador', nombre: 'Ventilador', uso: '6 horas' } as const
const tv = { equipo: 'tv', nombre: 'TV (32")', uso: '5 horas' } as const

/** Kits solares de la empresa (volante comercial). Tiempos de uso estimados por día. */
export const kits: Kit[] = [
  {
    slug: 'agroforte-esencial',
    icon: Leaf,
    nombre: 'AgroForte Esencial',
    precio: 3_450_000,
    capacidad: [bombillos, celular],
  },
  {
    slug: 'agroconectados',
    icon: Wifi,
    nombre: 'AgroConectados',
    precio: 4_550_000,
    capacidad: [bombillos, celular, modem],
  },
  {
    slug: 'agro-rural',
    icon: Mountain,
    nombre: 'Agro Rural',
    precio: 6_150_000,
    capacidad: [bombillos, nevera, celular],
  },
  {
    slug: 'agroplus',
    icon: Sprout,
    nombre: 'AgroPlus',
    precio: 7_950_000,
    capacidad: [bombillos, nevera, ventilador, celular],
  },
  {
    slug: 'agroproductivo',
    icon: Cog,
    nombre: 'AgroProductivo',
    precio: 8_250_000,
    capacidad: [bombillos, nevera, ventilador, tv, celular],
  },
  {
    slug: 'agrocomfort',
    icon: Home,
    nombre: 'AgroComfort',
    precio: 8_950_000,
    capacidad: [bombillos, nevera, ventilador, tv, celular, modem],
  },
]

export const formatoCOP = (valor: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)
