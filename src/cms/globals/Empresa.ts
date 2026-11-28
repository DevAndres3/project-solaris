import type { GlobalConfig } from 'payload'

/**
 * Datos únicos de la empresa: se usan en el header, footer, contacto, Nosotros y SEO.
 * Ver docs/03-mapa-del-sitio.md, sección 6.
 */
export const Empresa: GlobalConfig = {
  slug: 'empresa',
  label: 'Empresa',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Configuración',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identidad',
          fields: [
            { name: 'nombre', type: 'text', required: true, defaultValue: 'S.E. AGROFOT' },
            { name: 'razonSocial', type: 'text' },
            { name: 'nit', label: 'NIT', type: 'text' },
            {
              name: 'lema',
              type: 'text',
              defaultValue: 'Ingeniería, energía y productividad al servicio del territorio.',
            },
            { name: 'propuestaDeValor', type: 'textarea' },
            { name: 'logo', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Contacto',
          fields: [
            {
              name: 'telefonos',
              type: 'array',
              fields: [{ name: 'numero', type: 'text', required: true }],
            },
            {
              name: 'whatsapp',
              type: 'text',
              admin: { description: 'Con indicativo, ej. 573001234567' },
            },
            { name: 'correo', type: 'email' },
            { name: 'direccion', type: 'text' },
            { name: 'horario', type: 'text' },
            {
              name: 'zonaDeCobertura',
              type: 'textarea',
              admin: { description: 'Departamentos o municipios atendidos' },
            },
            {
              name: 'redes',
              type: 'array',
              fields: [
                {
                  name: 'red',
                  type: 'select',
                  required: true,
                  options: ['facebook', 'instagram', 'tiktok', 'youtube', 'linkedin'],
                },
                { name: 'url', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Institucional',
          fields: [
            { name: 'quienesSomos', type: 'textarea' },
            { name: 'mision', type: 'textarea' },
            { name: 'vision', type: 'textarea' },
            {
              name: 'valores',
              type: 'array',
              fields: [{ name: 'valor', type: 'text', required: true }],
            },
            {
              name: 'representanteLegal',
              type: 'group',
              fields: [
                { name: 'nombre', type: 'text' },
                { name: 'cargo', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
