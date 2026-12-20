import type { Block, Field } from 'payload'

const imageFields: Field[] = [
  {
    name: 'media',
    label: 'Imagem',
    type: 'upload',
    relationTo: 'media',
    required: true,
  },
]

export const Gallery: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      admin: {
        description: 'Título da galeria (opcional)',
      },
    },
    {
      name: 'images',
      label: 'Imagens',
      labels: {
        singular: 'Imagem',
        plural: 'Imagens',
      },
      type: 'array',
      admin: {
        initCollapsed: false,
        description: 'Adicione várias imagens (como na galeria do imóvel).',
      },
      fields: imageFields,
    },
  ],
}
