import type { CollectionConfig } from 'payload'
import { randomUUID } from 'crypto'

import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Banner } from '../../blocks/Banner/config'
import { Code } from '../../blocks/Code/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { populateAuthors } from './hooks/populateAuthors'
import { revalidateDelete, revalidatePost } from './hooks/revalidatePost'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from 'payload'

export const Posts: CollectionConfig<'posts'> = {
  slug: 'posts',
  labels: {
    singular: 'Imóvel',
    plural: 'Imóveis',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a post is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'posts'>
  defaultPopulate: {
    slug: true,
    categories: true,
    meta: {
      image: true,
      description: true,
    },
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'posts',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'posts',
        req,
      }),
    useAsTitle: 'location',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'heroImage',
              label: 'Imagem principal',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'images',
              label: 'Galeria de imagens',
              type: 'array',
              admin: {
                initCollapsed: false,
                description: 'Adicione imagens para mostrar na galeria do anúncio.',
              },
              fields: [
                {
                  name: 'media',
                  label: 'Imagem',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
              ],
            },
          ],
          label: 'Conteúdo',
        },
        {
          label: 'Detalhes do imóvel',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'listingStatus',
                  label: 'Estado',
                  type: 'select',
                  defaultValue: 'for-sale',
                  options: [
                    { label: 'Para venda', value: 'for-sale' },
                    { label: 'Reservado', value: 'reserved' },
                    { label: 'Vendido', value: 'sold' },
                  ],
                  admin: { width: '50%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'price',
                  label: 'Preço (€)',
                  type: 'number',
                  min: 0,
                  admin: { width: '50%' },
                },
                {
                  name: 'location',
                  label: 'Localização',
                  type: 'text',
                  localized: true,
                  admin: { width: '50%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'area',
                  label: 'Área (m²)',
                  type: 'number',
                  min: 0,
                  admin: { width: '33%' },
                },
                {
                  name: 'bedrooms',
                  label: 'Quartos',
                  type: 'number',
                  min: 0,
                  admin: { width: '33%' },
                },
                {
                  name: 'bathrooms',
                  label: 'Casas de banho',
                  type: 'number',
                  min: 0,
                  admin: { width: '34%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'parkingSpaces',
                  label: 'Lugares de estacionamento',
                  type: 'number',
                  min: 0,
                  admin: { width: '33%' },
                },
                {
                  name: 'yearBuilt',
                  label: 'Ano de construção',
                  type: 'number',
                  min: 0,
                  admin: { width: '33%' },
                },
                {
                  name: 'energyCertificate',
                  label: 'Certificado energético',
                  type: 'select',
                  options: [
                    { label: 'A+', value: 'A+' },
                    { label: 'A', value: 'A' },
                    { label: 'B', value: 'B' },
                    { label: 'B-', value: 'B-' },
                    { label: 'C', value: 'C' },
                    { label: 'D', value: 'D' },
                    { label: 'E', value: 'E' },
                    { label: 'F', value: 'F' },
                    { label: 'Isento', value: 'isento' },
                    { label: 'Em processo', value: 'em-processo' },
                  ],
                  admin: { width: '34%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'condition',
                  label: 'Estado de conservação',
                  type: 'select',
                  options: [
                    { label: 'Novo', value: 'novo' },
                    { label: 'Como novo', value: 'como-novo' },
                    { label: 'Usado', value: 'usado' },
                    { label: 'Para recuperar', value: 'para-recuperar' },
                    { label: 'Em construção', value: 'em-construcao' },
                  ],
                  admin: { width: '50%' },
                },
                {
                  name: 'reference',
                  label: 'Referência',
                  type: 'text',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'amenities',
              label: 'Comodidades',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'garage', label: 'Garagem', type: 'checkbox', admin: { width: '25%' } },
                    { name: 'elevator', label: 'Elevador', type: 'checkbox', admin: { width: '25%' } },
                    { name: 'balcony', label: 'Varanda/Terraço', type: 'checkbox', admin: { width: '25%' } },
                    { name: 'storage', label: 'Arrecadação', type: 'checkbox', admin: { width: '25%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'airConditioning', label: 'Ar condicionado', type: 'checkbox', admin: { width: '25%' } },
                    { name: 'heating', label: 'Aquecimento', type: 'checkbox', admin: { width: '25%' } },
                    { name: 'pool', label: 'Piscina', type: 'checkbox', admin: { width: '25%' } },
                    { name: 'garden', label: 'Jardim', type: 'checkbox', admin: { width: '25%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'furnished', label: 'Mobilado', type: 'checkbox', admin: { width: '25%' } },
                    { name: 'equippedKitchen', label: 'Cozinha equipada', type: 'checkbox', admin: { width: '25%' } },
                    { name: 'security', label: 'Segurança', type: 'checkbox', admin: { width: '25%' } },
                    { name: 'accessible', label: 'Acessibilidade', type: 'checkbox', admin: { width: '25%' } },
                  ],
                },
              ],
            },
            {
              name: 'features',
              label: 'Características adicionais',
              type: 'array',
              fields: [
                {
                  name: 'feature',
                  label: 'Característica',
                  type: 'text',
                  required: true,
                  localized: true,
                },
              ],
            },
          ],
        },
        {
          fields: [
            {
              name: 'relatedPosts',
              label: 'Recursos relacionados',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              filterOptions: ({ id }) => {
                return {
                  id: {
                    not_in: [id],
                  },
                }
              },
              hasMany: true,
              relationTo: 'posts',
            },
            {
              name: 'categories',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              hasMany: true,
              relationTo: 'categories',
            },
          ],
          label: 'Meta',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        position: 'sidebar',
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === 'published' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
    {
      name: 'authors',
      type: 'relationship',
      admin: {
        position: 'sidebar',
      },
      hasMany: true,
      relationTo: 'users',
    },
    // This field is only used to populate the user data via the `populateAuthors` hook
    // This is because the `user` collection has access control locked to protect user privacy
    // GraphQL will also not return mutated user data that differs from the underlying schema
    {
      name: 'populatedAuthors',
      type: 'array',
      access: {
        update: () => false,
      },
      admin: {
        disabled: true,
        readOnly: true,
      },
      fields: [
        {
          name: 'id',
          type: 'text',
        },
        {
          name: 'name',
          type: 'text',
        },
      ],
    },
    slugField(),
  ],
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && !data.slug) {
          data.slug = randomUUID()
        }
        return data
      },
    ],
    afterChange: [revalidatePost],
    afterRead: [populateAuthors],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
