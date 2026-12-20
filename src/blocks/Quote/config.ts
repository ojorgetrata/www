import type { Block } from 'payload'

export const Quote: Block = {
  slug: 'quote',
  interfaceName: 'QuoteBlock',
  labels: {
    singular: 'Citação',
    plural: 'Citações',
  },
  fields: [
    {
      name: 'quote',
      label: 'Citação',
      type: 'textarea',
      required: true,
    },
    {
      name: 'author',
      label: 'Autor',
      type: 'text',
    },
    {
      name: 'role',
      label: 'Cargo / contexto',
      type: 'text',
    },
  ],
}
