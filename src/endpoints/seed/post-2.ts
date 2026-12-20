import type { Media, User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  heroImage: Media
  blockImage: Media
  author: User
}

export const post2: (args: PostArgs) => RequiredDataFromCollectionSlug<'posts'> = ({
  heroImage,
  blockImage,
  author,
}) => {
  return {
    slug: 'moradia-t3-cascais',
    _status: 'published',
    authors: [author],
    heroImage: heroImage.id,
    images: [{ media: heroImage.id }, { media: blockImage.id }],
    listingStatus: 'for-sale',
    price: 620000,
    location: 'Cascais, Estoril',
    area: 180,
    bedrooms: 3,
    bathrooms: 3,
    parkingSpaces: 2,
    yearBuilt: 2008,
    energyCertificate: 'C',
    condition: 'usado',
    reference: 'JT-002',
    amenities: {
      garage: true,
      elevator: false,
      balcony: true,
      storage: true,
      airConditioning: true,
      heating: true,
      pool: true,
      garden: true,
      furnished: false,
      equippedKitchen: true,
      security: true,
      accessible: false,
    },
    features: [{ feature: 'Jardim privado' }, { feature: 'Zona tranquila' }, { feature: 'Piscina' }],
    meta: {
      description: 'Moradia T3 em Cascais com jardim, piscina e garagem para 2 carros.',
      image: heroImage.id,
      title: 'Moradia T3 em Cascais',
    },
    publishedAt: new Date().toISOString(),
  } as any
}
