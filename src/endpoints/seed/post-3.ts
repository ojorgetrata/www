import type { Media, User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  heroImage: Media
  blockImage: Media
  author: User
}

export const post3: (args: PostArgs) => RequiredDataFromCollectionSlug<'posts'> = ({
  heroImage,
  blockImage,
  author,
}) => {
  return {
    slug: 'estudio-porto-centro',
    _status: 'published',
    authors: [author],
    heroImage: heroImage.id,
    images: [{ media: heroImage.id }, { media: blockImage.id }],
    listingStatus: 'reserved',
    price: 175000,
    location: 'Porto, Cedofeita',
    area: 48,
    bedrooms: 1,
    bathrooms: 1,
    parkingSpaces: 0,
    yearBuilt: 2021,
    energyCertificate: 'A',
    condition: 'novo',
    reference: 'JT-003',
    amenities: {
      garage: false,
      elevator: true,
      balcony: true,
      storage: false,
      airConditioning: true,
      heating: false,
      pool: false,
      garden: false,
      furnished: true,
      equippedKitchen: true,
      security: false,
      accessible: true,
    },
    features: [{ feature: 'Ideal para investimento' }, { feature: 'Centro da cidade' }],
    meta: {
      description: 'Estúdio moderno no centro do Porto, mobilado e com ótima localização.',
      image: heroImage.id,
      title: 'Estúdio no Porto',
    },
    publishedAt: new Date().toISOString(),
  } as any
}
