import type { CollectionConfig } from 'payload'

export const AnalyticsEvents: CollectionConfig = {
  slug: 'analytics-events',
  admin: {
    defaultColumns: ['path', 'visitorHash', 'createdAt'],
    group: 'Analytics',
    hidden: true,
  },
  access: {
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: () => false,
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'path',
      type: 'text',
      required: true,
      index: true,
    },
    {
      name: 'referrer',
      type: 'text',
    },
    {
      name: 'visitorHash',
      type: 'text',
      index: true,
    },
    {
      name: 'userAgent',
      type: 'text',
    },
    {
      name: 'locale',
      type: 'text',
    },
  ],
  timestamps: true,
}
