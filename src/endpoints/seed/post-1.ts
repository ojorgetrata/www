import type { Media, User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  heroImage: Media
  blockImage: Media
  author: User
}

export const post1: (args: PostArgs) => RequiredDataFromCollectionSlug<'posts'> = ({
  heroImage,
  blockImage,
  author,
}) => {
  return {
    slug: 'apartamento-t2-lisboa',
    _status: 'published',
    authors: [author],
    heroImage: heroImage.id,
    images: [{ media: heroImage.id }, { media: blockImage.id }],
    listingStatus: 'for-sale',
    price: 285000,
    location: 'Lisboa, Areeiro',
    area: 92,
    bedrooms: 2,
    bathrooms: 2,
    parkingSpaces: 1,
    yearBuilt: 2018,
    energyCertificate: 'B',
    condition: 'como-novo',
    reference: 'JT-001',
    amenities: {
      garage: true,
      elevator: true,
      balcony: true,
      storage: true,
      airConditioning: true,
      heating: false,
      pool: false,
      garden: false,
      furnished: false,
      equippedKitchen: true,
      security: false,
      accessible: true,
    },
    features: [{ feature: 'Boa exposição solar' }, { feature: 'Perto de transportes' }, { feature: 'Vista urbana' }],
    meta: {
      description: 'Apartamento T2 no Areeiro, Lisboa. 92 m², 2 quartos, garagem e elevador.',
      image: heroImage.id,
      title: 'Apartamento T2 em Lisboa',
    },
    publishedAt: new Date().toISOString(),
  } as any
}
